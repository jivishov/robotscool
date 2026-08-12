const PYODIDE_VERSION = "0.29.4";
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/pyodide.js`;

let pyodideReadyPromise = null;

function loadRuntime() {
  if (!pyodideReadyPromise) {
    pyodideReadyPromise = (async () => {
      self.postMessage({ type: "status", phase: "loading" });
      importScripts(PYODIDE_URL);
      const pyodide = await loadPyodide();
      self.postMessage({ type: "status", phase: "ready" });
      return pyodide;
    })();
  }
  return pyodideReadyPromise;
}

const RUNTIME_CODE = `
import ast as _ast_module
import contextlib
import io
import json
import math
import traceback

JOINT_NAMES = ["base", "shoulder", "elbow", "wrist_rot", "wrist_tilt", "gripper"]
JOINT_ALIASES = {
    "base": 0,
    "shoulder": 1,
    "elbow": 2,
    "wrist_rot": 3,
    "wrist_rotation": 3,
    "wrist tilt": 4,
    "wrist_tilt": 4,
    "gripper": 5,
}
GRIPPER_OPEN_ANGLE = 50
GRIPPER_CLOSE_ANGLE = 120
GRIPPER_DEFAULT_SPEED = 55

initial_angles = json.loads(__INITIAL_ANGLES_JSON__)
joint_limits = json.loads(__JOINT_LIMITS_JSON__)
initial_poses = json.loads(__POSES_JSON__)
max_commands = int(__MAX_COMMANDS__)
function_cases = json.loads(__FUNCTION_CASES_JSON__)

# Pure synonyms exposed by the Arm API; normalized so evidence tests match
# whichever spelling the student uses.
CALL_NAME_ALIASES = {
    "arm.gripper_open": "arm.open_gripper",
    "arm.gripper_close": "arm.close_gripper",
}

def _call_name(func):
    if isinstance(func, _ast_module.Name):
        return func.id
    if isinstance(func, _ast_module.Attribute):
        base = _call_name(func.value)
        return f"{base}.{func.attr}" if base else func.attr
    return None

def _analyze_source(source):
    """AST-derived evidence: ignores comments and string contents by design,
    records qualified calls, function scope, and loop ancestry."""
    try:
        tree = _ast_module.parse(source)
    except SyntaxError as exc:
        return {"ok": False, "error": f"SyntaxError: {exc}"}

    constructs = {
        "for": 0,
        "while": 0,
        "nested_loop": 0,
        "if": 0,
        "if_expression": 0,
        "list": 0,
        "dict": 0,
        "return": 0,
    }
    variables = []
    functions = {}
    calls = []

    class _Visitor(_ast_module.NodeVisitor):
        def __init__(self):
            self.loop_depth = 0
            self.scope = []

        def _add_variable(self, target):
            if isinstance(target, _ast_module.Name) and target.id not in variables:
                variables.append(target.id)

        def _enter_loop(self, kind, node):
            constructs[kind] += 1
            if self.loop_depth > 0:
                constructs["nested_loop"] += 1
            self.loop_depth += 1
            self.generic_visit(node)
            self.loop_depth -= 1

        def visit_For(self, node):
            self._enter_loop("for", node)

        def visit_While(self, node):
            self._enter_loop("while", node)

        def visit_If(self, node):
            constructs["if"] += 1
            self.generic_visit(node)

        def visit_IfExp(self, node):
            constructs["if_expression"] += 1
            self.generic_visit(node)

        def visit_List(self, node):
            constructs["list"] += 1
            self.generic_visit(node)

        def visit_Dict(self, node):
            constructs["dict"] += 1
            self.generic_visit(node)

        def visit_Return(self, node):
            constructs["return"] += 1
            if self.scope and node.value is not None:
                functions[self.scope[-1]]["hasReturnValue"] = True
            self.generic_visit(node)

        def visit_Assign(self, node):
            for target in node.targets:
                self._add_variable(target)
                if isinstance(target, _ast_module.Tuple):
                    for element in target.elts:
                        self._add_variable(element)
            self.generic_visit(node)

        def visit_AugAssign(self, node):
            self._add_variable(node.target)
            self.generic_visit(node)

        def visit_AnnAssign(self, node):
            self._add_variable(node.target)
            self.generic_visit(node)

        def visit_FunctionDef(self, node):
            params = len(node.args.args) + len(node.args.posonlyargs) + len(node.args.kwonlyargs)
            defaults = len(node.args.defaults) + sum(1 for item in node.args.kw_defaults if item is not None)
            functions[node.name] = {
                "parameters": params,
                "defaultParameters": defaults,
                "hasReturnValue": False,
                "bodyCalls": [],
            }
            self.scope.append(node.name)
            outer_loop_depth = self.loop_depth
            self.loop_depth = 0
            self.generic_visit(node)
            self.loop_depth = outer_loop_depth
            self.scope.pop()

        def visit_Call(self, node):
            name = _call_name(node.func)
            name = CALL_NAME_ALIASES.get(name, name)
            if name:
                argument_names = []
                for arg in node.args:
                    if isinstance(arg, _ast_module.Name):
                        argument_names.append(arg.id)
                for keyword in node.keywords:
                    if keyword.value is not None and isinstance(keyword.value, _ast_module.Name):
                        argument_names.append(keyword.value.id)
                calls.append({
                    "name": name,
                    "inLoop": self.loop_depth > 0,
                    "scope": self.scope[-1] if self.scope else None,
                    "argumentNames": argument_names,
                })
                if self.scope:
                    functions[self.scope[-1]]["bodyCalls"].append(name)
            self.generic_visit(node)

    _Visitor().visit(tree)
    return {
        "ok": True,
        "error": "",
        "constructs": constructs,
        "variables": variables,
        "functions": functions,
        "calls": calls,
    }

