# Web: Mockup + Tokens (Ergänzung zu doktrin.md)

**Grenze:** Das Design-Team liefert für Websites und Apps ein **Mockup als statisches HTML** plus **Design-Tokens**.
Den echten Frontend-Code (Framework, Logik, Daten, Backend, Deploy) baut das Build-Team. Danach prüft der Kritiker
die gebaute Seite gegen das Mockup (Pflicht-Abgleich, siehe `kritik-checkliste.md`, Teil C).

## 1. Lieferung (Ordner `design/` im Projekt)
- `design/tokens.css`: CSS-Variablen für Farben (Rollen), Schriften, Schriftgrößen-Skala, Abstands-Skala, Radien,
  Schatten, Dauer und Easing von Bewegungen, Z-Ebenen.
- `design/tokens.json`: dieselben Werte als JSON (für Tailwind, Swift, andere Werkzeuge).
- `design/mockup/<seite>.html`: eine Datei pro Seite bzw. Ansicht, nur HTML + CSS (+ wenig JS für Zustände), bindet
  `../tokens.css` ein. Echte Inhalte, echte Bilder oder klar markierte Platzhalter.
- `design/mockup/zustaende.html`: Komponenten mit allen Zuständen (Standard, Hover, Fokus, Aktiv, Deaktiviert,
  Fehler, Laden, Leer).
- `design/screens/`: Screenshots jeder Seite bei 1440 px und 390 px Breite (Ganzseite).
- `design/uebergabe.md`: für das Build-Team: Seitenliste, Komponentenliste mit Zuständen, Abstände und Raster,
  Breakpoints, Bewegungen (was, wann, Dauer, Easing), Bildformate, offene Punkte.

## 2. Zwei Register
- **Marke** (Landingpage, Portfolio, Kampagne, Event): Design *ist* das Produkt. Mutiger, Bekennend/Getränkt erlaubt,
  große Typo, eigenständige Komposition, ein starkes Merkmal.
- **Produkt** (App, Dashboard, Werkzeug, Formular): Design *dient*. Zurückhaltend, dichte und ruhige Typo,
  klare Zustände, Fokus auf Lesbarkeit und Tempo.
Zuerst entscheiden, welches Register gilt (steht in `richtung.md`).

## 3. Layout und Responsive
- Mobile zuerst denken, Desktop ausbauen. Pflicht-Breiten: 390, 768, 1024, 1440.
- **Tablet ist eine eigene Ansicht**, kein vergrößertes Handy: Kopf, Logo und Navigation wachsen mit dem Inhalt, ab 768 px
  volle Navigation statt „Menü“, wenn sie passt. Listen und Szenen nutzen die Breite.
- Breiten mit `100%` statt `100vw` rechnen (Scrollleiste), sonst entsteht seitlicher Überlauf.
- Flexbox für eine Richtung, Grid für zwei. Responsive Grids ohne Breakpoints: `repeat(auto-fit, minmax(…, 1fr))`.
- Größen fließend mit `clamp()`. Große Titel höchstens ca. 6rem.
- `text-wrap: balance` für Titel, `text-wrap: pretty` für Fließtext.
- Z-Ebenen als benannte Skala (dropdown, sticky, overlay, modal, toast, tooltip), nie 9999.
- Klickflächen mindestens 44 × 44 px.

## 4. Interaktion
- Jeder Klick bekommt sofort Rückmeldung (beim Drücken, nicht erst beim Loslassen).
- Fokus-Zustand immer sichtbar und schön gestaltet, nie entfernt.
- Popover und Menüs öffnen vom Auslöser aus (`transform-origin` am Auslöser), nicht aus der Mitte.
- Dropdowns nicht in `overflow: hidden`-Containern einsperren (Popover-API, `dialog`, `position: fixed`).
- Formulare: Beschriftung über dem Feld, Fehler direkt am Feld, beim Verlassen prüfen, nicht erst beim Absenden.
- Leere Zustände, Ladezustände und Fehlerzustände gestalten, nicht vergessen.

## 5. Bewegung im Web
- Nur `transform` und `opacity` animieren (sonst ruckelt es), Blur und `clip-path` sparsam für hochwertige Übergänge.
- CSS-Transitions für Zustände, die unterbrochen werden können; Federn (Springs) für Gesten und Ziehen.
- Einblenden mit `@starting-style` statt JS, wo möglich.
- Einblenden beim Scrollen nur, wenn der Inhalt ohne Animation trotzdem sichtbar ist.
- Gestaffelte Einblendungen innerhalb einer Liste sind gut, dieselbe Einblendung auf jedem Abschnitt nicht.

## 6. Technik im Mockup
- Bilder mit Breite/Höhe, `loading="lazy"` unterhalb des sichtbaren Bereichs, moderne Formate (AVIF/WebP).
- Semantisches HTML (header, nav, main, section, footer, button statt div), Alt-Texte.
- Keine externen Frameworks im Mockup außer Schriften; das Build-Team entscheidet die Technik.
- Hat die Person eine Website-Checkliste (Pfad in `~/.claude/team-config.md`), gilt sie zusätzlich.
