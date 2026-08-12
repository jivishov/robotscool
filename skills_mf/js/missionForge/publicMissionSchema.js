const LOOKUP = /^[A-Za-z0-9_-]{6,96}$/;
const ALLOWED_ARCHETYPES = new Set(["pickup_delivery", "inspection_patrol", "fragile_cargo"]);
const ALLOWED_DIFFICULTIES = new Set(["beginner", "intermediate", "advanced"]);
const ALLOWED_MODES = new Set(["python", "debug", "mission"]);
const ALLOWED_TESTS = new Set(["python_construct", "python_function", "python_call", "stdout_includes", "trace_checkpoints"]);
const ALLOWED_APIS = new Set(["home", "move_joint", "set_gripper", "wait", "smooth_move", "print"]);
const ALLOWED_CONCEPTS = new Set(["for_loop", "finite_while_loop", "list_iteration", "function_definition", "function_call", "default_parameter", "named_pose", "robot_state", "smooth_move", "wait", "printed_report"]);
const ALLOWED_STATUSES = new Set(["passed", "failed", "not_applicable"]);
const ALLOWED_COMMANDS = new Set(["home", "set_gripper", "wait", "smooth_move"]);
const ALLOWED_ROBOT_MODELS = new Set(["robotscool-arm-v1", "so101_follower", "lekiwi_sim"]);
const POSE_JOINTS = ["base", "shoulder", "elbow", "wristRoll", "wristPitch", "gripper"];
const REQUIRED_CONSTRAINTS = Object.freeze({
  allowRealRobot: false,
  maxCommands: 120,
  maxSpeed: 60,
  maxDurationMs: 120000,
  mustStartHome: true,
  mustEndHome: true,
  jointLimits: Object.freeze({
    base: [20, 130],
    shoulder: [15, 165],
    elbow: [0, 180],
    wristPitch: [0, 180],
    wristRoll: [0, 180],
    gripper: [25, 130]
  })
});
const JOINT_LIMITS = [[20, 130], [15, 165], [0, 180], [0, 180], [0, 180], [25, 130]];
const CURATED_POSES = new Map([
  ["forge_home", { label: "Home", role: "home", angles: [90, 90, 90, 90, 90, 90] }],
  ["pickup_left", { label: "Pickup Bay Alpha", role: "pickup", angles: [68, 112, 118, 78, 92, 50] }],
  ["pickup_right", { label: "Pickup Bay Beta", role: "pickup", angles: [112, 108, 116, 82, 88, 50] }],
  ["transit_center", { label: "Safe Transit", role: "transit", angles: [90, 82, 104, 90, 90, 120] }],
  ["delivery_left", { label: "Delivery Dock Alpha", role: "delivery", angles: [62, 76, 96, 106, 94, 120] }],
  ["delivery_right", { label: "Delivery Dock Beta", role: "delivery", angles: [118, 78, 98, 104, 86, 120] }],
  ["inspection_left", { label: "Inspection Station Alpha", role: "inspection", angles: [58, 94, 86, 105, 95, 90] }],
  ["inspection_center", { label: "Inspection Station Beta", role: "inspection", angles: [90, 86, 80, 110, 90, 90] }],
  ["inspection_right", { label: "Inspection Station Gamma", role: "inspection", angles: [122, 94, 86, 105, 85, 90] }],
  ["fragile_source", { label: "Fragile Cargo Source", role: "fragile_source", angles: [72, 108, 112, 84, 92, 50] }],
  ["fragile_destination", { label: "Fragile Cargo Destination", role: "fragile_destination", angles: [110, 82, 92, 102, 88, 120] }]
]);

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function requiredString(value, name, min = 1, max = 1000) {
  if (typeof value !== "string" || value.length < min || value.length > max) throw new Error(`Mission field ${name} is invalid.`);
  return value;
}

function safeText(value, name, max = 1000) {
  const text = requiredString(value, name, 1, max);
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text)) throw new Error(`Mission field ${name} contains control characters.`);
  return text;
}

function safeAngles(value, name) {
  if (!Array.isArray(value.angles) || value.angles.length !== 6 || value.angles.some((angle) => !Number.isFinite(angle) || angle < 0 || angle > 180)) {
    throw new Error(`Mission pose ${name} has invalid joint values.`);
  }
  value.angles.forEach((angle, index) => {
    const limits = JOINT_LIMITS[index];
    if (!limits || angle < limits[0] || angle > limits[1]) throw new Error(`Mission pose ${name} exceeds conservative joint limits.`);
  });
  return value.angles.slice(0, 6).map(Number);
}

