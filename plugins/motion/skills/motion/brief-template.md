# Produktionsbrief: <Projektname>

> Vorlage für `motion:motion`. Kopie liegt als `brief.md` im Projektordner und ist die EINZIGE Quelle für alle
> motion-*-Agents. Lücken mit `[OFFEN]` markieren. Nichts erfinden, was nicht hier steht.

## 1. Kopf
- Projektordner (absolut):
- Version: v1 · Datum (JJJJ-MM-TT): · Status: Entwurf / freigegeben am …
- **Modus:** mit Freigaben (Standard: Stopp nach Brief, Storyboard, Vorschau, Sound) / autonom (keine Rückfragen, alle Entscheidungen selbst, nur Endergebnis zeigen)

## 2. Produkt und Fakten
- Marke / Produkt / URL:
- Für wen ist das Produkt:
- Versprechen in einem Satz:
- **Erlaubte Fakten** (nur diese dürfen vorkommen, nichts dazuerfinden):
  -
- Pflicht-Momente in fester Reihenfolge:
  1.
- Eigene Marke oder Spec-Ad (dann Hinweis „Spec ad. Not affiliated with …“ am Ende):

## 3. Geschichte
- Kernaussage in einem Satz:
- Aufbau: Hook/Problem (erste Sekunde fesselt sofort) → Lösung → Ende
- **Leitmotiv**, das sich durch alle Shots verwandelt (wie sieht es aus, was tut es in jeder Phase):
- Persönlichkeit und Tonfall der Texte (Sprache, z. B. Deutsch, kurz, locker):
- Wer entwirft Szenen und Texte: Claude / vorgegeben (dann hier wortwörtlich):
- Ende: Logo/Wortmarke, Claim, URL/CTA:
- **Verboten** (Layouts, Effekte, Inhalte), z. B. „Text oben + Handy-Mockup darunter“, Überblendungen, harte Schnitte:

## 4. Format
- Auflösung · Seitenverhältnis · fps · exakte Länge (s):
- Plattform:
- **Sicherheitszonen** (frei von wichtigem Text), z. B. Reel: oben 250 px, unten 400 px, rechts Platz für Buttons:
- Funktioniert stumm: ja/nein (wenn ja: jede Aussage steht als Text im Bild)
- Mindest-Textgröße (am Handy lesbar):

## 5. Technik
- **Engine:** Blender (bei 3D) / Remotion (bei 2D, automatisch) / Browser-Template (nur als Hilfsmittel oder auf Wunsch), mit Grund in einer Zeile:
- Level: 1 Assets · 2 Brand-Art · 3 Blender-Produkt
- In echtes Footage: ja/nein
- UI: echte Screenshots / im Code nachgebaut (welche Ansichten):
- Platzhalterbilder: Art (z. B. ruhige Flächen und Licht, keine Gesichter, keine Stockfotos)
- Bewegungsunschärfe: Methode (Blender Motion Blur / Zwischenbilder rendern und überblenden, z. B. Remotion CameraMotionBlur)

## 6. Look (Design-Tokens, exakt übernehmen)
- Hintergrund · Textur:
- Flächen · Karten · Trennlinien:
- Text · Nebentext:
- Akzentfarben (alle Hex-Werte, „sonst keine Farben“):
- Karten: Radius, Schatten (exakter CSS-Wert):
- Buttons:
- Schriften (wofür welche):
- Logo: Quelle (z. B. SVG direkt von der Website, nicht nachzeichnen) · App-Icon:
- **Vermeiden:** z. B. Verläufe, Stock-Icons, Konfetti, Partikel, Glow, neue Farben, alles Vorlagenhafte

## 7. Bewegung
- Easing (z. B. cubic-bezier(0.45, 0, 0.25, 1)) · Versatz zwischen Elementen (s):
- Kamera: immer in Bewegung, Art der Fahrten:
- Tiefe: 3D-Neigung, Schärfentiefe/Unschärfe im Hintergrund, Schatten:
- Text-Animation (Standard: von unscharf zu scharf mit leichtem Anstieg, keine Bounces):

## 8. Assets (füllt motion:asset-scout)
| Asset | Pfad | Typ | Auflösung | 4K/Format ok | Anmerkung |
|---|---|---|---|---|---|
- Fehlt / von der Person zu liefern:

## 9. Ton
- Musik: selbst im Code erzeugt / eigener Track / Suno-Prompt · Stimmung · BPM:
- **SFX-Quelle:** eigenes sfx-Pack aus team-config.md (Standard) / nur im Code erzeugt (keine Samples)
- Sound-Liste: Geräusch → zugehörige Bewegung/Beat:
- Regel: jede Wende/jeder Hit landet auf einem Schlag, jedes Geräusch exakt auf dem Frame seiner Bewegung
- Voiceover: nein / ja (Skript oder Stichworte, ElevenLabs nur auf Wunsch)

## 10. Qualitätskontrolle
- Stills: alle 0,5 s (und an jedem Übergang 3–4 Punkte), zusätzlich mit eingeblendeten Sicherheitszonen
- Prüfkriterien: Geschichte, Lesbarkeit am Handy, Abstände, Typo, Timing, Tiefe, Treue zum Design, Ton passt zum Bild, funktioniert stumm, Regeln aus style-rules.md
- Runden: mindestens … , danach weiter bis eine komplette Prüfung nichts mehr findet
- Nach jeder Runde notieren: was schwach war, was geändert wurde (`review/runden.md`)

## 11. Abnahmekriterien pro Stufe
- [ ] **Storyboard:** 5–10 nummerierte Shots mit Zeit, Kamera, Fokus, Übergang; alle Pflicht-Momente in Reihenfolge; nichts Verbotenes; Gesamtlänge stimmt
- [ ] **Build:** Beats in einem Block oben, `events.json` exportiert, nur erlaubte Fakten, Design-Tokens exakt, Sicherheitszonen frei
- [ ] **Review:** alle Kriterien aus 10 erfüllt, Rundenprotokoll vollständig
- [ ] **Render:** exaktes Format, fps und Länge; Vorschau (bzw. im autonomen Modus Endkontrolle) ok
- [ ] **Sound:** alle Cues 0 ms zum Beat, richtige SFX-Quelle, Ton nachweislich im MP4 (`ffprobe` zeigt Audiostream)

## 12. Abgabe
- Fertige Datei(en) mit Namen:
- Bestätigung Ton drauf · Cover-Standbild · Liste der Verbesserungen pro Runde · weiteres:

## 13. Änderungsprotokoll
| Version | Datum | Änderung |
|---|---|---|
