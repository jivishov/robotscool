// Programs entered through the browser editor by the regression suite.
const readySequential = 'move("left", "ready")\nmove("right", "ready")';
const readyParallel = 'with parallel():\n    move("left", "ready")\n    move("right", "ready")';
const approach = 'with parallel():\n    move("left", "handoff")\n    move("right", "handoff")';

function exchange(from, to) {
  return [approach, `transfer("${from}", "${to}")`, `move("${from}", "home")`].join('\n');
}

function strand(arm, sites) {
  return [
    `for site in ${JSON.stringify(sites)}:`,
    `    move("${arm}", site)`,
    `    anchor("${arm}")`,
    `finish("${arm}")`,
  ].join('\n');
}

const bars = [['A1', 'B1'], ['A2', 'B2'], ['A3', 'B3']];
const diagonals = [['A1', 'B2'], ['A2', 'B1']];
const shiftDiagonals = [['A2', 'B3'], ['A3', 'B2']];

const build = (paths, arm = 'left') => paths.map(path => strand(arm, path)).join('\n');

export const lessonPrograms = {
  orient: {
    correct: readySequential,
    wrong: 'move("left", "ready")',
  },
  parallel: {
    correct: readyParallel,
    wrong: readySequential,
  },
  exchange: {
    correct: exchange('left', 'right'),
    wrong: 'move("left", "handoff")\ntransfer("left", "right")',
  },
  separate: {
    correct: build(bars),
    wrong: strand('left', bars.flat()),
  },
  continuous: {
    correct: strand('left', bars.flat()),
    wrong: build(bars),
  },
  debug: {
    correct: build(diagonals),
    wrong: build(bars.slice(0, 2)),
  },
  challenge: {
    correct: exchange('right', 'left') + '\n' + build(shiftDiagonals),
    wrong: exchange('right', 'left') + '\n' + build(bars.slice(1)),
    choice: 'crossed',
    wrongChoice: 'continuous',
    correctGeometryWrongHandling: build(shiftDiagonals, 'right'),
    unsafeExchange: 'move("right", "handoff")\ntransfer("right", "left")',
  },
};

export default lessonPrograms;
