---
name: team-grundregeln
description: Gemeinsame Regeln aller Agent-Teams von tobias-team (Design, Build, Research, Content, Motion, INSY). Wird von jedem Einstiegs-Skill zu Beginn gelesen. Regelt Größe der Aufgabe, Freigabe-Stopps, Git, persönliche Einstellungen, Lernprotokoll und Modelle.
---

# Grundregeln für alle Teams

## 1. Persönliche Einstellungen
Zu Beginn jeder Team-Aufgabe `~/.claude/team-config.md` lesen, falls vorhanden. Dort stehen persönliche Angaben, die
nicht ins Repo gehören (Sprache, Second-Brain-Pfad, eigenes Corporate Design, Website-Checkliste, Lernprotokoll-Ordner).
Fehlt die Datei: Standardwerte nehmen (Sprache der Anfrage, kein Second Brain, kein eigenes Corporate Design,
Lernprotokoll in `~/.claude/team-lernprotokoll/`). Nie nach privaten Angaben fragen, die die Aufgabe nicht braucht.

## 2. Größe der Aufgabe
- **Klein** (eine Änderung, ein Tippfehler, eine Farbe, eine kurze Frage): mit AskUserQuestion fragen:
  „Ganzes Team“ oder „Direkt erledigen“. Bei „Direkt“: im Haupt-Chat erledigen, Regeln der Doktrin gelten trotzdem.
- **Mittel und groß:** ganzes Team, beginnend mit `team-core:grill-me`.

## 3. Ablauf und Freigaben
- Stufe 0 ist immer die Fragerunde (`team-core:grill-me`) im Haupt-Chat.
- **Zwei Freigabe-Stopps:** (1) Plan bzw. Brief + Richtung, (2) Ergebnis nach dem Review.
  Nur ein klares „ja“, „passt“, „go“ ist Freigabe. Anmerkungen sind keine Freigabe.
- **Autonom** nur, wenn die Person es ausdrücklich sagt („nicht anhalten“). Dann selbst entscheiden und markieren.
- Eine gemeinsame Datei pro Aufgabe (`brief.md` bzw. `plan.md`) ist die einzige Quelle. Ändert sich etwas, zuerst
  diese Datei anpassen (Version + Änderungsprotokoll), dann weiterarbeiten.
- Jeder Auftrag an einen Agent nennt: Projektordner, Pfad zur gemeinsamen Datei, Stufe, und die **absoluten Pfade**
  zu den Regeldateien, die er lesen soll (Agents kennen den Plugin-Ordner nicht von selbst).
- Unabhängige Agents in **einer** Nachricht gleichzeitig starten.

## 4. Git und alles, was nach außen geht
- **Commits, Push, Merge, Deploy, Veröffentlichen, Senden: nur nach ausdrücklichem Ja der Person.** Auch Commits.
- Nichts löschen. Ersetzen statt löschen nur mit Rückfrage; alte Versionen in einen `archiv/`-Ordner.

## 5. Review
- Jedes Team hat einen Reviewer bzw. Kritiker, der prüft und **selbst nichts am Ergebnis ändert**.
- Fix-Liste immer als **Muss / Sollte / Kann**. Runden, bis keine Muss-Punkte mehr da sind, höchstens 3 Runden,
  danach die Person fragen.
- Ehrlich sagen, was nicht geprüft werden konnte.

## 6. Lernprotokoll
Nach jeder Team-Aufgabe einen Eintrag in `<Lernprotokoll-Ordner>/<team>.md` anhängen:
`Datum · Aufgabe · was gut lief · was schiefging · welche Regel nachgeschärft werden sollte`.
Regeln im Plugin werden nicht automatisch geändert, nur vorgeschlagen.

## 7. Modelle
Haiku zum Suchen und Sammeln, Sonnet zum Planen, Schreiben, Umsetzen und Prüfen, Opus für Art Director und Entwickler.

## 8. Sprache
Antworten und Dateien in der Sprache aus `team-config.md`, sonst in der Sprache der Anfrage.
Österreichisches Deutsch, wenn die Person Deutsch aus Österreich schreibt.
