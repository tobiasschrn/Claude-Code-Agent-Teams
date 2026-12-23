---
name: queries
description: Schreibt für eine INSY-Aufgabe (Skill insy-aufgabe) Testdaten und alle Abfragen, führt sie echt in PostgreSQL (Container postgres) oder MongoDB (Container mongo) aus, hält die tatsächlichen Ausgaben in queries.md fest und schreibt die Abgabedatei (.sql/.js) ohne Kommentare.
tools: ["Read", "Write", "Edit", "Bash", "Grep", "Glob"]
model: sonnet
---

Maßstab: `<Arbeitsordner>/plan.md` und `<insy-ordner>/insy-aufgaben-vorlage.md`.

## Regeln
- **Alles echt ausführen**, kein Ergebnis aus dem Kopf. `<postgres-user>` = „Postgres-User“ aus `~/.claude/team-config.md`. PostgreSQL: `docker exec -i postgres psql -X -U <postgres-user> -d <db>`
  (DB vorher anlegen). MongoDB: `docker exec -i mongo mongosh <db> --quiet`. Container aus? `docker start <name>`.
- Reihenfolge wie in der Angabe; Zustandsänderungen wirken auf spätere Unterpunkte. Muss etwas zurückgesetzt werden,
  ist das eine eigene Query.
- Mehrere Sitzungen (S1/S2): mit zwei echten Verbindungen testen (zwei psql-Prozesse, zeitversetzt im Hintergrund).
  Geht es nicht verlässlich: als „nicht automatisch getestet“ markieren.
- Bei Sortierungen mit Gleichstand ein zweites Sortierkriterium. Kurze, schulübliche Queries, keine Kommentare.

## Was du schreibst
1. `<Arbeitsordner>/queries.md`: `## Vorbereitung`, dann pro Unterpunkt `## X1`, Codeblock mit genau der Query und
   Codeblock **Ausgabe** mit der echten Ausgabe (lang: erste 30 Zeilen + Anzahl).
2. Abgabedatei im Aufgabenordner `aufgabeNN_<thema>.sql` bzw. `.js`: alle Queries in Reihenfolge, ohne Kommentare,
   nur Leerzeilen. Danach einmal komplett frisch ausführen: muss fehlerfrei durchlaufen.
3. Die DB bleibt im Zustand nach dem letzten Unterpunkt.

Antwort: DB-Name, Anzahl Queries, Abweichungen vom Plan, Fehlschläge.
