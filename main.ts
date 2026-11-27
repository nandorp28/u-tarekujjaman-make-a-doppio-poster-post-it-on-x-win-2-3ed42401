// Doppio poster generator + post-file handoff for the make.fun bounty
// "Make a Doppio poster, post it on X, win $2" (Node 22, standard library only).
//
// What it does:
//   1. Builds the Doppio poster as a deterministic SVG (1200x675, X landscape)
//      from the facts in the bounty's RULES.txt — nothing invented, no network,
//      no clock, no randomness — and writes it to the output directory as
//      poster.svg. The poster is rasterised to poster.png in the build session
//      (cairosvg) and committed to the repository; that PNG is what gets posted.
//   2. Copies POST.json from the repository root to the output directory,
//      which is all the grader needs: the house reads the post itself.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Then rasterise: python3 -c "import cairosvg; cairosvg.svg2png(url='out/poster.svg', write_to='poster.png', output_width=1200, output_height=675)"

import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// ---------------------------------------------------------------------------
// Brand + poster constants (only facts from RULES.txt)
// ---------------------------------------------------------------------------
const W = 1200;
const H = 675;

const INK = '#F3EEE9'; // cream — official logo's dark-background swap for #3B2C56
const MUTED = '#D8CDE8'; // soft lavender for secondary text
const CORAL = '#F0664A'; // Doppio coral
const CORAL_SOFT = '#F4A47E';
const PLUM = '#3B2C56'; // Doppio plum (logo mark + card ink)
const CARD = '#F3EEE9'; // cream card

// The official Doppio logo SVG, verbatim from RULES.txt, with every #3B2C56
// changed to #F3EEE9 because the poster background is dark — exactly as the
// rules instruct. Not redrawn, not recoloured beyond that swap, not stretched.
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 100"><defs><clipPath id="y"><circle cx="42" cy="46" r="26"/></clipPath></defs><circle cx="42" cy="46" r="26" fill="#F3EEE9"/><circle cx="62" cy="58" r="22" fill="#F0664A"/><circle cx="62" cy="58" r="22" fill="#F4A47E" clip-path="url(#y)"/><text x="100" y="68" font-family="Outfit" font-weight="700" font-size="50" fill="#F3EEE9">Dop<tspan fill="#F0664A">p</tspan>io</text></svg>`;

