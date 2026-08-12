import { commandsToPython, normalizeCommands } from "./armAdapter.js";
import { PYTHON_RUNTIME_UNAVAILABLE_MESSAGE, gradeAttempt } from "./grader.js";
import { detectBlocklyFeatures, detectStaticFeatures, studentFriendlyError } from "./validators.js";

const PYTHON_TIMEOUT_MS = 8500;
// A fresh worker has to download and boot Pyodide before it can answer, which
// can take far longer than a normal run (slow machines/networks exceed 8.5s
// even with a warm HTTP cache). Aborting would throw that work away and force
// the next run to start over, so first runs get the generous budget.
const PYTHON_FIRST_RUN_TIMEOUT_MS = 90000;

function runtimeUnavailableResult() {
  return {
    ok: false,
    unavailable: true,
    commands: [],
    angles: [],
    stdout: "",
    stderr: "",
    error: PYTHON_RUNTIME_UNAVAILABLE_MESSAGE,
    traceback: "",
    ast: null,
    caseResults: []
  };
}

export class SkillsPythonRunner {
  constructor(workerUrl = new URL("../python-worker.js", import.meta.url)) {
    this.workerUrl = workerUrl;
    this.worker = null;
    this.pending = null;
    this.requestId = 0;
    this.ready = false;
    this.initialized = false;
    this.warmupPromise = null;
  }

  /* Boot Pyodide in the background so the student's first graded check does
     not pay the runtime download. Safe to call any time; runs at most once
     per fresh worker and never rejects. */
  warmUp() {
    if (this.warmupPromise || this.pending || this.initialized) {
      return this.warmupPromise;
    }
    this.warmupPromise = this.run("arm.home()\n", { isWarmup: true })
      .catch(() => {})
      .finally(() => {
        this.warmupPromise = null;
      });
    return this.warmupPromise;
  }

  ensureWorker() {
    if (this.worker || typeof Worker === "undefined") {
      return;
    }
    this.worker = new Worker(this.workerUrl);
    this.worker.addEventListener("message", (event) => this.handleMessage(event));
    this.worker.addEventListener("error", () => {
      if (this.pending) {
        this.finish({
          id: this.pending.id,
          ...runtimeUnavailableResult()
        });
      }
    });
  }

  handleMessage(event) {
    const data = event.data || {};
    if (data.type === "status") {
      this.ready = data.phase === "ready";
      return;
    }
    if (data.type === "result") {
      this.finish(data);
    }
  }

  finish(data) {
    if (!this.pending || data.id !== this.pending.id) {
      return;
    }
    window.clearTimeout(this.pending.timeoutId);
    const pending = this.pending;
    this.pending = null;
    this.initialized = true;
    pending.resolve(data);
  }

  async run(code, options = {}) {
    // A graded run issued while the background warm-up is still booting
    // Pyodide waits for it instead of colliding with the pending probe.
    if (this.warmupPromise && !options.isWarmup) {
      await this.warmupPromise;
    }
    this.ensureWorker();
    if (!this.worker) {
      // No Worker support means graded Python checks must fail loudly instead
      // of silently passing through the line-based command parser.
      return runtimeUnavailableResult();
    }
    if (this.pending) {
      throw new Error("Python is already running.");
    }

    // The first run on a fresh worker includes the Pyodide boot (and possibly
    // the runtime download), so it gets a generous budget; once a run has
    // completed, the normal per-run timeout applies. Callers may still pass
    // an explicit timeoutMs to override either default.
    const timeoutMs = Number.isFinite(options.timeoutMs) && options.timeoutMs > 0
      ? options.timeoutMs
      : (this.initialized ? PYTHON_TIMEOUT_MS : PYTHON_FIRST_RUN_TIMEOUT_MS);
    const id = this.requestId + 1;
    this.requestId = id;
    return new Promise((resolve, reject) => {
      const timeoutId = window.setTimeout(() => {
        this.pending = null;
        this.worker.terminate();
        this.worker = null;
        // The replacement worker must boot Pyodide again, so the next run
        // gets the first-run budget back.
        this.initialized = false;
        reject(new Error(`Python timed out after ${Math.round(timeoutMs / 1000)} seconds.`));
      }, timeoutMs);

      this.pending = { id, resolve, reject, timeoutId };
      this.worker.postMessage({
        type: "run",
        id,
        python: code,
        initialAngles: [90, 90, 90, 90, 90, 90],
        jointLimits: [[0, 180], [10, 170], [10, 170], [0, 180], [0, 180], [0, 180]],
        poses: {},
        maxCommands: options.maxCommands || 120,
        functionCases: Array.isArray(options.functionCases) ? options.functionCases : []
      });
    });
  }
}

