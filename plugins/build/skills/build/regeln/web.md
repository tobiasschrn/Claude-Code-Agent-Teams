# Stack: Web (Next.js, React, HTML/CSS/JS, Node)

- **Next.js:** App Router, Server Components als Standard, `"use client"` nur wo nötig (Zustand, Events, Browser-APIs).
  Daten auf dem Server laden, Server Actions bzw. Route Handlers für Änderungen. `next/image`, `next/font`, Metadaten
  pro Seite. Version im Projekt prüfen und deren Doku nutzen.
- **TypeScript streng:** kein `any` ohne Grund, Typen für API-Antworten und Props.
- **Design umsetzen:** `design/tokens.css` bzw. `tokens.json` als einzige Quelle für Farben, Schriften, Abstände
  (in Tailwind-Theme oder CSS-Variablen übernehmen). Mockup und `uebergabe.md` genau umsetzen, inklusive Zustände,
  Breakpoints und Bewegungen. Keine eigenen Werte erfinden. Abweichungen nur mit Begründung im Plan.
- **Keine KI-Muster ergänzen:** keine Untertexte unter Überschriften, keine Hero-Sätze, Karten-Raster oder Überzeilen, die
  nicht im Mockup stehen. Fehlt ein Mockup, gilt die Verbotsliste in Abschnitt 7 der Design-Doktrin.
- **Barrierefreiheit:** semantisches HTML, Fokus sichtbar, Labels an Formularfeldern, Alt-Texte, Tastaturbedienung.
- **Leistung:** Bilder in richtiger Größe und modernem Format, Schriften selbst gehostet bzw. `next/font`, kein
  unnötiges Client-JS, Lazy Loading unterhalb des sichtbaren Bereichs.
- **SEO und Recht** (bei öffentlichen Seiten): Titel und Beschreibung pro Seite, Open-Graph-Bild, `sitemap`, `robots`,
  Impressum und Datenschutz, Cookie-Hinweis nur wenn nötig. Hat die Person eine Website-Checkliste
  (`~/.claude/team-config.md`), gilt sie.
- **Prüfen im Browser:** Dev-Server starten, Seite bei 390 und 1440 px ansehen (Screenshot), Konsole ohne Fehler,
  Hauptwege einmal durchklicken.
- Paketmanager des Projekts verwenden (Lockfile beachten: pnpm, npm, yarn, bun).
