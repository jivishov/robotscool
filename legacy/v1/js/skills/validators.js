import { CANONICAL_JOINTS, normalizeJointName } from "./armAdapter.js";
import { CHECKPOINT_EVENT_COMMANDS } from "./traceCheckpoints.js";

export const REQUIRED_CHALLENGE_FIELDS = [
  "id",
  "title",
  "unitId",
  "skillIds",
  "mode",
  "difficulty",
  "ageBand",
  "estimatedMinutes",
  "revision",
  "prompt",
  "learningGoal",
  "starter",
  "allowedApi",
  "constraints",
  "tests",
  "hints",
  "successMessage",
  "solutionNotes",
  "solution"
];

export const CHALLENGE_MODES = new Set(["blockly", "python", "bridge", "debug", "mission"]);

// Modes whose graded program is Python source (CodeMirror editor).
export const PYTHON_EDITOR_MODES = new Set(["python", "debug", "mission"]);

export const KNOWN_API_NAMES = new Set([
  "home",
  "move_joint",
  "move_arm",
  "wait",
  "open_gripper",
  "close_gripper",
  "set_gripper",
  "smooth_move",
  "repeat",
  "get_angles",
  "print",
  "save_pose",
  "go_to_pose"
]);

// Command names accepted by must_include_command (normalized in the grader).
const INCLUDABLE_COMMAND_NAMES = new Set([
  "home",
  "home_position",
  "wait",
  "delay",
  "move_joint",
  "smooth_move",
  "set_gripper",
  "open_gripper",
  "close_gripper",
  "gripper_open",
  "gripper_close",
  "save_pose",
  "go_to_pose"
]);