def _run_function_cases(exec_globals, arm):
    """Deterministic pure-function evaluation, isolated from robot state.
    Robot commands, angles, poses, and captured output are restored after
    every case; values must be JSON-serializable."""
    results = []
    for spec in function_cases:
        name = str(spec.get("name", ""))
        target = exec_globals.get(name)
        for index, case in enumerate(spec.get("cases", [])):
            entry = {
                "name": name,
                "index": index,
                "ok": False,
                "error": "",
                "value": None,
                "sideEffects": False,
            }
            if not callable(target):
                entry["error"] = f"{name} is not defined as a function"
                results.append(entry)
                continue
            saved_commands = list(arm.commands)
            saved_angles = list(arm.angles)
            saved_poses = {key: list(value) for key, value in arm.poses.items()}
            try:
                with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
                    value = target(*case.get("args", []), **case.get("kwargs", {}))
                json.dumps(value, allow_nan=False)
                entry["value"] = value
                entry["ok"] = True
            except TypeError as exc:
                entry["error"] = f"TypeError: {exc}"
            except ValueError as exc:
                entry["error"] = f"ValueError: {exc}"
            except Exception as exc:
                entry["error"] = f"{type(exc).__name__}: {exc}"
            if len(arm.commands) != len(saved_commands):
                entry["sideEffects"] = True
            arm.commands = saved_commands
            arm.angles = saved_angles
            arm.poses = saved_poses
            results.append(entry)
    return results

def _safe_int(value, name):
    if isinstance(value, bool):
        raise ValueError(f"{name} must be a number")
    try:
        return int(round(float(value)))
    except Exception:
        raise ValueError(f"{name} must be a number")

def _joint_index(joint):
    if isinstance(joint, str):
        key = joint.strip().lower().replace("-", "_").replace(" ", "_")
        if key in JOINT_ALIASES:
            return JOINT_ALIASES[key]
    idx = _safe_int(joint, "joint")
    if idx < 0 or idx >= 6:
        raise ValueError("joint must be one of base, shoulder, elbow, wrist_rot, wrist_tilt, gripper, or 0..5")
    return idx

def _speed(value):
    speed = _safe_int(value, "speed")
    if speed < 1 or speed > 100:
        raise ValueError("speed must be 1..100")
    return speed

