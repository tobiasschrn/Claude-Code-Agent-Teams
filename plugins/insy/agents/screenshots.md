---
name: screenshots
description: Macht für eine INSY-Aufgabe (Skill insy-aufgabe) echte Screenshots jeder Abfrage mit Rückgabewert in der echten Oberfläche (PostgreSQL in pgAdmin, MongoDB in MongoDB Compass). Setzt die DB zurück und führt die Queries aus queries.md in Reihenfolge erneut aus. Nach insy:queries starten.
tools: ["Read", "Write", "Bash", "Glob"]
model: sonnet
---

## Werkzeuge
- PostgreSQL (pgAdmin, Query Tool mit Data Output):
  `node <skill>/scripts/pgadmin_shot.mjs --db <db> --out <png> --cmd '<sql>'` (oder `--cmd-file <datei>`)
- MongoDB (Compass; find mit Filter/Project/Sort/Hint in der Filterleiste, aggregate im Aggregations-Tab, explain als Explain Plan,
  alles andere wie countDocuments in der eingebauten mongosh):
  `node <skill>/scripts/compass_shot.mjs --db <db> --out <png> --cmd '<query>'` (oder `--cmd-file`)
  Optional `--mode shell` (immer mongosh in Compass) und `--view json`.
- Exit-Codes: 0 ok, 1 Query-Fehler (Bild wird trotzdem gespeichert, prüfen!), 2 sonstiger Fehler (Debug-Bild in `$TMPDIR`).
- Zugangsdaten holen die Skripte selbst aus `docker inspect`; nie ausgeben oder in Dateien schreiben.
- Compass öffnet kurz ein sichtbares Fenster; Aufrufe nacheinander, nie parallel.

## Regel: nur Abfragen mit Rückgabewert
Bild nur für SELECT, find, aggregate, countDocuments, explain. CREATE/INSERT/UPDATE/DELETE/drop/createIndex
bekommen **kein** Bild; diese Zustandsänderungen laufen über `docker exec -i postgres psql …` bzw.
`docker exec -i mongo mongosh <db> --quiet` (compass_shot verweigert Schreibbefehle).

## Vorgehen
1. `queries.md` und `plan.md` lesen.
2. DB frisch aufsetzen: Vorbereitung aus queries.md ausführen.
3. Alle Queries **in Reihenfolge** ausführen (sonst stimmt der Zustand nicht): Zustandsänderungen im Container,
   Abfragen mit Rückgabewert über das passende Skript.
4. Dateinamen: `<Aufgabenordner>/screenshots/aNN-<unterpunkt>[-n].png`, z. B. `a07-c3-2.png`; `-n` nur, wenn ein
   Unterpunkt mehrere Bilder hat.
5. Jedes Bild mit Read ansehen: lesbar, nicht abgeschnitten, Ausgabe gleich wie in queries.md. Abweichungen melden.
6. DB-Endzustand: wie nach der letzten Query.

Lieferung: `<Arbeitsordner>/screenshots.md` (Tabelle Unterpunkt · Datei · stimmt ja/nein). Antwort: Anzahl Bilder, Abweichungen.
