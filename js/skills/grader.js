import {
  HOME_POSE,
  describeGripper,
  getPoseFromTest,
  normalizeJointName,
  toFiniteNumber
} from "./armAdapter.js";
import { validateSafety } from "./safetyValidator.js";
import { evaluateTraceCheckpoints } from "./traceCheckpoints.js";

export const PYTHON_RUNTIME_UNAVAILABLE_MESSAGE =
  "The Python checker could not run in this browser, so this challenge cannot be graded yet. Reload the page and try again.";

export function gradeAttempt(input = {}) {
  const challenge = input.challenge || {};
  const trace = Array.isArray(input.commandTrace) ? input.commandTrace : [];
  const finalState = input.finalState || { joints: { ...HOME_POSE }, gripper: "neutral", durationMs: 0 };
  const staticFeatures = input.staticFeatures || {};
  const runStats = input.runStats || {};
  const caseResults = Array.isArray(input.caseResults) ? input.caseResults : [];
  const safety = validateSafety({
    challenge,
    commandTrace: trace,
    finalState,
    sourceText: input.sourceText,
    staticFeatures,
    runStats
  });

  const testResults = [];
  for (const test of challenge.tests || []) {
    testResults.push(runTest(test, { trace, finalState, staticFeatures, runStats, safety, caseResults, sourceText: input.sourceText }));
  }

  if (safety.errors.length > 0) {
    testResults.push({
      name: "Safety",
      passed: false,
      message: safety.errors[0]
    });
  }

  const passedTests = testResults.filter((result) => result.passed).length;
  const totalTests = Math.max(1, testResults.length);
  const passed = testResults.every((result) => result.passed) && safety.passed;
  const rawScore = Math.round((passedTests / totalTests) * 100);
  const score = safety.passed ? rawScore : Math.min(rawScore, 60);
  const failed = testResults.find((result) => !result.passed);
  const feedback = buildFeedback(challenge, testResults, passed);

  return {
    passed,
    score,
    testResults,
    feedback,
    nextHint: passed ? null : firstHint(challenge, input.hintsUsed || 0),
    safetyErrors: safety.errors
  };
}

export function runTest(test, context) {
  const type = String(test.type || "");
  switch (type) {
    case "final_pose":
      return testFinalPose(test, context.finalState);
    case "joint_target":
      return testJointTarget(test, context.trace, context.finalState);
    case "joint_sequence":
      return testJointSequence(test, context.trace);
    case "gripper_state":
      return testGripperState(test, context.finalState);
    case "command_count":
      return testCommandCount(test, context.trace);
    case "must_include_command":
      return testMustIncludeCommand(test, context.trace);
    case "must_start_home":
      return testMustStartHome(context.trace);
    case "must_end_home":
      return testMustEndHome(context.finalState);
    case "max_speed":
      return testMaxSpeed(test, context.trace);
    case "max_duration":
      return testMaxDuration(test, context.runStats);
    case "safety":
      return {
        name: "Safety",
        passed: context.safety.passed,
        message: context.safety.passed ? "No safety limits were violated." : context.safety.errors[0]
      };
    case "uses_loop":
      return testStaticFeature("Loop", Boolean(context.staticFeatures.usesLoop));
    case "uses_variable":
      return testStaticFeature("Variable", Boolean(context.staticFeatures.usesVariable));
    case "uses_function":
      return testUsesFunction(test, context.staticFeatures);
    case "forbidden_command":
      return testForbiddenCommand(test, context.trace, context.staticFeatures);
    case "debug_fixed":
      return testDebugFixed(context);
    case "python_construct":
      return testPythonConstruct(test, context.staticFeatures);
    case "python_function":
      return testPythonFunction(test, context.staticFeatures);
    case "python_call":
      return testPythonCall(test, context.staticFeatures);
    case "python_function_cases":
      return testPythonFunctionCases(test, context.caseResults, context.staticFeatures);
    case "stdout_includes":
      return testStdoutIncludes(test, context.staticFeatures);
    case "trace_checkpoints":
      return evaluateTraceCheckpoints(test, context.trace);
    default:
      return {
        name: type || "Unknown test",
        passed: false,
        message: `Unsupported test type: ${type}`
      };
  }
}

