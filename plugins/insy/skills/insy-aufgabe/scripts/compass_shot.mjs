#!/usr/bin/env node
// Echter MongoDB-Compass-Screenshot: startet Compass über Playwright (_electron.launch),
// verbindet mit mongodb://localhost:27017, öffnet DB/Collection und zeigt die Abfrage
// in der passenden Compass-Ansicht:
//   find(...)[.sort/.limit/.skip/.hint]  -> Documents-Tab, Filter-Leiste + Options
//   ...explain(...)                       -> Explain Plan (Visual Tree)
//   aggregate([...])                      -> Aggregations-Tab im Text-Modus mit Vorschau
//   alles andere (countDocuments, ...)    -> eingebaute mongosh-Shell in Compass
//
//   node compass_shot.mjs --db <db> --out <png> (--cmd '<query>' | --cmd-file <datei>)
//                         [--mode auto|shell] [--view list|json]
//
// Nur für Abfragen mit Rückgabewert. Zustandsänderungen (insert/update/delete/drop/createIndex)
// über mongosh im Container ausführen, nicht hiermit.
// Exit: 0 ok, 1 Query-Fehler (Screenshot trotzdem gespeichert), 2 sonstiger Fehler.

import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const require = createRequire(fileURLToPath(import.meta.url));
const { _electron } = require('playwright-core');

const COMPASS = '/Applications/MongoDB Compass.app/Contents/MacOS/MongoDB Compass';
const MONGO_URI = 'mongodb://localhost:27017';
const WINDOW = { width: 1440, height: 900 };
const MIN_ZOOM = 0.6;
const EXPAND_MAX_DOCS = 2;
const WRITE_METHODS = /^(insert|update|replace|delete|remove|drop|create|rename|bulkWrite|findOneAnd)/;

// ---------- Argumente ----------
function parseArgs(argv) {
  const args = { mode: 'auto', view: 'list' };
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    if (!['db', 'out', 'cmd', 'cmd-file', 'mode', 'view'].includes(key)) throw new Error(`Unbekanntes Argument: ${argv[i]}`);
    args[key] = argv[i + 1];
  }
  if (!args.db || !args.out) throw new Error('--db und --out sind Pflicht');
  if (!args.cmd && !args['cmd-file']) throw new Error('--cmd oder --cmd-file angeben');
  const cmd = (args.cmd ?? readFileSync(args['cmd-file'], 'utf8')).trim();
  return { db: args.db, out: resolve(args.out), cmd, mode: args.mode, view: args.view };
}

// ---------- Query zerlegen (Aufrufkette mit Platzhalter-db mitschreiben) ----------
function parseQuery(cmd) {
  const calls = [];
  let collection = null;
  const chain = new Proxy({}, { get: (_, m) => (...a) => { calls.push({ m: String(m), a }); return chain; } });
  const coll = (name) => new Proxy({}, {
    get: (_, m) => (...a) => { collection = name; calls.push({ m: String(m), a }); return chain; },
  });
  const db = new Proxy({}, { get: (_, name) => (name === 'getCollection' ? (n) => coll(n) : coll(String(name))) });
  const tag = (t) => (v) => ({ __shell: `${t}(${v === undefined ? '' : JSON.stringify(v)})` });
  const ctx = { db, ObjectId: tag('ObjectId'), ISODate: tag('ISODate'), NumberDecimal: tag('NumberDecimal'), Date };
  try {
    vm.runInNewContext(cmd.replace(/;\s*$/, ''), ctx, { timeout: 1000 });
  } catch {
    return null; // nicht zerlegbar -> Shell
  }
  if (!collection || !calls.length) return null;
  return { collection, op: calls[0], chain: calls.slice(1) };
}

// Objekt im mongosh-Stil schreiben: { key: "wert", n: 1 }
function toShell(v, indent = 0, multiline = false) {
  const pad = (n) => ' '.repeat(n);
  if (v && typeof v === 'object' && v.__shell) return v.__shell;
  if (Array.isArray(v)) {
    if (!multiline) return `[${v.map((x) => toShell(x)).join(', ')}]`;
    return `[\n${v.map((x) => pad(indent + 2) + stageToShell(x, indent + 2)).join(',\n')}\n${pad(indent)}]`;
  }
  if (v && typeof v === 'object') {
    const entries = Object.entries(v);
    if (!entries.length) return '{}';
    const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
    return `{ ${entries.map(([k, x]) => `${key(k)}: ${toShell(x)}`).join(', ')} }`;
  }
  return JSON.stringify(v);
}

