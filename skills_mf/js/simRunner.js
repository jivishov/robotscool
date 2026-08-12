/*
 * Persistent simulator runtime for the Skills arcade app.
 *
 * The arm preview host lives in #simDock (skills.html) and is MOVED into the
 * active challenge view rather than recreated, so the 3D WebGL context is
 * created exactly once. Reuses shared modules read-only:
 *   window.RobotScool3DPreview.ArmPreview3D (3D, with internal 2D fallback)
 *   window.RoboAdmin.ArmPreview            (2D fallback if 3D never loads)
 */

import { JOINT_TO_SERVO, estimateCommandDuration } from "../../js/skills/armAdapter.js";
import { createRobotMeshPreview } from "./missionForge/robotMeshPreview.js";
import { isForgeRobotModelId, CLASSIC_FORGE_ROBOT_MODEL_ID } from "./missionForge/robotVisualCatalog.js";
import { scheduleFrame, easeInOutCubic, clampNum } from "./ui.js";

const HOME = [90, 90, 90, 90, 90, 90];

const JOINT_LABELS = {
  base: "Base",
  shoulder: "Shoulder",
  elbow: "Elbow",
  wristRoll: "Wrist Rot",
  wristPitch: "Wrist Tilt",
  gripper: "Gripper"
};

const FEED_ICONS = {
  ok: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 12.5l5 5L19.5 7\"/></svg>",
  info: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"5.2\" r=\"0.6\" fill=\"currentColor\"/><path d=\"M12 10v9\"/></svg>",
  warn: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"><path d=\"M12 5v9\"/><circle cx=\"12\" cy=\"18.8\" r=\"0.6\" fill=\"currentColor\"/></svg>",
  error: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"><path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/></svg>"
};

export class StopSignal extends Error {}

const state = {
  preview: null,
  previewPromise: null,
  robotModelId: CLASSIC_FORGE_ROBOT_MODEL_ID,
  virtualPose: HOME.slice(),
  running: false,
  stopRequested: false,
  speedMultiplier: 1,
  topView: false,
  feedbackList: null,
  spinnerEl: null
};

/* ------------------------------------------------------------------ */
/* Host + preview lifecycle                                             */
/* ------------------------------------------------------------------ */

function dockEl() {
  return document.getElementById("simDock");
}

function hostEl() {
  return document.querySelector(".skl-armhost");
}

function jointLimits() {
  const NS = window.RoboAdmin || {};
  if (NS.Generator && Array.isArray(NS.Generator.JOINT_LIMITS) && NS.Generator.JOINT_LIMITS.length >= 6) {
    return NS.Generator.JOINT_LIMITS;
  }
  return [[0, 180], [10, 170], [10, 170], [0, 180], [0, 180], [0, 180]];
}

function waitForArmPreviewClass(deadlineMs = 10000) {
  const start = performance.now();
  return new Promise((resolve) => {
    const check = () => {
      const registry = window.RobotScool3DPreview || {};
      if (typeof registry.ArmPreview3D === "function") {
        resolve(registry.ArmPreview3D);
        return;
      }
      if (performance.now() - start > deadlineMs) {
        const fallback = window.RoboAdmin && window.RoboAdmin.ArmPreview;
        resolve(typeof fallback === "function" ? fallback : null);
        return;
      }
      window.setTimeout(check, 80);
    };
    check();
  });
}

async function createClassicPreview(svg, fallbackStatus, warningText = "") {
  const ArmPreview = await waitForArmPreviewClass();
  if (typeof ArmPreview !== "function") {
    if (fallbackStatus) {
      fallbackStatus.hidden = false;
      fallbackStatus.textContent = warningText || "3D unavailable; showing static arm area.";
    }
    return null;
  }
  try {
    const preview = new ArmPreview(svg, {
      initialAngles: state.virtualPose.slice(),
      jointLimits: jointLimits(),
      cameraPreset: "compact"
    });
    if (typeof preview.setInteractive === "function") {
      preview.setInteractive(true);
    }
    if (warningText && fallbackStatus) {
      fallbackStatus.hidden = false;
      fallbackStatus.textContent = warningText;
    }
    return preview;
  } catch (error) {
    console.warn("RobotScool Skills: arm preview failed to start.", error);
    if (fallbackStatus) {
      fallbackStatus.hidden = false;
      fallbackStatus.textContent = warningText || "3D unavailable; using 2D fallback.";
    }
    return null;
  }
}

