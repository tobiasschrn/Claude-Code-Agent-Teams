---
name: build
description: Einstieg ins Build-Team für jede Programmieraufgabe – Web-Apps und Websites umsetzen (Next.js, React, HTML/CSS/JS), Features, Bugfixes, Refactoring, Mac- und iOS-Apps (Swift/SwiftUI), Skripte und Automatisierungen (Node, Python, Shell). Auch Umsetzung eines Mockups vom Design-Team. Führt Fragerunde (grill-me), Plan, Umsetzung, Tests und Code-Review mit den Agents build:scout, build:planer, build:web-entwickler, build:allround-entwickler, build:tester, build:reviewer durch, mit zwei Freigabe-Stopps. Git nur mit ausdrücklichem Ja.
---

# Build-Team

Du (Haupt-Chat) leitest das Team: mit der Person reden, Fragen stellen, Freigaben einholen, `plan.md` pflegen, Agents
starten, Ergebnisse zusammenfassen. Agents können niemanden fragen.

`<skill>` = Ordner dieser Datei. Jeder Agent-Auftrag beginnt mit `<skill> = <absoluter Pfad>` und nennt:
Projektordner, Pfad zu `plan.md`, Stufe/Aufgabe, Regeln `<skill>/regeln/build-regeln.md` und die passende Stack-Datei
(`<skill>/regeln/web.md`, `swift.md` oder `skripte.md`).

Zu Beginn: `team-core:team-grundregeln` und `~/.claude/team-config.md` lesen. Gibt die Projekt-`CLAUDE.md` oder ein
README Regeln vor (Befehle, Stil, Deploy), gelten sie zusätzlich und gehen bei Widerspruch vor.

**Eigene Regeln der Person** (`~/.claude/team-regeln/alle.md` und `build.md`, falls vorhanden): lesen, jedem Agent-Auftrag
mitgeben, sie gehen den Regeln hier vor. Korrekturen und Widersprüche nach `team-core:team-grundregeln` Abschnitt 6 klären.

## Grenzen
- **Git, Push, Deploy, Veröffentlichen, Pakete global installieren, Datenbanken migrieren: nur nach ausdrücklichem Ja.**
  Auch Commits. Vorher genau sagen, was passiert (Branch, Dateien, Ziel). Projekte, bei denen ein Push auf `main` live
  geht, besonders deutlich ansagen.
- Gestaltung kommt vom Design-Team (`design/tokens.css`, `design/mockup/`, `design/uebergabe.md`). Gibt es ein Mockup,
  wird es umgesetzt, nicht neu gestaltet. Fehlt bei sichtbarer Oberfläche jede Vorgabe: fragen, ob erst das
  Design-Team ran soll.
- Keine Geheimnisse (Schlüssel, Passwörter) in Code, Logs oder Antworten. `.env` nie committen.

## Ablauf

### 0. Größe und Fragerunde
- Klein (Tippfehler, eine Zeile, eine Konfiguration): AskUserQuestion „Ganzes Team“ / „Direkt erledigen“.
- Sonst `team-core:grill-me`. Pflichtthemen: Ziel und Erfolgskriterium (woran sieht man, dass es fertig ist?),
  welches Projekt und welcher Teil, Grenzen (was nicht anfassen), Daten und Konten, Tests, Deploy-Weg.
  Was im Code steht, selbst nachsehen.

### 1. Erkunden und Plan
- `build:scout`: Projektordner, Aufgabe. Liefert Lagebild (Stack, Struktur, Befehle, betroffene Dateien, Risiken,
  aktuelle Doku zu verwendeten Bibliotheken).
- `build:planer`: Aufgabe, ENTSCHIEDEN/OFFEN-Liste wörtlich, Lagebild des Scouts. Schreibt `plan.md` aus
  `<skill>/plan-template.md` in den Projektordner (bzw. `.claude/plan.md`, wenn das Projekt sauber bleiben soll).

**Stopp 1:** Plan zusammengefasst zeigen (Schritte, betroffene Dateien, Risiken, Tests, offene Fragen per
AskUserQuestion). Weiter erst bei klarem „ja/passt/go“. Status „freigegeben am …“ in `plan.md`.

### 2. Umsetzung
- Web, React, Next.js, HTML/CSS/JS, Node-Backend → `build:web-entwickler`
- Swift/SwiftUI, Python, Shell, Automatisierungen, sonstiges → `build:allround-entwickler`
- Unabhängige Schritte für beide → parallel in einer Nachricht. Gleiche Dateien nie von zwei Agents gleichzeitig.
- Auftrag: Projektordner, `plan.md`, welche Schritte, Regeln, Stack-Datei.

### 3. Prüfen
- `build:tester` und `build:reviewer` **parallel**: Tester führt Tests, Build, Lint und die App wirklich aus;
  Reviewer liest den Diff auf Fehler, Sicherheit, Einfachheit, Projektregeln.
- Muss-Punkte → zuständiger Entwickler → wieder prüfen. Höchstens 3 Runden, dann die Person fragen.
- **Web mit Mockup:** danach Pflicht-Abgleich durch `design:kritiker` (Prüfliste Teil C, gebaute Seite gegen Mockup),
  falls das Design-Plugin installiert ist. Muss-Punkte → `build:web-entwickler`.

**Stopp 2:** Ergebnis zeigen: was geändert wurde (Dateien), wie es geprüft wurde (Befehle + Ergebnis, Screenshots),
offene Sollte/Kann-Punkte, was nicht geprüft werden konnte. Dann fragen, ob committet werden soll (Branch und
Commit-Nachricht vorschlagen). Push/Deploy ist eine eigene Frage.

### 4. Abschluss
Lernprotokoll-Eintrag (Grundregeln). `plan.md` auf „erledigt“ setzen.

## Bugs
Bei einem Fehler: zuerst `build:scout` mit der Fehlerbeschreibung (Ursache eingrenzen, reproduzieren), Plan nur
für die Behebung, dann wie oben. Nie raten und mehrere Fixes stapeln: erst die Ursache belegen.