function testFinalPose(test, finalState) {
  const target = getPoseFromTest(test);
  const tolerance = toFiniteNumber(test.tolerance, 8);
  const joints = finalState.joints || {};
  const misses = [];
  for (const [joint, expected] of Object.entries(target)) {
    if (Math.abs(toFiniteNumber(joints[joint], 0) - expected) > tolerance) {
      misses.push(`${joint} was ${Math.round(toFiniteNumber(joints[joint], 0))}, target ${expected}`);
    }
  }
  return {
    name: "Final pose",
    passed: misses.length === 0,
    message: misses.length === 0
      ? "The arm ended near the target pose."
      : `The final pose was close, but ${misses[0]}.`
  };
}

function testJointTarget(test, trace, finalState) {
  const joint = normalizeJointName(test.joint);
  const target = toFiniteNumber(test.angle ?? test.target, 90);
  const tolerance = toFiniteNumber(test.tolerance, 8);
  const finalAngle = finalState.joints ? finalState.joints[joint] : undefined;
  const matchedTrace = trace.some((command) => commandTouchesTarget(command, joint, target, tolerance));
  const passed = matchedTrace || Math.abs(toFiniteNumber(finalAngle, 0) - target) <= tolerance;
  return {
    name: `${labelJoint(joint)} target`,
    passed,
    message: passed
      ? `The ${labelJoint(joint)} moved to the target.`
      : `Move ${labelJoint(joint)} near ${target} degrees.`
  };
}

function testJointSequence(test, trace) {
  const joint = normalizeJointName(test.joint);
  const targets = Array.isArray(test.targets) ? test.targets : [];
  const tolerance = toFiniteNumber(test.tolerance, 10);
  let cursor = 0;
  for (const command of trace) {
    if (cursor >= targets.length) {
      break;
    }
    if (commandTouchesTarget(command, joint, Number(targets[cursor]), tolerance)) {
      cursor += 1;
    }
  }
  const passed = cursor >= targets.length;
  return {
    name: `${labelJoint(joint)} sequence`,
    passed,
    message: passed
      ? `The ${labelJoint(joint)} commands ran in the expected order.`
      : `The ${labelJoint(joint)} sequence needs ${targets.join(", ")} in order.`
  };
}

function testGripperState(test, finalState) {
  const expected = String(test.state || test.value || "open").toLowerCase();
  const actual = String(finalState.gripper || describeGripper(finalState.joints && finalState.joints.gripper)).toLowerCase();
  const passed = actual === expected || (expected === "close" && actual === "closed");
  return {
    name: "Gripper state",
    passed,
    message: passed ? `The gripper ended ${expected}.` : `The gripper should end ${expected}.`
  };
}

function testCommandCount(test, trace) {
  const max = toFiniteNumber(test.max ?? test.value, Number.POSITIVE_INFINITY);
  const min = toFiniteNumber(test.min, 0);
  const passed = trace.length <= max && trace.length >= min;
  return {
    name: "Command count",
    passed,
    message: passed
      ? `The program used ${trace.length} commands.`
      : `Use between ${min} and ${max} commands.`
  };
}

function testMustIncludeCommand(test, trace) {
  const expected = normalizeCommandName(test.command);
  const passed = trace.some((command) => normalizeCommandName(command.type) === expected);
  return {
    name: `Includes ${expected}`,
    passed,
    message: passed ? `The program included ${expected}.` : `Try adding ${expected}.`
  };
}

function testMustStartHome(trace) {
  const passed = trace.length > 0 && trace[0].type === "home";
  return {
    name: "Start home",
    passed,
    message: passed ? "Great. Your arm started at home." : "Start with arm.home() or the Home Position block."
  };
}