function safePose(value, name) {
  if (!isObject(value)) throw new Error(`Mission pose ${name} is invalid.`);
  const id = requiredString(value.id, `${name}.id`, 2, 80);
  const expected = CURATED_POSES.get(id);
  if (!expected) throw new Error(`Mission pose ${name} is not in the curated library.`);
  const label = safeText(value.label, `${name}.label`, 120);
  const role = safeText(value.role, `${name}.role`, 120);
  const angles = safeAngles(value, name);
  if (label !== expected.label || role !== expected.role || angles.some((angle, index) => angle !== expected.angles[index])) {
    throw new Error(`Mission pose ${name} does not match the curated definition.`);
  }
  return { id, label, role, angles };
}

function optionalNumber(value, min, max, name) {
  if (value === undefined) return undefined;
  if (!Number.isFinite(value) || value < min || value > max) throw new Error(`Mission field ${name} is invalid.`);
  return Number(value);
}

function optionalInteger(value, min, max, name) {
  const number = optionalNumber(value, min, max, name);
  if (number !== undefined && !Number.isInteger(number)) throw new Error(`Mission field ${name} must be an integer.`);
  return number;
}

function requiredInteger(value, min, max, name) {
  const number = optionalInteger(value, min, max, name);
  if (number === undefined) throw new Error(`Mission field ${name} is required.`);
  return number;
}

function strictEnumArray(value, allowed, name, min, max) {
  if (!Array.isArray(value) || value.length < min || value.length > max || value.some((item) => typeof item !== "string" || !allowed.has(item))) {
    throw new Error(`Mission field ${name} is invalid.`);
  }
  if (new Set(value).size !== value.length) throw new Error(`Mission field ${name} contains duplicates.`);
  return value.slice();
}

function safePoseMap(value, name) {
  if (!isObject(value)) throw new Error(`Mission field ${name} must be a joint map.`);
  const result = {};
  for (const [joint, angle] of Object.entries(value)) {
    if (!POSE_JOINTS.includes(joint) || !Number.isFinite(angle) || angle < 0 || angle > 180) {
      throw new Error(`Mission field ${name}.${joint} is invalid.`);
    }
    result[joint] = Number(angle);
  }
  if (!Object.keys(result).length) throw new Error(`Mission field ${name} must include at least one joint.`);
  return result;
}

function safeCheckpointEvent(value, name) {
  if (!isObject(value) || !ALLOWED_COMMANDS.has(value.command)) throw new Error(`Mission field ${name} is invalid.`);
  if (value.command === "home") return { command: "home" };
  if (value.command === "set_gripper") {
    if (value.value !== "open" && value.value !== "closed") throw new Error(`Mission field ${name}.value is invalid.`);
    return { command: "set_gripper", value: value.value };
  }
  if (value.command === "wait") {
    const minSeconds = optionalNumber(value.minSeconds, 0, 30, `${name}.minSeconds`);
    if (minSeconds === undefined) throw new Error(`Mission field ${name}.minSeconds is required.`);
    return { command: "wait", minSeconds };
  }
  const minDurationMs = optionalInteger(value.minDurationMs, 200, 10000, `${name}.minDurationMs`);
  if (minDurationMs === undefined) throw new Error(`Mission field ${name}.minDurationMs is required.`);
  return { command: "smooth_move", minDurationMs };
}

function safeCheckpoint(value, testId, index) {
  if (!isObject(value)) throw new Error(`Mission checkpoint ${testId}.${index + 1} is invalid.`);
  const checkpoint = {
    id: requiredString(value.id, `${testId}.checkpoint.id`, 1, 120),
    poseId: requiredString(value.poseId, `${testId}.checkpoint.poseId`, 1, 80),
    event: safeCheckpointEvent(value.event, `${testId}.checkpoint.event`),
    pose: safePoseMap(value.pose, `${testId}.checkpoint.pose`)
  };
  if (value.label !== undefined) checkpoint.label = safeText(value.label, `${testId}.checkpoint.label`, 180);
  const tolerance = optionalNumber(value.tolerance, 0.1, 20, `${testId}.checkpoint.tolerance`);
  if (tolerance !== undefined) checkpoint.tolerance = tolerance;
  return checkpoint;
}