def _angle(servo, value):
    angle = _safe_int(value, "angle")
    low, high = joint_limits[servo]
    if angle < low or angle > high:
        raise ValueError(f"{JOINT_NAMES[servo]} angle must be {low}..{high}")
    return angle

def _name(value):
    text = str(value).strip()
    if not text:
        raise ValueError("pose name cannot be empty")
    return text[:40]

class Arm:
    def __init__(self):
        self.commands = []
        self.angles = []
        for index in range(6):
            fallback = 90
            raw = initial_angles[index] if index < len(initial_angles) else fallback
            self.angles.append(_angle(index, raw))
        self.poses = {}
        if isinstance(initial_poses, dict):
            for pose_name, pose_angles in initial_poses.items():
                if isinstance(pose_angles, list) and len(pose_angles) >= 6:
                    self.poses[str(pose_name)] = [_angle(i, pose_angles[i]) for i in range(6)]

    def _append(self, command):
        if len(self.commands) >= max_commands:
            raise ValueError(f"Python program exceeded the {max_commands} command limit")
        self.commands.append(command)

    def _move_servo(self, joint, angle, speed, via):
        servo = _joint_index(joint)
        safe_angle = _angle(servo, angle)
        safe_speed = _speed(speed)
        self.angles[servo] = safe_angle
        command = {"type": "servo", "servo": servo, "angle": safe_angle, "speed": safe_speed}
        if via:
            # Records which public API produced this low-level command so the
            # safety whitelist can allow move_arm/gripper traces without
            # allowing direct move_joint calls.
            command["via"] = via
        self._append(command)

    def move_joint(self, joint, angle, speed=50):
        self._move_servo(joint, angle, speed, None)

    def move_arm(self, base=None, shoulder=None, elbow=None, wrist_rot=None, wrist_tilt=None, gripper=None, speed=50):
        values = [base, shoulder, elbow, wrist_rot, wrist_tilt, gripper]
        safe_speed = _speed(speed)
        for servo, value in enumerate(values):
            target = self.angles[servo] if value is None else value
            safe_angle = _angle(servo, target)
            self.angles[servo] = safe_angle
            self._append({"type": "servo", "servo": servo, "angle": safe_angle, "speed": safe_speed, "via": "move_arm"})

    def home(self):
        self.angles = [90, 90, 90, 90, 90, 90]
        self._append({"type": "home"})

    def wait(self, seconds):
        try:
            value = float(seconds)
        except Exception:
            raise ValueError("wait seconds must be a number")
        if value < 0 or value > 30:
            raise ValueError("wait seconds must be 0..30")
        self._append({"type": "delay", "ms": int(round(value * 1000))})

    def gripper_open(self, speed=GRIPPER_DEFAULT_SPEED):
        self._move_servo("gripper", GRIPPER_OPEN_ANGLE, speed, "open_gripper")

    def gripper_close(self, speed=GRIPPER_DEFAULT_SPEED):
        self._move_servo("gripper", GRIPPER_CLOSE_ANGLE, speed, "close_gripper")

    def open_gripper(self, speed=GRIPPER_DEFAULT_SPEED):
        self.gripper_open(speed=speed)

    def close_gripper(self, speed=GRIPPER_DEFAULT_SPEED):
        self.gripper_close(speed=speed)

    def set_gripper(self, angle, speed=GRIPPER_DEFAULT_SPEED):
        self._move_servo("gripper", angle, speed, "set_gripper")

    def smooth_move(self, joint, start, end, seconds=1.5):
        servo = _joint_index(joint)
        safe_start = _angle(servo, start)
        safe_end = _angle(servo, end)
        try:
            value = float(seconds)
        except Exception:
            raise ValueError("smooth_move seconds must be a number")
        if value < 0.2 or value > 10:
            raise ValueError("smooth_move seconds must be 0.2..10")
        self.angles[servo] = safe_end
        self._append({
            "type": "smoothMove",
            "servo": servo,
            "from": safe_start,
            "to": safe_end,
            "durationMs": int(round(value * 1000)),
        })

    def save_pose(self, name):
        safe_name = _name(name)
        self.poses[safe_name] = list(self.angles)
        self._append({"type": "savePose", "name": safe_name, "angles": list(self.angles)})

    def go_to_pose(self, name, speed=50):
        safe_name = _name(name)
        safe_speed = _speed(speed)
        if safe_name not in self.poses:
            raise ValueError(
                f"no saved pose named '{safe_name}' - save it first with arm.save_pose('{safe_name}')"
            )
        # One logical command: the resolved, validated target angles ride along
        # so the simulator can replay and animate every changed joint together.
        target = [_angle(index, self.poses[safe_name][index]) for index in range(6)]
        self.angles = target
        self._append({"type": "goPose", "name": safe_name, "angles": target, "speed": safe_speed})

    def emergency_stop(self):
        self._append({"type": "emergencyStop"})

    def get_angles(self):
        return list(self.angles)

