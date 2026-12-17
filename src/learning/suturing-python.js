import { tr } from '../i18n/index.js';
// A finite Python subset. Parse data into commands; student text is never executed as JavaScript.
const SIGNATURES = new Map([
  ["move", 2],
  ["move_to", 4],
  ["anchor", 1],
  ["drive", [1, 2]],
  ["catch_shuttle", 1],
  ["draw", 1],
  ["finish", 1],
  ["transfer", 2],
]);
const RESERVED = new Set([
  "with",
  "for",
  "in",
  "as",
  "if",
  "else",
  "while",
  "import",
  "from",
  "class",
  "def",
  "return",
  "True",
  "False",
  "None",
  "and",
  "assert",
  "async",
  "await",
  "break",
  "continue",
  "del",
  "elif",
  "except",
  "finally",
  "global",
  "is",
  "lambda",
  "nonlocal",
  "not",
  "or",
  "pass",
  "raise",
  "try",
  "yield",
  "parallel",
]);
const IDENTIFIER = /^[a-zA-Z][a-zA-Z0-9_]*$/;

export class ProgramError extends Error {
  constructor(message, line = 1) {
    super(message);
    this.line = line;
  }
}

function fail(message, line) {
  throw new ProgramError(message, line);
}

function readLine(raw, index) {
  const line = index + 1;
  if (raw.length > 256) fail(tr('Keep each line within 256 characters.'), line);
  if (raw.includes("\t"))
    fail(tr('Indent with spaces so the block is unambiguous.'), line);
  let quote = "";
  let code = "";
  for (const ch of raw) {
    if (ch === "#" && !quote) break;
    code += ch;
    if (ch === quote) quote = "";
    else if (!quote && (ch === '"' || ch === "'")) quote = ch;
  }
  if (quote) fail(tr('Close the quoted string on this line.'), line);
  return {
    code: code.trim(),
    indent: code.length - code.trimStart().length,
    line,
  };
}

function atom(value, line, signatures) {
  const s = value.trim();
  if (/^"[^"\\]*"$/.test(s) || /^'[^'\\]*'$/.test(s))
    return { literal: s.slice(1, -1) };
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(s) && Number.isFinite(Number(s)))
    return { literal: Number(s) };
  if (IDENTIFIER.test(s) && !RESERVED.has(s) && !signatures.has(s)) return { variable: s };
  if (signatures.has("read")) {
    const offset = /^([a-zA-Z][a-zA-Z0-9_]*)\s*([+-])\s*(\d+(?:\.\d+)?)$/.exec(s);
    if (offset) return { variable: variable(offset[1],line,signatures), offset: Number(offset[2]+offset[3]) };
  }
  fail(tr('Use a quoted name, a number, or a variable defined earlier.'), line);
}

function args(text, line, signatures) {
  // Arguments are scalar robot names and numbers. A comma in a string has no use in this vocabulary.
  if (!text.trim()) return [];
  const parts = text.split(",");
  if (!parts.at(-1).trim()) parts.pop();
  if (parts.length > 16) fail(tr('Use at most 16 values in a list.'), line);
  return parts.map((s) => atom(s, line, signatures));
}

function expression(text, line, signatures) {
  if (text.startsWith("[") && text.endsWith("]"))
    return { list: args(text.slice(1, -1), line, signatures) };
  return atom(text, line, signatures);
}

function variable(name, line, signatures) {
  if (!IDENTIFIER.test(name) || RESERVED.has(name) || signatures.has(name))
    fail(tr('Choose a simple variable name.'), line);
  return name;
}

