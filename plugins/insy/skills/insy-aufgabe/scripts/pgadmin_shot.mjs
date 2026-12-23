#!/usr/bin/env node
// Echter pgAdmin-Screenshot: öffnet pgAdmin (Container pgadmin) mit Brave über Playwright,
// öffnet das Query Tool der DB, führt die Query aus und speichert das Fenster samt
// Editor und Data Output als PNG.
//
//   node pgadmin_shot.mjs --db <db> --out <png> (--cmd '<sql>' | --cmd-file <datei>)
//
// Zugangsdaten kommen zur Laufzeit aus `docker inspect` und werden nirgends gespeichert.
// Exit: 0 ok, 1 Query-Fehler (Screenshot trotzdem gespeichert), 2 sonstiger Fehler.

import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const require = createRequire(fileURLToPath(import.meta.url));
const { chromium } = require('playwright-core');

const BRAVE = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';
const VIEWPORT = { width: 1440, height: 900 };
const SERVER_NAME = 'postgres';
const SERVER_HOST = 'postgres'; // Hostname im gemeinsamen Docker-Netz
const QUERY_TIMEOUT_MS = 60_000;

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    if (!['db', 'out', 'cmd', 'cmd-file', 'cleanup'].includes(key)) throw new Error(`Unbekanntes Argument: ${argv[i]}`);
    args[key] = argv[i + 1];
  }
  if (!args.db || !args.out) throw new Error('--db und --out sind Pflicht');
  if (!args.cmd && !args['cmd-file']) throw new Error('--cmd oder --cmd-file angeben');
  const sql = args.cmd ?? readFileSync(args['cmd-file'], 'utf8');
  return { db: args.db, out: resolve(args.out), sql: sql.trim(), cleanup: args.cleanup };
}

function containerEnv(name) {
  const raw = execFileSync('docker', ['inspect', name, '--format', '{{range .Config.Env}}{{println .}}{{end}}']).toString();
  return Object.fromEntries(raw.trim().split('\n').map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
}

function pgadminUrl() {
  const running = execFileSync('docker', ['inspect', 'pgadmin', '--format', '{{.State.Running}}']).toString().trim();
  if (running !== 'true') execFileSync('docker', ['start', 'pgadmin']);
  const port = execFileSync('docker', ['port', 'pgadmin', '80/tcp']).toString().split('\n')[0].split(':').pop().trim();
  return `http://localhost:${port}`;
}

async function waitForLogin(page, url) {
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await page.goto(`${url}/login`, { waitUntil: 'domcontentloaded' });
      if (res && res.ok()) return;
    } catch { /* pgAdmin startet noch */ }
    await page.waitForTimeout(2000);
  }
  throw new Error('pgAdmin nicht erreichbar');
}

// pgAdmin-REST-Aufruf aus der eingeloggten Seite (mit CSRF-Token)
async function api(page, method, path, body) {
  return page.evaluate(async ({ method, path, body }) => {
    const headers = { [window.pgAdmin.csrf_token_header]: window.pgAdmin.csrf_token, 'Content-Type': 'application/json' };
    const res = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const text = await res.text();
    try { return { status: res.status, json: JSON.parse(text) }; } catch { return { status: res.status, json: null, text }; }
  }, { method, path, body });
}

async function ensureServer(page, pgEnv) {
  const list = await api(page, 'GET', '/browser/server/nodes/1');
  const servers = list.json?.result ?? list.json?.data ?? [];
  const found = servers.find((s) => s.host === SERVER_HOST);
  if (found) return { sid: found._id, label: found.label };
  const created = await api(page, 'POST', '/browser/server/obj/1/', {
    name: SERVER_NAME, host: SERVER_HOST, port: 5432, db: 'postgres',
    username: pgEnv.POSTGRES_USER, password: pgEnv.POSTGRES_PASSWORD, save_password: true,
    connection_params: [{ name: 'sslmode', value: 'prefer', keyword: 'sslmode' }],
  });
  const node = created.json?.node;
  if (!node) throw new Error(`Server anlegen fehlgeschlagen (HTTP ${created.status})`);
  return { sid: node._id, label: node.label };
}

// Der Dialog "Save query changes?" liegt im iframe des Query Tools
async function clickDontSave(page) {
  for (let i = 0; i < 10; i += 1) {
    for (const f of page.frames()) {
      const btn = f.locator('button', { hasText: /Don.t save/i }).first();
      if (await btn.isVisible().catch(() => false)) { await btn.click(); return true; }
    }
    await page.waitForTimeout(300);
  }
  return false;
}

