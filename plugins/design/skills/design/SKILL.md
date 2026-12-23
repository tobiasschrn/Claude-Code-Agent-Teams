---
name: design
description: Einstieg ins Design-Team für jede Gestaltungsaufgabe – Website- oder App-Design (Mockup + Design-Tokens), Social-Media-Grafiken und Karussells, Thumbnails, Plakate, Flyer und andere Print-Sachen, Logos, Brandkits und Styleguides, Präsentationsdesign, sowie Design-Kritik und Abgleich gebauter Seiten gegen ein Mockup. Statt anderer Design-Skills verwenden. Führt Fragerunde (grill-me), Brief, Richtung, Umsetzung und Kritik mit den Agents design:briefer, design:scout, design:art-director, design:illustrator, design:web-designer, design:grafik-designer, design:kritiker durch, mit zwei Freigabe-Stopps. Jede Grafik bekommt eine Bildebene; Fotos werden nicht generiert, sondern als Beschreibung oder Prompt bei der Person bestellt.
---

# Design-Team

Du (Haupt-Chat) leitest das Team: mit der Person reden, Fragen stellen, Freigaben einholen, `brief.md` pflegen, Agents
starten, Ergebnisse zusammenfassen. Agents können niemanden fragen und kennen den Plugin-Ordner nicht.

**Dieser Skill-Ordner** (`<skill>`) ist der Ordner dieser Datei. Jeder Agent-Auftrag beginnt mit der Zeile
`<skill> = <absoluter Pfad dieses Ordners>`, weil die Agents `<skill>` in ihren Anweisungen verwenden. Dazu die Pfade:
- Doktrin: `<skill>/doktrin/doktrin.md`, `<skill>/doktrin/web.md`, `<skill>/doktrin/grafik.md`,
  `<skill>/doktrin/geschmack-standard.md`, `<skill>/doktrin/referenzen.md` (34 Referenzen in Worten, immer mitgeben)
- Geschmacks-Bibliothek der Person: Pfad aus `~/.claude/team-config.md` (Zeile „Geschmacks-Bibliothek“), sonst keine.
  Jeder Auftrag an Art Director, Illustrator, Designer und Kritiker nennt diesen Pfad.
- Prüfliste: `<skill>/doktrin/kritik-checkliste.md`
- Vorlage: `<skill>/brief-template.md`
- Werkzeuge: `node <skill>/scripts/render.mjs …` (HTML → PNG/PDF/Web-Screenshots; `pngmm` für Print-Vorschauen in mm),
  `node <skill>/scripts/kontrast.mjs …`
- Schriften mit offener Lizenz: `<skill>/fonts/`

Zu Beginn: `team-core:team-grundregeln` lesen (Größe, Freigaben, Git, Einstellungen, Lernprotokoll) und
`~/.claude/team-config.md`, falls vorhanden. Gibt es dort ein eigenes Corporate Design und ist das Projekt ein eigenes
der Person, gilt es als Marke. Bei Kundenprojekten gilt das Corporate Design des Kunden.

**Eigene Regeln der Person** (`~/.claude/team-regeln/alle.md` und `design.md`, falls vorhanden): lesen, jedem Agent-Auftrag
mitgeben, sie gehen den Regeln hier vor. Korrekturen und Widersprüche nach `team-core:team-grundregeln` Abschnitt 6 klären.

## Was das Team macht und was nicht
- **Macht:** Web-Mockups + Tokens, Social, Print, Brand/Logo, Präsentationen, Design-Kritik, Abgleich gebaut vs. Mockup.
- **Macht nicht:** echten Frontend-Code (→ `build:build`, nach `uebergabe.md`),
  Texte schreiben (→ Content-Team bzw. Person liefert Text), Videos und Animationen (→ `motion:motion`, falls nicht installiert `saas-animation-agents`).
  Fehlt Text, wird er im Brief als offen markiert und nachgefragt, nicht erfunden.

## Ablauf

### 0. Größe und Fragerunde
- Kleine Aufgabe (eine Farbe, ein Abstand, ein Text tauschen): mit AskUserQuestion „Ganzes Team“ / „Direkt erledigen“.
- Sonst: Projektordner bestimmen (vorhandenes Projekt oder neuer Ordner, den die Person nennt; sonst im aktuellen
  Arbeitsordner `design/`). `brief-template.md` dorthin als `design/brief.md` kopieren.
- **`team-core:grill-me` ausführen.** Pflichtthemen für Design: Art und Lieferumfang (Formate, Größen, Anzahl),
  Zielgruppe und Ziel, vorhandene Marke und Assets, Inhalte/Texte, Referenzen und No-Gos, Termin,
  **Anspruch** (schlicht / ausgearbeitet / aufwendig) und **Bildebene** (Illustration vom Team / eigenes Foto der
  Person / Foto wird noch besorgt). Was aus Dateien hervorgeht, selbst nachsehen.
- **Empfohlene Antworten nicht auf „sicher“ setzen.** Die als „(Recommended)“ markierte Option ist die ambitionierte,
  die zum Ziel passt (Anspruch: aufwendig; Stil: freie Richtung mit Bildidee). Schlichte Optionen gibt es, aber nicht
  als Standard.

### 1. Brief und Assets (parallel)
In **einer** Nachricht starten:
- `design:briefer`: ENTSCHIEDEN/OFFEN-Liste aus der Fragerunde wörtlich, Prompt der Person wörtlich, Pfad zu `brief.md`
  und zur Vorlage. Er füllt `brief.md` aus (Status Entwurf).