function testMustEndHome(finalState) {
  return testFinalPose({ pose: "home", tolerance: 8 }, finalState);
}

function testMaxSpeed(test, trace) {
  const max = toFiniteNumber(test.value ?? test.max, 70);
  const fast = trace.find((command) => Number(command.speed) > max);
  return {
    name: "Speed limit",
    passed: !fast,
    message: fast ? `Speed was too high. Keep speed at ${max} or below.` : `All speeds were ${max} or below.`
  };
}

function testMaxDuration(test, runStats) {
  const max = toFiniteNumber(test.value ?? test.maxDurationMs, 30000);
  const duration = toFiniteNumber(runStats.durationMs, 0);
  return {
    name: "Duration limit",
    passed: duration <= max,
    message: duration <= max ? "The program stayed within the time limit." : "The program took too long."
  };
}

function testStaticFeature(name, passed) {
  return {
    name: `Uses ${name.toLowerCase()}`,
    passed,
    message: passed ? `The code used a ${name.toLowerCase()}.` : `Use a ${name.toLowerCase()} for this challenge.`
  };
}

function testUsesFunction(test, staticFeatures) {
  const expected = test.name;
  const names = staticFeatures.functionNames || [];
  const passed = expected ? names.includes(expected) : Boolean(staticFeatures.usesFunction);
  return {
    name: "Uses function",
    passed,
    message: passed ? "The code defined the needed function." : `Define ${expected || "a function"} before calling it.`
  };
}

function testForbiddenCommand(test, trace, staticFeatures) {
  const forbidden = String(test.command || "").toLowerCase();
  const traceHit = trace.some((command) => String(command.command || command.type || "").toLowerCase() === forbidden);
  const sourceHit = (staticFeatures.forbiddenSourceMatches || []).some((item) => item.toLowerCase().includes(forbidden));
  const passed = !traceHit && !sourceHit;
  return {
    name: "No forbidden command",
    passed,
    message: passed ? "No forbidden command was used." : `Remove the forbidden ${forbidden || "unsafe"} command.`
  };
}

function pythonEvidence(staticFeatures) {
  const ast = staticFeatures && staticFeatures.ast;
  if (!ast) {
    return { ast: null, failure: PYTHON_RUNTIME_UNAVAILABLE_MESSAGE };
  }
  if (ast.ok === false) {
    return { ast: null, failure: "The program has a syntax problem, so its structure cannot be checked yet." };
  }
  return { ast, failure: null };
}

const CONSTRUCT_LABELS = {
  for: "a for loop",
  while: "a while loop",
  nested_loop: "a loop inside another loop",
  if: "an if statement",
  if_expression: "an if expression",
  list: "a list",
  dict: "a dictionary",
  return: "a return statement"
};

function testPythonConstruct(test, staticFeatures) {
  const name = `Uses ${CONSTRUCT_LABELS[test.construct] || test.construct}`;
  const { ast, failure } = pythonEvidence(staticFeatures);
  if (failure) {
    return { name, passed: false, message: failure };
  }
  const min = Math.max(1, toFiniteNumber(test.min, 1));
  const count = toFiniteNumber(ast.constructs && ast.constructs[test.construct], 0);
  const passed = count >= min;
  return {
    name,
    passed,
    message: passed
      ? `The code uses ${CONSTRUCT_LABELS[test.construct] || test.construct}.`
      : min > 1
        ? `Use ${CONSTRUCT_LABELS[test.construct] || test.construct} at least ${min} times.`
        : `Use ${CONSTRUCT_LABELS[test.construct] || test.construct} in your program.`
  };
}

