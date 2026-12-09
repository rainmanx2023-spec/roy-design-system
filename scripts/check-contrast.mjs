// WCAG 2.2 contrast validation over resolved tokens. Fails the build on any pair below threshold.
// Text pairs require 4.5:1 (SC 1.4.3); large/UI-component pairs require 3:1 (SC 1.4.11).
import { readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const resolved = JSON.parse(readFileSync(`${root}/src/tokens/tokens.resolved.json`, 'utf8'));

function luminance(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) throw new Error(`Contrast check needs a hex color, got "${hex}". Use a primitive hex value for checked pairs.`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// [foreground var, background var, min ratio, label]
const pairs = [
  ['--color-text', '--color-bg', 4.5, 'body text on page'],
  ['--color-text', '--color-surface', 4.5, 'body text on surface'],
  ['--color-text-muted', '--color-bg', 4.5, 'muted text on page'],
  ['--color-text-muted', '--color-surface', 4.5, 'muted text on surface'],
  ['--button-primary-fg', '--button-primary-bg', 4.5, 'primary button label'],
  ['--button-primary-fg', '--button-primary-bg-hover', 4.5, 'primary button label (hover)'],
  ['--button-danger-fg', '--button-danger-bg', 4.5, 'danger button label'],
  ['--color-accent', '--color-bg', 4.5, 'accent text/links on page'],
  ['--color-accent', '--color-accent-subtle-bg', 4.5, 'accent text on subtle bg'],
  ['--color-error', '--color-bg', 4.5, 'error text'],
  ['--color-error', '--color-error-bg', 4.5, 'error text on error bg'],
  ['--color-success', '--color-success-bg', 4.5, 'success badge text'],
  ['--color-warning', '--color-warning-bg', 4.5, 'warning badge text'],
  ['--color-info', '--color-info-bg', 4.5, 'info badge text'],
  ['--input-fg', '--input-bg', 4.5, 'input text'],
  ['--color-focus-ring', '--color-bg', 3.0, 'focus ring (UI component)'],
  ['--input-border', '--color-bg', 3.0, 'input border (UI component)'],
  ['--tabs-indicator', '--color-surface', 3.0, 'active tab indicator (UI component)'],
];

let failures = 0;
for (const mode of ['light', 'dark']) {
  console.log(`\n[${mode}]`);
  for (const [fg, bg, min, label] of pairs) {
    const fgVal = resolved[mode][fg], bgVal = resolved[mode][bg];
    if (!fgVal || !bgVal) { console.log(`  MISSING ${label}: ${fg} / ${bg}`); failures++; continue; }
    const r = ratio(fgVal, bgVal);
    const ok = r >= min;
    if (!ok) failures++;
    console.log(`  ${ok ? 'PASS' : 'FAIL'} ${label}: ${r.toFixed(2)}:1 (min ${min}:1) ${fgVal} on ${bgVal}${ok ? '' : '  <- darken/lighten the foreground primitive or pick a stronger semantic step in tokens.json, then re-run npm run tokens'}`);
  }
}
console.log(failures === 0 ? `\ncontrast: all ${pairs.length * 2} pairs pass in light and dark.` : `\ncontrast: ${failures} pair(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