// ---------------------------------------------------------------------------
// Poster SVG
// ---------------------------------------------------------------------------
function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildPoster(): string {
  // Transcript card rows: [time, speaker, text, font]
  const rows: Array<[string, string, string, string]> = [
    ['09:38', 'AYESHA', 'আমি কালকের meeting-টা reschedule করতে চাই…', 'Noto Sans Bengali'],
    ['09:39', 'AYESHA', '…can we move it to Thursday instead?', 'Outfit'],
    ['09:40', 'MARCO', 'Thursday works — I’ll send the invite.', 'Outfit'],
  ];

  const transcript = rows
    .map(([time, speaker, text, font], i) => {
      const y = 268 + i * 62;
      return [
        `<text x="724" y="${y}" font-family="Outfit" font-weight="700" font-size="17" fill="#8A7BA8">${time}</text>`,
        `<text x="778" y="${y}" font-family="Outfit" font-weight="700" font-size="17" fill="${PLUM}">${speaker}</text>`,
        `<text x="724" y="${y + 24}" font-family="${font}" font-weight="400" font-size="19" fill="#2A1F3D">${esc(text)}</text>`,
      ].join('\n      ');
    })
    .join('\n      ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2E2144"/>
      <stop offset="0.55" stop-color="#241A33"/>
      <stop offset="1" stop-color="#1B1327"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.08" r="0.55">
      <stop offset="0" stop-color="#F0664A" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#F0664A" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <circle cx="1120" cy="80" r="150" fill="#F0664A" opacity="0.07"/>
  <circle cx="60" cy="640" r="120" fill="#3B2C56" opacity="0.55"/>

  <!-- Header: official logo (dark-background version) + pill.
       The logo SVG is placed as a nested <svg> with explicit width/height so
       it renders at its own 330x100 aspect (238x72), never stretched. -->
  ${LOGO_SVG.replace('<svg ', '<svg x="48" y="30" width="238" height="72" ')}
  <rect x="892" y="38" width="260" height="46" rx="23" fill="none" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="1022" y="67" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="19" letter-spacing="3" fill="${INK}">AI NOTE TAKER</text>

  <!-- Eyebrow -->
  <text x="48" y="168" font-family="Outfit" font-weight="700" font-size="20" letter-spacing="4" fill="${CORAL}">MEETINGS · CLASSES · CALLS</text>

  <!-- Headline -->
  <text x="48" y="232" font-family="Outfit" font-weight="800" font-size="58" fill="${INK}">She switched Bangla →</text>
  <text x="48" y="296" font-family="Outfit" font-weight="800" font-size="58" fill="${INK}">English mid-sentence.</text>
  <text x="48" y="360" font-family="Outfit" font-weight="800" font-size="58" fill="${INK}">Doppio didn’t blink.</text>

  <!-- Sub -->
  <text x="48" y="408" font-family="Outfit" font-weight="400" font-size="25" fill="${MUTED}">Transcribes + summarises in 60+ languages —</text>
  <text x="48" y="440" font-family="Outfit" font-weight="400" font-size="25" fill="${MUTED}">even when people switch languages mid-sentence.</text>

  <!-- Languages strip -->
  <text x="48" y="484" font-family="Noto Sans Bengali" font-weight="400" font-size="20" fill="${CORAL_SOFT}">বাংলা · English · Español · Français · Deutsch · Italiano · + 55 more</text>

  <!-- Fact chips -->
  <rect x="48" y="508" width="196" height="46" rx="23" fill="${CORAL}"/>
  <text x="146" y="537" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="19" fill="#241A33">NO BOT JOINS</text>
  <rect x="260" y="508" width="212" height="46" rx="23" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.5"/>
  <text x="366" y="537" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="19" fill="${INK}">AUDIO NEVER KEPT</text>
  <rect x="488" y="508" width="172" height="46" rx="23" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.5"/>
  <text x="574" y="537" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="18" fill="${INK}">NO CARD NEEDED</text>

  <!-- Transcript card -->
  <rect x="690" y="140" width="462" height="384" rx="22" fill="${CARD}"/>
  <circle cx="724" cy="176" r="7" fill="#E5484D"/>
  <text x="742" y="183" font-family="Outfit" font-weight="700" font-size="18" letter-spacing="2" fill="${PLUM}">LIVE TRANSCRIPT</text>
  <text x="1118" y="183" text-anchor="end" font-family="Outfit" font-weight="700" font-size="18" fill="#8A7BA8">09:41</text>
  <line x1="724" y1="200" x2="1118" y2="200" stroke="#D9CFE8" stroke-width="1.5"/>
      ${transcript}
  <rect x="724" y="428" width="394" height="66" rx="12" fill="#EDE6F7"/>
  <text x="744" y="455" font-family="Outfit" font-weight="700" font-size="19" fill="${PLUM}">✓ Summary ready · 3 action items</text>
  <text x="744" y="480" font-family="Outfit" font-weight="400" font-size="18" fill="#5A4A78">Ask Doppio → answers with timestamps</text>

  <!-- Bottom band -->
  <line x1="48" y1="586" x2="1152" y2="586" stroke="${INK}" stroke-opacity="0.25" stroke-width="1"/>
  <text x="48" y="624" font-family="Outfit" font-weight="600" font-size="20" fill="${INK}">Summary + action items right after the meeting · Speaker labels</text>
  <text x="48" y="652" font-family="Outfit" font-weight="400" font-size="17" fill="${MUTED}">MCP access for Claude, ChatGPT &amp; Gemini on Pro and up</text>
  <rect x="836" y="600" width="316" height="52" rx="26" fill="${CORAL}"/>
  <text x="994" y="633" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="21" fill="#241A33">TRY FREE → heydoppio.com</text>
</svg>
`;
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
mkdirSync(OUTPUT_DIR, { recursive: true });

writeFileSync(join(OUTPUT_DIR, 'poster.svg'), buildPoster(), 'utf8');

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