// Pipeline-Stufe: Stufen mit mehreren Feldern zeilenweise, damit im Editor nichts abgeschnitten wird
function stageToShell(stage, indent) {
  const entries = stage && typeof stage === 'object' && !stage.__shell ? Object.entries(stage) : [];
  if (entries.length !== 1) return toShell(stage);
  const [op, body] = entries[0];
  const isPlain = body && typeof body === 'object' && !Array.isArray(body) && !body.__shell;
  const fields = isPlain ? Object.entries(body) : [];
  if (fields.length < 2) return toShell(stage);
  const pad = ' '.repeat(indent + 2);
  const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
  const lines = fields.map(([k, x]) => `${pad}${key(k)}: ${toShell(x)}`);
  return `{ ${op}: {\n${lines.join(',\n')}\n${' '.repeat(indent)}} }`;
}

function planView(q, mode) {
  if (mode === 'shell' || !q) return { kind: 'shell' };
  if (WRITE_METHODS.test(q.op.m)) throw new Error(`${q.op.m} ändert Daten: über mongosh im Container ausführen, nicht fotografieren`);
  const names = q.chain.map((c) => c.m);
  const explain = names.includes('explain');
  if (q.op.m === 'find') {
    const known = new Set(['sort', 'limit', 'skip', 'hint', 'explain', 'projection']);
    if (names.some((n) => !known.has(n))) return { kind: 'shell' };
    const opt = { filter: q.op.a[0], project: q.op.a[1] };
    for (const c of q.chain) {
      if (c.m === 'projection') opt.project = c.a[0];
      else if (c.m !== 'explain') opt[c.m] = c.a[0];
    }
    return { kind: explain ? 'find-explain' : 'find', opt };
  }
  if (q.op.m === 'aggregate' && !names.length) return { kind: 'aggregate', pipeline: q.op.a[0] };
  return { kind: 'shell' };
}

// ---------- Compass-Bedienung ----------
async function launch() {
  const app = await _electron.launch({
    executablePath: COMPASS,
    // Compass prüft eigene CLI-Optionen; Playwrights --inspect/--remote-debugging-port sonst abgelehnt
    args: ['--ignore-additional-command-line-flags', MONGO_URI],
    timeout: 60_000,
  });
  const win = await app.firstWindow();
  // Immer auf den Hauptbildschirm (Retina), sonst landet das Fenster evtl. auf einem externen
  // Monitor mit anderer Größe/Skalierung und die Bilder werden uneinheitlich
  await app.evaluate(({ BrowserWindow, screen }, size) => {
    const b = BrowserWindow.getAllWindows()[0];
    const area = screen.getPrimaryDisplay().workArea;
    b.setBounds({ x: area.x, y: area.y, width: area.width, height: area.height });
    b.setContentSize(Math.min(size.width, area.width), Math.min(size.height, area.height));
    const [w, h] = b.getSize();
    b.setPosition(area.x + Math.round((area.width - w) / 2), area.y + Math.round((area.height - h) / 2));
  }, WINDOW);
  return { app, win };
}

async function dismissPopups(win) {
  for (const sel of ['[data-testid="welcome-modal"] [aria-label="Close modal"]', 'button:has-text("Got it")']) {
    const el = win.locator(sel).first();
    if (await el.isVisible().catch(() => false)) await el.click().catch(() => {});
  }
}

async function openCollection(win, db, collection) {
  await win.locator('[data-testid="sidebar-navigation-tree"]').waitFor({ state: 'attached', timeout: 60_000 });
  const dbItem = win.locator(`[data-testid$=".${db}"]`).first();
  await dbItem.waitFor({ timeout: 60_000 });
  await win.waitForTimeout(1500);
  await dismissPopups(win);
  const collItem = win.locator(`[data-testid$=".${db}.${collection}"]`).first();
  if (!(await collItem.isVisible().catch(() => false))) await dbItem.click();
  await collItem.waitFor({ timeout: 20_000 });
  await collItem.click();
  await win.locator('[data-testid="collection-header"]').waitFor({ timeout: 20_000 });
  await win.waitForTimeout(1500);
  await dismissPopups(win);
}