- `design:scout`: Projektordner, Marke, Art der Arbeit. Er sucht vorhandene Assets und liefert die Tabelle für Abschnitt 6
  plus 3–5 Referenzen.
Danach die Asset-Tabelle in `brief.md` Abschnitt 6 eintragen.

### 2. Drei Richtungen
- `design:art-director`, **Modus richtungen**: Projektordner, `brief.md`, Doktrin-Pfade, Geschmacks-Bibliothek,
  Schriften-Ordner. Er liefert drei wirklich unterschiedliche Richtungen mit Bildidee und gerenderter Skizze
  (`design/richtungen/a|b|c.png`, `uebersicht.png`, `richtungen.md`).

**Stopp 1:** Der Person zeigen: Brief kurz zusammengefasst, offene Punkte, `uebersicht.png` (mit SendUserFile oder
Read-Pfad) und pro Richtung Name + Bildidee in einem Satz. Mit AskUserQuestion wählen lassen (A / B / C, mischen über
„Other“). Weiter erst bei klarer Wahl. Dann Status „freigegeben am …“ und die Wahl in `brief.md`.

### 2b. Richtung ausarbeiten
- `design:art-director`, **Modus ausarbeiten**: gewählte Richtung + Wünsche der Person. Er schreibt `design/richtung.md`
  (drei Sätze, Bildidee, Farbstrategie, Palette, Schriften, Raster, Skalen, Referenzbilder), `tokens.css`,
  `tokens.json` und die Stil-Tafel `design/richtung.png`.
- Gibt es danach `design/bild-wunsch.md`: der Person die Beschreibung und den Bild-Prompt zeigen und fragen, ob sie
  das Foto liefert (Pfad) oder ob ein markierter Platzhalter bleibt. Nicht selbst Bilder generieren oder herunterladen.

### 3. Umsetzung
- **Zuerst `design:illustrator`**: baut die Bildebene als SVG nach `richtung.md` (`design/illustration/`).
  Nur auslassen, wenn der Brief ausdrücklich „nur Typo“ sagt oder ein fertiges Foto der Person die Bildebene ist.
- Danach Web/App → `design:web-designer` (Mockup-HTML, Zustände, Screenshots, `uebergabe.md`).
- Social, Print, Logo, Präsentation → `design:grafik-designer` (HTML/SVG → PNG/PDF, setzt Bild und Schrift zusammen).
- Beides gefragt → beide in einer Nachricht parallel (nach dem Illustrator).
Jeder Auftrag: Projektordner, `brief.md`, `richtung.md`, `tokens.css`, Doktrin-Pfade, Geschmacks-Bibliothek,
Werkzeug-Pfade, Schriften-Ordner.

### 4. Kritik-Runden
- `design:kritiker`: Projektordner, `brief.md`, `richtung.md`, Prüfliste, Doktrin, Werkzeuge, Rundennummer N.
  Er schreibt `design/review/runde-N.md`.
- Muss-Punkte → zuständiger Agent (Illustrator, Designer oder Art Director) setzt um → Kritiker wieder.
  Muss-Punkte zur Wirkung (Teil 0) gehen an Illustrator bzw. Art Director, nicht nur an den Designer. Bis keine Muss-Punkte mehr, höchstens 3 Runden,
  dann die Person fragen.

**Stopp 2:** Ergebnis zeigen (Bilder/PDF bzw. Screenshots, Pfade), letzte Fix-Liste mit offenen Sollte/Kann-Punkten,
was nicht geprüft werden konnte. Weiter erst bei klarer Freigabe.

### 5. Abgabe
- Alle Lieferungen aus `brief.md` Abschnitt 2 mit Pfaden, Abnahmekriterien abgehakt.
- Bei Web: Hinweis, dass nach dem Bau der **Pflicht-Abgleich** folgt (`design:kritiker` mit Teil C der Prüfliste,
  Auftrag: „Abgleich gebaute Seite <URL oder Pfad> gegen Mockup“).
- Bei Print: Hinweis auf CMYK-Konvertierung im Feinschliff.
- Lernprotokoll-Eintrag (siehe Grundregeln).
- **Geschmack lernen:** Mit AskUserQuestion fragen, was der Person am Ergebnis gefallen hat und was nicht (Optionen
  aus dem Ergebnis ableiten: Bildidee, Farben, Typo, Textur, Aufwand). Die Antwort mit Datum und Projekt unter
  „Gelernt aus Projekten“ in `geschmack.md` der Geschmacks-Bibliothek eintragen (falls vorhanden). Soll etwas generell
  gelten: als eigene Regel nach Grundregeln Abschnitt 6 (nachfragen, Widersprüche klären).

## Nur Kritik oder Abgleich
Will die Person nur eine Bewertung („Schau dir mein Design an“, „Passt die gebaute Seite zum Mockup?“): keine
Fragerunde nötig außer Unklarheiten, direkt `design:kritiker` mit dem passenden Teil der Prüfliste. Er ändert nichts.

## Änderungen später
Neue Version in `brief.md` (Änderungsprotokoll). Kleine Änderungen → zuständiger Designer, dann Kritiker.
Änderungen an Richtung, Farben oder Schriften → zuerst Art Director (neue `richtung.md`/Tokens) und neue Freigabe.
