import { locale, tr } from '../i18n/index.js'
import * as Blockly from 'blockly/core'
import * as English from 'blockly/msg/en'
import { icon } from './icons.js'
import './blocks.css'

// The same small vocabulary drives the palette, Blockly fields, saved drafts
// and Python output. The normal Python runner checks every generated program.
const commands = {
  home:          { label:tr('Home'), color:'#137864' },
  shoulder:      { label:tr('Shoulder'), color:'#7355b0', range:[-25, 35, 15], unit:'°' },
  elbow:         { label:tr('Elbow'), color:'#7355b0', range:[-30, 45, 15], unit:'°' },
  wrist:         { label:tr('Wrist'), color:'#7355b0', range:[-35, 35, 15], unit:'°' },
  open_gripper:  { label:tr('Open gripper'), color:'#3163a0' },
  close_gripper: { label:tr('Close gripper'), color:'#3163a0' },
  wait:          { label:tr('Wait'), color:'#aa531f', range:[1, 3, 1], unit:'s' },
  repeat:        { label:tr('Repeat'), color:'#aa531f', range:[2, 5, 3], unit:tr('times') }
}
const MAX_BLOCKS = 20
const id = kind => 'skills_' + kind
const kindOf = block => block.type.slice('skills_'.length)
const nameOf = block => commands[kindOf(block)].label
const messages = locale === 'az' ? await import('../i18n/blockly-az.js') : English
Blockly.setLocale(messages.default ?? messages)
const theme = Blockly.Theme.defineTheme('skills', {
  base: Blockly.Themes.Classic,
  fontStyle:{family:'"DM Sans", sans-serif', weight:'650', size:13},
  componentStyles:{
    workspaceBackgroundColour:'#fffdf5', insertionMarkerColour:'#253a6a',
    insertionMarkerOpacity:0.45, scrollbarColour:'#b6b4a6', scrollbarOpacity:0.6
  }
})
Blockly.Blocks[id('start')] = {
  init() {
    this.appendDummyInput().appendField(tr('▸  Start'))
    this.setColour('#36467e')
    this.setNextStatement(true)
    this.setDeletable(false)
    this.setMovable(false)
    this.contextMenu = false
  }
}
for (const [kind, {label, color, range, unit}] of Object.entries(commands)) {
  Blockly.Blocks[id(kind)] = {
    init() {
      const input = this.appendDummyInput().appendField(label)
      if (range) {
        const [min, max, value] = range
        input.appendField(new Blockly.FieldNumber(value, min, max, 1), 'VALUE').appendField(unit)
      }
      if (kind === 'repeat') this.appendStatementInput('BODY')
      this.setColour(color)
      this.setPreviousStatement(true)
      this.setNextStatement(true)
      this.contextMenu = false
    }
  }
}

function readStack(block) {
  const steps = []
  for (; block; block = block.getNextBlock()) {
    const kind = kindOf(block), step = {kind}
    if (commands[kind]?.range) step.value = block.getFieldValue('VALUE')
    if (kind === 'repeat') step.body = readStack(block.getInputTargetBlock('BODY'))
    steps.push(step)
  }
  return steps
}

function python(steps, indent = '') {
  return steps.map(({kind, value, body}) => body
    ? indent + 'for i in range(' + value + '):\n' + python(body, indent + '    ')
    : indent + kind + '(' + (value ?? '') + ')'
  ).join('\n')
}

// Never feed arbitrary localStorage data to the Blockly deserializer.
function valid(stacks, allowed) {
  let count = 0, repeat = false
  function check(steps) {
    return Array.isArray(steps) && steps.every(step => {
      if (!allowed.includes(step?.kind) || ++count > MAX_BLOCKS) return false
      const range = commands[step.kind].range
      if (!range && step.value !== undefined) return false
      if (range && (!Number.isInteger(step.value) || step.value < range[0] || step.value > range[1])) return false
      if (step.kind !== 'repeat') return step.body === undefined
      if (repeat) return false
      repeat = true
      return check(step.body)
    })
  }
  return Array.isArray(stacks) && stacks.length > 0 && stacks.length <= MAX_BLOCKS + 1 &&
    stacks.every((stack, i) => check(stack?.commands) && (i === 0 || (stack.commands.length &&
      Number.isFinite(stack.x) && Number.isFinite(stack.y))))
}

const tool = (action, title, svg) =>
  '<button type="button" data-block-action="' + action + '" aria-label="' + title + '" title="' + title + '">' + svg + '</button>'
const trash = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M9 5V3h6v2M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>'

