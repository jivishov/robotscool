import { tr } from '../i18n/index.js'
import { icon } from './icons.js'
import { highlight, lineRange, newline } from './python.js'
import './editor.css'

export const pythonEditor = `<div class="editor-wrap">
  <div class="line-rail" aria-hidden="true"></div>
  <div class="code-surface">
    <pre aria-hidden="true" data-highlight></pre>
    <textarea aria-label="${tr('Python editor')}" data-editor maxlength="8192" wrap="soft" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" rows="5" placeholder="${tr('Type your program here')}" aria-keyshortcuts="Control+Enter Meta+Enter" aria-errormessage="editor-error"></textarea>
  </div>
</div>`

export function mountEditor(root, onRun) {
  const $ = selector => root.querySelector(selector)
  const editor = $('[data-editor]'), wrap = $('.editor-wrap')
  const paint = $('[data-highlight]'), expand = $('[data-action=expand-editor]')
  const desk = $('#control-desk'), dialog = $('.editor-dialog'), reference = $('.mirror')
  let source, previousLine, expanded = false
  const run = $('[data-action=run]')
  const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'
  run.title = tr('Run program (') + shortcut + ' + Enter)'
  $('[data-editor-shortcut]').textContent = shortcut + (' ' + tr('+ Enter to run'))

  // Numbers and highlights belong to each logical line. Visual wrapping
  // never inserts a newline into the program sent to the interpreter.
  function syncScroll() {
    paint.style.transform = 'translateY(' + -editor.scrollTop + 'px)'
  }
  function syncWidth() {
    if (!editor.clientWidth) return
    const width = editor.clientWidth + 'px'
    if (paint.style.width !== width) paint.style.width = width
    syncScroll()
  }
  function reveal(line) {
    const row = paint.children[line - 1]
    if (!row || !editor.clientHeight) return
    const top = row.offsetTop
    if (top < editor.scrollTop || top + row.offsetHeight > editor.scrollTop + editor.clientHeight) {
      editor.scrollTop = top - Math.max(0, (editor.clientHeight - row.offsetHeight) / 2)
    }
  }
  new ResizeObserver(syncWidth).observe(editor)
  function update(state) {
    const text = state.code ?? ''
    const python = state.mode === 'code'
    expand.hidden = !python
    expand.disabled = !!state.busy
    if (editor.value !== text) {
      editor.value = text
      editor.scrollTop = editor.scrollLeft = 0
    }
    const error = state.feedback?.kind === 'error' && Number.isInteger(state.feedback.line)
    const active = python && (state.busy ? state.activeLine : error && state.feedback.line)
    editor.readOnly = !!state.busy
    editor.setAttribute('aria-invalid', String(python && error))
    $('[data-action=jump-line]').hidden = !(python && error)
    if (source !== editor.value) {
      source = editor.value
      const lines = source.split('\n')
      wrap.toggleAttribute('data-wide-gutter', lines.length >= 1000)
      paint.innerHTML = lines.map((line, i) =>
        '<span class="paint-row"><span class="paint-number">' + String(i + 1).padStart(2, '0') +
        '</span><span class="paint-source">' + highlight(line) + '</span></span>'
      ).join('')
      previousLine = null
      syncWidth()
    }
    if (active !== previousLine) {
      const previous = paint.children[previousLine - 1]
      previous?.classList.remove('marked')
      previous?.firstElementChild.classList.remove('active-line')
      const row = paint.children[active - 1]
      if (row) {
        row.classList.add('marked')
        row.firstElementChild.classList.add('active-line')
        reveal(active)
      }
      previousLine = active
    }
    syncScroll()
  }

  // Reparent the same textarea to retain the native undo history and selection.
  // Native modal focus containment also covers the command guide.
  function setExpanded(value, focus = true) {
    if (expanded === value) return
    const scroll = [editor.scrollLeft, editor.scrollTop]
    expanded = value
    expand.setAttribute('aria-expanded', String(value))
    expand.setAttribute('aria-label', value ? tr('Restore editor size') : tr('Expand editor'))
    expand.title = expand.getAttribute('aria-label')
    expand.innerHTML = icon(value ? 'minimize' : 'expand', 17)
    if (value) {
      $('[data-editor-mission]').textContent = $('[data-mission-title]').textContent
      dialog.append(desk, reference)
      dialog.showModal()
    } else {
      dialog.close()
      dialog.before(desk, reference)
    }
    if (focus) editor.focus({preventScroll:true})
    editor.scrollTo(...scroll)
    syncWidth()
  }
  dialog.addEventListener('cancel', event => {
    event.preventDefault()
    setExpanded(false)
  })
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) setExpanded(false)
  })
  expand.addEventListener('click', () => setExpanded(!expanded))
  $('[data-action=jump-line]').addEventListener('click', () => {
    if (!previousLine) return
    editor.focus()
    editor.setSelectionRange(...lineRange(editor.value, previousLine))
    editor.scrollLeft = 0
    reveal(previousLine)
    syncScroll()
  })
  function runCode() {
    if (run.disabled) return
    if (expanded) {
      setExpanded(false, false)
      run.focus({preventScroll:true})
    }
    onRun()
  }
  editor.addEventListener('scroll', syncScroll)
  editor.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault()
      runCode()
      return
    }
    if (editor.readOnly) return
    const insert = newline(editor.value.slice(0, editor.selectionStart))
    if (insert === '\n') return
    event.preventDefault()
    if (editor.textLength + insert.length - (editor.selectionEnd - editor.selectionStart) > editor.maxLength) return
    // insertText preserves native undo. Fall back for engines without support.
    if (!document.execCommand?.('insertText', false, insert)) {
      editor.setRangeText(insert, editor.selectionStart, editor.selectionEnd, 'end')
      editor.dispatchEvent(new Event('input', {bubbles:true}))
    }
  })
  return { update, runCode, close() { setExpanded(false, false) } }
}
