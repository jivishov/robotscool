// Mission IDs, progress and programs are independent of the equipment on the bench.
export const ROBOTS = {
  so101: {name: 'SO-101', label: 'SO-101', description: 'Five joints and a hinged jaw. Watch the moving finger close against the fixed one.'},
  openarm: {name: 'Single OpenArm', label: 'OpenArm 2.0', description: 'Seven joints and a two-finger gripper. Both fingers move toward the center.'},
  'dual-openarm': {name: 'Bimanual OpenArm', label: 'Twin OpenArm', description: 'Two seven-joint arms on one column. Select Full robot to see both arms and their cameras.'},
  'dual-so101': {name: 'Twin SO-101', label: 'Twin SO-101', description: 'Control a matched pair of compact arms, each with one moving finger.'},
};

export function pairedTask(series, mission) {
  return series === 'medical' || series === 'suturing' || !!mission.scene?.openarm;
}

export function robotChoices(series, mission) {
  if (mission.scene?.openarm) return ['dual-openarm', 'openarm', 'so101'];
  if (pairedTask(series, mission)) return ['dual-so101', 'dual-openarm', 'openarm', 'so101'];
  return series === 'skills' ? ['openarm', 'so101'] : ['so101', 'openarm'];
}

export function singleWithClamp(series, mission, robot) {
  return pairedTask(series, mission) && (robot === 'so101' || robot === 'openarm');
}
