import { tr } from '../i18n/index.js';
// Each course parses learner text into a bounded list of simulator commands.
// Variable names and literals stay inside the local interpreter.
import { JOINTS } from '../sim/joints.js';
import { compileSuturingProgram } from './suturing-python.js';

const LIMIT = { source: 3600, lines: 64, lineWidth: 150, tokens: 45, loops: 12, depth: 2, work: 1000, commands: 64 };
const joints = new Map(JOINTS.map(j => [j.name, j]));
const reserved = new Set(('arm rover range and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield').split(' '));
const identifier = '[A-Za-z_][A-Za-z_0-9]*';
const assignment = new RegExp('^(' + identifier + ')\\s*=(?!=)\\s*(.*)$');
const loopHeader = new RegExp('^for\\s+(' + identifier + ')\\s+in\\s+range\\s*\\((.*)\\)\\s*:$');
const holdingHeader = /^if\s+arm\.holding\s*\(\s*\)\s*:$/;
const call = new RegExp('^arm\\.(' + identifier + ')\\s*\\((.*)\\)$');

const roverCall = /^rover\.([A-Za-z_][A-Za-z_0-9]*)\s*\((.*)\)$/;
const skillCall = new RegExp('^(' + identifier + ')\\s*\\((.*)\\)$');
const skillCommands = new Map([
  ['home', null], ['open_gripper', null], ['close_gripper', null],
  ['turn', [-30, 30]], ['shoulder', [-25, 35]], ['elbow', [-30, 45]], ['wrist', [-35, 35]],
  ['wait', [1, 3]],
]);

export class LearnerError extends Error {
  constructor(line, message) {
    super(message);
    this.name = 'LearnerError';
    this.line = line;
  }
}

function reject(line, message) { throw new LearnerError(line, message); }

function checkName(name, line) {
  if (reserved.has(name)) reject(line, tr('Python already uses the name “{name}”. Try a name like angle.', {name}));
}

function readExpression(code, line) {
  const tokens = code.match(/[A-Za-z_][A-Za-z_0-9]*|[0-9]+|[^\s]/g) || [];
  if (tokens.length > LIMIT.tokens) reject(line, tr('Break this calculation into two shorter lines.'));
  if (!tokens.length) reject(line, tr('Give this command a number or a variable between the parentheses.'));
  let i = 0;

  function atom() {
    const token = tokens[i++];
    if (token === '+' || token === '-') return { kind: 'unary', operator: token, child: atom() };
    if (token === '(') {
      const expression = sum();
      if (tokens[i++] !== ')') reject(line, tr('Close the calculation with a right parenthesis ).'));
      return expression;
    }
    if (token && /^\d+$/.test(token)) {
      if (/^0\d*[1-9]/.test(token)) reject(line, tr('Write whole numbers without a zero in front, like 25.'));
      return { kind: 'number', value: Number(token) };
    }
    if (token && /^[A-Za-z_]/.test(token)) {
      checkName(token, line);
      return { kind: 'name', name: token };
    }
    reject(line, tr('Use a whole number or a variable here. You can join them with +, −, or *.'));
  }

  function product() {
    let left = atom();
    while (tokens[i] === '*') { i++; left = { kind: 'binary', operator: '*', left, right: atom() }; }
    return left;
  }
  function sum() {
    let left = product();
    while (tokens[i] === '+' || tokens[i] === '-') {
      const operator = tokens[i++];
      left = { kind: 'binary', operator, left, right: product() };
    }
    return left;
  }
  const result = sum();
  if (i !== tokens.length) reject(line, tr('Try one whole number or a calculation such as angle - 10.'));
  return result;
}

const labCall = /^(left|right)\.([A-Za-z_][A-Za-z_0-9]*)\s*\((.*)\)$/;
const pairedHeader = /^with\s+together\s*\(\s*\)\s*:$/;
const labZones = {left: ['HOME', 'PICKUP', 'EXCHANGE'], right: ['HOME', 'EXCHANGE', 'OUTPUT']};

function labAction(text, line) {
  const match = text.match(labCall);
  if (!match) reject(line, tr('Choose an arm and one move, like left.move(PICKUP).'));
  const [, arm, action, argument] = match;
  const target = argument.trim();
  if (action === 'move') {
    if (!labZones[arm].includes(target)) {
      reject(line, tr('The {arm} arm can move to {stations}. Use a station name in capitals.', {arm, stations: labZones[arm].join(', ')}));
    }
    return {arm, action, target};
  }
  if (!['open', 'close'].includes(action)) reject(line, tr('Choose move, open or close for the {arm} arm.', {arm}));
  if (target) reject(line, tr('The gripper needs empty parentheses. Try {arm}.{action}().', {arm, action}));
  return {arm, action};
}