// AST evidence computed inside the Python worker replaces the regex-based
// detection for Python modes: comments and string contents no longer count.
function mergeAstFeatures(staticFeatures, ast) {
  staticFeatures.ast = ast || null;
  if (!ast || ast.ok !== true) {
    return;
  }
  const constructs = ast.constructs || {};
  staticFeatures.usesLoop = (Number(constructs.for) || 0) + (Number(constructs.while) || 0) > 0;
  staticFeatures.usesVariable = Array.isArray(ast.variables) && ast.variables.length > 0;
  staticFeatures.usesFunction = Boolean(ast.functions) && Object.keys(ast.functions).length > 0;
  staticFeatures.variableNames = Array.isArray(ast.variables) ? ast.variables : [];
  staticFeatures.functionNames = ast.functions ? Object.keys(ast.functions) : [];
}

export function initializeBlocklyWorkspace(element, toolboxXml) {
  if (!element || !window.Blockly || !window.RoboAdmin || !window.RoboAdmin.Blocks) {
    return null;
  }
  window.RoboAdmin.Blocks.registerBlocks();
  element.innerHTML = "";
  return window.Blockly.inject(element, {
    toolbox: toolboxXml || buildToolboxXml(),
    theme: window.RoboAdmin.Blocks.createTheme(),
    renderer: "zelos",
    grid: {
      spacing: 20,
      length: 2,
      colour: "#d7deea",
      snap: true
    },
    zoom: {
      controls: true,
      wheel: true,
      startScale: 0.9,
      maxScale: 1.45,
      minScale: 0.45,
      scaleSpeed: 1.12
    },
    trashcan: true
  });
}

export function loadBlocksXml(workspace, xmlText) {
  if (!workspace || !window.Blockly) {
    return;
  }
  workspace.clear();
  const text = String(xmlText || "").trim();
  if (!text) {
    return;
  }
  const xml = window.Blockly.utils && window.Blockly.utils.xml && window.Blockly.utils.xml.textToDom
    ? window.Blockly.utils.xml.textToDom(text)
    : window.Blockly.Xml.textToDom(text);
  window.Blockly.Xml.domToWorkspace(xml, workspace);
  if (window.Blockly.svgResize) {
    window.Blockly.svgResize(workspace);
  }
}

export function getBlocklyCommands(workspace) {
  if (!workspace || !window.RoboAdmin || !window.RoboAdmin.Generator) {
    return [];
  }
  return window.RoboAdmin.Generator.generateCommands(workspace);
}

export function getBlocklyPython(workspace) {
  if (!workspace || !window.RoboAdmin || !window.RoboAdmin.PythonEmitter) {
    return "";
  }
  return window.RoboAdmin.PythonEmitter.emit(workspace).code || "";
}