const activeQueryTab = (page) => page.locator('.dock-tab.dock-tab-active:has([id*="tab-id-query-tool_"])').first();

// Schließt den aktiven Query-Tool-Tab ohne Speichern, solange sein Titel `titlePattern` enthält.
// Fremde Tabs aus Sitzung der Person bleiben unberührt.
async function closeActiveQueryTabs(page, titlePattern, max = 30) {
  for (let i = 0; i < max; i += 1) {
    const tab = activeQueryTab(page);
    if (!(await tab.count())) return;
    const title = (await tab.locator('[title^="Query Tool"]').getAttribute('title')) ?? '';
    if (!title.includes(titlePattern)) return;
    await tab.locator('button[aria-label="Close"]').click({ timeout: 5000 });
    await clickDontSave(page);
    await page.waitForTimeout(600);
  }
}

// Alte, von diesem Skript liegengebliebene Tabs (Titel enthält `pattern`) aktivieren und schließen
async function cleanupQueryTabs(page, pattern) {
  for (let i = 0; i < 30; i += 1) {
    const tab = page.locator('.dock-tab:has([id*="tab-id-query-tool_"])')
      .filter({ has: page.locator(`[title*="${pattern}"]`) }).first();
    if (!(await tab.count())) return;
    await tab.locator('.dock-tab-btn').dispatchEvent('click');
    await page.waitForTimeout(500);
    const before = await page.locator('.dock-tab:has([id*="tab-id-query-tool_"])').count();
    await closeActiveQueryTabs(page, pattern, 1);
    if ((await page.locator('.dock-tab:has([id*="tab-id-query-tool_"])').count()) >= before) return;
  }
}

async function waitForToasts(page) {
  // Erfolgs-/Hinweis-Popups verschwinden von selbst; kurz warten, damit sie nichts verdecken
  for (let i = 0; i < 16; i += 1) {
    const n = await page.locator('.notistack-SnackbarContainer > *').count();
    if (!n) return;
    await page.waitForTimeout(500);
  }
  await page.addStyleTag({ content: '.notistack-SnackbarContainer{display:none!important}' });
}

async function selectDatabase(page, serverLabel, db) {
  const entry = (text) => page.locator('.file-entry').filter({
    has: page.locator('.file-name', { hasText: new RegExp(`^${text}$`) }),
  }).first();
  const expand = async (text, child) => {
    await entry(text).waitFor({ timeout: 20_000 });
    for (let i = 0; i < 3; i += 1) {
      if (await entry(child).isVisible()) return;
      await entry(text).locator('.directory-toggle').click();
      try { await entry(child).waitFor({ timeout: 8000 }); return; } catch { /* nochmal */ }
    }
    throw new Error(`Knoten ${child} unter ${text} nicht gefunden`);
  };
  await expand('Servers', serverLabel);
  await expand(serverLabel, 'Databases');
  await expand('Databases', db);
  await entry(db).click();
  await page.waitForTimeout(500);
}

async function openQueryTool(page, db) {
  // Das Query Tool läuft in einem eigenen iframe (/sqleditor/panel/...)
  const before = new Set(page.frames());
  await page.getByRole('button', { name: /^Tools/ }).click();
  await page.getByRole('menuitem', { name: /^Query Tool/ }).click();
  let frame;
  for (let i = 0; i < 40 && !frame; i += 1) {
    frame = page.frames().find((f) => !before.has(f) && f.url().includes('/sqleditor/panel/'));
    if (!frame) await page.waitForTimeout(500);
  }
  if (!frame) throw new Error('Query Tool hat sich nicht geöffnet');
  if (!frame.url().includes(`database_name=${encodeURIComponent(db)}`)) throw new Error(`Query Tool hängt an falscher DB: ${frame.url()}`);
  const editor = frame.locator('.cm-content');
  await editor.waitFor({ timeout: 30_000 });
  await page.waitForTimeout(1000);
  return { frame, editor };
}

// Spalten des Ergebnisgitters auf den vollen Inhalt verbreitern (wie Doppelklick/Ziehen am
// Spaltenrand). pgAdmin misst headless etwas zu knapp und kürzt sonst mit "…".
async function fitColumns(frame) {
  await frame.evaluate(() => {
    const grid = document.querySelector('.rdg');
    if (!grid) return;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ');
    const widths = cols.map((w) => parseFloat(w));
    grid.querySelectorAll('[aria-colindex]').forEach((cell) => {
      const i = Number(cell.getAttribute('aria-colindex')) - 1;
      const inner = cell.firstElementChild ?? cell;
      const need = Math.max(cell.scrollWidth, inner.scrollWidth) + 20;
      if (need > widths[i]) widths[i] = Math.min(need, 900);
    });
    grid.style.gridTemplateColumns = widths.map((w) => `${Math.ceil(w)}px`).join(' ');
  });
}