function identify(text, line, seriesId) {
  const medical = seriesId === 'medical';
  if (seriesId === 'skills' && !text.startsWith('for ') && !assignment.test(text)) {
    if (text.startsWith('arm.')) reject(line, tr('Use the command name on its own in Python Skills. Try home() or shoulder(30).'));
    if (text.startsWith('while ')) reject(line, tr('Use a counted loop with range() so the arm knows when to stop.'));
    const match = text.match(skillCall);
    if (!match) reject(line, tr('Use parentheses after the command name, like home() or shoulder(30).'));
    const [, name, arg] = match;
    if (!skillCommands.has(name)) reject(line, tr('Check the spelling of “{name}” in the command guide.', {name}));
    if (!skillCommands.get(name)) {
      if (arg.trim()) reject(line, tr('Use empty parentheses for this command. Try {name}().', {name}));
      return { kind: 'skill', action: name, line };
    }
    return { kind: 'skill', action: name, expression: readExpression(arg, line), line };
  }
  if (pairedHeader.test(text)) {
    if (!medical) reject(line, tr('Two-arm programs run in the Bayou Shift training lab.'));
    return {kind: 'pair', body: [], line};
  }
  if (/^(?:left|right)\./.test(text)) {
    if (!medical) reject(line, tr('Choose Bayou Shift to control the left and right arms.'));
    return {kind: 'lab', action: labAction(text, line), line};
  }
  if (medical && (/^(?:arm|rover)\./.test(text) || text.startsWith('if '))) {
    reject(line, tr('Choose left or right in this training lab. Try left.move(PICKUP).'));
  }
  if (medical && text.startsWith('with ')) reject(line, tr('Write with together(): then indent one action for each arm.'));
  if (medical && /^(?:for\s+)?(?:left|right|together|HOME|PICKUP|EXCHANGE|OUTPUT)\s*(?:=|\s+in\s+)/.test(text)) {
    reject(line, tr('That name belongs to the training lab. Try a name like turns.'));
  }
  if (holdingHeader.test(text)) return { kind: 'guard', sensor: 'holding', body: [], line };
  if (text.startsWith('if ')) reject(line, tr('To test both jaw contacts, write if arm.holding(): and indent the moves below.'));
  let m = text.match(call);
  if (m) {
    if (!joints.has(m[1])) {
      const candidate = m[1].startsWith('grip') ? (' ' + tr('Try arm.gripper(65).')) : (' ' + tr('Try arm.base(30) or arm.gripper(25).'));
      reject(line, tr('The arm has no joint named “{name}”.', {name: m[1]}) + candidate);
    }
    return { kind: 'move', joint: m[1], expression: readExpression(m[2], line), line };
  }
  m = text.match(roverCall);
  if (m) {
    const [, action, argument] = m;
    if (action === 'park') {
      if (argument.trim()) reject(line, tr('Park uses no number. Write rover.park().'));
      return { kind: 'rover', action, line };
    }
    if (!['turn', 'drive'].includes(action)) reject(line, tr('Choose rover.turn(degrees), rover.drive(cm), or rover.park().'));
    return { kind: 'rover', action, expression: readExpression(argument, line), line };
  }
  if (text.startsWith('rover.')) reject(line, tr('Write rover.drive(10), rover.turn(15), or rover.park().'));
  if (text.startsWith('for ')) {
    m = text.match(loopHeader);
    if (!m) reject(line, tr('Write the loop header like for pulse in range(3): with a colon at the end.'));
    checkName(m[1], line);
    return { kind: 'loop', name: m[1], expression: readExpression(m[2], line), body: [], line };
  }
  m = text.match(assignment);
  if (m) {
    checkName(m[1], line);
    if (!m[2]) reject(line, tr('Put a number or calculation after the equals sign.'));
    return { kind: 'assign', name: m[1], expression: readExpression(m[2], line), line };
  }
  if (text.startsWith('arm.')) reject(line, tr('Use a joint name and parentheses, like arm.base(30).'));
  reject(line, tr('Use an arm move, a variable, a for loop with range(), or a grip check with if arm.holding():.'));
}

