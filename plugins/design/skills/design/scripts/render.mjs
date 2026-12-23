#!/usr/bin/env node
// Rendert HTML zu PNG oder PDF mit einem installierten Chrome/Chromium/Edge (keine npm-Pakete nötig, Node >= 22).
//
//   node render.mjs png  <seite.html> <aus.png> <breite> <höhe> [--full] [--scale 2]
//   node render.mjs pdf  <seite.html> <aus.pdf> <breite-mm> <höhe-mm>
//   node render.mjs pngmm <seite.html> <aus.png> <breite-mm> <höhe-mm> [--dpi 150] [--ohne-beschnitt 3]
//        → Print-Vorschau in echter Größe: Seite wird in mm geladen (wie beim PDF), PNG hat genau mm/25,4 × dpi Pixel.
//          --ohne-beschnitt 3 schneidet 3 mm rundum ab (Vorschau im Endformat).
//   Achtung bei png: <breite> <höhe> sind CSS-Pixel (Fenstergröße), nicht Zielpixel. Ausgabe = CSS-Pixel × --scale.
//   node render.mjs web  <seite.html> <ausordner>      → Ganzseiten-PNGs bei 390, 768, 1024, 1440 px
//   node render.mjs check                               → zeigt, ob ein Browser gefunden wird
//
// Browser-Pfad überschreiben: Umgebungsvariable CHROME_PATH.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { tmpdir, platform } from 'node:os';
import { pathToFileURL } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';

const KANDIDATEN = {
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  ],
  linux: ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'],
  win32: [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ],
};

function browser() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  return (KANDIDATEN[platform()] || []).find(existsSync);
}

function hilfe(msg) {
  if (msg) console.error(msg);
  console.log(readFileSync(new URL(import.meta.url)).toString().split('\n').slice(1, 13).join('\n'));
  process.exit(1);
}

async function starte() {
  const bin = browser();
  if (!bin) throw new Error('Kein Chrome/Chromium/Edge gefunden. Installieren oder CHROME_PATH setzen.');
  const profil = mkdtempSync(join(tmpdir(), 'design-render-'));
  const proc = spawn(bin, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profil}`, 'about:blank'],
    { stdio: 'ignore' });
  const portDatei = join(profil, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(portDatei); i++) await wait(100);
  if (!existsSync(portDatei)) throw new Error('Browser startet nicht.');
  const [port, pfad] = readFileSync(portDatei, 'utf8').trim().split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${pfad}`);
  await new Promise((ok, fehler) => { ws.onopen = ok; ws.onerror = fehler; });
  let id = 0; const offen = new Map(); const events = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && offen.has(d.id)) { const { ok, fehler } = offen.get(d.id); offen.delete(d.id); d.error ? fehler(new Error(d.error.message)) : ok(d.result); }
    else events.push(d);
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, fehler) => {
    const n = ++id; offen.set(n, { ok, fehler }); ws.send(JSON.stringify({ id: n, method, params, sessionId }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  await s('Page.enable');
  const ende = () => { try { ws.close(); } catch {} proc.kill(); try { rmSync(profil, { recursive: true, force: true }); } catch {} };
  return { s, ende };
}

async function lade(s, datei, breite, hoehe, scale = 1) {
  await s('Emulation.setDeviceMetricsOverride', { width: breite, height: hoehe, deviceScaleFactor: scale, mobile: breite < 600 });
  await s('Page.navigate', { url: pathToFileURL(resolve(datei)).href });
  for (let i = 0; i < 100; i++) {
    const r = await s('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true });
    if (r.result.value === 'complete') break; await wait(100);
  }
  await s('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
  await wait(400);
}

async function png(s, datei, aus, breite, hoehe, full, scale) {
  await lade(s, datei, breite, hoehe, scale);
  let clip;
  if (full) {
    const r = await s('Runtime.evaluate', { expression: 'Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)', returnByValue: true });
    clip = { x: 0, y: 0, width: breite, height: r.result.value, scale: 1 };
  }
  const { data } = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!full, ...(clip ? { clip } : {}) });
  mkdirSync(dirname(resolve(aus)), { recursive: true });
  writeFileSync(aus, Buffer.from(data, 'base64'));
  console.log(`PNG: ${aus} (${breite}×${full ? clip.height : hoehe}${scale !== 1 ? ` @${scale}x` : ''})`);
}

async function pdf(s, datei, aus, bmm, hmm) {
  await lade(s, datei, Math.round(bmm / 25.4 * 96), Math.round(hmm / 25.4 * 96));
  const { data } = await s('Page.printToPDF', { paperWidth: bmm / 25.4, paperHeight: hmm / 25.4, marginTop: 0,
    marginBottom: 0, marginLeft: 0, marginRight: 0, printBackground: true, preferCSSPageSize: true });
  mkdirSync(dirname(resolve(aus)), { recursive: true });
  writeFileSync(aus, Buffer.from(data, 'base64'));
  console.log(`PDF: ${aus} (${bmm}×${hmm} mm)`);
}

async function pngmm(s, datei, aus, bmm, hmm, dpi, beschnitt) {
  const px = (mm) => mm / 25.4 * 96;
  const scale = dpi / 96;
  await lade(s, datei, Math.round(px(bmm)), Math.round(px(hmm)), scale);
  const clip = { x: px(beschnitt), y: px(beschnitt), width: px(bmm - 2 * beschnitt), height: px(hmm - 2 * beschnitt), scale: 1 };
  const { data } = await s('Page.captureScreenshot', { format: 'png', clip, captureBeyondViewport: true });
  mkdirSync(dirname(resolve(aus)), { recursive: true });
  writeFileSync(aus, Buffer.from(data, 'base64'));
  const zb = Math.round((bmm - 2 * beschnitt) / 25.4 * dpi), zh = Math.round((hmm - 2 * beschnitt) / 25.4 * dpi);
  console.log(`PNG: ${aus} (${bmm - 2 * beschnitt}×${hmm - 2 * beschnitt} mm @${dpi} dpi ≈ ${zb}×${zh} px)`);
}

const [modus, ...a] = process.argv.slice(2);
if (modus === 'check') { const b = browser(); console.log(b ? `Browser: ${b}` : 'Kein Browser gefunden.'); process.exit(b ? 0 : 1); }
if (!['png', 'pdf', 'web', 'pngmm'].includes(modus)) hilfe();
const { s, ende } = await starte();
try {
  if (modus === 'png') {
    const [datei, aus, b, h] = a; if (!h) hilfe('Zu wenig Angaben.');
    const si = a.indexOf('--scale');
    await png(s, datei, aus, +b, +h, a.includes('--full'), si > -1 ? +a[si + 1] : 1);
  } else if (modus === 'pngmm') {
    const [datei, aus, b, h] = a; if (!h) hilfe('Zu wenig Angaben.');
    const di = a.indexOf('--dpi'), bi = a.indexOf('--ohne-beschnitt');
    await pngmm(s, datei, aus, +b, +h, di > -1 ? +a[di + 1] : 150, bi > -1 ? +a[bi + 1] : 0);
  } else if (modus === 'pdf') {
    const [datei, aus, b, h] = a; if (!h) hilfe('Zu wenig Angaben.');
    await pdf(s, datei, aus, +b, +h);
  } else {
    const [datei, ordner] = a; if (!ordner) hilfe('Zu wenig Angaben.');
    const name = resolve(datei).split(/[\\/]/).pop().replace(/\.html?$/, '');
    for (const b of [390, 768, 1024, 1440]) await png(s, datei, join(ordner, `${name}-${b}.png`), b, b < 600 ? 844 : 900, true, 1);
  }
} finally { ende(); }
