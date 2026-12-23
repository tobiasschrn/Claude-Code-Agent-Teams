---
name: team-grundregeln
description: Gemeinsame Regeln aller Agent-Teams von tobias-team (Design, Build, Research, Content, Motion, INSY). Wird von jedem Einstiegs-Skill zu Beginn gelesen. Regelt Größe der Aufgabe, Freigabe-Stopps, Git, persönliche Einstellungen, eigene Regeln, Dazulernen, Widersprüche und Modelle.
---

# Grundregeln für alle Teams

## 1. Persönliche Einstellungen
Zu Beginn jeder Team-Aufgabe `~/.claude/team-config.md` und die eigenen Regeln (Abschnitt 6) lesen, falls vorhanden. Dort stehen persönliche Angaben, die
nicht ins Repo gehören (Sprache, Second-Brain-Pfad, eigenes Corporate Design, Website-Checkliste, Lernprotokoll-Ordner).
Fehlt die Datei: Standardwerte nehmen (Sprache der Anfrage, kein Second Brain, kein eigenes Corporate Design,
Lernprotokoll in `~/.claude/team-lernprotokoll/`). Einrichten geht mit dem Skill `team-core:einrichten`.
Nie nach privaten Angaben fragen, die die Aufgabe nicht braucht.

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

## 6. Eigene Regeln, Dazulernen und Widersprüche
Die Regeln in den Plugins sind die **Basis**. Jede Person bildet ihre Teams auf dem eigenen Rechner weiter.

**Wo:** `~/.claude/team-regeln/alle.md` (alle Teams) und `~/.claude/team-regeln/<team>.md` (design, build, research,
content, motion, insy). Steht in `team-config.md` unter „Eigene Regeln“ etwas anderes, gilt das. Dateien erst anlegen,
wenn es eine Regel gibt. **Nie in den Plugin-Ordner und nie ins GitHub-Repo der Basis schreiben:** Das nächste Update
würde es überschreiben, und es beträfe andere.

**Lesen:** Der Haupt-Chat liest beide Dateien zu Beginn jeder Team-Aufgabe. **Jeder Auftrag an einen Agent** nennt die
vorhandenen Pfade und den Satz: „Eigene Regeln zuerst lesen, sie gehen den Plugin-Regeln vor.“

**Vorrang:** Brief der aktuellen Aufgabe → eigene Regeln → Basis. Nicht überschreibbar sind Abschnitt 3 und 4
(Freigaben, Git, Senden, Löschen), Lizenzen, Barrierefreiheit und erfundene Fakten.

**Dazulernen:** Korrigiert die Person etwas oder äußert sie eine Vorliebe, spätestens beim Abschluss per
AskUserQuestion fragen, ob das künftig gelten soll:
- „Generell“ → für dieses Team, oder für alle Teams, wenn es überall passt
- „Nur für dieses Projekt“ → in `brief.md` bzw. `plan.md`
- „Nicht merken“
Mehrere Korrekturen in einer Frage bündeln (Mehrfachauswahl), höchstens drei pro Aufgabe. Nichts ungefragt als Regel speichern.

**Widersprüche:** Vor dem Speichern die neue Regel gegen die eigenen Regeln **und** die Basis-Regeln des Teams prüfen.
Widerspricht sie einer davon, nicht still entscheiden, sondern beide wörtlich zeigen und per AskUserQuestion klären:
- „Neue Regel gilt generell“ → die alte eigene Regel wird ersetzt; eine Basis-Regel wird mit „Ersetzt Basis:“ außer Kraft gesetzt
- „Alte Regel bleibt“ → neue nicht speichern
- „Beides, je nach Fall“ → fragen, wann welche gilt, und genau das als eine Regel aufschreiben
Dasselbe gilt, wenn ein Widerspruch erst bei der Arbeit oder nach einem Update auffällt. Agents entscheiden solche
Fälle nicht selbst, sondern melden sie an den Haupt-Chat. Es dürfen nie zwei gegensätzliche Regeln gleichzeitig gelten.

**Format** (eine Regel, ein Eintrag; Geändertes umschreiben, nicht anhängen):
```markdown
- **Keine Serifenschriften** (2027-01-15, Plakat Sommerfest): nur Grotesk, auch in Titeln.
  Ersetzt Basis: Doktrin 4 „Paarung Serif + Sans“, soweit sie Serifen vorsieht.
```

**Lernprotokoll:** Nach jeder Team-Aufgabe einen Eintrag in `<Lernprotokoll-Ordner>/<team>.md` anhängen:
`Datum · Aufgabe · was gut lief · was schiefging`. Das ist Verlauf, keine Regel.

## 7. Modelle
Haiku zum Suchen und Sammeln, Sonnet zum Planen, Schreiben, Umsetzen und Prüfen, Opus für Art Director und Entwickler.

## 8. Sprache
Antworten und Dateien in der Sprache aus `team-config.md`, sonst in der Sprache der Anfrage.
Österreichisches Deutsch, wenn die Person Deutsch aus Österreich schreibt.