function parse(source, seriesId) {
  if (typeof source !== 'string' || source.length > LIMIT.source) reject(1, tr('Keep your program under {limit} characters.', {limit: LIMIT.source}));
  const rows = source.replace(/\r\n?/g, '\n').split('\n');
  if (rows.length > LIMIT.lines) reject(LIMIT.lines + 1, tr('Keep your program to {limit} lines. A loop can repeat moves.', {limit: LIMIT.lines}));
  const lines = [];
  rows.forEach((raw, index) => {
    const line = index + 1;
    if (raw.length > LIMIT.lineWidth) reject(line, tr('Use a shorter line. Each arm move can have a line of its own.'));
    const code = raw.split('#', 1)[0].trimEnd();
    if (!code.trim()) return;
    if (code.includes('\t')) reject(line, tr('Use spaces for the indent. Four spaces work well inside a loop.'));
    lines.push({ line, indent: code.length - code.trimStart().length, text: code.trimStart() });
  });
  let i = 0;
  function block(indent, depth) {
    const result = [];
    while (i < lines.length && lines[i].indent >= indent) {
      const { text, line, indent: actual } = lines[i++];
      if (actual !== indent) reject(line, tr('Line up this command with the others in the same block.'));
      const node = identify(text, line, seriesId);
      if (seriesId === 'skills' && skillCommands.has(node.name)) {
        reject(line, tr('“{name}” is a command. Give your variable its own name, like angle.', {name: node.name}));
      }
      if (['loop', 'guard', 'pair'].includes(node.kind)) {
        if (depth >= LIMIT.depth) reject(line, tr('Use at most two blocks inside each other.'));
        if (!lines[i] || lines[i].indent <= indent) reject(line, tr('Put an arm move on the next line with four spaces in front.'));
        node.body = block(lines[i].indent, depth + 1);
        if (node.kind === 'pair') {
          if (node.body.length !== 2 || node.body.some(child => child.kind !== 'lab')) {
            reject(line, tr('Indent exactly two actions under with together(): one for each arm.'));
          }
          if (node.body[0].action.arm === node.body[1].action.arm) {
            reject(node.body[1].line, tr('These actions use the same arm. Give one to the other arm or put them on separate beats.'));
          }
        }
        if (node.kind === 'guard') {
          const unsupported = node.body.find(child => child.kind !== 'move');
          if (unsupported) reject(unsupported.line, tr('Put joint moves inside this grip check. Set variables and start loops above it.'));
        }
      }
      result.push(node);
    }
    return result;
  }
  return block(0, 0);
}

