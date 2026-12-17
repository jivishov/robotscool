import { tr } from '../../i18n/index.js';
import { compileSkillsProgram } from '../../learning/skills.js';
import { finishCommand, interpolatePose, playbackDuration, startSkills } from './program.js';
import { createSkillsView } from './scene.js';

export async function createSkillsWorkbench(container, onChange, robot) {
  const view = await createSkillsView(container, robot);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let scene, state, speed = 1, generation = 0;
  const snapshot = () => ({skills: state, targets: {}});
  function publish() {
    view.draw(state.pose, state.cargo);
    onChange(state);
    return snapshot();
  }
  function reset() {
    generation++;
    state = startSkills(scene);
    return publish();
  }
  function stop() {
    if (state.status === 'running') {
      state = {...state, status: 'stopped'};
      publish();
    }
    return snapshot();
  }
  async function play(command, token) {
    const next = finishCommand(state, command);
    const duration = playbackDuration(state.pose, next.pose, command);
    let elapsed = 0, previous = performance.now();
    while (elapsed < duration) {
      const now = await new Promise(requestAnimationFrame);
      if (token !== generation) throw new DOMException(tr('Program reset.'), 'AbortError');
      if (state.status !== 'running') return;
      elapsed += Math.max(0, now - previous) * speed;
      previous = now;
      if (elapsed >= duration) break;
      // Keep pauses and distinct line highlights in reduced-motion mode.
      if (!reduced.matches && command.kind !== 'wait') {
        view.draw(interpolatePose(state.pose, next.pose, elapsed / duration, state.cargo), state.cargo);
      }
    }
    state = next;
    view.draw(state.pose, state.cargo);
  }
  async function run(source) {
    const token = generation;
    let commands;
    try {
      commands = compileSkillsProgram(source);
    } catch (error) {
      state = {...state, status: 'blocked', line: error.line, error: error.message};
      return publish();
    }
    for (const command of commands) {
      state = {...state, status: 'running', line: command.line};
      onChange(state);
      await play(command, token);
      if (state.status === 'stopped') return snapshot();
    }
    state = {...state, status: 'complete', line: null};
    onChange(state);
    return snapshot();
  }
  return {
    setMission(options) { scene = options; return reset(); },
    setView(name) { view.setView(name === 'pad' ? 'detail' : name); },
    setWorkcellSpeed(value) { speed = value; },
    runWorkcell: run, stopWorkcell: stop, reset, getState: snapshot,
    whenViewReady: () => Promise.resolve(),
    dispose() { generation++; view.dispose(); },
  };
}
