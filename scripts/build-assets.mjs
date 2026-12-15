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
      `${grid(theme)}<rect x="18" y="18" width="794" height="212" fill="${theme.card}" stroke="${theme.line}"/><path d="M18 51H812" stroke="${theme.line}"/><circle cx="38" cy="34" r="4" fill="${theme.accent}"/>${text(52, 38, profile.terminal.path, 12, theme.muted)}${text(42, 82, profile.terminal.prompt, 13, theme.accent)}${text(42, 128, profile.name, 42, theme.ink, 'font-weight="700" letter-spacing="-1.5"')}${text(42, 164, profile.role, 14, theme.muted)}${text(42, 188, profile.summary, 14, theme.muted)}<rect class="cursor" x="42" y="208" width="9" height="2" fill="${theme.accent}"/>`
    )
  );
}