function safeTest(test, index) {
  if (!isObject(test) || typeof test.id !== "string" || !ALLOWED_TESTS.has(test.type)) {
    throw new Error(`Mission grader test ${index + 1} is unsupported.`);
  }
  const base = {
    id: requiredString(test.id, `tests.${index}.id`, 1, 120),
    type: test.type,
    label: safeText(test.label, `tests.${index}.label`, 180),
    failureMessage: safeText(test.failureMessage, `tests.${index}.failureMessage`, 300)
  };
  if (test.type === "python_construct") {
    if (!["for", "while", "list"].includes(test.construct)) throw new Error(`Mission construct test ${test.id} is invalid.`);
    const result = { ...base, construct: test.construct };
    const min = optionalInteger(test.min, 1, 20, `${test.id}.min`);
    if (min !== undefined) result.min = min;
    return result;
  }
  if (test.type === "python_function") {
    const result = { ...base, name: requiredString(test.name, `${test.id}.name`, 1, 120) };
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(result.name)) throw new Error(`Mission function test ${test.id} has an invalid name.`);
    const minParameters = optionalInteger(test.minParameters, 0, 12, `${test.id}.minParameters`);
    if (minParameters !== undefined) result.minParameters = minParameters;
    const minDefaultParameters = optionalInteger(test.minDefaultParameters, 0, 12, `${test.id}.minDefaultParameters`);
    if (minDefaultParameters !== undefined) result.minDefaultParameters = minDefaultParameters;
    return result;
  }
  if (test.type === "python_call") {
    const result = { ...base, name: requiredString(test.name, `${test.id}.name`, 1, 120) };
    if (!/^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/.test(result.name)) throw new Error(`Mission call test ${test.id} has an invalid name.`);
    const minCalls = optionalInteger(test.minCalls, 1, 40, `${test.id}.minCalls`);
    if (minCalls !== undefined) result.minCalls = minCalls;
    if (test.within !== undefined) {
      const within = requiredString(test.within, `${test.id}.within`, 1, 140);
      if (within !== "loop" && !/^function:[A-Za-z_][A-Za-z0-9_]*$/.test(within)) throw new Error(`Mission call test ${test.id} has an invalid scope.`);
      result.within = within;
    }
    return result;
  }
  if (test.type === "stdout_includes") {
    return { ...base, text: safeText(test.text, `${test.id}.text`, 180) };
  }
  if (test.ordered !== true || !Array.isArray(test.checkpoints) || !test.checkpoints.length || test.checkpoints.length > 20) {
    throw new Error(`Mission checkpoint test ${test.id} is invalid.`);
  }
  return { ...base, ordered: true, checkpoints: test.checkpoints.map((item, checkpointIndex) => safeCheckpoint(item, test.id, checkpointIndex)) };
}

function safeConstraints(value) {
  if (!isObject(value) || value.allowRealRobot !== false || value.maxCommands !== 120 || value.maxSpeed !== 60
    || value.maxDurationMs !== 120000 || value.mustStartHome !== true || value.mustEndHome !== true
    || !isObject(value.jointLimits)) {
    throw new Error("Mission safety constraints do not match the Hackathon runtime contract.");
  }
  const jointLimits = {};
  for (const joint of POSE_JOINTS) {
    const bounds = value.jointLimits[joint];
    const expected = REQUIRED_CONSTRAINTS.jointLimits[joint];
    if (!Array.isArray(bounds) || bounds.length !== 2 || bounds[0] !== expected[0] || bounds[1] !== expected[1]) {
      throw new Error(`Mission joint limit ${joint} does not match the Hackathon runtime contract.`);
    }
    jointLimits[joint] = bounds.slice();
  }
  return Object.freeze({
    allowRealRobot: false,
    maxCommands: 120,
    maxSpeed: 60,
    maxDurationMs: 120000,
    mustStartHome: true,
    mustEndHome: true,
    jointLimits: Object.freeze(jointLimits)
  });
}

function safePassport(value) {
  if (!isObject(value) || value.overallStatus !== "verified" || !Array.isArray(value.checks) || value.checks.length < 8 || value.checks.length > 20) {
    throw new Error("Mission passport summary is invalid.");
  }
  const checks = value.checks.slice(0, 20).map((item, index) => {
    if (!isObject(item) || !ALLOWED_STATUSES.has(item.status) || item.status !== "passed") throw new Error(`Mission passport check ${index + 1} is invalid.`);
    return {
      id: requiredString(item.id, `passport.checks.${index}.id`, 1, 120),
      label: safeText(item.label, `passport.checks.${index}.label`, 180),
      status: item.status,
      summary: safeText(item.summary, `passport.checks.${index}.summary`, 400),
      ...(typeof item.evidenceCode === "string" ? { evidenceCode: requiredString(item.evidenceCode, `passport.checks.${index}.evidenceCode`, 1, 120) } : {})
    };
  });
  if (new Set(checks.map((item) => item.id)).size !== checks.length) throw new Error("Mission passport checks contain duplicate IDs.");
  return { overallStatus: "verified", checks };
}

