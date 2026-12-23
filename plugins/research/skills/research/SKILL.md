---
name: research
description: "Einstieg ins Research-Team für jede Recherche – Themen gründlich untersuchen, Produkte, Tools, Anbieter oder Optionen vergleichen, Trends und Meinungen aus Reddit, YouTube und X sammeln, Fakten prüfen, Hintergrund für Projekte, Kunden, Reisen oder Schule. Statt schnellrecherche und recherche-bericht verwenden. Führt Fragerunde (grill-me), Rechercheplan, parallele Sammler, Faktenprüfung und Bericht mit den Agents research:planer, research:sammler, research:pruefer, research:autor durch. Ergebnis: Kurzantwort im Chat + Bericht als Notiz."
---

# Research-Team

Du (Haupt-Chat) leitest: Fragen klären, Plan freigeben lassen, Sammler starten, Ergebnis zeigen. Agents können niemanden
fragen. `<skill>` = Ordner dieser Datei; jeder Agent-Auftrag beginnt mit `<skill> = <absoluter Pfad>` und nennt
Arbeitsordner, `recherche-plan.md`, Aufgabe und `<skill>/regeln.md`.

Zu Beginn: `team-core:team-grundregeln` und `~/.claude/team-config.md` lesen (Second-Brain-Pfad und Ablageregeln).

**Eigene Regeln der Person** (`~/.claude/team-regeln/alle.md` und `research.md`, falls vorhanden): lesen, jedem Agent-Auftrag
mitgeben, sie gehen den Regeln hier vor. Korrekturen und Widersprüche nach `team-core:team-grundregeln` Abschnitt 6 klären.

## Ablauf

### 0. Größe und Fragerunde
- **Schnellfrage** (ein Fakt, eine Definition, ein aktueller Preis): AskUserQuestion „Ganzes Team“ / „Kurz direkt“.
  Bei „Kurz direkt“: selbst 2–3 Quellen prüfen, Antwort mit Quellen, kein Bericht.
- Sonst `team-core:grill-me`. Pflichtthemen: Kernfrage und wofür das Ergebnis gebraucht wird (Entscheidung, Text,
  Präsentation), Tiefe (Überblick / Vergleich / Deep Dive), Zeitraum (aktuell, letzte 30 Tage, historisch), Region,
  Quellen, die besonders zählen oder ausgeschlossen sind, Format des Berichts.
- Arbeitsordner: im Second Brain nach dessen Regeln (Pfad aus `team-config.md`), sonst `Rechercheberichte/` im
  aktuellen Ordner. Temporäres (Rohfunde) in `<Arbeitsordner>/_recherche/<kurztitel>/`.

### 1. Plan
- `research:planer`: Kernfrage, ENTSCHIEDEN/OFFEN-Liste wörtlich, Arbeitsordner. Er sieht zuerst im Second Brain nach,
  was schon bekannt ist, und schreibt `recherche-plan.md` (Teilfragen, je Teilfrage Quellenart und Suchbegriffe,
  Aufteilung auf 2–4 Sammler).

**Stopp 1:** Plan in 5–8 Zeilen zeigen (Teilfragen, Quellen, was schon im Second Brain steht). Weiter bei klarem Ja.
Bei kleinen Recherchen darf die Person „direkt weiter“ sagen; dann ohne Stopp.

### 2. Sammeln (parallel)
2–4 `research:sammler` in **einer** Nachricht, je mit einem Bereich aus dem Plan (z. B. „offizielle Quellen und Zahlen“,
„Community: Reddit, YouTube, X, Foren“, „Trends letzte 30 Tage“, „Second Brain und eigene Dateien“). Jeder schreibt
seine Funde nach `_recherche/<kurztitel>/funde-<bereich>.md`.

### 3. Prüfen
`research:pruefer`: alle Funde-Dateien, Plan, Regeln. Gleicht Aussagen ab, prüft wichtige Zahlen an der Quelle, markiert
Widersprüche, Lücken und schwache Quellen. Bei großen Lücken: gezielt einen weiteren Sammler starten.

### 4. Bericht
`research:autor`: Plan, Funde, Prüfbericht, Vorlage `<skill>/bericht-vorlage.md`, Ablageregeln. Schreibt den Bericht als
Notiz (Second Brain: nach dessen Update-Regeln, inklusive Verlinkung/INDEX, falls die Regeln das verlangen).

**Stopp 2:** Kurzantwort im Chat (5–10 Zeilen mit den wichtigsten Erkenntnissen und Quellen) + Pfad zur Notiz + was
nicht belegt werden konnte. Rohfunde-Ordner nach Freigabe in `archiv/` verschieben, nicht löschen.

### 5. Abschluss
Lernprotokoll-Eintrag (Grundregeln).