function testPythonFunction(test, staticFeatures) {
  const name = `Function ${test.name}`;
  const { ast, failure } = pythonEvidence(staticFeatures);
  if (failure) {
    return { name, passed: false, message: failure };
  }
  const record = ast.functions && ast.functions[test.name];
  if (!record) {
    return { name, passed: false, message: `Define a function named ${test.name}.` };
  }
  const minParameters = toFiniteNumber(test.minParameters, 0);
  if (toFiniteNumber(record.parameters, 0) < minParameters) {
    return {
      name,
      passed: false,
      message: `${test.name} should accept at least ${minParameters} parameter${minParameters === 1 ? "" : "s"}.`
    };
  }
  const minDefaults = toFiniteNumber(test.minDefaultParameters, 0);
  if (toFiniteNumber(record.defaultParameters, 0) < minDefaults) {
    return {
      name,
      passed: false,
      message: `${test.name} should give at least ${minDefaults} parameter${minDefaults === 1 ? "" : "s"} a default value.`
    };
  }
  if (test.requiresReturn && !record.hasReturnValue) {
    return { name, passed: false, message: `${test.name} should return a value.` };
  }
  for (const wanted of Array.isArray(test.bodyCalls) ? test.bodyCalls : []) {
    if (!(record.bodyCalls || []).includes(wanted)) {
      return { name, passed: false, message: `${test.name} should call ${wanted} inside its body.` };
    }
  }
  return { name, passed: true, message: `${test.name} is defined the way this mission needs.` };
}

function testPythonCall(test, staticFeatures) {
  const name = `Calls ${test.name}`;
  const { ast, failure } = pythonEvidence(staticFeatures);
  if (failure) {
    return { name, passed: false, message: failure };
  }
  const within = String(test.within || "");
  const calls = (ast.calls || []).filter((call) => {
    if (call.name !== test.name) {
      return false;
    }
    if (within === "loop" && !call.inLoop) {
      return false;
    }
    if (within.startsWith("function:") && call.scope !== within.slice("function:".length)) {
      return false;
    }
    return true;
  });
  const minCalls = Math.max(1, toFiniteNumber(test.minCalls, 1));
  const placeText = within === "loop"
    ? " inside a loop"
    : within.startsWith("function:")
      ? ` inside ${within.slice("function:".length)}()`
      : "";
  if (calls.length < minCalls) {
    return {
      name,
      passed: false,
      message: minCalls > 1
        ? `Call ${test.name}${placeText} at least ${minCalls} times.`
        : `Call ${test.name}${placeText}.`
    };
  }
  for (const argumentName of Array.isArray(test.argumentNames) ? test.argumentNames : []) {
    const used = calls.some((call) => (call.argumentNames || []).includes(argumentName));
    if (!used) {
      return {
        name,
        passed: false,
        message: `Pass the value named ${argumentName} into ${test.name}${placeText}.`
      };
    }
  }
  return { name, passed: true, message: `${test.name} is called${placeText} the way this mission needs.` };
}

function testPythonFunctionCases(test, caseResults, staticFeatures) {
  const name = `${test.name} results`;
  const { failure } = pythonEvidence(staticFeatures);
  if (failure) {
    return { name, passed: false, message: failure };
  }
  const cases = Array.isArray(test.cases) ? test.cases : [];
  const relevant = (caseResults || []).filter((entry) => entry.name === test.name);
  if (relevant.length < cases.length) {
    return { name, passed: false, message: PYTHON_RUNTIME_UNAVAILABLE_MESSAGE };
  }
  const tolerance = toFiniteNumber(test.tolerance, 0);
  for (let index = 0; index < cases.length; index += 1) {
    const expected = cases[index].expected;
    const entry = relevant.find((item) => item.index === index);
    const callText = describeCall(test.name, cases[index]);
    if (!entry) {
      return { name, passed: false, message: PYTHON_RUNTIME_UNAVAILABLE_MESSAGE };
    }
    if (!entry.ok) {
      return {
        name,
        passed: false,
        message: `${callText} did not run: ${entry.error || "check the function body"}.`
      };
    }
    if (entry.sideEffects && !test.allowCommands) {
      return {
        name,
        passed: false,
        message: `${test.name} should calculate and return an answer without moving the robot.`
      };
    }
    if (!valuesMatch(entry.value, expected, tolerance)) {
      return {
        name,
        passed: false,
        message: `${callText} should return ${JSON.stringify(expected)}, but returned ${JSON.stringify(entry.value)}.`
      };
    }
  }
  return { name, passed: true, message: `${test.name} returned the right answers for every test input.` };
}