function execute(statements, seriesId) {
  const env = new Map();
  const commands = [];
  let work = 0;
  let armStarted = false;
  let centimeters = 0;
  let degrees = 0;
  let labMoves = 0;

  function budget(line) {
    if (++work > LIMIT.work) reject(line, tr('This program does too much at once. Try a smaller loop.'));
  }

  const bindingValues = new Map();
  const indexLines = new Map();
  const noChanges = new Map();
  function calculate(op, left, right) {
    if (op === '+') return left + right;
    if (op === '-') return left - right;
    return left * right;
  }

  function value(expr, line) {
    budget(line);
    let number;
    let changes = noChanges;
    if (expr.kind === 'number') {
      number = expr.value;
    } else if (expr.kind === 'name') {
      if (!env.has(expr.name)) reject(line, tr('Give “{name}” a value before using it, like {name} = 30.', {name: expr.name}));
      return env.get(expr.name);
    } else if (expr.kind === 'unary') {
      const child = value(expr.child, line);
      if (expr.operator === '+') return child;
      number = -child.number;
      changes = new Map([...child.changes].map(([key, delta]) => [key, -delta]));
    } else {
      const left = value(expr.left, line), right = value(expr.right, line);
      number = calculate(expr.operator, left.number, right.number);
      // Follow the effect of changing each saved setting by one degree.
      // A name in an expression like span * 0 has no effect on the move.
      changes = new Map();
      for (const key of new Set([...left.changes.keys(), ...right.changes.keys()])) {
        const a = left.number + (left.changes.get(key) || 0);
        const b = right.number + (right.changes.get(key) || 0);
        const delta = calculate(expr.operator, a, b) - number;
        if (delta) changes.set(key, delta);
      }
    }
    if (!Number.isSafeInteger(number) || Math.abs(number) > 10000) reject(line, tr('Use small whole numbers between -10000 and 10000.'));
    return { number, changes };
  }

  function run(nodes, loops, guard = null) {
    for (const node of nodes) {
      budget(node.line);
      if (node.kind === 'guard') {
        // All arguments still validate before motion. The simulator samples
        // contact only when execution reaches this particular block instance.
        run(node.body, loops, { id: work, line: node.line, sensor: node.sensor });
        continue;
      }
      if (node.kind === 'lab' || node.kind === 'pair') {
        const actions = node.kind === 'lab' ? [node.action] : node.body.map(child => child.action);
        labMoves += actions.length;
        if (labMoves > LIMIT.commands) reject(node.line, tr('Keep this lab run to {limit} arm actions.', {limit: LIMIT.commands}));
        commands.push({index: commands.length, line: node.line, actions});
        continue;
      }
      if (node.kind === 'rover') {
        if (armStarted) reject(node.line, tr('Drive, turn and park first. Put the arm commands after the rover commands.'));
        const amount = node.expression ? value(node.expression, node.line).number : null;
        if (node.action === 'drive') {
          if (Math.abs(amount) > 100) reject(node.line, tr('Drive between −100 and 100 centimeters on one line.'));
          centimeters += Math.abs(amount);
        } else if (node.action === 'turn') {
          if (Math.abs(amount) > 180) reject(node.line, tr('Turn between −180° and 180° on one line.'));
          degrees += Math.abs(amount);
        }
        if (centimeters > 300 || degrees > 540) reject(node.line, tr('Shorten this trip to 300 cm of driving and 540° of turning per run.'));
        if (commands.length >= LIMIT.commands) reject(node.line, tr('Use up to {limit} moves in one run.', {limit: LIMIT.commands}));
        commands.push({ index: commands.length, line: node.line, rover: node.action, value: amount });
        continue;
      }
      const { number, changes } = node.expression ? value(node.expression, node.line) : { changes: noChanges };
      if (node.kind === 'assign') {
        const binding = node.name + '#' + work;
        bindingValues.set(binding, number);
        env.set(node.name, { number, changes: new Map(changes).set(binding, 1) });
      } else if (node.kind === 'loop') {
        if (number < 0 || number > LIMIT.loops) reject(node.line, tr('Choose a repeat count from 0 to {limit}.', {limit: LIMIT.loops}));
        for (let i = 0; i < number; i++) {
          const indexKey = '@' + node.line + '#' + work + '#' + i;
          indexLines.set(indexKey, node.line);
          env.set(node.name, { number: i, changes: new Map([[indexKey, 1]]) });
          run(node.body, [...loops, { line: node.line, iteration: i, count: number }]);
        }
      } else {
        armStarted = true;
        if (node.kind === 'skill') {
          const range = skillCommands.get(node.action);
          if (range && (number < range[0] || number > range[1])) {
            if (node.action === 'wait') reject(node.line, tr('Wait for 1, 2 or 3 seconds.'));
            reject(node.line, tr('Choose an angle from {min}° to {max}° for {action}().', {min: range[0], max: range[1], action: node.action}));
          }
        } else {
          const joint = joints.get(node.joint);
          if (number < joint.min || number > joint.max) {
            reject(node.line, tr('The {joint} can move from {min}° to {max}°. Try a number in that range.', {joint: node.joint, min: joint.min, max: joint.max}));
          }
        }
        if (commands.length >= LIMIT.commands) reject(node.line, tr('Fit this run into {limit} moves. Try fewer repeats.', {limit: LIMIT.commands}));
        const sources = [...changes.keys()];
        const bindings = sources.filter(key => bindingValues.has(key));
        const loopIndexes = [...new Set(sources.filter(key => indexLines.has(key)).map(key => indexLines.get(key)))];
        const action = node.kind === 'skill' ? { kind: node.action } : { joint: node.joint };
        if (node.expression) action.value = number;
        commands.push({
          index: commands.length, line: node.line, ...action,
          variables: [...new Set(bindings.map(binding => binding.split('#')[0]))],
          bindings: bindings.map(key => ({ key, value: bindingValues.get(key) })), loops: [...loops], loopIndexes, guard
        });
      }
    }
  }
  run(statements, []);
  if (!commands.length && seriesId === 'skills') reject(1, tr('Add a command to run. Try home().'));
  if (!commands.length) reject(1, seriesId === 'medical' ? tr('Add a lab move to try, like left.move(PICKUP).') : tr('Add an arm move to try, like arm.base(30).'));
  return { commands };
}

export function compileProgram(source, seriesId) {
  if (seriesId === 'suturing') return { commands: compileSuturingProgram(source) };
  return execute(parse(source, seriesId), seriesId);
}

// One decision per entered block. Opening the gripper in an admitted block
// does not change that earlier decision. A new loop iteration samples again.
export function admitMove(command, decisions, readHolding) {
  if (!command.guard) return true;
  const { guard } = command;
  const previous = decisions.at(-1);
  if (previous?.id === guard.id) return previous.value;
  const value = readHolding() === true;
  decisions.push({ ...guard, value });
  return value;
}

export function pythonForJoint(joint, value) {
  if (!joints.has(joint) || !Number.isFinite(value)) throw new TypeError(tr('Unknown joint or angle.'));
  return 'arm.' + joint + '(' + Math.round(value) + ')';
}
