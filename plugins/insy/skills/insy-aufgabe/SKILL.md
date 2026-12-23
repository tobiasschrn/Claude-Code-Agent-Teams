---
name: insy-aufgabe
description: "Für jede INSY-Aufgabe (HTL Villach, insy.htl-villach.at, SQL/PostgreSQL, MongoDB, Transaktionen, Normalformen, OLAP, NoSQL). Löst sie mit Subagents insy:zuteiler, insy:queries, insy:screenshots, insy:theorie und insy:reviewer: echte Abfragen, echte Screenshots, kurze Texte, Review."
---

# INSY-Aufgabe mit Subagents

**Pfade und Einstellungen** aus `~/.claude/team-config.md`: `<insy-ordner>` = Eintrag „INSY-Ordner“, `<insy-arbeit>` = „INSY-Arbeitsordner“, `<skill>` = Ordner dieser Datei. Jeder Agent-Auftrag beginnt mit diesen drei Zeilen (`<name> = <absoluter Pfad>`). Fehlen die Einträge: nachfragen und in `team-config.md` eintragen. Erster Start: fehlt `<skill>/scripts/node_modules`, `npm install --prefix <skill>/scripts` ausführen (lädt playwright-core; vorher kurz fragen).

Texte sehr kurz halten (Ergebnis 1 Satz, Warum 1–2 Sätze), Notiz ohne Datum/Verwandt-Kopf. Regeln zu Umfang, Ablage und Aufbau: `<insy-ordner>/insy-aufgaben-vorlage.md` (zuerst lesen).
- Aufgabenordner: `<insy-ordner>/aufgabe-NN-<thema>/` (Notiz, Abgabedatei, `screenshots/`)
- Arbeitsordner: `<insy-arbeit>/aufgabe-NN/` (plan.md, queries.md, screenshots.md)
- Datenbanken: Docker/OrbStack-Container `postgres` (User aus `team-config.md`, Eintrag „Postgres-User“) und `mongo`. Läuft OrbStack nicht: die Person bitten, es zu starten.

**Eigene Regeln der Person** (`~/.claude/team-regeln/alle.md` und `insy.md`, falls vorhanden): lesen, jedem Agent-Auftrag
mitgeben, sie gehen den Regeln hier vor. Korrekturen und Widersprüche nach `team-core:team-grundregeln` Abschnitt 6 klären.

## Ablauf (Haupt-Chat startet die Agents, gibt jedem Angabetext + beide Ordner + Aufgabennummer mit)
1. `insy:zuteiler` → plan.md. Kurz prüfen, ob die Zuteilung zur Angabe passt.
2. `insy:queries` → queries.md + Abgabedatei.
3. **Gleichzeitig in einer Nachricht:** `insy:screenshots` und `insy:theorie` (die Notiz verweist schon auf die Bildnamen).
4. `insy:reviewer` → Fix-Liste. Muss- und Sollte-Punkte an den zuständigen Agent geben (bei Query-Änderungen danach
   auch Screenshots und Text neu), dann erneut `insy:reviewer`. Höchstens 3 Runden, Ziel: keine Muss-Punkte.
5. Abschluss im Haupt-Chat: Embeds gegen `screenshots/` prüfen (`ls`), Notiz in INDEX und `htl-ueberblick` verlinken
   (UPDATE_PROTOCOL), der Person kurz berichten: Ergebnis, Note des Reviewers, was nicht automatisch getestet wurde.

Screenshot-Werkzeuge (echte Oberfläche): `scripts/pgadmin_shot.mjs` (PostgreSQL in pgAdmin, Query Tool) und `scripts/compass_shot.mjs` (MongoDB in Compass). Bilder **nur für Abfragen mit Rückgabewert** (SELECT, find, aggregate, countDocuments, explain); CREATE/INSERT/UPDATE/DELETE/drop/createIndex ohne Bild und ohne Embed in der Notiz.