export const FORBIDDEN_SOURCE_PATTERNS = [
  { name: "network calls", pattern: /\b(fetch|XMLHttpRequest|WebSocket|requests\.|socket\.|httpx\.|urllib)\b/i },
  { name: "file access", pattern: /\b(open\s*\(|FileReader|showOpenFilePicker|showSaveFilePicker|localStorage\.setItem\([^)]*file|pathlib|os\.|sys\.)/i },
  { name: "dynamic code execution", pattern: /\b(eval|exec|Function\s*\()/i },
  { name: "hardware serial access", pattern: /\b(navigator\.serial|serial\s*\(|SerialPort|requestPort)\b/i },
  { name: "API key handling", pattern: /\b(api[_-]?key|geminiApiKey|AIza[0-9A-Za-z_-]+)/i },
  { name: "runaway loop", pattern: /\bwhile\s+True\s*:/i }
];

export function validateSkillMap(skillMap) {
  const errors = [];
  if (!skillMap || typeof skillMap !== "object") {
    return ["Skill map must be an object."];
  }
  if (!Array.isArray(skillMap.units) || skillMap.units.length === 0) {
    errors.push("Skill map must contain units.");
    return errors;
  }

  const unitIds = new Set();
  const skillIds = new Set();
  const unitOrders = new Set();
  for (const unit of skillMap.units) {
    if (!unit.id) errors.push("A unit is missing id.");
    if (unitIds.has(unit.id)) errors.push(`Duplicate unit id: ${unit.id}`);
    unitIds.add(unit.id);
    if (!Number.isInteger(unit.order)) {
      errors.push(`Unit ${unit.id} needs an integer order.`);
    } else if (unitOrders.has(unit.order)) {
      errors.push(`Duplicate unit order ${unit.order} on ${unit.id}.`);
    } else {
      unitOrders.add(unit.order);
    }
    if (unit.meta !== undefined) {
      if (!unit.meta || typeof unit.meta !== "object" || Array.isArray(unit.meta)) {
        errors.push(`Unit ${unit.id} meta must be an object when present.`);
      } else {
        for (const field of ["icon", "tile", "fg", "short"]) {
          if (unit.meta[field] !== undefined
            && (typeof unit.meta[field] !== "string" || unit.meta[field].trim() === "")) {
            errors.push(`Unit ${unit.id} meta.${field} must be a non-empty string when present.`);
          }
        }
      }
    }
    if (!Array.isArray(unit.skills) || unit.skills.length === 0) {
      errors.push(`Unit ${unit.id} must contain skills.`);
      continue;
    }
    for (const skill of unit.skills) {
      if (!skill.id) errors.push(`A skill in ${unit.id} is missing id.`);
      if (skillIds.has(skill.id)) errors.push(`Duplicate skill id: ${skill.id}`);
      skillIds.add(skill.id);
      if (!Array.isArray(skill.challengeIds)) {
        errors.push(`Skill ${skill.id} is missing challengeIds.`);
      }
    }
  }
  return errors;
}

export function validateChallengeData(skillMap, challenges) {
  const errors = [...validateSkillMap(skillMap)];
  const unitIds = new Set((skillMap.units || []).map((unit) => unit.id));
  const skillIds = new Set((skillMap.units || []).flatMap((unit) => (unit.skills || []).map((skill) => skill.id)));
  const challengeIds = new Set();

  if (!Array.isArray(challenges)) {
    return [...errors, "Challenges must be an array."];
  }

  for (const challenge of challenges) {
    for (const field of REQUIRED_CHALLENGE_FIELDS) {
      if (!(field in (challenge || {}))) {
        errors.push(`${challenge && challenge.id ? challenge.id : "Unknown challenge"} is missing ${field}.`);
      }
    }

    if (!challenge || typeof challenge !== "object") {
      errors.push("Challenge entry must be an object.");
      continue;
    }

    if (challengeIds.has(challenge.id)) {
      errors.push(`Duplicate challenge id: ${challenge.id}`);
    }
    challengeIds.add(challenge.id);

    if (!unitIds.has(challenge.unitId)) {
      errors.push(`${challenge.id} references unknown unit ${challenge.unitId}.`);
    }

    if (!CHALLENGE_MODES.has(challenge.mode)) {
      errors.push(`${challenge.id} uses unsupported mode ${challenge.mode}.`);
    }

    if (!Number.isInteger(challenge.revision) || challenge.revision < 1) {
      errors.push(`${challenge.id} needs an integer revision of 1 or higher.`);
    }

    if (!Number.isInteger(challenge.difficulty) || challenge.difficulty < 1 || challenge.difficulty > 5) {
      errors.push(`${challenge.id} needs an integer difficulty from 1 to 5.`);
    }

    if (typeof challenge.ageBand !== "string" || !challenge.ageBand.trim()) {
      errors.push(`${challenge.id} needs an ageBand.`);
    }

    const estimatedMinutes = Number(challenge.estimatedMinutes);
    if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
      errors.push(`${challenge.id} needs a positive estimatedMinutes.`);
    }

    if (typeof challenge.solutionNotes !== "string" || !challenge.solutionNotes.trim()) {
      errors.push(`${challenge.id} needs solutionNotes.`);
    }

    if (!challenge.starter || typeof challenge.starter !== "object"
      || typeof challenge.starter.blocksXml !== "string" || typeof challenge.starter.python !== "string") {
      errors.push(`${challenge.id} starter must provide blocksXml and python strings.`);
    }

    if (!Array.isArray(challenge.allowedApi) || challenge.allowedApi.length === 0) {
      errors.push(`${challenge.id} must list allowedApi names.`);
    } else {
      for (const apiName of challenge.allowedApi) {
        if (!KNOWN_API_NAMES.has(apiName)) {
          errors.push(`${challenge.id} allows unknown API ${apiName}.`);
        }
      }
    }

    validateSolutionPresence(challenge, errors);
    validateConstraints(challenge, errors);

    if (!Array.isArray(challenge.skillIds) || challenge.skillIds.length === 0) {
      errors.push(`${challenge.id} must reference at least one skill.`);
    } else {
      for (const skillId of challenge.skillIds) {
        if (!skillIds.has(skillId)) {
          errors.push(`${challenge.id} references unknown skill ${skillId}.`);
        }
      }
    }

    if (!Array.isArray(challenge.tests) || challenge.tests.length === 0) {
      errors.push(`${challenge.id} must include at least one test.`);
    }

    if (!Array.isArray(challenge.hints) || challenge.hints.length < 2) {
      errors.push(`${challenge.id} must include at least two hints.`);
    }

    if (challenge.constraints && challenge.constraints.allowRealRobot !== false) {
      errors.push(`${challenge.id} must set constraints.allowRealRobot to false.`);
    }

    if (String(challenge.prompt || "").match(/\b(gemini|camera|image upload|api key|real robot|serial)\b/i)) {
      errors.push(`${challenge.id} prompt references a postponed/unsafe child-flow feature.`);
    }

    validateTests(challenge, errors);
  }

  for (const unit of skillMap.units || []) {
    for (const skill of unit.skills || []) {
      for (const challengeId of skill.challengeIds || []) {
        if (!challengeIds.has(challengeId)) {
          errors.push(`Skill ${skill.id} references missing challenge ${challengeId}.`);
        }
      }
    }
  }

  return errors;
}

export function validateTests(challenge, errors) {
  for (const test of challenge.tests || []) {
    if (!test || typeof test !== "object") {
      errors.push(`${challenge.id} has a malformed test.`);
      continue;
    }
    const type = String(test.type || "");
    if (!type) {
      errors.push(`${challenge.id} has a test without a type.`);
      continue;
    }
    const validator = TEST_VALIDATORS[type];
    if (!validator) {
      errors.push(`${challenge.id} uses unsupported test type ${type}.`);
      continue;
    }
    for (const problem of validator(test, challenge)) {
      errors.push(`${challenge.id} ${type}: ${problem}`);
    }
  }
}

function validateSolutionPresence(challenge, errors) {
  const solution = challenge.solution;
  if (!solution || typeof solution !== "object") {
    errors.push(`${challenge.id} must include a solution object.`);
    return;
  }
  if (typeof solution.blocksXml !== "string" || typeof solution.python !== "string") {
    errors.push(`${challenge.id} solution must provide blocksXml and python strings.`);
    return;
  }
  if (PYTHON_EDITOR_MODES.has(challenge.mode) && !solution.python.trim()) {
    errors.push(`${challenge.id} needs a non-empty solution.python for ${challenge.mode} mode.`);
  }
  if ((challenge.mode === "blockly" || challenge.mode === "bridge") && !solution.blocksXml.trim()) {
    errors.push(`${challenge.id} needs a non-empty solution.blocksXml for ${challenge.mode} mode.`);
  }
}

function validateConstraints(challenge, errors) {
  const constraints = challenge.constraints;
  if (!constraints || typeof constraints !== "object") {
    errors.push(`${challenge.id} must include constraints.`);
    return;
  }
  if (!Number.isInteger(constraints.maxCommands) || constraints.maxCommands <= 0) {
    errors.push(`${challenge.id} constraints.maxCommands must be a positive integer.`);
  }
  const maxSpeed = Number(constraints.maxSpeed);
  if (!Number.isFinite(maxSpeed) || maxSpeed < 1 || maxSpeed > 100) {
    errors.push(`${challenge.id} constraints.maxSpeed must be 1..100.`);
  }
  const maxDurationMs = Number(constraints.maxDurationMs);
  if (!Number.isFinite(maxDurationMs) || maxDurationMs <= 0) {
    errors.push(`${challenge.id} constraints.maxDurationMs must be a positive number.`);
  }
  if (typeof constraints.mustStartHome !== "boolean" || typeof constraints.mustEndHome !== "boolean") {
    errors.push(`${challenge.id} constraints.mustStartHome and mustEndHome must be booleans.`);
  }
  if (constraints.jointLimits !== undefined) {
    if (!constraints.jointLimits || typeof constraints.jointLimits !== "object") {
      errors.push(`${challenge.id} constraints.jointLimits must be an object.`);
    } else {
      for (const [jointName, bounds] of Object.entries(constraints.jointLimits)) {
        const joint = normalizeJointName(jointName);
        if (!joint) {
          errors.push(`${challenge.id} constraints.jointLimits has unknown joint ${jointName}.`);
          continue;
        }
        if (!Array.isArray(bounds) || bounds.length !== 2
          || !Number.isFinite(Number(bounds[0])) || !Number.isFinite(Number(bounds[1]))
          || Number(bounds[0]) >= Number(bounds[1])) {
          errors.push(`${challenge.id} constraints.jointLimits.${jointName} must be [low, high].`);
        }
      }
    }
  }
}

function requireJoint(test, problems) {
  const joint = normalizeJointName(test.joint);
  if (!joint || !CANONICAL_JOINTS.includes(joint)) {
    problems.push(`unknown joint ${test.joint}.`);
  }
  return joint;
}

function requireAngle(value, label, problems) {
  const angle = Number(value);
  if (!Number.isFinite(angle) || angle < 0 || angle > 180) {
    problems.push(`${label} must be a number from 0 to 180.`);
  }
}

function optionalTolerance(test, problems) {
  if (test.tolerance === undefined) {
    return;
  }
  const tolerance = Number(test.tolerance);
  if (!Number.isFinite(tolerance) || tolerance <= 0) {
    problems.push("tolerance must be a positive number.");
  }
}

const TEST_VALIDATORS = {
  final_pose(test) {
    const problems = [];
    if (test.pose !== "home" && (!test.joints || typeof test.joints !== "object")) {
      problems.push("needs pose \"home\" or a joints object.");
    }
    if (test.joints && typeof test.joints === "object") {
      for (const [jointName, angle] of Object.entries(test.joints)) {
        if (!normalizeJointName(jointName)) {
          problems.push(`unknown joint ${jointName}.`);
        }
        requireAngle(angle, `joints.${jointName}`, problems);
      }
    }
    optionalTolerance(test, problems);
    return problems;
  },
  joint_target(test) {
    const problems = [];
    requireJoint(test, problems);
    requireAngle(test.angle ?? test.target, "angle", problems);
    optionalTolerance(test, problems);
    return problems;
  },
  joint_sequence(test) {
    const problems = [];
    requireJoint(test, problems);
    if (!Array.isArray(test.targets) || test.targets.length === 0) {
      problems.push("targets must be a non-empty array.");
    } else {
      test.targets.forEach((target, index) => requireAngle(target, `targets[${index}]`, problems));
    }
    optionalTolerance(test, problems);
    return problems;
  },
  gripper_state(test) {
    const state = String(test.state || test.value || "");
    return state === "open" || state === "closed" ? [] : ["state must be \"open\" or \"closed\"."];
  },
  command_count(test) {
    const problems = [];
    if (test.max === undefined && test.min === undefined) {
      problems.push("needs max and/or min.");
    }
    if (test.max !== undefined && (!Number.isInteger(test.max) || test.max <= 0)) {
      problems.push("max must be a positive integer.");
    }
    if (test.min !== undefined && (!Number.isInteger(test.min) || test.min < 0)) {
      problems.push("min must be a non-negative integer.");
    }
    if (Number.isInteger(test.min) && Number.isInteger(test.max) && test.min > test.max) {
      problems.push("min cannot exceed max.");
    }
    return problems;
  },
  must_include_command(test) {
    const command = String(test.command || "");
    if (!command) {
      return ["needs a command name."];
    }
    return INCLUDABLE_COMMAND_NAMES.has(command) ? [] : [`unknown command ${command}.`];
  },
  must_start_home() {
    return [];
  },
  must_end_home() {
    return [];
  },
  max_speed(test) {
    const value = Number(test.value ?? test.max);
    return Number.isFinite(value) && value >= 1 && value <= 100 ? [] : ["value must be 1..100."];
  },
  max_duration(test) {
    const value = Number(test.value ?? test.maxDurationMs);
    return Number.isFinite(value) && value > 0 ? [] : ["value must be a positive number of milliseconds."];
  },
  safety(test) {
    return test.rule === undefined || typeof test.rule === "string" ? [] : ["rule must be a string."];
  },
  uses_loop() {
    return [];
  },
  uses_variable() {
    return [];
  },
  uses_function(test) {
    if (test.name === undefined) {
      return [];
    }
    return /^[A-Za-z_][A-Za-z0-9_]*$/.test(String(test.name)) ? [] : ["name must be a Python identifier."];
  },
  forbidden_command(test) {
    return typeof test.command === "string" && test.command.trim() ? [] : ["needs a command name."];
  },
  debug_fixed() {
    return [];
  },
  python_construct(test, challenge) {
    const problems = requirePythonEditorMode(challenge);
    if (!PYTHON_CONSTRUCTS.has(test.construct)) {
      problems.push(`construct must be one of ${Array.from(PYTHON_CONSTRUCTS).join(", ")}.`);
    }
    if (test.min !== undefined && (!Number.isInteger(test.min) || test.min < 1)) {
      problems.push("min must be a positive integer.");
    }
    return problems;
  },
  python_function(test, challenge) {
    const problems = requirePythonEditorMode(challenge);
    if (!isIdentifier(test.name)) {
      problems.push("name must be a Python identifier.");
    }
    for (const field of ["minParameters", "minDefaultParameters"]) {
      if (test[field] !== undefined && (!Number.isInteger(test[field]) || test[field] < 0)) {
        problems.push(`${field} must be a non-negative integer.`);
      }
    }
    if (test.requiresReturn !== undefined && typeof test.requiresReturn !== "boolean") {
      problems.push("requiresReturn must be a boolean.");
    }
    if (test.bodyCalls !== undefined) {
      if (!Array.isArray(test.bodyCalls) || test.bodyCalls.length === 0
        || !test.bodyCalls.every((item) => isCallName(item))) {
        problems.push("bodyCalls must be a non-empty array of call names.");
      }
    }
    return problems;
  },
  python_call(test, challenge) {
    const problems = requirePythonEditorMode(challenge);
    if (!isCallName(test.name)) {
      problems.push("name must be a call name such as wave or arm.move_joint.");
    }
    if (test.minCalls !== undefined && (!Number.isInteger(test.minCalls) || test.minCalls < 1)) {
      problems.push("minCalls must be a positive integer.");
    }
    if (test.within !== undefined) {
      const within = String(test.within);
      if (within !== "loop" && !(within.startsWith("function:") && isIdentifier(within.slice("function:".length)))) {
        problems.push("within must be \"loop\" or \"function:<name>\".");
      }
    }
    if (test.argumentNames !== undefined) {
      if (!Array.isArray(test.argumentNames) || test.argumentNames.length === 0
        || !test.argumentNames.every((item) => isIdentifier(item))) {
        problems.push("argumentNames must be a non-empty array of identifiers.");
      }
    }
    return problems;
  },
  python_function_cases(test, challenge) {
    const problems = requirePythonEditorMode(challenge);
    if (!isIdentifier(test.name)) {
      problems.push("name must be a Python identifier.");
    }
    if (!Array.isArray(test.cases) || test.cases.length === 0) {
      problems.push("cases must be a non-empty array.");
    } else {
      test.cases.forEach((caseSpec, index) => {
        if (!caseSpec || typeof caseSpec !== "object") {
          problems.push(`case ${index + 1} must be an object.`);
          return;
        }
        if (!("expected" in caseSpec)) {
          problems.push(`case ${index + 1} needs an expected value.`);
        }
        if (caseSpec.args !== undefined && !Array.isArray(caseSpec.args)) {
          problems.push(`case ${index + 1} args must be an array.`);
        }
        if (caseSpec.kwargs !== undefined && (typeof caseSpec.kwargs !== "object" || caseSpec.kwargs === null || Array.isArray(caseSpec.kwargs))) {
          problems.push(`case ${index + 1} kwargs must be an object.`);
        }
      });
    }
    if (test.tolerance !== undefined && (!Number.isFinite(Number(test.tolerance)) || Number(test.tolerance) < 0)) {
      problems.push("tolerance must be a non-negative number.");
    }
    if (test.allowCommands !== undefined && typeof test.allowCommands !== "boolean") {
      problems.push("allowCommands must be a boolean.");
    }
    return problems;
  },
  stdout_includes(test, challenge) {
    const problems = requirePythonEditorMode(challenge);
    if (typeof test.text !== "string" || !test.text.trim()) {
      problems.push("text must be a non-empty string.");
    }
    return problems;
  },
  trace_checkpoints(test) {
    const problems = [];
    if (!Array.isArray(test.checkpoints) || test.checkpoints.length === 0) {
      problems.push("checkpoints must be a non-empty array.");
      return problems;
    }
    test.checkpoints.forEach((checkpoint, index) => {
      const label = `checkpoint ${index + 1}`;
      if (!checkpoint || typeof checkpoint !== "object") {
        problems.push(`${label} must be an object.`);
        return;
      }
      validateCheckpointEvent(checkpoint.event, label, problems);
      if (checkpoint.pose !== undefined) {
        if (!checkpoint.pose || typeof checkpoint.pose !== "object" || Array.isArray(checkpoint.pose)) {
          problems.push(`${label} pose must be a joint map.`);
        } else {
          for (const [jointName, angle] of Object.entries(checkpoint.pose)) {
            if (!normalizeJointName(jointName)) {
              problems.push(`${label} pose has unknown joint ${jointName}.`);
            }
            const value = Number(angle);
            if (!Number.isFinite(value) || value < 0 || value > 180) {
              problems.push(`${label} pose.${jointName} must be 0..180.`);
            }
          }
        }
      }
      if (checkpoint.tolerance !== undefined) {
        const tolerance = Number(checkpoint.tolerance);
        if (!Number.isFinite(tolerance) || tolerance <= 0) {
          problems.push(`${label} tolerance must be a positive number.`);
        }
      }
      if (checkpoint.label !== undefined && (typeof checkpoint.label !== "string" || !checkpoint.label.trim())) {
        problems.push(`${label} label must be a non-empty string.`);
      }
    });
    return problems;
  }
};

const PYTHON_CONSTRUCTS = new Set(["for", "while", "nested_loop", "if", "if_expression", "list", "dict", "return"]);

function requirePythonEditorMode(challenge) {
  if (challenge && challenge.mode && !PYTHON_EDITOR_MODES.has(challenge.mode)) {
    return [`is only supported for python-editor modes, not ${challenge.mode}.`];
  }
  return [];
}

function isIdentifier(value) {
  return typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/.test(value);
}

function isCallName(value) {
  return typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/.test(value);
}

function validateCheckpointEvent(event, label, problems) {
  if (!event || typeof event !== "object") {
    problems.push(`${label} needs an event object.`);
    return;
  }
  const command = String(event.command || "");
  if (!CHECKPOINT_EVENT_COMMANDS.has(command)) {
    problems.push(`${label} event command must be one of ${Array.from(CHECKPOINT_EVENT_COMMANDS).join(", ")}.`);
    return;
  }
  if ((command === "move_joint" || command === "smooth_move") && event.joint !== undefined && !normalizeJointName(event.joint)) {
    problems.push(`${label} event has unknown joint ${event.joint}.`);
  }
  if (command === "move_joint" && event.angle !== undefined) {
    const angle = Number(event.angle);
    if (!Number.isFinite(angle) || angle < 0 || angle > 180) {
      problems.push(`${label} event angle must be 0..180.`);
    }
  }
  if (command === "smooth_move" && event.to !== undefined) {
    const to = Number(event.to);
    if (!Number.isFinite(to) || to < 0 || to > 180) {
      problems.push(`${label} event "to" must be 0..180.`);
    }
  }
  if (command === "set_gripper" && event.value !== undefined && !["open", "closed"].includes(String(event.value))) {
    problems.push(`${label} event value must be "open" or "closed".`);
  }
  if (event.minSeconds !== undefined && (!Number.isFinite(Number(event.minSeconds)) || Number(event.minSeconds) < 0)) {
    problems.push(`${label} event minSeconds must be a non-negative number.`);
  }
  if (event.minDurationMs !== undefined && (!Number.isFinite(Number(event.minDurationMs)) || Number(event.minDurationMs) < 0)) {
    problems.push(`${label} event minDurationMs must be a non-negative number.`);
  }
  if (event.tolerance !== undefined && (!Number.isFinite(Number(event.tolerance)) || Number(event.tolerance) <= 0)) {
    problems.push(`${label} event tolerance must be a positive number.`);
  }
  if ((command === "save_pose" || command === "go_to_pose") && event.name !== undefined
    && (typeof event.name !== "string" || !event.name.trim())) {
    problems.push(`${label} event name must be a non-empty string.`);
  }
}

export const SUPPORTED_TEST_TYPES = new Set(Object.keys(TEST_VALIDATORS));

export function detectStaticFeatures(sourceText) {
  const source = String(sourceText || "");
  const variableNames = new Set();
  const functionNames = new Set();
  const assignmentRegex = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=/gm;
  const functionRegex = /^\s*def\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(/gm;

  let match;
  while ((match = assignmentRegex.exec(source))) {
    variableNames.add(match[1]);
  }
  while ((match = functionRegex.exec(source))) {
    functionNames.add(match[1]);
  }

  return {
    usesLoop: /\b(for|while)\s+/.test(source),
    usesVariable: variableNames.size > 0,
    usesFunction: functionNames.size > 0,
    variableNames: Array.from(variableNames),
    functionNames: Array.from(functionNames),
    forbiddenSourceMatches: findForbiddenSourceMatches(source)
  };
}

export function detectBlocklyFeatures(workspace) {
  if (!workspace || typeof workspace.getAllBlocks !== "function") {
    return {
      usesLoop: false,
      usesVariable: false,
      usesFunction: false,
      variableNames: [],
      functionNames: [],
      forbiddenSourceMatches: []
    };
  }
  const blocks = workspace.getAllBlocks(false);
  return {
    usesLoop: blocks.some((block) => block.type === "repeat_times" || block.type === "repeat_forever"),
    usesVariable: blocks.some((block) => /variable/i.test(block.type)),
    usesFunction: blocks.some((block) => /procedure|function/i.test(block.type)),
    variableNames: [],
    functionNames: [],
    forbiddenSourceMatches: blocks.some((block) => block.type === "repeat_forever") ? ["runaway loop"] : []
  };
}

export function findForbiddenSourceMatches(sourceText) {
  const source = String(sourceText || "");
  return FORBIDDEN_SOURCE_PATTERNS
    .filter((item) => item.pattern.test(source))
    .map((item) => item.name);
}

export function studentFriendlyError(error) {
  const text = error && error.message ? error.message : String(error || "");
  if (/SyntaxError|parenthesis|invalid syntax/i.test(text)) {
    return "The robot did not understand one command. Check spelling, quotes, and parentheses.";
  }
  if (/NameError|not defined/i.test(text)) {
    return "One name in the program is not defined. Check variable names and command names.";
  }
  if (/timed out|timeout/i.test(text)) {
    return "The program took too long. Check for a loop that never stops.";
  }
  if (/speed/i.test(text)) {
    return "One movement speed is outside the allowed range.";
  }
  if (/angle|joint/i.test(text)) {
    return "One joint angle is outside the safe range or the joint name needs checking.";
  }
  return text || "The program could not run yet. Check the command names and try again.";
}
