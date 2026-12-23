---
name: motion
description: Use instead of saas-animation and saas-animation-cinematic for any SaaS/app/product/brand animation, motion ad, motion graphics, Instagram reel, logo animation or 3D product shot (Blender for 3D, Remotion automatically for 2D). Same cinematic workflow, but driven by one production brief (brief.md) and run in subagents (motion:brief-reviewer, motion:asset-scout, motion:storyboarder, motion:builder, motion:reviewer, motion:sound) with approval der Person between stages.
---

# SaaS animation mit Subagents

Der cinematic Motion-Workflow, aufgeteilt auf Subagents. Kit: `<skill>/`
(scripts, templates, references, `brief-template.md`, Regeln in `ORIGINAL-cinematic.md`). Lies `ORIGINAL-cinematic.md`
einmal zu Beginn. Dieser Skill legt fest, **wer wann was macht**.

**Pfade:** `<skill>` = Ordner dieser Datei (Kit: scripts, templates, references). `<prompt-schreiben>` = Ordner des Skills `team-core:prompt-schreiben`. Jeder Agent-Auftrag beginnt mit `<skill> = <absoluter Pfad>` (und bei brief-reviewer zusätzlich `<prompt-schreiben> = …`). Persönliches aus `~/.claude/team-config.md`: „sfx-Pack“ (Ordner mit Soundeffekten) und „Cloud-Ordner“ (für die Asset-Suche). Grundregeln: `team-core:team-grundregeln`.

**Herzstück ist `brief.md`** im Projektordner, eine ausgefüllte Kopie von `brief-template.md`. Sie ist die einzige
Quelle für alle Agents. Jeder Auftrag an einen Agent lautet im Kern: „Projektordner `<Pfad>`, lies `brief.md`, mach
Stufe X, hak die Abnahmekriterien deiner Stufe (Abschnitt 11) ab." Ändert sich etwas, wird zuerst `brief.md`
aktualisiert (neue Version + Änderungsprotokoll), dann gearbeitet.

**Engine-Regel (fest):** Ist 3D gefragt (oder 3D/Produkt/Kamera durch den Raum von Natur aus) → **Blender**. Ist keine
3D-Animation gefragt, also 2D (flache Motion Graphics, Kinetic Type, 2D-UI, Logo-Animation, Puppet, 2D-Reels) →
**automatisch Remotion**, ohne Nachfrage. Unklar → in der Fragerunde (Stufe 1) fragen. Browser-Templates nur als
Hilfsmittel oder auf ausdrücklichen Wunsch. Die Engine steht in `brief.md` Abschnitt 5; der restliche Ablauf ist
für beide Engines gleich.

**Der Haupt-Chat (du) macht:** mit der Person reden, Fragen stellen, Freigaben einholen, `brief.md` schreiben und pflegen,
Agents starten, Ergebnisse zusammenfassen. Subagents können die Person nicht fragen.

**Eigene Regeln der Person** (`~/.claude/team-regeln/alle.md` und `motion.md`, falls vorhanden): lesen, jedem Agent-Auftrag
mitgeben, sie gehen den Regeln hier vor. Korrekturen und Widersprüche nach `team-core:team-grundregeln` Abschnitt 6 klären.

## Modus (steht in brief.md, Abschnitt 1)
- **Mit Freigaben (Standard):** Stopp nach Brief, Storyboard, Vorschau und Sound. Nur ein klares „ja“, „passt“ oder
  „go“ ist Freigabe; Anmerkungen nicht.
- **Autonom:** nur wenn die Person es ausdrücklich sagt (z. B. „nicht anhalten, nichts nachfragen“). Dann keine Stopps,
  offene Punkte im Brief selbst entscheiden und als Entscheidung markieren, am Ende alles Verlangte abgeben (Abschnitt 12).

## Ablauf

### 1. Prompt-Review und Assets (parallel) → Brief-Entwurf → zurückschreiben
- **Prompt aus `prompt-schreiben`** (Hülle mit AUFTRAG, KONTEXT, ZIEL, INHALT, FORMAT, STIL, ABLAUF, TON,
  QUALITÄTSKONTROLLE, REGELN, ABGABE, ENTSCHIEDEN, OFFEN): grill-me ist erledigt, ENTSCHIEDEN gilt als freigegeben. Abschnitte 1:1 nach `brief.md` übertragen
  (Zuordnung in `<prompt-schreiben>/faelle.md`, Fall A), nur noch `[OFFEN]`-Punkte fragen. Dem
  `motion:brief-reviewer` dazuschreiben: „Prompt kommt aus prompt-schreiben“.
