# Design-Doktrin (gilt für alles: Web, Social, Print, Brand, Präsentationen)

Eine Regel-Quelle für das ganze Design-Team. Widerspricht etwas anderes dieser Datei, gilt diese Datei.
Ausnahme: ein freigegebener Brief oder ein vorhandenes Corporate Design des Kunden. **Bestehende Marke schlägt Geschmack.**
Medienspezifische Regeln: `web.md` und `grafik.md`. Prüfliste für den Kritiker: `kritik-checkliste.md`.
Geschmack und Niveau: `geschmack-standard.md` und `referenzen.md` (gelten immer) plus die persönliche Geschmacks-Bibliothek aus `~/.claude/team-config.md`.

## 1. Haltung
- **Entscheiden statt absichern.** Jede Arbeit hat eine klare Richtung, keinen Durchschnitt aus allem.
- **Idee und Handwerk.** Jede Arbeit hat eine Bildidee, die das Thema in einem Bild erzählt (z. B. ein Filmstreifen
  wird zum Gesicht). Abstände, Ausrichtung, Typo und Kontrast machen sie dann hochwertig. Verläufe oder Glas ersetzen keine Idee.
- **Langweilig ist ein Fehler.** Sauber, aber nur Schrift auf Fläche, ist nicht fertig. Lieber aufwendiger als brav.
- **Die unsichtbaren Details summieren sich.** Ein sauberer Zeilenumbruch, ein optisch zentriertes Icon, ein gleicher
  Abstand: Einzeln merkt das niemand, zusammen wirkt es teuer.
- **Der KI-Test:** Würde jemand sofort sagen „Das hat eine KI gemacht“? Dann ist es nicht fertig.

## 2. Vor dem ersten Strich: drei Sätze
Der Art Director schreibt diese drei Sätze in `richtung.md`, bevor irgendetwas gestaltet wird:
1. **Szene:** Wer sieht das, wo, auf welchem Gerät oder Material, in welchem Licht, in welcher Stimmung?
   So konkret, dass die Antwort auf „hell oder dunkel?“ daraus folgt.
2. **Gefühl in drei Wörtern** (z. B. „ruhig, präzise, warm“). Jedes Gestaltungsmittel muss mindestens eines davon tragen.
3. **Das eine Merkmal:** Woran erkennt man diese Arbeit in einer Sekunde wieder (eine Schrift, eine Farbe, eine Form,
   eine Bildsprache)? Genau eines, nicht fünf.

**Kategorie-Reflex vermeiden.** Wenn man Farbe und Stil allein aus der Branche erraten kann (Bio = grün-beige,
Finanzen = navy-gold, Tech = dunkel mit Neon), ist es der erste Reflex. Neu denken. Wenn man es aus
„Branche + bewusst nicht das Übliche“ erraten kann, ist es der zweite Reflex. Auch den vermeiden.

## 3. Farbe
- **Farbstrategie zuerst, dann Farben.** Eine von vier wählen und in `richtung.md` festhalten:
  - **Zurückhaltend:** getönte Neutraltöne + ein Akzent auf höchstens 10 % der Fläche (Produkte, Werkzeuge, Doku).
  - **Bekennend:** eine kräftige Farbe trägt 30–60 % der Fläche (Marken, Portfolios, Kampagnen).
  - **Volle Palette:** 3–4 benannte Rollen, jede bewusst eingesetzt (Kampagnen, Daten, Events).
  - **Getränkt:** die Fläche *ist* die Farbe (Plakate, Hero-Bereiche, Cover).
- Paletten mit Rollen benennen (`hintergrund`, `fläche`, `text`, `text-leise`, `akzent`, `linie`), nicht nach Farbnamen.
- Neutraltöne leicht zur Markenfarbe tönen statt reinem Grau. Nicht reflexhaft „warm“ tönen.
- **Kein Creme-/Sand-/Beige-Hintergrund als Standard.** Das ist der häufigste KI-Look. Wärme kommt über Akzent, Schrift
  und Bilder. Erlaubt nur, wenn die Marke ihn wirklich hat.
- **Kontrast ist Pflicht:** Fließtext mindestens 4,5:1, große Schrift (ab ca. 24 px bzw. 18,5 px fett) mindestens 3:1.
  Hellgrauer Text „für Eleganz“ ist der häufigste Lesbarkeitsfehler. Lieber dunkler.
- Grauer Text auf farbigem Grund wirkt schmutzig: stattdessen einen dunkleren Ton der Grundfarbe nehmen.
- Am Bildschirm in OKLCH denken und definieren; für Print zusätzlich CMYK-Werte angeben (siehe `grafik.md`).

## 4. Typografie
- **Höchstens zwei Schriftfamilien.** Paarung über einen Kontrast (Serif + Sans, geometrisch + humanistisch) oder eine
  Familie in mehreren Schnitten. Nie zwei fast gleiche Schriften.