safe_builtins = {
    "abs": abs,
    "bool": bool,
    "dict": dict,
    "enumerate": enumerate,
    "float": float,
    "int": int,
    "len": len,
    "list": list,
    "max": max,
    "min": min,
    "print": print,
    "range": range,
    "round": round,
    "str": str,
    "sum": sum,
    "tuple": tuple,
}

arm = Arm()
stdout_buffer = io.StringIO()
stderr_buffer = io.StringIO()
exec_globals = {
    "__builtins__": safe_builtins,
    "arm": arm,
    "math": math,
}

__ast_result = _analyze_source(__USER_CODE__)

try:
    with contextlib.redirect_stdout(stdout_buffer), contextlib.redirect_stderr(stderr_buffer):
        exec(__USER_CODE__, exec_globals, exec_globals)
    __case_results = _run_function_cases(exec_globals, arm)
    __result = {
        "ok": True,
        "commands": arm.commands,
        "angles": arm.get_angles(),
        "stdout": stdout_buffer.getvalue(),
        "stderr": stderr_buffer.getvalue(),
        "error": "",
        "traceback": "",
        "ast": __ast_result,
        "caseResults": __case_results,
    }
except Exception as exc:
    __result = {
        "ok": False,
        "commands": arm.commands,
        "angles": arm.get_angles(),
        "stdout": stdout_buffer.getvalue(),
        "stderr": stderr_buffer.getvalue(),
        "error": f"{type(exc).__name__}: {exc}",
        "traceback": traceback.format_exc(limit=6),
        "ast": __ast_result,
        "caseResults": [],
    }

json.dumps(__result)
`;

self.addEventListener("message", async (event) => {
  const data = event.data || {};
  if (data.type !== "run") {
    return;
  }

  const id = data.id;
  try {
    const pyodide = await loadRuntime();
    pyodide.globals.set("__USER_CODE__", String(data.python || ""));
    pyodide.globals.set("__INITIAL_ANGLES_JSON__", JSON.stringify(Array.isArray(data.initialAngles) ? data.initialAngles : []));
    pyodide.globals.set("__JOINT_LIMITS_JSON__", JSON.stringify(Array.isArray(data.jointLimits) ? data.jointLimits : []));
    pyodide.globals.set("__POSES_JSON__", JSON.stringify(data.poses && typeof data.poses === "object" ? data.poses : {}));
    pyodide.globals.set("__MAX_COMMANDS__", Number.isFinite(data.maxCommands) ? Math.max(1, Math.round(data.maxCommands)) : 1000);
    pyodide.globals.set("__FUNCTION_CASES_JSON__", JSON.stringify(Array.isArray(data.functionCases) ? data.functionCases : []));

    const resultText = await pyodide.runPythonAsync(RUNTIME_CODE);
    const result = JSON.parse(String(resultText || "{}"));
    self.postMessage({ type: "result", id, ...result });
  } catch (error) {
    self.postMessage({
      type: "result",
      id,
      ok: false,
      commands: [],
      angles: [],
      stdout: "",
      stderr: "",
      error: error && error.message ? error.message : String(error),
      traceback: "",
      ast: null,
      caseResults: []
    });
  }
});

void loadRuntime();
