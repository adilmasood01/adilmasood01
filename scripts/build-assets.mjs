import { mkdir, writeFile } from 'node:fs/promises';
import profile from '../data/profile.json' with { type: 'json' };

const out = new URL('../assets/', import.meta.url);
const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const themes = {
  light: { bg: '#f7f8f4', ink: '#14201d', muted: '#597068', line: '#cbd6d0', card: '#ffffff', accent: '#087e5b' },
  dark: { bg: '#0b1110', ink: '#d7f5e9', muted: '#8eada2', line: '#263c35', card: '#101917', accent: '#4ee3ad' },
};

const esc = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const svg = (width, height, body) =>
  `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><style>.mono{font-family:${mono}}@media (prefers-reduced-motion:reduce){.cursor{animation:none}}.cursor{animation:blink 1.8s steps(1,end) infinite}@keyframes blink{50%{opacity:0}}</style>${body}</svg>`;

const grid = (theme) =>
  `<defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="${theme.line}" stroke-opacity="0.55"/></pattern></defs><rect width="100%" height="100%" fill="${theme.bg}"/><rect width="100%" height="100%" fill="url(#grid)"/>`;

const text = (x, y, value, size, color, extra = '') =>
  `<text x="${x}" y="${y}" class="mono" font-size="${size}" fill="${color}" ${extra}>${esc(value)}</text>`;

const save = (name, content) => writeFile(new URL(name, out), content);

await mkdir(out, { recursive: true });

for (const [mode, theme] of Object.entries(themes)) {
  await save(
    `banner-${mode}.svg`,
    svg(
      830,
      248,
      `${grid(theme)}
      <rect x="18" y="18" width="794" height="212" fill="${theme.card}" stroke="${theme.line}"/>
      <path d="M18 55H812" stroke="${theme.line}"/>
      <circle cx="40" cy="37" r="5" fill="${theme.accent}"/>
      ${text(56, 42, profile.terminal.path, 15, theme.muted)}
      ${text(46, 91, profile.terminal.prompt, 18, theme.accent)}
      <rect class="cursor" x="${48 + profile.terminal.prompt.length * 11}" y="77" width="9" height="16" fill="${theme.accent}"/>
      <text x="44" y="146" font-family="Georgia,serif" font-size="54" font-weight="bold" letter-spacing="-2" fill="${theme.ink}">${esc(profile.name)}</text>
      ${text(46, 179, profile.role, 19, theme.accent)}
      ${text(46, 206, profile.summary, 17, theme.muted)}`
    )
  );
}
