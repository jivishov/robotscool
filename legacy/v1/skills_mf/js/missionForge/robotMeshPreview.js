import {
  canonicalPoseToRobotState,
  forgeRobotLabel,
  getForgeRobotVisual,
  isForgeRobotModelId
} from "./robotVisualCatalog.js";

let rendererModulePromise = null;

async function loadRobotRigRenderer() {
  if (!rendererModulePromise) {
    rendererModulePromise = import("../../simulator/js/arm-preview-3d.js?v=20260721-mission-forge-robots1");
  }
  await rendererModulePromise;
  const registry = window.RobotScool3DPreview || {};
  if (typeof registry.RobotRigPreview3D !== "function") {
    throw new Error("The robot mesh renderer did not register.");
  }
  return registry;
}

function requireElement(root, selector, message) {
  const element = root?.querySelector(selector);
  if (!element) throw new Error(message);
  return element;
}

export async function createRobotMeshPreview(svgElement, options = {}) {
  const robotModelId = isForgeRobotModelId(options.robotModelId)
    ? options.robotModelId
    : "so101_follower";
  const canonicalAngles = Array.isArray(options.initialAngles)
    ? options.initialAngles.slice(0, 6)
    : [90, 90, 90, 90, 90, 90];
  const registry = await loadRobotRigRenderer();
  const manifest = getForgeRobotVisual(robotModelId);
  const config = registry.robotRigPreviewConfigs?.[robotModelId];
  if (!config) throw new Error(`No 3D configuration is available for ${robotModelId}.`);

  const container = svgElement?.closest(".arm-preview-container");
  const host = requireElement(container, "[data-arm-preview-3d]", "The 3D preview host is missing.");
  const viewport = requireElement(host, "[data-arm-preview-3d-viewport]", "The 3D preview viewport is missing.");
  const statusElement = container.querySelector("[data-arm-preview-3d-status]");
  const fallbackStatus = container.querySelector("[data-arm-preview-3d-fallback-status]");
  const resetButton = container.querySelector("[data-arm-preview-3d-reset]");
  const cameraLockButton = container.querySelector("[data-arm-preview-3d-camera-lock]");
  const cameraLockText = cameraLockButton?.querySelector("span");
  let angles = canonicalAngles;
  let cameraLocked = false;
  let preview = null;

  const updateStatus = (status) => {
    if (!statusElement) return;
    statusElement.textContent = status?.text || `${forgeRobotLabel(robotModelId)} 3D ready`;
    statusElement.dataset.tone = status?.tone || "ready";
  };

  const reportMeshFallback = (error) => {
    console.warn("RobotScool Mission Forge: official robot mesh unavailable; using the simplified rig.", error);
    updateStatus({ text: `${forgeRobotLabel(robotModelId)} simplified preview`, tone: "warning" });
    if (fallbackStatus) {
      fallbackStatus.hidden = false;
      fallbackStatus.textContent = "Official mesh unavailable; using the simplified simulator rig.";
    }
    if (typeof options.onUnavailable === "function") options.onUnavailable(error);
  };

  host.hidden = false;
  container.classList.add("is-3d-active");
  container.classList.remove("is-3d-disabled", "is-3d-unavailable");
  if (fallbackStatus) fallbackStatus.hidden = true;
  viewport.replaceChildren();

  preview = new registry.RobotRigPreview3D(viewport, {
    manifest,
    config,
    state: canonicalPoseToRobotState(robotModelId, angles),
    onStatus: updateStatus,
    onUnavailable: reportMeshFallback
  });

  const setCameraLocked = (locked) => {
    cameraLocked = Boolean(locked);
    if (preview?.controls) {
      preview.controls.enabled = !cameraLocked;
      preview.controls.enableRotate = !cameraLocked;
      preview.controls.enableZoom = !cameraLocked;
      preview.controls.enablePan = !cameraLocked;
    }
    if (cameraLockButton) {
      cameraLockButton.hidden = false;
      cameraLockButton.classList.toggle("is-locked", cameraLocked);
      cameraLockButton.setAttribute("aria-pressed", String(cameraLocked));
      cameraLockButton.setAttribute("aria-label", cameraLocked ? "Unlock 3D camera" : "Lock 3D camera");
      cameraLockButton.title = cameraLocked ? "Unlock 3D camera" : "Lock 3D camera";
    }
    if (cameraLockText) cameraLockText.textContent = cameraLocked ? "Unlock" : "Lock";
  };

  const onReset = () => preview?.resetCamera();
  const onCameraLock = () => setCameraLocked(!cameraLocked);
  resetButton?.addEventListener("click", onReset);
  cameraLockButton?.addEventListener("click", onCameraLock);
  setCameraLocked(false);

  return {
    fallback: false,
    get camera() { return preview?.camera || null; },
    get controls() { return preview?.controls || null; },
    getAngles() { return angles.slice(); },
    setAngles(nextAngles) {
      if (!Array.isArray(nextAngles) || nextAngles.length < 6) return;
      angles = nextAngles.slice(0, 6).map((value, index) => {
        const numeric = Number(value);
        return Number.isFinite(numeric) ? numeric : angles[index];
      });
      preview?.updateState(canonicalPoseToRobotState(robotModelId, angles));
    },
    setInteractive(enabled) {
      setCameraLocked(!enabled);
    },
    resetCamera() { preview?.resetCamera(); },
    resize() { preview?.resize(); },
    dispose() {
      resetButton?.removeEventListener("click", onReset);
      cameraLockButton?.removeEventListener("click", onCameraLock);
      if (cameraLockButton) cameraLockButton.hidden = true;
      preview?.dispose();
      preview = null;
    }
  };
}
