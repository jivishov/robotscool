import { tr } from '../i18n/index.js';
import { createGuidedWorkbench } from './guided.js';
import { loadEngine } from './engine.js';
import { createWorkbenchView } from './viewport.js';
export { JOINTS } from './joints.js';

/** Share a viewport between the MuJoCo simulator and the two-arm workcells. */
export async function createSimulation(container, onProgress, onReadings) {
  const engine = await loadEngine(onProgress);
  let view;
  try {
    view = await createWorkbenchView(container, engine);
  } catch (error) {
    engine.dispose();
    throw error;
  }
  let work = 0,
    frameId = null,
    lastMs = performance.now(),
    pending = null;
  const dynamicsCanvas = view.renderer.domElement;
  let workcell = null;
  let roverMoving = false;
  let lastReadingMs = -Infinity;
  // A stationary bench does not need a perpetual animation loop. Scene
  // changes, asynchronous assets and new movement all wake the same frame.
  function wake() {
    if (frameId !== null || workcell) return;
    lastMs = performance.now();
    frameId = requestAnimationFrame(animate);
  }
  view.onInvalidate = wake;
  function cancelCommand() {
    if (pending) {
      const p = pending;
      pending = null;
      p.reject(new DOMException(tr('Movement reset.'), 'AbortError'));
    }
  }
  function animate(now) {
    // Keep all contact checks. On a slow display the paired lab can process
    // up to half a 350-tick movement phase between paints. The heavier
    // rover world retains its shorter budget to keep input responsive.
    const budget = view.medical ? 175 : 85;
    const count = Math.min(work, Math.max(8, Math.min(budget, Math.round((now - lastMs) * 0.85))));
    lastMs = now;
    if (count > 0) {
      engine.advance(count);
      work = engine.stoppedOnImpact ? 0 : work - count;
      // Sample while the arm moves and once more at rest. Idle frames do no readout work.
      if (onReadings && (work === 0 || now - lastReadingMs >= 100)) {
        const state = engine.state();
        onReadings(state.joints, state.rover, state.medical, state.suturing);
        lastReadingMs = now;
      }
    }
    if (!workcell) view.render(count > 0);
    if (work === 0 && pending) {
      if (roverMoving) {
        engine.finishRover();
        roverMoving = false;
      }
      const p = pending;
      pending = null;
      p.resolve(engine.state());
    }
    frameId = work > 0 ? requestAnimationFrame(animate) : null;
  }
  function requireDynamics() {
    if (workcell) throw new Error(tr('Use the commands for this workcell.'));
  }
  function requireWorkcell() {
    if (!workcell) throw new Error(tr('Open a two-arm workcell first.'));
    return workcell;
  }
  function setJoint(name, value) {
    requireDynamics();
    engine.setJoint(name, value);
    cancelCommand();
    work = 400;
    wake();
  }
  function settle() {
    requireDynamics();
    cancelCommand();
    work = 400;
    wake();
    return new Promise((resolve, reject) => {
      pending = { resolve, reject };
    });
  }
  function reset(armOnly = false) {
    if (workcell) return workcell.reset();
    // An invalid arm-only retry must leave an existing rover drive running.
    if (armOnly) engine.resetArm();
    else engine.reset();
    cancelCommand();
    work = 0;
    roverMoving = false;
    view.render(true);
    const pose = engine.state();
    onReadings?.(pose.joints, pose.rover, pose.medical, pose.suturing);
    return pose;
  }
  return {
    version: engine.version,
    getState: () => workcell ? workcell.getState() : engine.state(),
    runWorkcell: (source) => requireWorkcell().runWorkcell(source),
    stopWorkcell: () => requireWorkcell().stopWorkcell(),
    setWorkcellSpeed: (speed) => requireWorkcell().setWorkcellSpeed(speed),
    // Preserve the standalone Suturing Lab API.
    runSuturing: (source) => requireWorkcell().runWorkcell(source),
    stopSuturing: () => requireWorkcell().stopWorkcell(),
    setSuturingSpeed: (speed) => requireWorkcell().setWorkcellSpeed(speed),
    suturingTargets: (marker) => requireWorkcell().suturingTargets(marker),
    whenViewReady: () => workcell?.whenViewReady() ?? view.ready ?? Promise.resolve(),
    setJoint,
    settle,
    reset: () => reset(),
    resetArm: () => reset(true),
    medicalBeat(actions) {
      requireDynamics();
      const steps = engine.startMedicalBeat(actions);
      cancelCommand();
      work = steps;
      wake();
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
      });
    },
    roverCommand(action, value) {
      requireDynamics();
      const steps = engine.startRover(action, value);
      cancelCommand();
      roverMoving = true;
      work = steps;
      wake();
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
      });
    },
    command(name, value) {
      setJoint(name, value);
      return settle();
    },
    setView(name) {
      if (workcell) workcell.setView(name);
      else view.setView(name);
    },
    setMission(options = {}) {
      if (typeof options === 'string') options = { cargo: options === 'transfer' };
      if (options?.openarm || options?.setting === 'suturing') {
        if (!workcell) {
          cancelCommand();
          work = 0;
          roverMoving = false;
          workcell = createGuidedWorkbench(container, onReadings);
          dynamicsCanvas.remove();
        }
        return workcell.setMission(options);
      }
      if (workcell) {
        workcell.dispose();
        workcell = null;
        container.prepend(dynamicsCanvas);
      }
      engine.configure(options ?? {});
      view.setGuide(options ?? {});
      return reset();
    },
    dispose() {
      view.onInvalidate = null;
      cancelAnimationFrame(frameId);
      cancelCommand();
      workcell?.dispose();
      view.dispose();
      engine.dispose();
    },
  };
}
