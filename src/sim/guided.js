import { createOpenArmWorkbench } from './openarm/workbench.js';
import { createSuturingWorkbench } from './suturing/workbench.js';

// The pad and guided dual-tool exercises only need their own kinematics.
// A direct link to a dive should never download the rover or start MuJoCo.
export function createGuidedWorkbench(container, onReadings) {
  let cell, previous;
  return {
    setMission(options) {
      const factory = options.openarm ? createOpenArmWorkbench : createSuturingWorkbench;
      if (previous?.factory !== factory || previous.robot !== options.robot || previous.setting !== options.setting) {
        cell?.dispose();
        previous = null;
        cell = factory(container, onReadings, options.robot, options.setting);
        previous = {factory, robot:options.robot, setting:options.setting};
      }
      return cell.configure(options);
    },
    whenViewReady: () => cell.ready,
    getState: () => cell.state(),
    runWorkcell: source => cell.run(source),
    stopWorkcell: () => cell.stop(),
    setWorkcellSpeed: speed => cell.setSpeed(speed),
    suturingTargets: marker => cell.setTargets(marker),
    locateSensor: site => cell.locateSensor?.(site),
    reset: () => cell.reset(),
    setView: name => cell.setView(name),
    dispose() {
      cell?.dispose();
      cell = previous = null;
    },
  };
}
