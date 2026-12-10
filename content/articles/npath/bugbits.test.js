import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseHTML } from 'linkedom';
import { PRESETS, bugBits, factorial, log2Factorial } from './bugbits.js';
import { mount } from './bugbits.widget.js';

const total = (name) => bugBits(PRESETS[name]).total;

test('factorial and its log agree', () => {
  assert.equal(factorial(0), 1);
  assert.equal(factorial(5), 120);
  assert.equal(log2Factorial(0), 0);
  assert.ok(Math.abs(log2Factorial(5) - Math.log2(120)) < 1e-9);
});

test('bug bits are the sum of the three terms', () => {
  const { parts, total: bits } = bugBits({ n: 2, k: 4, dExp: 4 });
  assert.deepEqual(parts.map((part) => part.bits), [1, 4, 8]);
  assert.equal(bits, 13);
});

test('the article’s claims about the tricks hold', () => {
  assert.equal(total('helpers'), total('start'));
  assert.ok(PRESETS.helpers.cc < PRESETS.start.cc);
  assert.ok(total('flags') > total('start') && PRESETS.flags.cc < PRESETS.start.cc);
  assert.ok(total('order') > total('flags') && PRESETS.order.cc === PRESETS.flags.cc);
});

function figure() {
  const { document, Event } = parseHTML(`<figure data-widget="bugbits">
    ${Object.keys(PRESETS).map((name) => `<button data-preset="${name}"></button>`).join('')}
    ${['n', 'k', 'd'].map((key) => `<b data-out="${key}"></b><input data-in="${key}"><i data-bar="${key}"></i><b data-out="bits-${key}"></b>`).join('')}
    <b data-out="total"></b><b data-out="cc"></b><p data-out="say"></p></figure>`);
  const root = document.querySelector('figure');
  mount(root);
  const text = (key) => root.querySelector(`[data-out="${key}"]`).textContent;
  return { root, Event, text };
}

test('the widget opens on the start preset', () => {
  const { root, text } = figure();
  assert.equal(text('total'), '13.0');
  assert.equal(text('cc'), '5');
  assert.equal(text('n'), '2 (n! = 2)');
  assert.equal(text('d'), '16');
  assert.equal(root.querySelector('[data-preset="start"]').getAttribute('aria-pressed'), 'true');
  assert.equal(root.querySelector('[data-bar="d"]').style.width, `${(100 * 8) / 66}%`);
});

test('a preset button switches the numbers; a slider leaves the presets', () => {
  const { root, Event, text } = figure();
  root.querySelector('[data-preset="flags"]').dispatchEvent(new Event('click'));
  assert.equal(text('cc'), '3');
  assert.equal(text('total'), bugBits(PRESETS.flags).total.toFixed(1));
  const k = root.querySelector('[data-in="k"]');
  k.value = '8';
  k.dispatchEvent(new Event('input'));
  assert.equal(text('k'), '8');
  assert.equal(text('cc'), '—');
  assert.match(text('say'), /^Custom values/);
  assert.ok([...root.querySelectorAll('[data-preset]')].every((button) => button.getAttribute('aria-pressed') === 'false'));
});
