import { compileOpenArmProgram, openArmCommand, openArmCue } from '../../learning/openarm.js';
import { begin, current, missions } from './missions.js';
import { actionMotion, approachMotion } from './motion.js';

// Only completed commands change the evidence used to grade a program.
// Animation samples may show an object in flight or a needle in both jaws.
export function createOpenArmWorkbench(container, onReadings) {
  const host = document.createElement('div');
  host.className = 'openarm-view';
  const marker = document.createElement('div');
  marker.className = 'openarm-marker';
  marker.hidden = true;
  const label = document.createElement('span');
  marker.append(label);
  host.append(marker);
  container.append(host);

  let view, model, status, error, line, events;
  let generation = 0, disposed = false, closeUp = false, speed = 1;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateMarker() {
    const goal = model && current(model);
    marker.hidden = !view || !goal || status === 'running';
    if (marker.hidden) return;
    const [x, y] = view.project(goal.target);
    marker.style.left = x + 'px';
    marker.style.top = y + 'px';
    marker.dataset.arm = goal.arm;
    const cue = openArmCue(model);
    label.textContent = cue.label + (cue.target.match(/^[AB]\d$/) ? ' · ' + cue.target : '');
  }
  function mount() {
    view.setup(model.mission);
    view.zoom(closeUp);
    view.draw(model);
    updateMarker();
  }
  // Load the OpenArm assets only when a chapter uses them. Switching courses
  // while a model is loading must not reattach an abandoned canvas.
  const ready = import('./scene.js').then(async ({createView}) => {
    if (disposed) return;
    view = await createView(host, updateMarker);
    if (disposed) view.dispose();
    else mount();
  });
  function state() {
    return {joints: {}, targets: {}, cargo: null, rover: null, medical: null, suturing: null,
      openarm: {...model, status, error, line, events: events.slice()}};
  }
  function notify() {
    updateMarker();
    onReadings?.({}, null, null, null, state().openarm);
  }
  function reset(mission = model.mission) {
    generation++;
    model = begin(mission);
    status = 'idle';
    error = line = null;
    events = [];
    view?.draw(model);
    notify();
    return state();
  }
  function stop() {
    if (status === 'running') {
      status = 'stopped';
      events.push({type: 'stopped', line});
      view.draw(model);
      notify();
    }
    return state();
  }
  async function animate(result, started) {
    const motion = result.contact ? actionMotion(model, result) : approachMotion(result.next, model.poses);
    let previous = performance.now(), elapsed = 0;
    while (elapsed < motion.duration) {
      const now = await new Promise(requestAnimationFrame);
      if (generation !== started) throw new DOMException('Workcell reset.', 'AbortError');
      if (status !== 'running') return;
      elapsed += Math.max(0, now - previous) * speed;
      previous = now;
      if (reducedMotion.matches || elapsed >= motion.duration) break;
      const frame = motion.at(elapsed / motion.duration);
      view.draw(result.contact ? frame : {...result.next, poses: frame});
    }
    model = result.next;
    view.draw(model);
  }
  async function run(source) {
    if (status === 'running') throw new Error('Stop the running program first.');
    if (status !== 'idle') reset();
    const started = generation;
    await ready;
    if (started !== generation || disposed) throw new DOMException('Workcell reset.', 'AbortError');
    status = 'running';
    try {
      const commands = compileOpenArmProgram(source);
      for (const command of commands) {
        line = command.line;
        notify();
        const result = openArmCommand(model, command);
        const message = result.contact ? current(model).action : command.kind === 'parallel'
          ? 'Both arms moved together' : 'Move ' + command.args[0] + ' to ' + command.args[1];
        await animate(result, started);
        if (status === 'stopped') return state();
        events.push({type: 'openarm', line, message});
      }
      status = 'complete';
      events.push({type: 'complete', line});
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      status = 'blocked';
      line = err.line ?? line;
      error = err.message;
      events.push({type: 'blocked', line, message: error});
    }
    notify();
    return state();
  }
  return {
    state, reset, run, stop, ready,
    configure(scene) {
      closeUp = false;
      const mission = missions.find(item => item.id === scene.openarm);
      if (!mission) throw new RangeError('Unknown OpenArm mission: ' + scene.openarm);
      if (view) view.setup(mission);
      return reset(mission);
    },
    setSpeed(value) { speed = value; },
    setView(name) {
      closeUp = name === 'pad';
      view?.zoom(closeUp);
    },
    dispose() {
      generation++;
      disposed = true;
      view?.dispose();
      host.remove();
    },
  };
}