async function fillEditor(win, testid, text) {
  // focus() statt Klick: ein Klick in die leere Filterleiste trifft sonst "Generate query" (KI)
  const el = win.locator(`[data-testid="${testid}"] .cm-content`).first();
  await el.focus();
  await win.keyboard.press('Meta+a');
  await win.keyboard.press('Backspace');
  await win.keyboard.insertText(text);
  await win.keyboard.press('Escape'); // Autovervollständigung schließen
  await win.waitForTimeout(200);
}

async function setZoom(app, f) {
  await app.evaluate(({ BrowserWindow }, z) => BrowserWindow.getAllWindows()[0].webContents.setZoomFactor(z), f);
}

// Wie viele Pixel fehlen im größten scrollbaren Bereich des Arbeitsbereichs?
async function overflowPx(win) {
  return win.evaluate(() => {
    let max = 0;
    for (const n of document.querySelectorAll('[data-testid="workspace-tabs-container"] ~ * *, main *, [data-testid="collection"] *')) {
      const st = getComputedStyle(n);
      if (!/(auto|scroll)/.test(st.overflowY) || n.clientHeight < 50) continue;
      max = Math.max(max, n.scrollHeight - n.clientHeight);
    }
    return max;
  });
}

async function fitZoom(win, app, sel) {
  // Das Fenster ist auf die Bildschirmhöhe begrenzt: wie mit Cmd-Minus verkleinern, bis alles sichtbar ist
  for (let z = 1; z >= MIN_ZOOM - 0.001; z = Math.round((z - 0.1) * 10) / 10) {
    await setZoom(app, z);
    await win.waitForTimeout(700);
    const o = await overflowPx(win);
    if (process.env.SHOT_DEBUG) console.log('zoom', z, 'overflow', o);
    if (o <= 2) return;
  }
}

// Screenshot so, wie das Fenster ihn zeigt (Electron capturePage; stimmt auch bei Zoom)
async function capture(app, out) {
  const b64 = await app.evaluate(async ({ BrowserWindow }) => {
    const img = await BrowserWindow.getAllWindows()[0].webContents.capturePage();
    return img.toPNG().toString('base64');
  });
  const { writeFileSync } = await import('node:fs');
  writeFileSync(out, Buffer.from(b64, 'base64'));
}

async function errorShown(win) {
  return win.evaluate(() => Boolean(document.querySelector('[data-testid*="error" i]:not([data-testid*="boundary"])')
    && [...document.querySelectorAll('[data-testid*="error" i]')].some((e) => e.offsetParent && e.innerText.trim())));
}

async function showFind(win, app, opt, view, explain) {
  await win.locator('[data-testid="Documents-tab-button"]').click();
  await win.locator('[data-testid="query-bar"]').waitFor();
  const extras = ['project', 'sort', 'hint', 'skip', 'limit'].filter((k) => opt[k] !== undefined);
  if (extras.length) {
    const optsOpen = await win.locator('[data-testid="query-bar-option-sort-input"]').isVisible().catch(() => false);
    if (!optsOpen) await win.locator('[data-testid="query-bar-options-toggle"]').click();
  }
  if (opt.filter && Object.keys(opt.filter).length) await fillEditor(win, 'query-bar-option-filter-input', toShell(opt.filter));
  for (const k of ['project', 'sort', 'hint']) {
    if (opt[k] !== undefined) await fillEditor(win, `query-bar-option-${k}-input`, typeof opt[k] === 'string' ? JSON.stringify(opt[k]) : toShell(opt[k]));
  }
  for (const k of ['skip', 'limit']) {
    if (opt[k] !== undefined) await win.locator(`[data-testid="query-bar-option-${k}-input"]`).fill(String(opt[k]));
  }
  if (explain) {
    await win.locator('[data-testid="query-bar-explain-button"]').click();
    await win.getByText('Query Performance Summary').waitFor({ timeout: 30_000 });
    await win.waitForTimeout(1500);
    return !(await errorShown(win));
  }
  await win.locator('[data-testid="query-bar-apply-filter-button"]').click();
  await win.waitForTimeout(2000);
  await win.locator(`[data-testid="toolbar-view-${view}"]`).click().catch(() => {});
  await win.waitForTimeout(1000);
  const failed = await errorShown(win);
  if (!failed) {
    // eingeklappte Arrays/Unterdokumente aufklappen, damit der Inhalt zu sehen ist
    if (view === 'list') {
      const items = await win.locator('[data-testid="document-list-item"]').all();
      // Nur bei wenigen Treffern aufklappen, sonst passt die Liste nicht ins Fenster
      for (const item of items.length <= EXPAND_MAX_DOCS ? items : []) {
        await item.hover().catch(() => {});
        await item.locator('[data-testid="expand-document-button"]').click({ timeout: 2000 }).catch(() => {});
      }
      // Maus weg, sonst bleibt der Tooltip "Collapse all" über der Werkzeugleiste stehen
      await win.mouse.move(5, 5);
      await win.waitForTimeout(800);
    }
    await fitZoom(win, app, '[data-testid="document-list"]');
  }
  return !failed;
}

