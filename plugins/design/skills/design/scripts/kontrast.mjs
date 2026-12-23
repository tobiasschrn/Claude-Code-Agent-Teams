#!/usr/bin/env node
// Kontrastverhältnis nach WCAG 2.x zwischen Textfarbe und Hintergrund.
//   node kontrast.mjs <textfarbe> <hintergrund> [<textfarbe> <hintergrund> ...]
// Farben als #rgb, #rrggbb oder rgb(r,g,b). Ausgabe: Verhältnis + ob Fließtext (4,5) und große Schrift (3,0) bestehen.
const hex = (c) => {
  c = c.trim();
  const m = c.match(/^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/i);
  if (m) return m.slice(1, 4).map(Number);
  c = c.replace('#', '');
  if (c.length === 3) c = [...c].map((x) => x + x).join('');
  if (!/^[0-9a-f]{6}$/i.test(c)) throw new Error(`Farbe nicht lesbar: ${c}`);
  return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
};
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const a = process.argv.slice(2);
if (a.length < 2 || a.length % 2) { console.log('node kontrast.mjs <textfarbe> <hintergrund> [...]'); process.exit(1); }
for (let i = 0; i < a.length; i += 2) {
  const [l1, l2] = [lum(hex(a[i])), lum(hex(a[i + 1]))].sort((x, y) => y - x);
  const r = (l1 + 0.05) / (l2 + 0.05);
  console.log(`${a[i]} auf ${a[i + 1]}: ${r.toFixed(2)}:1 · Fließtext ${r >= 4.5 ? 'ok' : 'NICHT ok'} · große Schrift ${r >= 3 ? 'ok' : 'NICHT ok'}`);
}
