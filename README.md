# tobias-team

Agent-Teams für Claude Code. Jedes Team ist ein Plugin mit einem **Einstiegs-Skill** (erkennt die Aufgabe, fragt
nach, holt Freigaben), mehreren **Subagents** mit enger Rolle und eigenen **Regeln**. Alles, was ein Team braucht,
liegt im Plugin selbst: Skills, Agents, Regeln, Skripte, Schriften.

| Plugin | Inhalt | Agents |
|---|---|---|
| `team-core` | grill-me, prompt-schreiben, Grundregeln, **Routing** (welches Team wofür) und **Agent-Leiste** über dem Eingabefeld | – |
| `design` | Web-Mockups + Tokens, Social, Print, Logo/Brand, Präsentationen, Design-Kritik | Briefer, Scout, Art Director, Illustrator, Web-Designer, Grafik-Designer, Kritiker |
| `build` | Web-Apps (Next.js/React), Mac/iOS (Swift), Skripte | Scout, Planer, Web-Entwickler, Allround-Entwickler, Tester, Reviewer |
| `research` | Recherche mit Quellen, Vergleiche, Trends, Bericht als Notiz | Planer, Sammler, Prüfer, Autor |
| `content` | Captions, Hooks, Content-Pläne, Marketing-/Website-/SEO-Texte, Video-Skripte | Stratege, Texter, Lektor |
| `motion` | Motion Graphics, Reels, Logo-Animation, 3D-Produktshots (Remotion/Blender) | Brief-Reviewer, Asset-Scout, Storyboarder, Builder, Reviewer, Sound |
| `insy` | INSY-Aufgaben HTL Villach (PostgreSQL, MongoDB) | Zuteiler, Queries, Screenshots, Theorie, Reviewer |

Jedes Team-Plugin bringt `team-core` als Abhängigkeit automatisch mit, damit kommen Routing und Agent-Leiste immer mit.

## Installieren

Im Terminal (Claude Code), je Team:

```
/plugin install design --marketplace tobiasschrn/tobias-team
```

`y` zum Hinzufügen des Marketplace, dann den Bereich wählen (Standard: Benutzer).

In der Desktop-App: **+** neben dem Eingabefeld → **Plugins** → **Add marketplace** `tobiasschrn/tobias-team` →
**Add plugin** → Team wählen.

Das Repo ist privat: Du brauchst Lesezugriff (Einladung) und musst in git/GitHub angemeldet sein (`gh auth login`).

## Was du selbst brauchst

| Programm | Wofür | Team |
|---|---|---|
| Node.js ≥ 22 | Render-, Prüf- und Screenshot-Skripte | alle |
| Chrome, Chromium, Edge oder Brave | HTML → PNG/PDF, Screenshots | design, build, motion |
| ffmpeg, Python 3 | Video-Render, Kontaktblätter, Sound-Mix | motion |
| Blender (optional) | 3D-Animationen | motion |
| Docker/OrbStack mit Containern `postgres` und `mongo`, pgAdmin, MongoDB Compass | INSY-Aufgaben | insy |

Optional: `pdfinfo` (poppler) für die Print-Prüfung. Beim ersten INSY-Lauf installiert das Team nach Rückfrage
`playwright-core` in seinen Skriptordner.

Prüfen, ob der Browser gefunden wird: `node <plugin-ordner>/skills/design/scripts/render.mjs check`.

## Persönliche Einstellungen (optional)

Lege `~/.claude/team-config.md` an. Die Teams lesen sie zu Beginn, sie bleibt außerhalb des Repos:

```markdown
# Team-Einstellungen
- Sprache: Deutsch (Österreich)
- Second Brain: /Pfad/zum/Vault (Notizen hier ablegen; leer = keines)
- Eigenes Corporate Design: /Pfad/zur/datei.md (gilt nur bei eigenen Projekten)
- Geschmacks-Bibliothek: /Pfad/zum/ordner (geschmack.md + Referenzbilder in Unterordnern; Maßstab fürs Design-Team)
- Website-Checkliste: /Pfad/zur/checkliste.md
- Lernprotokoll-Ordner: ~/.claude/team-lernprotokoll

## Motion
- sfx-Pack: /Pfad/zu/Soundeffekten (leer = Sound wird im Code erzeugt)
- Cloud-Ordner: /Pfad/für/Asset-Suche

## INSY
- INSY-Ordner: /Pfad/zu/den/Abgaben
- INSY-Arbeitsordner: /Pfad/für/Zwischenstände
- Postgres-User: dein-user
```

Ohne Datei laufen die Teams mit Standardwerten bzw. fragen beim ersten Mal nach.

## Benutzen

Einfach die Aufgabe beschreiben („Mach mir ein Plakat für …“, „Bau mir ein Skript, das …“, „Recherchier …“). Das
Routing aus `team-core` sagt Claude, welches Team zuständig ist. Kleine Aufgaben: Claude fragt, ob ein Team ran soll.
Jedes Team fragt zuerst nach (grill-me), zeigt einen Plan bzw. Brief zur Freigabe, setzt um, lässt einen Reviewer
prüfen und zeigt das Ergebnis zur zweiten Freigabe. Nichts wird ohne Ja committet, veröffentlicht oder gesendet.

Agent-Leiste: erscheint über dem Eingabefeld, sobald ein Team startet; `/agents-leiste` blendet sie ein und aus.

## Lizenzen
Eigener Code und Texte: MIT. Fremdes Material siehe `THIRD_PARTY.md`.