export function validatePublicMissionDto(raw) {
  if (!isObject(raw)) throw new Error("Mission response is not an object.");
  if (raw.schemaVersion !== "mission-forge.public.v1" || raw.source !== "mission-forge") {
    throw new Error("Mission response uses an unsupported schema.");
  }
  if (!LOOKUP.test(raw.missionId) || !LOOKUP.test(raw.shortCode)) throw new Error("Mission ID or share code is invalid.");
  if (!ALLOWED_ARCHETYPES.has(raw.archetype) || !ALLOWED_DIFFICULTIES.has(raw.difficulty)) throw new Error("Mission archetype or difficulty is invalid.");
  const revision = requiredInteger(raw.revision, 1, 1000000, "revision");
  const estimatedMinutes = requiredInteger(raw.estimatedMinutes, 5, 30, "estimatedMinutes");
  const concepts = strictEnumArray(raw.concepts, ALLOWED_CONCEPTS, "concepts", 1, 5);
  if (raw.solutionRevealAllowed !== false) throw new Error("Forged missions must disable solution reveal.");
  if (!isObject(raw.challenge) || raw.challenge.source !== "mission-forge" || raw.challenge.solutionRevealAllowed !== false) {
    throw new Error("Mission challenge boundary is invalid.");
  }
  if (raw.challenge.unitId !== "mission-forge" || raw.challenge.schemaVersion !== "mission-forge.challenge.v1") {
    throw new Error("Mission challenge schema or namespace is invalid.");
  }
  if (
    "solution" in raw.challenge ||
    "referenceSolution" in raw.challenge ||
    "nearMissSolution" in raw.challenge ||
    "referenceSolution" in raw ||
    "nearMissSolution" in raw ||
    "privateArtifacts" in raw
  ) {
    throw new Error("Mission response contains a private solution artifact.");
  }
  if (!ALLOWED_MODES.has(raw.challenge.mode)) throw new Error("Mission editor mode is unsupported.");
  if (raw.challenge.id !== `forge_${raw.missionId}`) throw new Error("Mission challenge ID is outside the forged namespace.");
  const challengeRevision = requiredInteger(raw.challenge.revision, 1, 1000000, "challenge.revision");
  const challengeMinutes = requiredInteger(raw.challenge.estimatedMinutes, 5, 30, "challenge.estimatedMinutes");
  const challengeDifficulty = requiredInteger(raw.challenge.difficulty, 1, 3, "challenge.difficulty");
  const expectedDifficulty = raw.difficulty === "beginner" ? 1 : raw.difficulty === "intermediate" ? 2 : 3;
  if (challengeRevision !== revision || challengeMinutes !== estimatedMinutes || challengeDifficulty !== expectedDifficulty) {
    throw new Error("Mission summary and challenge metadata do not match.");
  }
  const allowedApi = strictEnumArray(raw.challenge.allowedApi, ALLOWED_APIS, "challenge.allowedApi", 1, 6);
  const publicAllowedApis = strictEnumArray(raw.allowedApis, ALLOWED_APIS, "allowedApis", 1, 6);
  if (allowedApi.length !== publicAllowedApis.length || allowedApi.some((api, index) => api !== publicAllowedApis[index])) {
    throw new Error("Mission API declarations do not match.");
  }
  const constraints = safeConstraints(raw.challenge.constraints);
  const challengeSkills = strictEnumArray(raw.challenge.skills, ALLOWED_CONCEPTS, "challenge.skills", 1, 5);
  if (challengeSkills.length !== concepts.length || challengeSkills.some((concept, index) => concept !== concepts[index])) {
    throw new Error("Mission concept declarations do not match.");
  }
  const tests = Array.isArray(raw.challenge.tests) ? raw.challenge.tests.map(safeTest) : [];
  if (!tests.length) throw new Error("Mission has no grader checks.");
  if (new Set(tests.map((test) => test.id)).size !== tests.length) throw new Error("Mission grader checks contain duplicate IDs.");
  if (!isObject(raw.safeSimulator)) throw new Error("Mission simulator configuration is invalid.");
  if (!ALLOWED_ROBOT_MODELS.has(raw.safeSimulator.robotModelId) || raw.safeSimulator.homePoseId !== "forge_home") {
    throw new Error("Mission simulator model or Home pose is unsupported.");
  }
  const namedPoses = Array.isArray(raw.safeSimulator.namedPoses)
    ? raw.safeSimulator.namedPoses.map((pose, index) => safePose(pose, String(index)))
    : [];
  if (!namedPoses.length) throw new Error("Mission has no approved simulator poses.");
  if (new Set(namedPoses.map((pose) => pose.id)).size !== namedPoses.length) throw new Error("Mission simulator poses contain duplicates.");
  if (!namedPoses.some((pose) => pose.id === "forge_home")) throw new Error("Mission is missing the approved Home pose.");
  const challengePoses = Array.isArray(raw.challenge.namedPoses)
    ? raw.challenge.namedPoses.map((pose, index) => safePose(pose, `challenge.${index}`))
    : [];
  if (challengePoses.length !== namedPoses.length || challengePoses.some((pose, index) => {
    const safePoseItem = namedPoses[index];
    return !safePoseItem
      || pose.id !== safePoseItem.id
      || pose.label !== safePoseItem.label
      || pose.role !== safePoseItem.role
      || pose.angles.some((angle, jointIndex) => angle !== safePoseItem.angles[jointIndex]);
  })) {
    throw new Error("Mission simulator pose declarations do not match.");
  }
  const selectedPoses = new Map(namedPoses.map((pose) => [pose.id, pose]));
  for (const test of tests) {
    if (test.type !== "trace_checkpoints") continue;
    for (const checkpoint of test.checkpoints) {
      if (!checkpoint.poseId || !checkpoint.pose) throw new Error(`Mission checkpoint ${checkpoint.id} must reference an approved pose.`);
      const selected = selectedPoses.get(checkpoint.poseId);
      const matches = selected && Object.entries(checkpoint.pose).every(([joint, angle]) => {
        const index = POSE_JOINTS.indexOf(joint);
        return index >= 0 && selected.angles[index] === angle;
      });
      if (!matches) {
        throw new Error(`Mission checkpoint ${checkpoint.id} does not match its approved pose.`);
      }
    }
  }

  const title = safeText(raw.title, "title", 120);
  const learningObjective = safeText(raw.learningObjective, "learningObjective", 300);
  const challengeTitle = safeText(raw.challenge.title, "challenge.title", 120);
  const challengeLearningGoal = safeText(raw.challenge.learningGoal, "challenge.learningGoal", 300);
  if (challengeTitle !== title || challengeLearningGoal !== learningObjective) {
    throw new Error("Mission summary and learner-facing challenge text do not match.");
  }
  if (!isObject(raw.challenge.starter) || raw.challenge.starter.blocksXml !== "") {
    throw new Error("Forged missions require a Python-only starter payload.");
  }
  if (!Array.isArray(raw.challenge.hints) || raw.challenge.hints.length > 4 || raw.challenge.hints.some((item) => typeof item !== "string")) {
    throw new Error("Mission hints are invalid.");
  }
  const hints = raw.challenge.hints.map((item, index) => safeText(item, `challenge.hints.${index}`, 320));

  return Object.freeze({
    schemaVersion: raw.schemaVersion,
    source: "mission-forge",
    missionId: raw.missionId,
    shortCode: raw.shortCode,
    revision,
    title,
    studentStory: safeText(raw.studentStory, "studentStory", 1200),
    learningObjective,
    estimatedMinutes,
    difficulty: raw.difficulty,
    archetype: raw.archetype,
    theme: safeText(raw.theme, "theme", 80),
    concepts,
    allowedApis: allowedApi.slice(),
    safeSimulator: Object.freeze({
      robotModelId: safeText(raw.safeSimulator.robotModelId, "robotModelId", 80),
      homePoseId: safeText(raw.safeSimulator.homePoseId, "homePoseId", 80),
      namedPoses
    }),
    challenge: Object.freeze({
      id: requiredString(raw.challenge.id, "challenge.id", 6, 120),
      revision: challengeRevision,
      unitId: "mission-forge",
      title: challengeTitle,
      prompt: safeText(raw.challenge.prompt, "challenge.prompt", 1600),
      learningGoal: challengeLearningGoal,
      estimatedMinutes: challengeMinutes,
      difficulty: challengeDifficulty,
      mode: raw.challenge.mode,
      allowedApi: allowedApi.slice(),
      constraints,
      skills: challengeSkills,
      starter: Object.freeze({
        python: requiredString(raw.challenge.starter?.python, "challenge.starter.python", 1, 40000),
        blocksXml: ""
      }),
      hints,
      tests,
      successMessage: safeText(raw.challenge.successMessage, "challenge.successMessage", 300),
      solutionRevealAllowed: false,
      source: "mission-forge",
      schemaVersion: safeText(raw.challenge.schemaVersion, "challenge.schemaVersion", 80),
      namedPoses
    }),
    passportSummary: safePassport(raw.passportSummary),
    solutionRevealAllowed: false
  });
}

export function validMissionLookup(value) {
  return typeof value === "string" && LOOKUP.test(value);
}