- **Hierarchie aus Größe, Gewicht und Zeilenabstand zusammen**, nicht nur Größe. Hervorhebung lieber über Gewicht.
- **Laufweite hängt von der Größe ab:** große Titel leicht enger (bis −0,04 em, nicht enger), kleine Schrift leicht weiter,
  Fließtext bei 0.
- **Zeilenabstand umgekehrt zur Größe:** Titel 1,0–1,15, Fließtext 1,4–1,6.
- Zeilenlänge für Fließtext 45–75 Zeichen.
- Schriftgrößen aus einer Skala (z. B. Faktor 1,25 oder 1,333), nicht frei geschätzt.
- Keine Witwen und Waisen in Titeln: Umbrüche ausgleichen, notfalls Text umformulieren.
- Schriftquellen: Schriften aus `../fonts/` (offene Lizenzen), Google Fonts oder die Schriften der Marke.
  Nie Schriften ohne passende Lizenz für den Zweck.

## 5. Raster, Abstand, Komposition
- **Abstände aus einer Skala** (z. B. 4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Keine Zufallswerte.
- **Rhythmus durch Unterschied:** zusammengehörige Dinge eng, Gruppen untereinander deutlich weiter. Gleiche Abstände
  überall wirken langweilig.
- Ein Raster pro Arbeit (Spalten + Ränder) und alles daran ausrichten. Bewusste Brüche nur als Akzent.
- **Gemeinsames Raster als durchgehende Struktur.** Pflicht bei Websites und Apps (alle Seiten und Abschnitte) und
  sobald mehrere Designs zu einer Marke, einem Produkt oder einer Firma gehören (Social-Serie, Karussell, Broschüre,
  Präsentation, Brand-Paket):
  - Ein Raster für alles: gleiche Spaltenlogik, Ränder und Abstände, dieselben Achsen für Titel, Text, Bild und Logo.
    Bei verschiedenen Formaten wird es proportional abgeleitet, nicht neu erfunden.
  - Die Struktur ist **klar sichtbar**: Kanten laufen über Abschnitte, Seiten und Einzeldesigns hinweg durch, sodass man
    die Teile nebeneinander sofort als ein System erkennt. Gemeint sind Ausrichtung und Wiederholung, keine
    eingezeichneten Hilfslinien.
  - Neue Designs für eine bestehende Marke übernehmen deren Raster.
  - **Fluchtlinien:** wenige gemeinsame Kanten über die ganze Arbeit. Fast gleiche Kanten sind ein Fehler, ebenso eigene
    Spaltenverhältnisse je Abschnitt. Illustrationen an der sichtbaren Kante ausrichten.
  - **Nicht zwingend** bei Einzelstücken ohne Serie (z. B. eine einzelne Story, ein freies Plakat) oder wenn Brief oder
    Bildidee etwas Freies verlangen. Dann gilt nur das Raster der einzelnen Arbeit.
- **Ein Blickfang pro Fläche.** Was ist das Erste, Zweite, Dritte, das man sieht? Wenn alles laut ist, ist nichts laut.
- Weißraum ist Gestaltungsmittel, kein Rest.
- Optisch ausrichten, nicht nur mathematisch: Dreiecke, Play-Icons, runde Formen und Versalien brauchen Korrektur.
- Nichts berührt den Rand oder ragt ungewollt hinaus. Nichts überlappt ungewollt. Alles hat Luft.

## 6. Bildebene (Pflicht), Icons, Formen
- **Jede Grafik hat eine Bildebene:** Illustration, Muster, Textur, Form-Komposition oder ein Foto. Ausnahme nur, wenn der
  Brief ausdrücklich „nur Typo“ verlangt; dann muss die Typo selbst das Bild sein (riesig, angeschnitten, gestapelt).
- **Illustrationen baut das Team selbst** (`design:illustrator`, SVG): geometrisch, Linie/Handzeichnung, Stipple und
  Körnung, Riso- und Siebdruck-Anmutung, Aquarell-Anmutung, transparente Überlagerung (multiply).
- **Fotos generiert das Team nicht.** Fotos kommen von der Person. Braucht die Richtung ein Foto, schreibt der Art
  Director `design/bild-wunsch.md`: Beschreibung, wie es aussehen soll (Motiv, Ausschnitt, Licht, Hintergrund, Format),
  plus einen fertigen Bild-Prompt für ein externes KI-Bildmodell. Bis das Foto da ist: klar markierter Platzhalter.
- **Textur statt Plastik:** Flächen bekommen Körnung, Papier, Raster oder Druck-Anmutung, wenn es zur Richtung passt.
- **Tiefe durch Ebenen:** Bild und Schrift greifen ineinander (Schrift hinter/vor dem Motiv, Formen über Kachel- und
  Seitengrenzen), statt nebeneinander zu stehen.
- Eine Bildsprache pro Arbeit (z. B. nur Fotos mit natürlichem Licht, oder nur flache Formen). Nicht mischen.
- Icons aus **einem** Set, gleiche Strichstärke und Größe.
- Echte Inhalte und echte Bilder vor Platzhaltern. Fehlt etwas: deutlich als Platzhalter markieren und im Brief melden.
- Keine erfundenen Logos, Kundenstimmen, Zahlen oder Auszeichnungen.

## 7. Verboten (sofort umbauen, wenn es auftaucht)
- **Überschrift mit Untertext darunter.** Kein kleinerer, grauer oder erklärender Satz unter einer Überschrift, auch nicht
  bei Zwischentiteln, Karten, Listeneinträgen, Preisen oder Knöpfen. Das ist das klassischste KI-Muster. Die Überschrift
  steht allein, danach kommt sofort die Sache selbst (Termin, Tabelle, Bild, Fließtext). Wichtiges aus dem Untertext kommt
  dorthin, wo man es braucht, der Rest fällt weg. Umbauen heißt nicht, dasselbe Paar anders zu verkleiden (daneben, in
  Klammern, als Überzeile).
  *Ausnahmen:* Der Brief der Person verlangt es ausdrücklich, oder die zweite Zeile ist Pflicht- bzw. Sachinformation
  einer Textsorte (Filmtitel und Regie, Buchtitel und Autor:in, Datum und Ort auf dem Plakat).
- Hero nach Schema: Titel + ein Satz + zwei Knöpfe. Stattdessen trägt die Bildidee den Einstieg.
- Slogan-Überschriften, die nichts sagen. Eine Überschrift nennt die Sache.
- Abschnitte, die alle gleich gebaut sind (Überschrift, Text, Knopf) oder reihum weiß und hellgrau hinterlegt werden.
- Trennpunkt-Zeilen als Infoblock („A · B · C“) und abgerundete Kästen um alles.
- Farbverlauf-Text (Gradient auf Schrift).
- Farbige Seitenstreifen links an Karten, Listen oder Hinweisboxen.
- Glas-/Blur-Karten als Standard-Deko.
- Gleich große Karten mit Icon + Titel + Text in endloser Wiederholung.
- „Große Zahl + kleines Label“-Blöcke, mit oder ohne Verlauf. Preise und Daten stehen als normale Zeile oder Tabelle.
- Kleine gesperrte Versal-Überzeilen über jedem Abschnitt („ÜBER UNS“, „LEISTUNGEN“), und 01/02/03 vor jedem
  Abschnitt, wenn es keine echte Reihenfolge ist.
- Emojis als Icons, Stockfoto-Händeschütteln, generische 3D-Blobs.
- Text, der aus seinem Rahmen läuft (bei jeder Größe prüfen).
- Mehr als zwei Schriften, mehr als ein „Hauptakzent“ pro Fläche.

## 8. Bewegung (wo es Bewegung gibt)
- Bewegung hat einen Zweck: Rückmeldung, Orientierung, Zustandswechsel oder Erklärung. Sonst weglassen.
- Häufige Aktionen (Tastatur, Klick hundertmal am Tag) nicht animieren.
- Schnell: Rückmeldung 100–200 ms, Übergänge 200–400 ms. Ausblenden schneller als Einblenden.
- Ausfedern mit starken Ease-out-Kurven, kein Hüpfen und kein Gummi-Effekt außer bei Gesten.
- Nie von `scale(0)` einblenden; von ca. 0,95 + Transparenz.
- Inhalte müssen auch ohne Animation sichtbar sein. Reduzierte Bewegung (`prefers-reduced-motion`) immer bedienen.
- Videos und Motion Graphics macht das Motion-Team, nicht das Design-Team.

## 9. Zugänglichkeit und Sprache
- Kontrast siehe Farbe. Bedeutung nie nur über Farbe.
- Texte in der Sprache des Briefs, korrekt geschrieben. Bei Deutsch aus Österreich österreichische Begriffe.
- Keine Platzhalter-Texte („Lorem ipsum“) in Abgaben. Fehlt Text: Content-Team bzw. Person fragen, im Brief melden.

## 10. Fertig heißt
Alle Punkte aus `kritik-checkliste.md` ohne Muss-Fehler, Dateien in den verlangten Formaten und Größen, die drei
Sätze aus Abschnitt 2 sind in der Arbeit sichtbar, es gibt eine Bildidee, und das Ergebnis hält neben den Bildern der
Geschmacks-Bibliothek mit.

## 11. Farben aus Referenzen
Referenzen zeigen, *wie* Farben eingesetzt werden (wenige Töne, ein Akzent, Überlagerung), nicht *welche*. Die Palette
kommt immer aus dem Projekt (Marke, Thema, Ort, Zielgruppe).