async function replaceFailedRobotPreview(robotModelId, failedPreview, svg, fallbackStatus) {
  if (state.robotModelId !== robotModelId) return null;
  if (failedPreview && typeof failedPreview.dispose === "function") failedPreview.dispose();
  const warning = "Selected robot mesh unavailable; using the classic arm preview.";
  const classicPreview = await createClassicPreview(svg, fallbackStatus, warning);
  if (state.robotModelId !== robotModelId) {
    if (classicPreview && typeof classicPreview.dispose === "function") classicPreview.dispose();
    return null;
  }
  state.preview = classicPreview;
  return classicPreview;
}

async function initPreview(robotModelId) {
  const svg = document.getElementById("skillsArmSvg");
  const fallbackStatus = document.querySelector("[data-arm-preview-3d-fallback-status]");
  const cameraLockButton = document.querySelector("[data-arm-preview-3d-camera-lock]");
  if (!svg) return null;

  if (cameraLockButton) cameraLockButton.hidden = !isForgeRobotModelId(robotModelId);
  if (isForgeRobotModelId(robotModelId)) {
    try {
      let preview = null;
      let fallbackRequested = false;
      const requestClassicFallback = () => {
        if (fallbackRequested) return;
        fallbackRequested = true;
        window.setTimeout(() => {
          if (!preview || state.robotModelId !== robotModelId) return;
          state.previewPromise = replaceFailedRobotPreview(robotModelId, preview, svg, fallbackStatus);
        }, 0);
      };
      preview = await createRobotMeshPreview(svg, {
        robotModelId,
        initialAngles: state.virtualPose,
        onUnavailable: requestClassicFallback
      });
      return preview;
    } catch (error) {
      console.warn("RobotScool Skills: selected robot mesh preview failed to start.", error);
      if (fallbackStatus) {
        fallbackStatus.hidden = false;
        fallbackStatus.textContent = "Selected robot mesh unavailable; using the classic arm preview.";
      }
    }
  }
  return createClassicPreview(svg, fallbackStatus);
}

/* Move the persistent arm host into `slot` (a .skl-sim__stage element). */
export function mountStage(slot, options = {}) {
  const host = hostEl();
  if (!host || !slot) return;
  const nextRobotModelId = isForgeRobotModelId(options.robotModelId)
    ? options.robotModelId
    : CLASSIC_FORGE_ROBOT_MODEL_ID;
  if (state.previewPromise && state.robotModelId !== nextRobotModelId) {
    const previousPreviewPromise = state.previewPromise;
    state.preview = null;
    state.topView = false;
    state.robotModelId = nextRobotModelId;
    slot.appendChild(host);
    state.previewPromise = (async () => {
      let previousPreview = null;
      try {
        previousPreview = await previousPreviewPromise;
      } catch {
        // A failed preview must not block the next renderer.
      }
      if (previousPreview && typeof previousPreview.dispose === "function") {
        previousPreview.dispose();
      }
      const preview = await initPreview(nextRobotModelId);
      state.preview = preview;
      return preview;
    })();
    return state.previewPromise;
  }
  state.robotModelId = nextRobotModelId;
  slot.appendChild(host);
  if (!state.previewPromise) {
    state.previewPromise = initPreview(nextRobotModelId).then((preview) => {
      state.preview = preview;
      return preview;
    });
  } else {
    window.requestAnimationFrame(() => {
      if (state.preview && typeof state.preview.resize === "function") {
        state.preview.resize();
      }
    });
  }
  return state.previewPromise;
}

/* Return the arm host to the hidden dock (view is going away). */
export function unmountStage() {
  requestStop();
  const host = hostEl();
  const dock = dockEl();
  if (host && dock && host.parentElement !== dock) {
    dock.appendChild(host);
  }
  state.feedbackList = null;
  state.spinnerEl = null;
}

export function getPreview() {
  return state.preview;
}

/* ------------------------------------------------------------------ */
/* Pose helpers                                                         */
/* ------------------------------------------------------------------ */

