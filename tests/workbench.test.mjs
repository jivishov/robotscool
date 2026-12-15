import test from 'node:test';
import assert from 'node:assert/strict';
import { highlight, lineRange, newline } from '../src/ui/python.js';
import { presetCamera } from '../src/sim/camera-input.js';

test('Python paint preserves the editable source and treats strings and comments as text', () => {
  const example = 'if arm.base(-15) < 3:\n    read("a#b")  # <i>not tags</i> & "a"\n';
  const painted = highlight(example);
  const plain = painted.replace(/<\/?span[^>]*>/g, '').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
  assert.equal(plain, example);
  assert.ok(!painted.includes('<i>'));
  assert.match(painted, /class="syntax-string">"a#b"<\/span>/);
  assert.match(painted, /class="syntax-keyword">if<\/span>/);
  assert.match(painted, /class="syntax-number">-15<\/span>/);
  assert.match(painted, /class="syntax-call">read<\/span>/);
  assert.match(highlight('read("a\\"#b")'), /class="syntax-string">"a\\"#b"<\/span>/);
  assert.ok(!highlight('<button>run()</button>').includes('<button>'));
});

test('Error navigation handles empty and trailing lines and non-ASCII comments', () => {
  const source = '# 30°\n\n  arm.base(15)\n';
  assert.deepEqual(lineRange(source, 2), [6,6]);
  assert.equal(source.slice(...lineRange(source, 3)), '  arm.base(15)');
  assert.deepEqual(lineRange(source, 20), [source.length, source.length]);
  assert.deepEqual(lineRange('', 1), [0,0]);
});

test('Return keeps indentation and only adds a level for a block', () => {
  assert.equal(newline('for n in range(3):'), '\n    ');
  assert.equal(newline('for n in range(3):\n    if n > 0: # comment'), '\n        ');
  assert.equal(newline('    # Example:'), '\n    ');
  assert.equal(newline('    move("left", "ready")'), '\n    ');
  assert.equal(newline('home()'), '\n');
});

test('Camera input coalesces gestures, clamps motion, resets pending work and releases listeners', t => {
  let sequence = 0;
  const callbacks = new Map();
  const tick = () => {
    const current = [...callbacks.values()];
    callbacks.clear();
    current.forEach(callback => callback());
  };
  const original = [globalThis.requestAnimationFrame, globalThis.cancelAnimationFrame];
  globalThis.requestAnimationFrame = fn => { callbacks.set(++sequence, fn); return sequence; };
  globalThis.cancelAnimationFrame = id => callbacks.delete(id);
  t.after(() => {
    if (original[0]) globalThis.requestAnimationFrame = original[0];
    else delete globalThis.requestAnimationFrame;
    if (original[1]) globalThis.cancelAnimationFrame = original[1];
    else delete globalThis.cancelAnimationFrame;
  });
  const canvas = Object.assign(new EventTarget(), {
    dataset:{}, setAttribute() {}, hasAttribute(name) { return name === 'data-adjusted' && 'adjusted' in this.dataset; },
  });
  const key = (key, ctrlKey = false) => canvas.dispatchEvent(Object.assign(new Event('keydown',{cancelable:true}),{key, ctrlKey}));
  let wasAdjusted = false;
  const camera = presetCamera(canvas, () => {}, () => {
    wasAdjusted = canvas.hasAttribute('data-adjusted');
    camera.reset();
  });
  assert.equal(key('+',true),true, 'do not intercept browser zoom');
  for (let i=0;i<45;i++) {
    key('ArrowRight'); key('ArrowUp'); key('+');
  }
  assert.equal(callbacks.size, 1);
  tick();
  assert.equal(camera.zoom,2.8);
  assert.deepEqual(camera.angles(0,.3,.1,1.2),[1.2,Math.PI/2]);
  key('ArrowDown');
  assert.equal(key('Home'),false);
  tick();
  assert.equal(wasAdjusted,true);
  assert.deepEqual(camera.angles(0,.3,.1),[0,.3]);
  assert.equal(camera.zoom,1);
  assert.equal(canvas.hasAttribute('data-adjusted'),false);
  camera.dispose();
  key('ArrowUp');
  assert.equal(callbacks.size,0);
});