- **Rohe, unklare Idee** ohne Hülle: zuerst `prompt-schreiben` vorschlagen (AskUserQuestion: „Erst Prompt schreiben“ /
  „Direkt mit Brief starten“).
- Projektordner anlegen bzw. bestimmen, `brief-template.md` dorthin als `brief.md` kopieren.
- Starte **in einer Nachricht gleichzeitig**:
  - `motion:brief-reviewer`: Prompt der Person wortwörtlich + Pfad zu `brief.md`. Er liefert Feedback und den ausgefüllten
    Brief-Entwurf als Text.
  - `motion:asset-scout`: Projektordner, Marke, Prompt. Er liefert die Asset-Tabelle für Abschnitt 8.
- Schreib den Entwurf plus Asset-Tabelle in `brief.md` (Status: Entwurf).
- Schreib der Person **ein** zusammengefasstes Feedback: Verbesserungsvorschläge, was fehlt, Widersprüche, gefundene und
  fehlende Assets, und die offenen Punkte (`[OFFEN]`). Wichtige offene Fragen mit AskUserQuestion stellen
  (max. 4 pro Runde, wichtigste zuerst). Kurz sagen, wo `brief.md` liegt.
- **Stopp** bis „ja, passt“. Dann Status „freigegeben am …“ setzen. Im autonomen Modus: offene Punkte selbst entscheiden,
  Feedback kurz ausgeben und direkt weiter.

### 2. Storyboard
- `motion:storyboarder` (Projektordner, lies `brief.md`). PNG und Shotliste zeigen. **Stopp** bis Freigabe.
  Notes → `brief.md` falls nötig anpassen → Storyboarder erneut.

### 3. Build
- `motion:builder` (Projektordner, lies `brief.md` und das freigegebene Storyboard).

### 4. Review-Runden → Vorschau → Master
- `motion:reviewer` → Fix-Liste → `motion:builder` setzt um → wieder `motion:reviewer`. So viele Runden wie
  `brief.md` Abschnitt 10 verlangt (Standard: bis keine „Muss“-Punkte mehr; im Freigabe-Modus nach 2 Runden die Person
  fragen). Rundenprotokoll in `review/runden.md`.
- Silent-Vorschau im Hintergrund rendern (Bash, `run_in_background`): Blender 1920 breit mit wenigen Samples;
  Remotion `npx remotion render <id> "renders/<Name> - Vorschau.mp4" --scale=0.5 --muted`; Browser
  `node `<skill>/`scripts/render.mjs video page.html "<Name> - Vorschau.mp4" --scale 1`.
- Vorschau zeigen, **Stopp** bis Bildfreigabe. Dann Master in voller Auflösung (max. 1–2 große Renders gleichzeitig).

### 5. Sound (ganz zum Schluss)
- `motion:sound` (Projektordner, lies `brief.md`, `events.json`, Master-Datei). Mix zeigen, **Stopp** bis Freigabe.

### 6. Abgabe
- Alles aus `brief.md` Abschnitt 12 liefern, Abnahmekriterien (Abschnitt 11) abgehakt zeigen. Ehrlich sagen, was nur
  per Stills geprüft wurde und dass niemand den Mix gehört hat.

## Anmerkungsrunden später
Neue Version in `brief.md` (Änderungsprotokoll). Kleine Timing- oder Stil-Notes → `motion:builder`, dann
`motion:reviewer`. Notes, die Shots, Reihenfolge oder Übergänge ändern → zuerst `motion:storyboarder` und neue
Storyboard-Freigabe. Ändert sich das Bild nach dem Sound, muss `motion:sound` neu laufen.

## Wenn etwas fehlt
Kit-Dateien fehlen in `<skill>` → Plugin neu installieren (`/plugin install motion`). Ein Agent nicht verfügbar → den Schritt selbst nach
`ORIGINAL-cinematic.md` und `brief.md` machen und das in einer Zeile sagen.