export function buildToolboxXml(allowedApi = []) {
  const allowed = new Set(allowedApi);
  const allowAll = allowed.size === 0;
  const movementBlocks = [];
  if (allowAll || allowed.has("move_joint")) movementBlocks.push("<block type=\"move_joint\"></block>");
  if (allowAll || allowed.has("move_arm")) movementBlocks.push("<block type=\"move_arm\"></block>");
  if (allowAll || allowed.has("home")) movementBlocks.push("<block type=\"home_position\"></block>");
  if (allowAll || allowed.has("open_gripper")) movementBlocks.push("<block type=\"gripper_open\"></block>");
  if (allowAll || allowed.has("close_gripper")) movementBlocks.push("<block type=\"gripper_close\"></block>");
  const flowBlocks = [];
  if (allowAll || allowed.has("wait")) flowBlocks.push("<block type=\"wait_seconds\"></block>");
  if (allowAll || allowed.has("repeat")) flowBlocks.push("<block type=\"repeat_times\"></block>");
  const advancedBlocks = [];
  if (allowAll || allowed.has("smooth_move")) advancedBlocks.push("<block type=\"smooth_move\"></block>");

  return `
    <xml>
      ${toolboxCategory("Movement", "movement_category", movementBlocks)}
      ${toolboxCategory("Flow", "flow_category", flowBlocks)}
      ${toolboxCategory("Advanced", "advanced_category", advancedBlocks)}
    </xml>
  `;
}

function toolboxCategory(name, style, blocks) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return "";
  }
  return `<category name="${name}" categorystyle="${style}">${blocks.join("")}</category>`;
}

export async function runChallengeAttempt({ challenge, sourceType, sourceText, workspace, pythonRunner, hintsUsed = 0 }) {
  const mode = sourceType || challenge.mode;
  let rawCommands = [];
  let effectiveSource = String(sourceText || "");
  let staticFeatures = detectStaticFeatures(effectiveSource);
  let executionError = "";
  let caseResults = [];

  try {
    if (mode === "blockly" || mode === "bridge") {
      rawCommands = getBlocklyCommands(workspace);
      const generatedPython = getBlocklyPython(workspace);
      effectiveSource = generatedPython || commandsToPython(rawCommands);
      staticFeatures = {
        ...detectStaticFeatures(effectiveSource),
        ...detectBlocklyFeatures(workspace)
      };
    } else {
      const functionCases = (challenge.tests || [])
        .filter((test) => test && test.type === "python_function_cases")
        .map((test) => ({ name: test.name, cases: Array.isArray(test.cases) ? test.cases : [] }));
      const result = pythonRunner
        ? await pythonRunner.run(effectiveSource, {
          maxCommands: challenge.constraints && challenge.constraints.maxCommands,
          functionCases
        })
        : runtimeUnavailableResult();
      if (!result.ok) {
        executionError = result.error || "Python error";
      }
      rawCommands = Array.isArray(result.commands) ? result.commands : [];
      staticFeatures = detectStaticFeatures(effectiveSource);
      mergeAstFeatures(staticFeatures, result.ast);
      staticFeatures.stdout = result.stdout || "";
      caseResults = Array.isArray(result.caseResults) ? result.caseResults : [];
    }
  } catch (error) {
    // Execution failed (for example a timeout). Grade with an empty trace and
    // a recorded error instead of guessing commands from unexecuted source.
    executionError = studentFriendlyError(error);
    rawCommands = [];
  }

  const normalized = normalizeCommands(rawCommands, {
    maxDurationMs: challenge.constraints && challenge.constraints.maxDurationMs
  });
  if (executionError) {
    normalized.runStats.errors.push(executionError);
  }
  const result = gradeAttempt({
    challenge,
    sourceType: mode,
    sourceText: effectiveSource,
    commandTrace: normalized.commandTrace,
    finalState: normalized.finalState,
    staticFeatures,
    runStats: normalized.runStats,
    caseResults,
    hintsUsed
  });

  return {
    ...normalized,
    sourceText: effectiveSource,
    generatedPython: mode === "blockly" || mode === "bridge" ? effectiveSource : "",
    staticFeatures,
    result
  };
}
