import { tr } from '../../i18n/index.js';
import { compileOpenArmProgram, openArmCommand, openArmCue } from '../../learning/openarm.js';
import { reefCue } from '../../learning/reef.js';
import { startSurvey, reefProgram, reefCommand } from '../reef/model.js';
import { sensorMarker, surveyFor } from '../reef/sites.js';
import { begin, current, missions } from './missions.js';
import { actionMotion, approachMotion } from './motion.js';

// Only completed commands change the evidence used to grade a program.
// Animation samples may show an object in flight or a needle in both jaws.
export function createOpenArmWorkbench(container, onReadings, robot, world) {
  const reef = world === 'reef';
  let variant = 0;
  const host = document.createElement('div');
  host.className = 'openarm-view';
  const marker = document.createElement('div');
  marker.className = 'openarm-marker';
  marker.hidden = true;
  const label = document.createElement('span');
  marker.append(label);
  host.append(marker);
  container.append(host);

  let view, model, status, error, line, events, selectedSite;
  let generation = 0, disposed = false, cameraMode = 'home', speed = 1;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateMarker() {
    const goal = model && (reef ? sensorMarker(model,selectedSite) ?? reefCue(model) : current(model));
    marker.hidden = !view || !goal?.target || status === 'running';
    if (marker.hidden) return;
    const [x, y] = view.project(goal.target);
    marker.style.left = x + 'px';
    marker.style.top = y + 'px';
    marker.dataset.arm = goal.arm;
    if (reef) {
      label.textContent=goal.label;
      // Keep the name fully legible on narrow screens and in Close-up.
      const inset=label.offsetWidth/2 + 6;
      label.style.marginLeft=(Math.min(host.clientWidth-inset,Math.max(inset,x))-x)+'px';
      return;
    }
    const cue = openArmCue(model);
    label.textContent = cue.label + (cue.target.match(/^[AB]\d$/) ? ' · ' + cue.target : '');
  }
  function mount() {
    view.setup(model.mission);
    view.setView(cameraMode);
    view.draw(model);
    updateMarker();
  }
  // Load the OpenArm assets only when a chapter uses them. Switching courses
  // while a model is loading must not reattach an abandoned canvas.
  const ready = import('./scene.js').then(async ({createView}) => {
    if (disposed) return;
    view = await createView(host, updateMarker, robot, world);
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
    model = reef ? startSurvey(mission,variant) : begin(mission);
    status = 'idle';
    selectedSite = error = line = null;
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
    const motion = reef ? result.motion : result.contact ? actionMotion(model, result) : approachMotion(result.next, model.poses);
    let previous = performance.now(), elapsed = 0;
    while (elapsed < motion.duration) {
      const now = await new Promise(requestAnimationFrame);
      if (generation !== started) throw new DOMException(tr('Workcell reset.'), 'AbortError');
      if (status !== 'running') return;
      elapsed += Math.max(0, now - previous) * speed;
      previous = now;
      if (reducedMotion.matches || elapsed >= motion.duration) break;
      const frame = motion.at(elapsed / motion.duration);
      view.draw(reef || result.contact ? frame : {...result.next, poses: frame});
    }
    model = result.next;
    view.draw(model);
  }
  async function run(source) {
    if (status === 'running') throw new Error(tr('Stop the running program first.'));
    if (status !== 'idle') reset();
    const started = generation;
    await ready;
    if (started !== generation || disposed) throw new DOMException(tr('Workcell reset.'), 'AbortError');
    status = 'running';
    try {
      const commands = reef ? reefProgram(source, decision => {
        events.push({type:'decision', ...decision});
      }) : compileOpenArmProgram(source).values();
      let response;
      for (let op = commands.next(); !op.done; op = commands.next(response)) {
        const command = op.value;
        line = command.line;
        notify();
        const result = reef ? reefCommand(model, command) : openArmCommand(model, command);
        response = result.value;
        const message = reef ? result.message : result.contact ? tr(current(model).action) : command.kind === 'parallel'
          ? tr('Both arms moved together') : tr('Move {arm} to {target}', {arm: command.args[0], target: command.args[1]});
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
      cameraMode = 'home';
      variant = scene.surveyVariant ?? 0;
      const mission = reef ? surveyFor(scene.openarm) : missions.find(item => item.id === scene.openarm);
      if (!mission) throw new RangeError(tr('Unknown OpenArm mission: {id}', {id: scene.openarm}));
      if (view) view.setup(mission);
      return reset(mission);
    },
    locateSensor(site) {
      if (!reef || status === 'running') return;
      selectedSite = site;
      updateMarker();
    },
    setSpeed(value) { speed = value; },
    setView(name) {
      cameraMode = name === 'pad' ? 'close' : name === 'top' || name === 'robot' ? name : 'home';
      view?.setView(cameraMode);
    },
    dispose() {
      generation++;
      disposed = true;
      view?.dispose();
      host.remove();
    },
  };
}