export function getPose() {
  if (state.preview && typeof state.preview.getAngles === "function") {
    return state.preview.getAngles();
  }
  return state.virtualPose.slice();
}

export function setPose(angles) {
  state.virtualPose = angles.slice();
  if (state.preview && typeof state.preview.setAngles === "function") {
    state.preview.setAngles(angles);
  }
}

export function tweenTo(target, durationMs, ease) {
  return new Promise((resolve) => {
    const from = getPose();
    const dur = Math.max(80, durationMs);
    const t0 = performance.now();
    const easing = ease || easeInOutCubic;
    const frame = (now) => {
      if (state.stopRequested) { resolve(); return; }
      const t = Math.min(1, (now - t0) / dur);
      const e = easing(t);
      setPose(from.map((f, i) => f + (target[i] - f) * e));
      if (t >= 1) resolve();
      else scheduleFrame(frame);
    };
    scheduleFrame(frame);
  });
}

async function sleepInterruptible(ms) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    if (state.stopRequested) return;
    await new Promise((r) => setTimeout(r, Math.min(50, Math.max(10, end - performance.now()))));
  }
}

export function nudge(servo, delta) {
  if (state.running) return;
  const pose = getPose();
  const [min, max] = jointLimits()[servo] || [0, 180];
  pose[servo] = clampNum(pose[servo] + delta, min, max);
  setPose(pose);
}

export function tweenHome(ms = 900) {
  return tweenTo(HOME.slice(), ms);
}

export function setSpeed(multiplier) {
  state.speedMultiplier = clampNum(Number(multiplier) || 1, 0.25, 2);
}

/* ------------------------------------------------------------------ */
/* Feedback list                                                        */
/* ------------------------------------------------------------------ */

export function bindFeedback(listEl) {
  state.feedbackList = listEl;
  state.spinnerEl = null;
}

export function addFeedback(tone, title, sub) {
  const list = state.feedbackList;
  if (!list) return null;
  const li = document.createElement("li");
  li.className = `skl-feed skl-feed--${tone}`;
  li.innerHTML =
    `<span class="skl-feed__icon">${FEED_ICONS[tone] || FEED_ICONS.info}</span>` +
    `<div class="skl-feed__text"><strong></strong>${sub ? "<small></small>" : ""}</div>`;
  li.querySelector("strong").textContent = title;
  if (sub) li.querySelector("small").textContent = sub;

  if (state.spinnerEl && state.spinnerEl.parentNode === list) {
    list.insertBefore(li, state.spinnerEl);
  } else {
    list.appendChild(li);
  }
  while (list.children.length > 40) {
    list.removeChild(list.firstChild);
  }
  li.scrollIntoView({ block: "nearest", behavior: "smooth" });
  return li;
}

export function setSpinner(text) {
  const list = state.feedbackList;
  if (!list) return;
  if (!state.spinnerEl || state.spinnerEl.parentNode !== list) {
    const li = document.createElement("li");
    li.className = "skl-feed skl-feed--spin";
    li.innerHTML = "<span class=\"skl-feed__icon\"></span><div class=\"skl-feed__text\"><strong></strong></div>";
    list.appendChild(li);
    state.spinnerEl = li;
  }
  state.spinnerEl.querySelector("strong").textContent = text;
  state.spinnerEl.scrollIntoView({ block: "nearest" });
}

export function clearFeedback() {
  if (state.feedbackList) {
    state.feedbackList.innerHTML = "";
  }
  state.spinnerEl = null;
}

/* ------------------------------------------------------------------ */
/* Trace player                                                         */
/* ------------------------------------------------------------------ */

function describeAngle(value) {
  return `${Math.round(value)}°`;
}

