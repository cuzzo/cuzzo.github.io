import { MAX_BITS, PRESETS, bugBits, factorial } from './bugbits.js';

const CUSTOM = 'Custom values: Bug Bits = log₂(n!) + 2·log₂(k) + 2·log₂(d).';

export function mount(root) {
  const input = (key) => root.querySelector(`[data-in="${key}"]`);
  const out = (key) => root.querySelector(`[data-out="${key}"]`);
  const presets = [...root.querySelectorAll('[data-preset]')];
  let preset = null;

  function draw() {
    const n = +input('n').value, k = +input('k').value, dExp = +input('d').value;
    const { parts, total } = bugBits({ n, k, dExp });
    out('n').textContent = `${n} (n! = ${factorial(n).toLocaleString('en-US')})`;
    out('k').textContent = String(k);
    out('d').textContent = (2 ** dExp).toLocaleString('en-US');
    out('total').textContent = total.toFixed(1);
    out('cc').textContent = preset ? String(preset.cc) : '—';
    out('say').textContent = preset ? preset.say : CUSTOM;
    for (const part of parts) {
      const bar = root.querySelector(`[data-bar="${part.key}"]`);
      bar.style.width = `${(100 * part.bits) / MAX_BITS}%`;
      out(`bits-${part.key}`).textContent = part.bits.toFixed(1);
    }
    for (const button of presets) button.setAttribute('aria-pressed', String(PRESETS[button.dataset.preset] === preset));
  }

  function pick(name) {
    preset = PRESETS[name];
    input('n').value = preset.n;
    input('k').value = preset.k;
    input('d').value = preset.dExp;
    draw();
  }

  for (const button of presets) button.addEventListener('click', () => pick(button.dataset.preset));
  for (const key of ['n', 'k', 'd']) input(key).addEventListener('input', () => { preset = null; draw(); });
  pick('start');
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-widget="bugbits"]').forEach(mount);
