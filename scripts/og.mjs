import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const mark = (size, x = 0, y = 0) => `
  <g transform="translate(${x} ${y}) scale(${size / 64})">
    <rect width="64" height="64" rx="14" fill="#0f2a4a"/>
    <path d="M18 50V30a14 14 0 0 1 28 0v20" fill="none" stroke="#c9922e" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 41h13m-5-5 5 5-5 5" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${mark(64)}</svg>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="85%" cy="10%" r="70%">
      <stop offset="0" stop-color="#1d4a7c"/>
      <stop offset="1" stop-color="#0b1f38"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  ${mark(120, 90, 90)}
  <text x="240" y="172" font-family="Georgia, 'Times New Roman', serif" font-size="76" fill="#ffffff">Schengen<tspan fill="#c9922e">Start</tspan></text>
  <text x="90" y="340" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#ffffff">Your legal start in the EU</text>
  <text x="90" y="420" font-family="Arial, Helvetica, sans-serif" font-size="38" fill="#c3cfdd">Ваш легальный старт в Евросоюзе</text>
  <rect x="90" y="480" width="120" height="6" rx="3" fill="#c9922e"/>
  <text x="90" y="540" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#ffffff">Attorney Angel Dimitrov · Sofia Bar Association</text>
  <text x="90" y="585" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#93a3b8">Residence · Work · EU Blue Card · Citizenship — schengenstart.com</text>
</svg>`;

await writeFile('public/favicon.svg', favicon);
await sharp(Buffer.from(og)).png().toFile('public/og.png');
await sharp(Buffer.from(favicon)).resize(32, 32).png().toFile('public/favicon.png');
await sharp(Buffer.from(favicon)).resize(180, 180).flatten({ background: '#0f2a4a' }).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(favicon)).resize(512, 512).png().toFile('public/logo.png');
console.log('generated public/og.png, favicon.svg, favicon.png, apple-touch-icon.png, logo.png');
