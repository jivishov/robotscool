import { tr } from '../../i18n/index.js';
import { createEngine } from './engine.js';
import { createScene } from './scene.js';

// The standalone trainer has its own 6-peg geometry, joint-limited kinematics and strand model.
// Mount its scene inside the same stage the other courses use, with a single visible canvas.
export function createSuturingWorkbench(container, onReadings, robot) {
  const host = document.createElement('div');
  host.style.cssText = 'position:absolute;inset:0;overflow:hidden';
  container.append(host);
  let view;
  try {
    view = createScene(host, robot);
  } catch (error) {
    host.remove();
    throw error;
  }
  let currentScene = {};
  let generation = 0;
  let disposed = false;
  const controller = createEngine({
    onChange(state) {
      if (disposed) return;
      view.update(state);
      onReadings?.({}, null, null, state);
    },
  });

  function state() {
    return { joints: {}, targets: {}, cargo: null, rover: null, medical: null,
      suturing: structuredClone(controller.state) };
  }
  function reset() {
    generation++;
    controller.reset({ holder: currentScene.holder ?? currentScene.setup?.holder });
    return state();
  }
  return {
    state,
    reset,
    ready: view.ready,
    configure(scene) {
      currentScene = scene;
      view.setView('orbit');
      view.setTargets(scene.targets ?? 'none');
      return reset();
    },
    setView: view.setView,
    setTargets: view.setTargets,
    setSpeed: controller.setSpeed,
    async run(source) {
      if (controller.state.status === 'running') {
        throw new Error(tr('Stop the running program before starting another.'));
      }
      const started = generation;
      await controller.run(source);
      if (started !== generation || disposed) {
        throw new DOMException(tr('The practice pad was reset.'), 'AbortError');
      }
      return state();
    },
    stop() {
      controller.stop();
      return state();
    },
    dispose() {
      disposed = true;
      generation++;
      controller.stop();
      view.dispose();
      host.remove();
    },
  };
}