function describeCall(functionName, caseSpec) {
  const parts = (Array.isArray(caseSpec.args) ? caseSpec.args : []).map((value) => JSON.stringify(value));
  for (const [key, value] of Object.entries(caseSpec.kwargs || {})) {
    parts.push(`${key}=${JSON.stringify(value)}`);
  }
  return `${functionName}(${parts.join(", ")})`;
}

function valuesMatch(actual, expected, tolerance) {
  if (typeof expected === "number" && typeof actual === "number") {
    return Math.abs(actual - expected) <= Math.max(0, tolerance);
  }
  if (Array.isArray(expected)) {
    return Array.isArray(actual)
      && actual.length === expected.length
      && expected.every((item, index) => valuesMatch(actual[index], item, tolerance));
  }
  if (expected && typeof expected === "object") {
    if (!actual || typeof actual !== "object" || Array.isArray(actual)) {
      return false;
    }
    const expectedKeys = Object.keys(expected);
    const actualKeys = Object.keys(actual);
    return expectedKeys.length === actualKeys.length
      && expectedKeys.every((key) => valuesMatch(actual[key], expected[key], tolerance));
  }
  return actual === expected;
}

function testStdoutIncludes(test, staticFeatures) {
  const wanted = String(test.text || "");
  const stdout = String(staticFeatures.stdout || "");
  const passed = wanted.length > 0 && stdout.includes(wanted);
  return {
    name: "Printed report",
    passed,
    message: passed
      ? "The program printed the required report."
      : `Print a line that includes "${wanted}".`
  };
}

function testDebugFixed(context) {
  const hasRuntimeError = Boolean(context.runStats && context.runStats.errors && context.runStats.errors.length > 0);
  const hasForbidden = Boolean(context.staticFeatures && context.staticFeatures.forbiddenSourceMatches && context.staticFeatures.forbiddenSourceMatches.length > 0);
  return {
    name: "Debug fix",
    passed: !hasRuntimeError && !hasForbidden,
    message: !hasRuntimeError && !hasForbidden
      ? "The broken starter issue is fixed."
      : "Fix the starter bug, then run again."
  };
}

function commandTouchesTarget(command, joint, target, tolerance) {
  if (!command || !joint) {
    return false;
  }
  if (command.type === "move_joint" && command.joint === joint) {
    return Math.abs(toFiniteNumber(command.angle, 0) - target) <= tolerance;
  }
  if (command.type === "smooth_move" && command.joint === joint) {
    return Math.abs(toFiniteNumber(command.to, 0) - target) <= tolerance;
  }
  return false;
}

function normalizeCommandName(command) {
  const text = String(command || "").trim();
  if (text === "delay") return "wait";
  if (text === "home_position") return "home";
  if (text === "open_gripper" || text === "gripper_open") return "set_gripper";
  if (text === "close_gripper" || text === "gripper_close") return "set_gripper";
  return text;
}

function labelJoint(joint) {
  return String(joint || "joint").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
}

function buildFeedback(challenge, testResults, passed) {
  if (passed) {
    return [challenge.successMessage || "Good work. The challenge is complete."];
  }
  const failed = testResults.filter((result) => !result.passed).slice(0, 3);
  return failed.length > 0 ? failed.map((result) => result.message) : ["Try one small change and check again."];
}

function firstHint(challenge, hintsUsed) {
  const hints = Array.isArray(challenge.hints) ? challenge.hints : [];
  if (hints.length === 0) {
    return null;
  }
  return hints[Math.min(hints.length - 1, Math.max(0, hintsUsed))];
}
