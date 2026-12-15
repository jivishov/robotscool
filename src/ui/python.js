// Only the colour layer uses markup. The editable source stays in a native
// textarea so selection, accessibility, the system keyboard and paste work.
const tokens = /#[^\n]*|"(?:\\[^\n]|[^"\\\n])*"?|'(?:\\[^\n]|[^'\\\n])*'?|\b(?:for|in|with|if|elif|else|and|or|not|True|False|while|break|continue|pass|def|return)\b|-?\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*(?=\s*\()|\b(?:arm|left|right|rover)\b/g
const escape = value => value.replace(/[&<>]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'}[c]))

export function highlight(source) {
  let start = 0, markup = ''
  for (const {0:token, index} of source.matchAll(tokens)) {
    const end = index + token.length
    const type = token.startsWith('#') ? 'comment' : /^['"]/.test(token) ? 'string'
      : /^-?\d/.test(token) ? 'number' : /^(arm|left|right|rover)$/.test(token) ? 'object'
      : /^\s*\(/.test(source.slice(end)) && !/^(if|elif|while|not)$/.test(token) ? 'call' : 'keyword'
    markup += escape(source.slice(start, index)) + '<span class="syntax-' + type + '">' + escape(token) + '</span>'
    start = end
  }
  return markup + escape(source.slice(start))
}

export function lineRange(text, line) {
  const lines = text.split('\n')
  const row = Math.min(Math.max(line, 1), lines.length) - 1
  const start = lines.slice(0, row).join('\n').length + Number(row > 0)
  return [start, start + lines[row].length]
}

export function newline(beforeCaret) {
  const line = beforeCaret.slice(beforeCaret.lastIndexOf('\n') + 1)
  const indent = line.match(/^[ \t]*/)[0]
  const opensBlock = /:\s*(?:#.*)?$/.test(line) && !/^\s*#/.test(line)
  return '\n' + indent + (opensBlock ? '    ' : '')
}