function parse(source, signatures, unknownCommand) {
  if (typeof source !== "string" || source.length > 8192)
    fail(tr('Programs may contain up to 8,192 characters.'), 1);
  const raw = source.split(/\r?\n/);
  if (raw.length > 160) fail(tr('Programs may contain up to 160 lines.'), 161);
  const rows = raw.map(readLine).filter((row) => row.code);
  if (!rows.length) fail(tr('Write a robot command to run a program.'), 1);
  let cursor = 0;
  function block(indent, depth) {
    if (depth > 4) fail(tr('Use at most four nested blocks.'), rows[cursor].line);
    const result = [];
    while (cursor < rows.length && rows[cursor].indent >= indent) {
      const { code, line, indent: actual } = rows[cursor++];
      if (actual !== indent)
        fail(tr('Align this line with the other commands in the block.'), line);
      const loop = /^for\s+([a-zA-Z][a-zA-Z0-9_]*)\s+in\s+(.+):$/.exec(code);
      if (signatures.has("read")) {
        const sensor = /^([a-zA-Z][a-zA-Z0-9_]*)\s*=\s*read\s*\((.*)\)$/.exec(code);
        if (sensor) {
          result.push({kind:"read", name:variable(sensor[1],line,signatures),
            values:[atom(sensor[2],line,signatures)],line});
          continue;
        }
        const branch = /^if\s+(.+?)\s*(<=|>=|==|!=|>|<)\s*(.+)\s*:$/.exec(code);
        if (branch) {
          if (!(rows[cursor]?.indent > indent)) fail(tr('Indent the commands under if.'),line);
          const yes=block(rows[cursor].indent,depth+1);
          let no=[];
          if (rows[cursor]?.indent===indent && /^else\s*:$/.test(rows[cursor].code)) {
            const other=rows[cursor++].line;
            if (!(rows[cursor]?.indent > indent)) fail(tr('Indent the commands under else.'),other);
            no=block(rows[cursor].indent,depth+1);
          }
          result.push({kind:"if",left:atom(branch[1],line,signatures),test:branch[2],
            right:atom(branch[3],line,signatures),yes,no,line});
          continue;
        }
      }
      if (loop || /^with\s+parallel\(\s*\)\s*:$/.test(code)) {
        const childIndent = rows[cursor]?.indent;
        if (!(childIndent > indent))
          fail(tr('Indent the commands that belong to this block.'), line);
        const body = block(childIndent, depth + 1);
        result.push(
          loop
            ? {
                kind: "for",
                name: variable(loop[1], line, signatures),
                values: expression(loop[2].trim(), line, signatures),
                body,
                line,
              }
            : { kind: "parallel", body, line },
        );
        continue;
      }
      const call = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*)\)$/.exec(code);
      if (call) {
        if (!signatures.has(call[1])) fail(unknownCommand, line);
        const values = args(call[2], line, signatures);
        const allowed = [signatures.get(call[1])].flat();
        if (!allowed.includes(values.length))
          fail(
            tr('{command} needs {count} argument(s).', {command: call[1], count: allowed.join(' ' + tr('or') + ' ')}),
            line,
          );
        result.push({ kind: call[1], values, line });
        continue;
      }
      const assign = /^([a-zA-Z][a-zA-Z0-9_]*)\s*=\s*(.+)$/.exec(code);
      if (assign) {
        result.push({
          kind: "assign",
          name: variable(assign[1], line, signatures),
          value: expression(assign[2].trim(), line, signatures),
          line,
        });
        continue;
      }
      fail(
        tr('Use a lab command, assignment, for loop, or with parallel() block.'),
        line,
      );
    }
    return result;
  }
  return block(0, 0);
}

export function compileSuturingProgram(source) {
  return compileWorkcellProgram(source, SIGNATURES,
    tr('Use a workcell command such as move, drive, catch_shuttle, draw, finish or transfer.'));
}

// Share the classroom syntax and execution limits. Each robot exposes only
// the actions its simulation can perform.
export function compileWorkcellProgram(source, signatures, unknownCommand) {
  return [...iterateWorkcellProgram(source,signatures,unknownCommand)];
}

// Execute one instruction at a time so a sensor value can reflect a change
// the learner just made. Existing workcells still compile to a flat array.
export function* iterateWorkcellProgram(source,signatures,unknownCommand,onDecision) {
  const ast = parse(source, signatures, unknownCommand);
  const names = new Map();
  let actions = 0;
  let visits = 0;
  function resolve(expr, line) {
    if ("literal" in expr) return expr.literal;
    if (expr.list) return expr.list.map((x) => resolve(x, line));
    if (!names.has(expr.variable))
      fail(tr('Define {name}, or quote it as a name.', {name: expr.variable}), line);
    const value=names.get(expr.variable);
    if (expr.offset === undefined) return value;
    if (!Number.isFinite(value) || !Number.isFinite(value+expr.offset))
      fail(tr('Add a distance to a number from a sensor.'),line);
    return value+expr.offset;
  }
  function command(node) {
    return {
      kind: node.kind,
      args: node.values.map((x) => resolve(x, node.line)),
      line: node.line,
    };
  }
  function* expand(nodes) {
    for (const node of nodes) {
      if (++visits > 512)
        fail(tr('This program exceeds the 512-step evaluation budget.'), node.line);
      if (node.kind === "for") {
        const list = resolve(node.values, node.line);
        if (!Array.isArray(list))
          fail(tr('A for loop needs a list of values.'), node.line);
        for (const value of list) {
          names.set(node.name, value);
          yield* expand(node.body);
        }
      } else if (node.kind === "assign") {
        names.set(node.name, resolve(node.value, node.line));
      } else if (node.kind === "if") {
        const x=resolve(node.left,node.line), y=resolve(node.right,node.line);
        if (!Number.isFinite(x) || !Number.isFinite(y))
          fail(tr('Compare two numbers. Save a sensor reading first.'),node.line);
        const pass={"<":x<y,">":x>y,"<=":x<=y,">=":x>=y,"==":x===y,"!=":x!==y}[node.test];
        onDecision?.({line:node.line, left:x, test:node.test, right:y, pass});
        yield* expand(pass ? node.yes : node.no);
      } else if (++actions > 160) {
        fail(tr('Use at most 160 robot actions per run.'),node.line);
      } else if (node.kind === "parallel") {
        if (
          node.body.length !== 2 ||
          node.body.some((x) => !["move", "move_to"].includes(x.kind))
        ) {
          fail(tr('Inside parallel(), include one move for each arm.'), node.line);
        }
        const moves = node.body.map(command);
        if (moves[0].args[0] === moves[1].args[0])
          fail(tr('A parallel move needs two different arms.'), node.line);
        yield { kind: "parallel", moves, line: node.line };
      } else {
        const reading = yield command(node);
        if (node.name) names.set(node.name,reading);
      }
    }
  }
  yield* expand(ast);
  if (!actions) fail(tr('The program needs at least one robot action.'), 1);
}
