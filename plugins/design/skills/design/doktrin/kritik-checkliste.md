# Kritik-Checkliste (für design:kritiker)

Jeder Punkt: erfüllt / nicht erfüllt / nicht prüfbar. Jeder Fehler kommt als **Muss**, **Sollte** oder **Kann** in die
Fix-Liste, mit Stelle (Datei, Slide, Bereich, Breite), Problem und konkretem Fix.

## 0. Wirkung (zuerst, alles Muss)
1. **Bildidee:** Gibt es eine Bildebene (Illustration, Textur, Form, Foto) und eine Idee, die das Thema in einem Bild
   erzählt? Nur Schrift auf Fläche = Muss (außer der Brief verlangt „nur Typo“ und die Typo ist selbst das Bild).
2. **Stoppwirkung:** Plakat aus 10 m (Vorschau auf ca. 300 px Breite verkleinert), Social im Feed (ca. 390 px): bleibt
   man stehen? Wenn nein: warum, und was fehlt.
3. **Niveau:** Ergebnis neben 2–3 passende Bilder der Geschmacks-Bibliothek legen (Kontaktblatt rendern). Hält es mit?
   Gibt es keine Bilder: gegen die KI-Poster-Tabelle und die genannten Einträge in `referenzen.md` prüfen.
   Wenn nein: konkret, was die Referenzen besser machen (Idee, Textur, Ebenen, Reduktion, Typo).
4. **Langweilig-Test:** Würde die Person das so posten oder aufhängen? Würde es in ihrem Portfolio stehen?
5. **Anspruch:** Entspricht der Aufwand der Stufe im Brief (Abschnitt 1)?

## A. Für alles
1. **Brief:** Alle verlangten Lieferungen da, in den richtigen Formaten, Größen und Anzahl? (Muss)
2. **Richtung:** Sind Szene, Gefühl in drei Wörtern und das eine Merkmal aus `richtung.md` sichtbar? (Muss)
3. **KI-Test:** Würde jemand „KI-Design“ sagen? Welche Stelle löst das aus? (Muss, wenn ja)
   Pflicht dazu: **jede** Überschrift, Karte, Zeile und jeden Preis einzeln durchgehen. Steht darunter ein kleinerer oder
   grauer Untertext? Sind zwei Abschnitte gleich gebaut? Jeder Treffer ist ein Muss, mit Datei und Stelle auflisten.
4. **Verbotsliste** aus `doktrin.md` Abschnitt 7: jeder Treffer ist ein Muss.
5. **Hierarchie:** Was sieht man zuerst, zweit, dritt? Entspricht das dem Ziel im Brief?
6. **Kontrast:** Text gegen Hintergrund messen (Fließtext ≥ 4,5:1, groß ≥ 3:1). Messen, nicht schätzen. (Muss)
7. **Typo:** höchstens 2 Familien, Skala eingehalten, Laufweite und Zeilenabstand passend, keine Witwen in Titeln,
   Zeilenlänge passend.
8. **Abstände:** aus der Skala, Rhythmus erkennbar, nichts klebt am Rand, nichts überlappt ungewollt.
9. **Ausrichtung:** alles am Raster, optische Korrekturen bei Icons und runden Formen. Verlangt `richtung.md` ein
   gemeinsames Raster (Web, Apps, Serie, Marke): alle Seiten bzw. Einzeldesigns nebeneinander rendern. Laufen Ränder,
   Spalten und Achsen durch, und ist die Struktur klar erkennbar? Wenn nein: Muss. Mit eingeblendeten Rasterlinien
   rendern (Handy und Desktop) und linke wie rechte Kanten messen: fast gleiche Kanten sind ein Muss.
10. **Farbe:** Strategie eingehalten, keine fremden Farben außerhalb der Tokens.
11. **Inhalte:** keine Platzhalter-Texte, keine erfundenen Fakten, Rechtschreibung, richtige Sprache.
12. **Marke:** Corporate Design des Kunden eingehalten (falls vorhanden), Logo-Schutzzone und Mindestgröße.

## B. Je nach Medium
- **Social:** Am Handy lesbar (Screenshot auf ca. 390 px Breite verkleinert ansehen), Sicherheitszonen frei
  (Overlay rendern), erster Slide als Haken, Karussell-System durchgehend.
- **Print:** Beschnitt 3 mm vorhanden, Sicherheitsabstand eingehalten, Bildauflösung in Endgröße, CMYK-Werte genannt,
  kleinste Schrift ≥ 6 pt, PDF-Größe stimmt (mit `pdfinfo` oder Python prüfen).
- **Logo:** funktioniert einfarbig, bei 16 px und auf hell und dunkel (alle vier rendern und ansehen).
- **Präsentation:** eine Aussage pro Folie, Wortanzahl, Lesbarkeit aus Distanz, feste Positionen.
- **Web-Mockup:** Screenshots bei 390, 768, 1024, 1440; nichts läuft über; Tablet (768 und 1024) als eigene Komposition
  prüfen: stimmen Größe von Kopf, Logo und Navigation im Verhältnis zum Inhalt? Rasterlinien einblenden, Kanten messen; alle Zustände in `zustaende.html`;
  Fokus sichtbar; Klickflächen ≥ 44 px; `uebergabe.md` vollständig.

## C. Pflicht-Abgleich gebaute Seite gegen Mockup (nach dem Build-Team)
Screenshots der gebauten Seite und des Mockups bei denselben Breiten (390 und 1440, Ganzseite) nebeneinander legen und
vergleichen:
- Abstände und Raster (Abweichungen > 4 px an wichtigen Stellen = Sollte, sichtbar anderes Layout = Muss)
- Schriften, Größen, Gewichte, Zeilenabstand
- Farben gegen `tokens.css` (keine fremden Werte)
- Zustände (Hover, Fokus, Fehler, Leer) und Bewegungen laut `uebergabe.md`
- Mobile-Ansicht
Ergebnis: Fix-Liste an das Build-Team. Die Seite gilt erst als fertig, wenn hier keine Muss-Punkte offen sind.

## Ausgabe
`design/review/runde-N.md`: Fix-Liste Muss / Sollte / Kann, Pfade zu den geprüften Screenshots, was nicht prüfbar war.