export function mountBlocks(host, onEdit) {
  host.innerHTML = '<div class="skills-blocks">' +
    `<div class="sb-shelf"><span>${tr('Add a block')}</span><div data-block-palette></div></div>` +
    `<div class="sb-board" aria-label="${tr('Block workspace')}"></div>` +
    `<div class="sb-tools" data-empty-help="${tr('Tap or drag a block to start')}" role="group" aria-label="${tr('Edit blocks')}">` +
      `<select aria-label="${tr('Selected block')}" data-block-select></select>` +
      `<input type="number" data-block-value aria-label="${tr('Block number')}" hidden>` +
      tool('up',tr('Move block up'),icon('forward',16)) + tool('down',tr('Move block down'),icon('reverse',16)) +
      tool('delete',tr('Delete block'),trash) + tool('undo',tr('Undo edit'),icon('undo',16)) +
      tool('expand',tr('Expand blocks'),icon('expand',16)) +
    `</div><pre class="sb-preview" aria-label="${tr('Python preview')}" hidden></pre></div>`
  const root = host.firstElementChild
  const $ = selector => root.querySelector(selector)
  const palette = $('[data-block-palette]'), board = $('.sb-board'), preview = $('.sb-preview')
  const select = $('[data-block-select]'), number = $('[data-block-value]')
  const button = action => root.querySelector('[data-block-action=' + action + ']')
  const workspace = Blockly.inject(board, {
    theme, renderer:'zelos', media:'./', sounds:false, trashcan:false, disable:false, comments:false, collapse:false,
    grid:{spacing:20, length:2.8, colour:'#d6d2c4'},
    zoom:{controls:false, wheel:false, startScale:0.77, pinch:false},
    move:{scrollbars:true, drag:true, wheel:false}, maxBlocks:MAX_BLOCKS + 1,
    maxInstances:{[id('start')]:1, [id('repeat')]:1}
  })
  let mission, start, selected, lastEdit = '', expanded = false, disabled = false, disposed = false
  const slot = document.createElement('button')
  slot.type = 'button'
  slot.className = 'sb-first-step'
  slot.hidden = true
  slot.innerHTML = icon('plus', 14) + tr('Add Home here')
  slot.addEventListener('click', () => {
    if (slot.hidden || disabled || start.getNextBlock()) return
    add('home', start.nextConnection)
    select.focus({preventScroll:true})
  })
  board.append(slot)
  // Track the real Start block. Panning, expanding and browser zoom can
  // all move its connection relative to the surrounding HTML.
  function placeSlot() {
    slot.hidden = mission?.id !== 'skills-home' || !root.classList.contains('sb-empty') || !board.clientWidth
    if (slot.hidden) return
    const bounds = board.getBoundingClientRect()
    const startBox = start.getSvgRoot().getBoundingClientRect()
    slot.style.left = (startBox.left - bounds.left) + 'px'
    slot.style.top = (startBox.bottom - bounds.top + 5) + 'px'
  }
  const observer = new ResizeObserver(resize)
  observer.observe(board)

  function resize() {
    if (disposed || !board.clientWidth || !board.clientHeight) return
    Blockly.svgResize(workspace)
    // Leave room for the loop's extra indentation and lower edge.
    const height = mission?.blocks.includes('repeat') ? 264 : 219
    const scale = Math.max(.61, Math.min(expanded ? 1 : .83, board.clientWidth / 213, board.clientHeight / height))
    if (workspace.scale !== scale) workspace.setScale(scale)
    workspace.scroll(0, 0)
    placeSlot()
  }

  function build(steps, socket) {
    let first
    for (const step of steps) {
      const block = workspace.newBlock(id(step.kind))
      first ??= block
      if (step.value !== undefined) block.setFieldValue(step.value, 'VALUE')
      block.initSvg()
      block.render()
      socket?.connect(block.previousConnection)
      if (step.body) build(step.body, block.getInput('BODY').connection)
      socket = block.nextConnection
    }
    return first
  }

  function configure(next, snapshot) {
    mission = next
    const stacks = snapshot?.version === 1 && snapshot.mission === next.id && valid(snapshot.stacks, next.blocks)
      ? snapshot.stacks : [{commands:next.blockStarter ?? []}]
    palette.innerHTML = next.blocks.map(kind =>
      '<button type="button" data-block-add="' + kind + '" aria-label="' + tr('Add {block}', {block:commands[kind].label}) +
      '" style="--piece:' + commands[kind].color + '">' + icon('plus',15) + commands[kind].label + '</button>'
    ).join('')
    lastEdit = ''
    selected = null
    Blockly.Events.disable()
    try {
      workspace.clear()
      workspace.clearUndo()
      start = workspace.newBlock(id('start'))
      start.initSvg()
      start.render()
      start.moveBy(22, 18)
      build(stacks[0].commands, start.nextConnection)
      for (const stack of stacks.slice(1)) build(stack.commands).moveBy(stack.x, stack.y)
      workspace.scroll(0, 0)
    } finally {
      Blockly.Events.enable()
    }
    resize()
    update()
  }

  // The inspector is an alternative to precision dragging. It also makes
  // changes of values, ordering and deletion available using Tab and Enter.
  function inspect(blocks) {
    if (!blocks.includes(selected)) selected = blocks[0]
    select.replaceChildren(...blocks.map((block, i) =>
      new Option((i + 1) + '. ' + nameOf(block), block.id, false, block === selected)))
    select.hidden = !selected
    const range = selected && commands[kindOf(selected)].range
    number.hidden = !range
    if (range) {
      number.min = range[0]
      number.max = range[1]
      if (document.activeElement !== number) number.value = selected.getFieldValue('VALUE')
      number.setAttribute('aria-label', nameOf(selected) + (' ' + tr('number')))
    }
    for (const block of blocks) block.getSvgRoot().classList.toggle('sb-chosen', block === selected)
    const previous = selected?.getPreviousBlock()
    button('up').disabled = !previous || previous === start
    button('down').disabled = !selected?.getNextBlock()
    button('delete').disabled = !selected
    button('undo').disabled = !workspace.getUndoStack().length
    for (const item of palette.children) {
      item.disabled = blocks.length >= MAX_BLOCKS ||
        (item.dataset.blockAdd === 'repeat' && blocks.some(block => kindOf(block) === 'repeat'))
    }
    root.classList.toggle('sb-empty', blocks.length === 0)
    placeSlot()
  }

  function update() {
    if (disposed || !start || workspace.isDragging()) return
    const roots = workspace.getTopBlocks(true).filter(block => block !== start)
    const blocks = [start, ...roots].flatMap(block => block.getDescendants(true)).filter(block => block !== start)
    const steps = readStack(start.getNextBlock())
    const stacks = [{commands:steps}, ...roots.map(block => {
      const {x, y} = block.getRelativeToSurfaceXY()
      return {x, y, commands:readStack(block)}
    })]
    const snapshot = {version:1, mission:mission.id, stacks}
    if (!valid(stacks, mission.blocks)) {
      button('undo').disabled = !workspace.getUndoStack().length
      if (lastEdit === 'invalid') return
      lastEdit = 'invalid'
      preview.textContent = tr('Only use blocks from this lesson. Undo the last change or reset.')
      onEdit('', null, preview.textContent)
      return
    }
    inspect(blocks)
    const key = JSON.stringify(snapshot)
    if (key === lastEdit) return
    lastEdit = key
    const error = roots.length ? tr('Snap each loose block under Start or delete it.')
      : steps.some(step => step.body?.length === 0) ? tr('Put a movement inside Repeat.') : ''
    const source = python(steps)
    preview.textContent = error || source || tr('Add a block to see its Python.')
    onEdit(source, snapshot, error)
  }

  workspace.addChangeListener(event => {
    if (disposed) return
    if (event.type === Blockly.Events.VIEWPORT_CHANGE) { placeSlot(); return }
    if (event.type === Blockly.Events.SELECTED) {
      const block = workspace.getBlockById(event.newElementId)
      if (!block || block === start) return
      selected = block
    } else if (event.isUiEvent && event.type !== Blockly.Events.BLOCK_DRAG) return
    update()
  })

  function revealSelected() {
    if (disposed || !selected || selected.isDisposed()) return
    workspace.scrollBoundsIntoView(selected.getBoundingRectangleWithoutChildren())
  }

  function edit(action) {
    if (disabled) return
    Blockly.Events.setGroup(true)
    try { action() } finally { Blockly.Events.setGroup(false) }
    update()
    // A block can grow after a field edit or a nested insertion.
    requestAnimationFrame(revealSelected)
  }

  function add(kind, socket) {
    edit(() => {
      if (!socket) {
        const repeat = workspace.getBlocksByType(id('repeat'), false)[0]
        socket = repeat && kind !== 'home' ? repeat.getInput('BODY').connection : start.nextConnection
        while (socket.targetBlock()) socket = socket.targetBlock().nextConnection
      }
      selected = build([{kind}], socket)
    })
  }

  // Dropping a palette item uses the nearest real Blockly connection, including
  // the sockets inside a loop. Once inserted, Blockly handles all block drags.
  const line = document.createElement('div')
  line.className = 'sb-drop'
  line.hidden = true
  board.append(line)
  function dropPoint(x, y) {
    const bounds = board.getBoundingClientRect()
    if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) return
    const matrix = workspace.getCanvas().getScreenCTM()
    let closest, distance = Infinity
    for (const block of start.getDescendants(false)) {
      const sockets = [block.nextConnection, block.getInput('BODY')?.connection]
      for (const socket of sockets) {
        if (!socket) continue
        const point = new DOMPoint(socket.x, socket.y).matrixTransform(matrix)
        const score = Math.hypot((x - point.x) / 3, y - point.y)
        if (score < distance) {
          closest = socket
          distance = score
          line.style.left = point.x - bounds.left - 14 + 'px'
          line.style.top = point.y - bounds.top + 'px'
        }
      }
    }
    return closest
  }
  let drag
  palette.onpointerdown = event => {
    const item = event.target.closest('button')
    if (!event.isPrimary || event.button || !item || item.disabled || disabled) return
    item.setPointerCapture(event.pointerId)
    drag = {item, x:event.clientX, y:event.clientY}
  }
  palette.onpointermove = event => {
    if (!event.isPrimary || !drag) return
    const {item, x, y} = drag
    if (!drag.moving && Math.hypot(event.clientX - x, event.clientY - y) < 7) return
    drag.moving = true
    item.style.transform = 'translate(' + (event.clientX - x) + 'px,' + (event.clientY - y) + 'px)'
    item.classList.add('sb-dragging')
    line.hidden = !dropPoint(event.clientX, event.clientY)
  }
  palette.onpointerup = palette.onpointercancel = event => {
    if (!event.isPrimary || !drag) return
    const {item, moving} = drag
    drag = null
    if (!moving) return
    item.style.transform = ''
    item.classList.remove('sb-dragging')
    line.hidden = true
    if (event.type === 'pointercancel') return
    // A pointer capture emits click on release even away from the palette.
    const suppress = e => e.stopPropagation()
    item.addEventListener('click', suppress, {once:true})
    setTimeout(() => item.removeEventListener('click', suppress), 0)
    const socket = dropPoint(event.clientX, event.clientY)
    if (socket) add(item.dataset.blockAdd, socket)
  }

  const masked = []
  function expand(value) {
    expanded = value
    preview.hidden = !value
    root.classList.toggle('sb-expanded', value)
    if (value) {
      root.setAttribute('role', 'dialog')
      root.setAttribute('aria-modal', 'true')
      root.setAttribute('aria-label', tr('Block editor'))
      for (let node = root; node && node.id !== 'app'; node = node.parentElement) {
        for (const other of node.parentElement.children) {
          if (node !== other && !other.inert) {
            other.inert = true
            masked.push(other)
          }
        }
      }
    } else {
      for (const element of masked.splice(0)) element.inert = false
      for (const attr of ['role', 'aria-modal', 'aria-label']) root.removeAttribute(attr)
    }
    const control = button('expand')
    control.innerHTML = icon(value ? 'minimize' : 'expand',16)
    control.title = value ? tr('Return to mission') : tr('Expand blocks')
    control.setAttribute('aria-label', control.title)
    control.setAttribute('aria-expanded', String(value))
    if (!disabled) control.focus({preventScroll:true})
    resize()
    workspace.scroll(0,0)
  }

  select.onchange = () => {
    selected = workspace.getBlockById(select.value)
    update()
    revealSelected()
  }
  number.onchange = () => edit(() => {
    if (number.value) selected.setFieldValue(number.valueAsNumber, 'VALUE')
    number.value = selected.getFieldValue('VALUE')
  })
  number.onkeydown = event => { if (event.key === 'Enter') number.blur() }
  root.onkeydown = event => { if (expanded && event.key === 'Escape') expand(false) }
  root.onclick = event => {
    const target = event.target.closest('button')
    if (!target || target.disabled || disabled) return
    const {blockAdd, blockAction} = target.dataset
    if (blockAdd) add(blockAdd)
    else if (blockAction === 'expand') expand(!expanded)
    else if (blockAction === 'undo') workspace.undo(false)
    else if (selected && blockAction === 'delete') edit(() => selected.dispose(true))
    else if (selected && ['up','down'].includes(blockAction)) edit(() => {
      const first = blockAction === 'up' ? selected.getPreviousBlock() : selected
      const second = first.getNextBlock(), socket = first.previousConnection.targetConnection
      second.unplug(true)
      if (socket) socket.connect(second.previousConnection)
      else second.nextConnection.connect(first.previousConnection)
    })
  }

  return {
    configure, resize,
    highlight(line) {
      // Walk in the same order as the Python generator, including loop bodies.
      const program = []
      function visit(block) {
        for (; block; block = block.getNextBlock()) {
          program.push(block)
          if (block.getInput('BODY')) visit(block.getInputTargetBlock('BODY'))
        }
      }
      visit(start.getNextBlock())
      const active = program[line - 1]
      for (const block of program) block.getSvgRoot().classList.toggle('sb-running', block === active)
      if (active) workspace.scrollBoundsIntoView(active.getBoundingRectangleWithoutChildren())
    },
    setDisabled(value) {
      disabled = value
      root.inert = value
      if (value && expanded) expand(false)
    },
    dispose() {
      if (expanded) expand(false)
      disposed = true
      observer.disconnect()
      workspace.dispose()
      root.remove()
    }
  }
}
