# Grafik: Social, Print, Brand/Logo, Präsentationen (Ergänzung zu doktrin.md)

**Technik:** Grafiken entstehen als Code: HTML/CSS (oder SVG) in exakter Formatgröße, gerendert zu PNG bzw. PDF mit
`scripts/render.mjs`. Logos immer als SVG. Die Person macht bei Bedarf den Feinschliff in Adobe oder Affinity:
darum Ebenen sauber benennen, SVGs editierbar halten (Text als Text, zusätzlich eine Version mit Pfaden).

## 1. Social Media
| Format | Größe (px) | Sicherheitszone |
|---|---|---|
| Instagram-Post / Karussell | 1080 × 1350 (4:5) | 60 px rundum frei von Wichtigem |
| Instagram-Post quadratisch | 1080 × 1080 | 60 px rundum |
| Story / Reel-Cover / TikTok | 1080 × 1920 | oben 250 px, unten 400 px, rechts 160 px frei |
| Reel-Cover im Raster | 1080 × 1920, Mitte 1080 × 1350 muss allein funktionieren | |
| YouTube-Thumbnail | 1280 × 720 | unten rechts 200 × 60 px (Zeitanzeige) frei |
| LinkedIn / Facebook-Post | 1200 × 1500 oder 1200 × 627 | 50 px |
- **Am Handy lesbar:** Titel mindestens ca. 60 px bei 1080 Breite, Fließtext mindestens 32 px, höchstens ca. 20 Wörter pro Slide.
- **Erster Slide = Haken:** ein Satz, ein Bild, sofort klar, worum es geht.
- **Karussell:** ein durchgehendes System (gleiches Raster, gleiche Position für Titel, Seitenzahl, Logo); Übergänge
  über die Slide-Grenze hinweg sind erlaubt und gut. Letzter Slide = Handlungsaufforderung.
- Export: PNG in sRGB, jede Slide einzeln, Dateinamen `01-…png`, `02-…png`.

## 2. Print
- **Beschnitt 3 mm** rundum (Hintergründe und randabfallende Bilder bis in den Beschnitt), **Sicherheitsabstand 5 mm**
  innen (Text und Logos), bei Broschüren/Heften innen am Bund mehr (8–10 mm).
- Auflösung: Bilder mindestens 300 dpi in Endgröße, Plakate ab A2 mindestens 150 dpi.
- Gängige Formate: A6 105×148, A5 148×210, A4 210×297, A3 297×420, A2 420×594, A1 594×841, B5 176×250 mm.
- **PDF** als Ausgabe; Größe = Endformat + Beschnitt (z. B. A4 → 216 × 303 mm). Schnittmarken nur, wenn die Druckerei
  sie verlangt.
- **Farbe:** im Code wird RGB gerendert. Für jede Markenfarbe einen CMYK-Wert (und wenn vorhanden Pantone) in
  `richtung.md` angeben und die Person darauf hinweisen, dass die finale Farbkonvertierung (Druckerei-Profil, z. B.
  ISO Coated v2 / PSO Coated v3) im Feinschliff in Adobe/Affinity passiert. Kräftige RGB-Farben (Neon, reines Blau)
  vorher auf Druckbarkeit prüfen und warnen.
- Reines Schwarz für Text (0/0/0/100), Tiefschwarz für große Flächen nur nach Druckerei-Vorgabe.
- Kein Text unter 6 pt, feine Linien mindestens 0,25 pt.
- Plakate: aus 3–5 m Entfernung lesbar. Hauptbotschaft in 3 Sekunden erfassbar. Datum, Ort, Uhrzeit groß und eindeutig.
- Plakate brauchen Stoppwirkung: aus 10 m ein Bild, das neugierig macht, aus 3 m die Infos. Bild trägt, Text bündelt.
- Print-Vorschau in echter Größe: `node <skill>/scripts/render.mjs pngmm <quelle> <aus.png> <breite-mm> <höhe-mm> --dpi 150 --ohne-beschnitt 3`.

## 3. Brand und Logo
- **Erst Strategie, dann Zeichen:** Werte, Zielgruppe, Abgrenzung zur Konkurrenz in drei Sätzen, dann Entwürfe.
- 3 **wirklich unterschiedliche** Logo-Richtungen (z. B. Wortmarke, Bildmarke, Kombination), nicht drei Varianten derselben Idee.
- Ein Logo muss funktionieren: in Schwarz-Weiß, einfarbig, sehr klein (16 px Favicon, 10 mm Druck), groß, auf hell und dunkel.
- Lieferung: SVG (Text als Pfade + editierbare Version), PNG in 3 Größen mit transparentem Hintergrund, Favicon.
  Varianten: Haupt, horizontal, gestapelt, Symbol allein, einfarbig hell, einfarbig dunkel.
- **Schutzzone** (z. B. Höhe des Großbuchstabens rundum) und **Mindestgröße** festlegen.
- Brandkit bzw. Styleguide als HTML-Seite + PDF: Logo-Regeln, Farben (RGB, HEX, CMYK, OKLCH), Schriften mit Lizenzhinweis,
  Typo-Hierarchie, Bildsprache, Do & Don't, Anwendungsbeispiele (Social-Post, Visitenkarte, Website-Header).
- Keine Ähnlichkeit zu bekannten Marken. Im Zweifel melden.

## 4. Präsentationen
- 16:9 (1920 × 1080), eine Datei pro Folie als HTML in einem Ordner + Gesamt-PDF; PowerPoint nur, wenn verlangt
  (dann Skill `pptx` nutzen und die Gestaltung dieser Doktrin übernehmen).
- **Eine Aussage pro Folie.** Titel als Aussage formulieren („Der Umsatz hat sich verdoppelt“), nicht als Thema („Umsatz“).
- Höchstens ca. 30 Wörter pro Folie (außer Anhang). Text gehört in die Notizen, nicht auf die Folie.
- Ein Raster und feste Positionen für Titel, Seitenzahl, Logo durch alle Folien.
- Diagramme vereinfachen: nur die Daten, die die Aussage tragen, wichtigste Linie in der Akzentfarbe, Rest grau.
- Lesbar von hinten im Raum: Fließtext mindestens 28 px, Titel 56 px und größer bei 1920 Breite.
- Schulpräsentationen: Vorgaben der Lehrperson (Deckblatt, Quellenfolie) haben Vorrang.

## 5. Bilder und Illustrationen
- Illustrationen, Muster und Texturen macht `design:illustrator` als SVG (siehe `doktrin.md` Abschnitt 6).
- Fotos generiert das Team nicht. Fotos kommen von der Person; sonst `design/bild-wunsch.md` mit Beschreibung und
  Bild-Prompt, die die Person selbst in einem externen Bildmodell erzeugt oder selbst heraussucht.
- Fotos aus offenen Quellen nur mit Lizenzangabe und nur, wenn die Person zustimmt.
- Fotos im Layout bearbeiten ist erlaubt und erwünscht: freistellen (wenn sauber möglich), Duoton, Raster, Farbüberlagerung.