async function playCommand(command) {
  if (state.stopRequested) throw new StopSignal();
  const mult = state.speedMultiplier;

  switch (command.type) {
    case "move_joint": {
      const servo = JOINT_TO_SERVO[command.joint];
      if (servo === undefined) break;
      const target = getPose();
      target[servo] = command.angle;
      await tweenTo(target, estimateCommandDuration(command) / mult);
      if (state.stopRequested) throw new StopSignal();
      addFeedback("ok", `Moved ${JOINT_LABELS[command.joint] || command.joint} to ${describeAngle(command.angle)}`);
      break;
    }
    case "home":
      await tweenTo(HOME.slice(), estimateCommandDuration(command) / mult);
      if (state.stopRequested) throw new StopSignal();
      addFeedback("ok", "Moved to Home", "All joints at 90°");
      break;
    case "wait": {
      const seconds = Math.max(0, Number(command.seconds) || 0);
      addFeedback("info", `Waiting ${Math.round(seconds * 100) / 100} s`);
      await sleepInterruptible(seconds * 1000 / mult);
      break;
    }
    case "smooth_move": {
      const servo = JOINT_TO_SERVO[command.joint];
      if (servo === undefined) break;
      const start = getPose();
      start[servo] = command.from;
      await tweenTo(start, 160, (t) => t);
      const target = getPose();
      target[servo] = command.to;
      await tweenTo(target, estimateCommandDuration(command) / mult, (t) => t);
      if (state.stopRequested) throw new StopSignal();
      addFeedback("ok", `Smooth move: ${JOINT_LABELS[command.joint] || command.joint} ${describeAngle(command.from)} → ${describeAngle(command.to)}`);
      break;
    }
    case "set_gripper": {
      const target = getPose();
      let angle;
      let label;
      if (command.value === "closed" || command.value === "close") {
        angle = 120;
        label = "Gripper closed";
      } else if (command.value === "open") {
        angle = 50;
        label = "Gripper opened";
      } else {
        angle = clampNum(Number(command.value) || 90, 0, 180);
        label = `Gripper set to ${describeAngle(angle)}`;
      }
      target[5] = angle;
      await tweenTo(target, estimateCommandDuration(command) / mult);
      if (state.stopRequested) throw new StopSignal();
      addFeedback("ok", label);
      break;
    }
    case "save_pose":
      addFeedback("info", `Saved pose "${command.name}"`, "The current joint angles are remembered.");
      break;
    case "go_to_pose": {
      if (!Array.isArray(command.angles) || command.angles.length < 6) break;
      // One coordinated motion: every changed joint tweens together.
      await tweenTo(command.angles.slice(0, 6), estimateCommandDuration(command) / mult);
      if (state.stopRequested) throw new StopSignal();
      addFeedback("ok", `Moved to pose "${command.name}"`, "All changed joints moved together.");
      break;
    }
    case "forbidden":
      addFeedback("warn", "Command skipped", `${command.command} is not allowed in Skills mode.`);
      break;
    default:
      break;
  }
}

/* Animate a normalized command trace (from armAdapter.normalizeCommands).
   Resolves true when it played to the end, false when stopped early. */
export async function playTrace(trace) {
  if (state.running) return false;
  state.running = true;
  state.stopRequested = false;
  try {
    for (const command of Array.isArray(trace) ? trace : []) {
      await playCommand(command);
    }
    return true;
  } catch (error) {
    if (error instanceof StopSignal) return false;
    throw error;
  } finally {
    state.running = false;
    state.stopRequested = false;
  }
}

export function isRunning() {
  return state.running;
}

export function requestStop() {
  if (state.running) {
    state.stopRequested = true;
  }
}

/* ------------------------------------------------------------------ */
/* Scene actions                                                        */
/* ------------------------------------------------------------------ */

export async function resetScene() {
  if (state.running) {
    state.stopRequested = true;
    const deadline = performance.now() + 2500;
    while (state.running && performance.now() < deadline) {
      await new Promise((r) => setTimeout(r, 50));
    }
  }
  state.stopRequested = false;
  await tweenHome(700);
  if (state.preview && typeof state.preview.resetCamera === "function") {
    state.preview.resetCamera();
  }
  state.topView = false;
}

/* Toggle top-down camera. Returns the new state, or null if 3D is missing. */
export function toggleTopView() {
  const p = state.preview;
  if (!p || p.fallback || !p.camera || !p.controls) {
    return null;
  }
  if (state.topView) {
    p.resetCamera();
    state.topView = false;
  } else {
    p.camera.position.set(0, 950, 2);
    p.controls.target.set(0, 140, 0);
    p.controls.update();
    if (typeof p.resize === "function") p.resize();
    state.topView = true;
  }
  return state.topView;
}

export function isTopView() {
  return state.topView;
}
