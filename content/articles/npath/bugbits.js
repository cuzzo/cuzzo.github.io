// Bug Bits = log2(n! · k² · d²): the three terms, in bits, so they can be drawn as one bar.

export const MAX_BITS = 66;

export const PRESETS = {
  start: { n: 2, k: 4, dExp: 4, cc: 5, say: 'One function: 2 order-dependent steps, 4 states, NPath 16. Cyclomatic Complexity 5.' },
  helpers: { n: 2, k: 4, dExp: 4, cc: 2, say: 'Same logic chopped into 5 helpers. Each helper scores 2, but d traces through them: Bug Bits are unchanged.' },
  flags: { n: 4, k: 16, dExp: 3, cc: 3, say: 'Two ifs replaced by flags on a struct. Cyclomatic Complexity drops to 3, but the flags multiply the states by 4 and must be written before they’re read.' },
  order: { n: 5, k: 16, dExp: 3, cc: 3, say: 'One more step that must run in a certain order, but may not. Cyclomatic Complexity doesn’t move. n! does.' },
};

export function factorial(n) {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

export function log2Factorial(n) {
  let bits = 0;
  for (let i = 2; i <= n; i++) bits += Math.log2(i);
  return bits;
}

export function bugBits({ n, k, dExp }) {
  const parts = [
    { key: 'n', label: 'n!', bits: log2Factorial(n) },
    { key: 'k', label: 'k²', bits: 2 * Math.log2(k) },
    { key: 'd', label: 'd²', bits: 2 * dExp },
  ];
  return { parts, total: parts.reduce((sum, part) => sum + part.bits, 0) };
}