async function runQuery(page, frame, editor, sql) {
  await editor.click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(sql);
  await page.keyboard.press('ControlOrMeta+Home');
  await page.keyboard.press('F5');
  await frame.waitForFunction(
    () => /Query returned successfully|Successfully run\. Total query runtime|ERROR:/.test(document.body.innerText),
    null, { timeout: QUERY_TIMEOUT_MS },
  );
  const failed = await frame.evaluate(() => /ERROR:/.test(document.body.innerText));
  if (!failed) {
    const dataTab = frame.getByRole('tab', { name: 'Data Output' });
    if (await dataTab.count()) await dataTab.first().click();
    await page.waitForTimeout(500);
    await fitColumns(frame);
  }
  await page.waitForTimeout(1000);
  return !failed;
}

async function main() {
  const { db, out, sql, cleanup } = parseArgs(process.argv.slice(2));
  const adminEnv = containerEnv('pgadmin');
  const pgEnv = containerEnv('postgres');
  const url = pgadminUrl();

  const browser = await chromium.launch({ executablePath: BRAVE, headless: true });
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 2 });
  try {
    await waitForLogin(page, url);
    await page.fill('input[name=email]', adminEnv.PGADMIN_DEFAULT_EMAIL);
    await page.fill('input[name=password]', adminEnv.PGADMIN_DEFAULT_PASSWORD);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => window.pgAdmin?.csrf_token, null, { timeout: 30_000 });
    await page.locator('.file-entry').first().waitFor({ timeout: 30_000 });

    const { sid, label } = await ensureServer(page, pgEnv);
    let conn;
    for (let i = 0; i < 3; i += 1) {
      conn = await api(page, 'POST', `/browser/server/connect/1/${sid}`, { password: pgEnv.POSTGRES_PASSWORD, save_password: true });
      if (conn.status < 400) break;
      await page.waitForTimeout(2000);
    }
    if (conn.status >= 400) {
      const msg = conn.json?.errormsg ?? conn.text ?? '';
      throw new Error(`Verbindung zum Server fehlgeschlagen (HTTP ${conn.status}: ${String(msg).slice(0, 200)})`);
    }
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.pgAdmin?.csrf_token, null, { timeout: 30_000 });
    await page.locator('.file-entry').first().waitFor({ timeout: 30_000 });
    await page.waitForTimeout(1500);

    if (cleanup) await cleanupQueryTabs(page, cleanup);
    await selectDatabase(page, label, db);
    if (process.env.PGSHOT_DEBUG) console.log('Tabs vorher:', await page.locator('.dock-tab [title^="Query Tool"]').count());
    const { frame, editor } = await openQueryTool(page, db);
    const ok = await runQuery(page, frame, editor, sql);
    await waitForToasts(page);
    await page.mouse.move(0, VIEWPORT.height - 1);

    mkdirSync(dirname(out), { recursive: true });
    await page.screenshot({ path: out });
    await closeActiveQueryTabs(page, `${db}/`, 1); // eigenen Tab wieder schließen
    await page.waitForTimeout(1500); // pgAdmin speichert den Sitzungszustand
    if (process.env.PGSHOT_DEBUG) console.log('Tabs nachher:', await page.locator('.dock-tab [title^="Query Tool"]').count());
    await page.waitForTimeout(1500); // pgAdmin speichert den Sitzungszustand
    console.log(`${ok ? 'OK' : 'QUERY-FEHLER'}: ${out}`);
    process.exitCode = ok ? 0 : 1;
  } catch (err) {
    const debug = join(tmpdir(), 'pgadmin_shot_debug.png');
    await page.screenshot({ path: debug }).catch(() => {});
    err.message += ` (Debug-Bild: ${debug})`;
    throw err;
  } finally {
    // Abmelden gibt die DB-Verbindungen der Sitzung frei (sonst "too many clients")
    await page.goto(`${url}/logout`, { timeout: 15_000 }).catch(() => {});
    await browser.close();
  }
}

main().catch((err) => {
  console.error(`Fehler: ${err.message}`);
  process.exit(2);
});
