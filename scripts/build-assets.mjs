import { mkdir, writeFile } from 'node:fs/promises';
import profile from '../data/profile.json' with { type: 'json' };

const out = new URL('../assets/', import.meta.url);
const mono = 'ui-monospace, SFMono-Regular, Consolas, monospace';

// Direction B palette — preview/preview-b.html
const themes = {
  light: {
    bg: '#f7f8f4',
    ink: '#14201d',
    muted: '#597068',
    line: '#cbd6d0',
    card: '#ffffff',
    accent: '#087e5b',
  },
  dark: {
    bg: '#0b1110',
    ink: '#d7f5e9',
    muted: '#8eada2',
    line: '#263c35',
    card: '#101917',
    accent: '#4ee3ad',
  },
};

const esc = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const svg = (w, h, body) =>
  `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><style>.mono{font-family:${mono}}@media (prefers-reduced-motion:reduce){.cursor{animation:none}}.cursor{animation:blink 1.8s steps(1,end) infinite}@keyframes blink{50%{opacity:0}}</style>${body}</svg>`;

const grid = (t) =>
  `<defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="${t.line}" stroke-opacity="0.55"/></pattern></defs><rect width="100%" height="100%" fill="${t.bg}"/><rect width="100%" height="100%" fill="url(#grid)"/>`;

const text = (x, y, v, size, color, extra = '') =>
  `<text x="${x}" y="${y}" class="mono" font-size="${size}" fill="${color}" ${extra}>${esc(v)}</text>`;

const wrap = (v, n) => {
  const rows = [''];
  for (const word of v.split(' ')) {
    const line = rows.at(-1);
    if (`${line} ${word}`.trim().length > n) rows.push(word);
    else rows[rows.length - 1] = `${line} ${word}`.trim();
  }
  return rows;
};

const save = (name, content) => writeFile(new URL(name, out), content);

await mkdir(out, { recursive: true });

for (const [mode, t] of Object.entries(themes)) {
  // Terminal header matching Direction B
  await save(
    `banner-${mode}.svg`,
    svg(
      830,
      248,
      `${grid(t)}<rect x="18" y="18" width="794" height="212" fill="${t.card}" stroke="${t.line}"/><path d="M18 51H812" stroke="${t.line}"/><circle cx="38" cy="34" r="4" fill="${t.accent}"/>${text(52, 38, 'adil@github:~/profile-readme', 12, t.muted)}${text(42, 82, '$ whoami', 13, t.accent)}${text(42, 128, profile.name, 42, t.ink, 'font-weight="700" letter-spacing="-1.5"')}${text(42, 164, profile.role, 14, t.muted)}${text(42, 188, profile.summary, 14, t.muted)}<rect class="cursor" x="42" y="208" width="9" height="2" fill="${t.accent}"/>`
    )
  );

  for (const label of ['FEATURED_WORK', 'STACK', 'NOW']) {
    await save(
      `label-${label.toLowerCase()}-${mode}.svg`,
      svg(830, 28, `${text(0, 18, `// ${label}`, 12, t.accent)}`)
    );
  }

  for (const p of profile.projects) {
    const lines = wrap(p.description, 88);
    const h = 86 + lines.length * 16;
    await save(
      `project-${p.number}-${mode}.svg`,
      svg(
        830,
        h,
        `<rect x="1" y="1" width="828" height="${h - 2}" fill="${t.card}" stroke="${t.line}"/>${text(16, 26, `[${p.number}] ${p.category}`, 11, t.accent)}${text(16, 50, p.name, 16, t.ink, 'font-weight="700"')}${lines.map((l, i) => text(16, 74 + i * 16, l, 12, t.muted)).join('')}`
      )
    );
  }

  for (const [i, [label, values]] of profile.stack.entries()) {
    const lines = wrap(values, 42);
    const h = 44 + lines.length * 16;
    await save(
      `stack-${String(i + 1).padStart(2, '0')}-${mode}.svg`,
      svg(
        400,
        h,
        `<rect x="0" y="0" width="400" height="${h}" fill="${t.card}"/><rect x="0" y="0" width="2" height="${h}" fill="${t.accent}"/>${text(14, 22, `${label}:`, 12, t.accent, 'font-weight="700"')}${lines.map((l, j) => text(14, 42 + j * 16, l, 12, t.ink)).join('')}`
      )
    );
  }

  const ctas = [
    ['portfolio', './portfolio', true],
    ['linkedin', 'linkedin', false],
    ['contact', 'contact', false],
  ];
  for (const [key, label, primary] of ctas) {
    const w = Math.ceil(24 + label.length * 8.4);
    await save(
      `cta-${key}-${mode}.svg`,
      svg(
        w,
        34,
        `<rect x="1" y="1" width="${w - 2}" height="32" fill="${t.card}" stroke="${primary ? t.accent : t.line}"/>${text(12, 22, label, 13, primary ? t.accent : t.ink)}`
      )
    );
  }

  // Now panel — dashed border, status prompt (matches Direction B)
  const nowH = 110;
  await save(
    `now-${mode}.svg`,
    svg(
      830,
      nowH,
      `<rect x="1" y="1" width="828" height="${nowH - 2}" fill="${t.card}" stroke="${t.line}" stroke-dasharray="5 4"/><text x="16" y="28" class="mono" font-size="13" fill="${t.muted}">Software Engineer at <tspan fill="${t.ink}" font-weight="700">System Logic</tspan>, Faisalabad. Shipping production React web</text>${text(16, 48, 'applications, Expo mobile clients, and API integrations.', 13, t.muted)}${text(16, 76, 'status:', 13, t.accent)}${text(78, 76, profile.availability, 13, t.muted)}`
    )
  );

  await save(
    `footer-${mode}.svg`,
    svg(
      830,
      40,
      `<path d="M0 1H830" stroke="${t.line}"/>${text(0, 26, '$', 13, t.ink)}${text(16, 26, 'open adilmasood.dev', 13, t.accent)}<rect class="cursor" x="178" y="16" width="8" height="14" fill="${t.accent}"/>`
    )
  );

  await save(
    `contribution-snake-${mode}.svg`,
    svg(
      830,
      112,
      `${grid(t)}<rect x="1" y="1" width="828" height="110" fill="${t.card}" stroke="${t.line}"/>${Array.from({ length: 75 }, (_, i) => {
        const c = [t.line, '#b9d8ca', '#82c8aa', t.accent, t.accent][(i * 7 + 3) % 5];
        return `<rect x="${26 + (i % 25) * 31}" y="${31 + Math.floor(i / 25) * 25}" width="15" height="15" fill="${c}"/>`;
      }).join('')}`
    )
  );
}