async function showAggregate(win, app, pipeline) {
  await win.locator('[data-testid="Aggregations-tab-button"]').click();
  await win.locator('[data-testid="pipeline-builder-toggle-as-text"]').click();
  await win.waitForTimeout(1000);
  const editor = win.locator('[data-testid="pipeline-as-text-workspace"] .cm-content, [data-testid="pipeline-as-text-editor"] .cm-content').first();
  await editor.waitFor({ timeout: 20_000 });
  await editor.focus();
  await win.keyboard.press('Meta+a');
  await win.keyboard.press('Backspace');
  await win.keyboard.insertText(toShell(pipeline, 0, true));
  await win.keyboard.press('Escape');
  await win.waitForTimeout(4000); // Text-Modus zeigt rechts die Vorschau der Ausgabe
  const failed = await errorShown(win);
  if (!failed) await fitZoom(win, app, '[data-testid="pipeline-results-list"], [data-testid="document-list"]');
  return !failed;
}

async function showShell(win, cmd) {
  await win.locator('[data-testid="collection-header-open-shell-button"]').click();
  const input = win.locator('[data-testid="shell-input"] .cm-content').first();
  await input.waitFor({ timeout: 30_000 });
  await win.waitForTimeout(2500); // "use(<db>)" läuft automatisch
  await input.focus();
  await win.keyboard.press('Meta+a');
  await win.keyboard.press('Backspace');
  await win.keyboard.insertText(cmd.replace(/\s*\n\s*/g, ' '));
  await win.keyboard.press('Escape');
  await win.keyboard.press('Enter');
  await win.waitForTimeout(3000);
  const out = await win.locator('[data-testid="shell-output"]').first().innerText();
  return !/(Error|Exception):/.test(out.split(cmd.slice(0, 20)).pop() ?? '');
}

async function main() {
  const { db, out, cmd, mode, view } = parseArgs(process.argv.slice(2));
  const q = parseQuery(cmd);
  const plan = planView(q, mode);
  const collection = q?.collection ?? cmd.match(/db\.(\w+)/)?.[1];
  if (!collection) throw new Error('Collection aus der Query nicht erkennbar');

  const { app, win } = await launch();
  try {
    await openCollection(win, db, collection);
    let ok;
    if (plan.kind === 'find' || plan.kind === 'find-explain') ok = await showFind(win, app, plan.opt, view, plan.kind === 'find-explain');
    else if (plan.kind === 'aggregate') ok = await showAggregate(win, app, plan.pipeline);
    else ok = await showShell(win, cmd);
    await win.mouse.move(5, WINDOW.height - 5);
    mkdirSync(dirname(out), { recursive: true });
    await capture(app, out);
    console.log(`${ok ? 'OK' : 'QUERY-FEHLER'} [${plan.kind}]: ${out}`);
    process.exitCode = ok ? 0 : 1;
  } catch (err) {
    const debug = join(tmpdir(), 'compass_shot_debug.png');
    await win.screenshot({ path: debug }).catch(() => {});
    err.message += ` (Debug-Bild: ${debug})`;
    throw err;
  } finally {
    // Compass hängt beim Beenden manchmal: Prozess notfalls hart beenden
    const proc = app.process();
    await Promise.race([app.close().catch(() => {}), new Promise((r) => setTimeout(r, 8000))]);
    if (proc.exitCode === null) proc.kill('SIGKILL');
  }
}

main().catch((err) => {
  console.error(`Fehler: ${err.message}`);
  process.exit(2);
});
