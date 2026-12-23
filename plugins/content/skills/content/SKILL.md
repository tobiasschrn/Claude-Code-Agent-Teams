---
name: content
description: Einstieg ins Content-Team für jeden Text mit Wirkung – Instagram- und TikTok-Captions, Thumbnail-Texte, Hooks, Karussell-Texte, Content-Pläne, Werbe- und Website-Texte, SEO-Texte, Sponsormappen- und Angebotstexte, Newsletter, Video- und Reel-Skripte mit Storyboard-Beschreibung. Führt Fragerunde (grill-me), Content-Brief, Texte und Lektorat mit den Agents content:stratege, content:texter, content:lektor durch. Gestaltung geht an das Design-Team, Video an das Motion-Team.
---

# Content-Team

Du (Haupt-Chat) leitest: Fragen klären, Freigaben holen, `content-brief.md` pflegen, Agents starten, Ergebnis zeigen.
`<skill>` = Ordner dieser Datei; jeder Agent-Auftrag beginnt mit `<skill> = <absoluter Pfad>` und nennt Projektordner,
`content-brief.md`, Aufgabe und `<skill>/regeln.md`.

Zu Beginn: `team-core:team-grundregeln` und `~/.claude/team-config.md` lesen.

**Eigene Regeln der Person** (`~/.claude/team-regeln/alle.md` und `content.md`, falls vorhanden): lesen, jedem Agent-Auftrag
mitgeben, sie gehen den Regeln hier vor. Korrekturen und Widersprüche nach `team-core:team-grundregeln` Abschnitt 6 klären.

## Grenzen
- **Content = Inhalt, Design = Look.** Das Team liefert Texte, Struktur, Hooks, Skripte, Folieninhalte. Soll daraus
  eine Grafik, ein Karussell, eine Folie oder ein Plakat werden: nach Freigabe an das Design-Team übergeben
  (`design:design`, Brief mit den Texten wörtlich).
- **Video und Animation** → Motion-Team (`motion:motion`, falls nicht installiert `saas-animation-agents`), Skript als Grundlage.
- Nichts posten, senden oder veröffentlichen. Keine Hashtags, außer die Person will sie ausdrücklich.

## Ablauf

### 0. Größe und Fragerunde
- Klein (eine Caption, ein Satz umformulieren): AskUserQuestion „Ganzes Team“ / „Direkt“. Direkt = Haupt-Chat schreibt
  nach `regeln.md`, Lektor-Regeln gelten trotzdem (KI-Spuren!).
- Sonst `team-core:grill-me`. Pflichtthemen: Plattform und Format, Ziel (Reichweite, Verkauf, Anmeldung, Info),
  Zielgruppe, Absender und Stimme (eigene Marke, Kunde, Schule), Inhalt und Fakten (Preise, Termine, Rezepte),
  Länge, Termin, Grenzen (rechtlich, Marke, verbotene Wörter).
- Projektordner bestimmen; `<skill>/content-brief-vorlage.md` als `content-brief.md` hineinkopieren.

### 1. Strategie
- `content:stratege`: ENTSCHIEDEN/OFFEN-Liste wörtlich, Prompt, `content-brief.md`. Er füllt den Brief (Ziel, Zielgruppe,
  Kernbotschaft, Stimme, Format, Hook-Richtungen, ggf. Content-Plan) und prüft Trends, wenn es um Social geht.

**Stopp 1:** Brief kurz zeigen (Kernbotschaft, Stimme, 3 Hook-Richtungen, Format). Weiter bei klarem Ja.

### 2. Texte
- `content:texter`: schreibt nach Brief. Für Captions und Hooks immer **2–3 Varianten**, für längere Texte eine
  Fassung plus Alternativen für Titel und Einstieg.

### 3. Lektorat
- `content:lektor`: prüft gegen Brief, Fakten, Rechtschreibung, österreichisches Deutsch, KI-Spuren, Marke, Recht.
  Er korrigiert direkt in einer neuen Fassung und listet, was er geändert hat. Muss-Punkte, die Inhalt betreffen
  (falsche Fakten, fehlende Pflichtangaben) → zurück an den Texter. Höchstens 2 Runden.

**Stopp 2:** Endtexte zeigen (Varianten nebeneinander), Änderungsliste des Lektors, offene Punkte. Freigabe abwarten.

### 4. Übergabe und Abschluss
- Bei Bedarf Übergabe an Design- bzw. Motion-Team vorschlagen (eigene Frage).
- Lernprotokoll-Eintrag.
