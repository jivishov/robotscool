import { loadEngine } from './engine.js';
import { createWorkbenchView } from './viewport.js';
import { createSuturingWorkbench } from './suturing/workbench.js';
export { JOINTS } from './joints.js';

/** The only commands accepted from the lesson layer are bounded, absolute joint targets. */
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
    frameId,
    lastMs = performance.now(),
    pending = null;
  const dynamicsCanvas = view.renderer.domElement;
  let suturing = null;
  let roverMoving = false;
  let lastReadingMs = -Infinity;
  function cancelCommand() {
    if (pending) {
      const p = pending;
      pending = null;
      p.reject(new DOMException('Movement reset.', 'AbortError'));
    }
  }
  function animate(now) {
    // Limit catch-up after a hidden tab or slow frame. Every command still receives all 400 physics steps.
    const count = Math.min(work, Math.max(8, Math.min(85, Math.round((now - lastMs) * 0.85))));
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
    if (!suturing) view.render(count > 0);
    if (work === 0 && pending) {
      if (roverMoving) {
        engine.finishRover();
        roverMoving = false;
      }
      const p = pending;
      pending = null;
      p.resolve(engine.state());
    }
    frameId = requestAnimationFrame(animate);
  }
  frameId = requestAnimationFrame(animate);
  function requireDynamics() {
    if (suturing) throw new Error('Use a practice-pad command in Suturing Lab.');
  }
  function requireSuturing() {
    if (!suturing) throw new Error('Open a Suturing Lab practice pad first.');
    return suturing;
  }
  function setJoint(name, value) {
    requireDynamics();
    engine.setJoint(name, value);
    cancelCommand();
    work = 400;
  }
  function settle() {
    requireDynamics();
    cancelCommand();
    work = 400;
    return new Promise((resolve, reject) => {
      pending = { resolve, reject };
    });
  }
  function reset(armOnly = false) {
    if (suturing) return suturing.reset();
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
    getState: () => suturing ? suturing.state() : engine.state(),
    runSuturing: (source) => requireSuturing().run(source),
    stopSuturing: () => requireSuturing().stop(),
    setSuturingSpeed: (speed) => requireSuturing().setSpeed(speed),
    suturingTargets: (marker) => requireSuturing().setTargets(marker),
    whenViewReady: () => suturing?.ready ?? Promise.resolve(),
    setJoint,
    settle,
    reset: () => reset(),
    resetArm: () => reset(true),
    medicalBeat(actions) {
      requireDynamics();
      const steps = engine.startMedicalBeat(actions);
      cancelCommand();
      work = steps;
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
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
      });
    },
    command(name, value) {
      setJoint(name, value);
      return settle();
    },
    setView(name) {
      if (suturing) suturing.setView(name);
      else view.setView(name);
    },
    setMission(options = {}) {
      if (typeof options === 'string') options = { cargo: options === 'transfer' };
      if (options?.setting === 'suturing') {
        if (!suturing) {
          cancelCommand();
          work = 0;
          roverMoving = false;
          suturing = createSuturingWorkbench(container, onReadings);
          dynamicsCanvas.remove();
        }
        return suturing.configure(options);
      }
      if (suturing) {
        suturing.dispose();
        suturing = null;
        container.prepend(dynamicsCanvas);
      }
      engine.configure(options ?? {});
      view.setGuide(options ?? {});
      return reset();
    },
    dispose() {
      cancelAnimationFrame(frameId);
      cancelCommand();
      suturing?.dispose();
      view.dispose();
      engine.dispose();
    },
  };
}
