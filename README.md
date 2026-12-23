# Claude Code Agent Teams

Agent-Teams für Claude Code. Jedes Team ist ein Plugin mit einem **Einstiegs-Skill** (erkennt die Aufgabe, fragt
nach, holt Freigaben), mehreren **Subagents** mit enger Rolle und eigenen **Regeln**. Alles, was ein Team braucht,
liegt im Plugin selbst: Skills, Agents, Regeln, Skripte, Schriften.

| Plugin | Inhalt | Agents |
|---|---|---|
| `team-core` | einrichten, grill-me, prompt-schreiben, Grundregeln, **Routing** (welches Team wofür) und **Agent-Leiste** über dem Eingabefeld | – |
| `design` | Web-Mockups + Tokens, Social, Print, Logo/Brand, Präsentationen, Design-Kritik | Briefer, Scout, Art Director, Illustrator, Web-Designer, Grafik-Designer, Kritiker |
| `build` | Web-Apps (Next.js/React), Mac/iOS (Swift), Skripte | Scout, Planer, Web-Entwickler, Allround-Entwickler, Tester, Reviewer |
| `research` | Recherche mit Quellen, Vergleiche, Trends, Bericht als Notiz | Planer, Sammler, Prüfer, Autor |
| `content` | Captions, Hooks, Content-Pläne, Marketing-/Website-/SEO-Texte, Video-Skripte | Stratege, Texter, Lektor |
| `motion` | Motion Graphics, Reels, Logo-Animation, 3D-Produktshots (Remotion/Blender) | Brief-Reviewer, Asset-Scout, Storyboarder, Builder, Reviewer, Sound |
| `insy` | INSY-Aufgaben HTL Villach (PostgreSQL, MongoDB) | Zuteiler, Queries, Screenshots, Theorie, Reviewer |

Jedes Team-Plugin bringt `team-core` als Abhängigkeit automatisch mit, damit kommen Routing und Agent-Leiste immer mit.

## Einrichten: diesen Prompt in Claude Code einfügen

```text
Richte mir die Agent-Teams aus dem GitHub-Repo tobiasschrn/Claude-Code-Agent-Teams ein.

1. Prüfe, ob git installiert ist (ein GitHub-Konto brauche ich nicht).
2. Führe aus:
   claude plugin marketplace add tobiasschrn/Claude-Code-Agent-Teams
   claude plugin install design@claude-code-agent-teams
   claude plugin install build@claude-code-agent-teams
   claude plugin install research@claude-code-agent-teams
   claude plugin install content@claude-code-agent-teams
   claude plugin install motion@claude-code-agent-teams
   (team-core kommt automatisch mit. insy nur, wenn ich an der HTL Villach bin.)
   Gibt es den Befehl claude im Terminal nicht oder ist er veraltet, zeig mir den Weg in der Desktop-App:
   + neben dem Eingabefeld → Plugins → Add marketplace → tobiasschrn/Claude-Code-Agent-Teams → Teams hinzufügen.
3. Lies die Datei skills/einrichten/SKILL.md im installierten Plugin team-core und mach die Einrichtung danach.

Das wird mitinstalliert: alle Agenten, Team-Skills, Regeln, Geschmacks-Referenzen in Worten, Schriften, Skripte, Agenten-Leiste.
Das muss ich selbst haben: Node.js ab 22 und Chrome, Edge oder Brave. Für Motion zusätzlich ffmpeg und Python 3 mit numpy, Pillow und scipy.
Das ist optional: Blender (nur 3D), opencv-python (Animation in gefilmtes Material), poppler (Druck-PDFs prüfen), die Skills
remotion-best-practices und pptx, der Dienst context7.

Prüfe, was mir fehlt, und frag mich, bevor du ein Programm installierst. Stell mir danach die fünf kurzen Fragen zu meinen
Vorlieben. Meine Vorlieben kommen nur in Dateien auf meinem Rechner, das GitHub-Repo bleibt unverändert.
```

Danach einen neuen Chat öffnen und eine Aufgabe beschreiben.

In der Desktop-App geht das Installieren auch über **+** → **Plugins** → **Add marketplace** `tobiasschrn/Claude-Code-Agent-Teams`.
Updates holen: `claude plugin marketplace update claude-code-agent-teams`, dann `claude plugin update <team>@claude-code-agent-teams`.

## Was dabei ist und was du brauchst

| | Was | Team |
|---|---|---|
| **Dabei** | Agenten, Team-Skills, Regeln, 34 Geschmacks-Referenzen in Worten, Schriften, Skripte, Agenten-Leiste | alle |
| **Selbst installieren** | Node.js ab 22 | design, build, motion, insy |
| **Selbst installieren** | Chrome, Chromium, Edge oder Brave | design, motion, Browser-Tests in build |
| **Selbst installieren** | ffmpeg, Python 3 mit `numpy`, `Pillow`, `scipy` | motion |
| **Selbst installieren** | Docker/OrbStack mit `postgres` und `mongo`, pgAdmin, MongoDB Compass | nur insy |
| **Optional** | Blender (3D), `opencv-python` (Einbau in Filmmaterial) | motion |
| **Optional** | `pdfinfo` aus poppler (Druck-PDFs prüfen), Skill `pptx` | design |
| **Optional** | context7 (aktuelle Doku) | build |
| **Optional** | Skill `remotion-best-practices` | motion |
| **Optional** | Agent Reach, last30days (sonst normale Websuche) | research |

Beim ersten INSY-Lauf installiert das Team nach Rückfrage `playwright-core` in seinen Skriptordner.

## Teams auf die eigene Art weiterbilden

Die mitgelieferten Regeln sind die Basis. Korrigierst du etwas, fragt das Team, ob es generell, nur für dieses Projekt oder
gar nicht gelten soll. Widerspricht es einer bestehenden Regel, siehst du beide und entscheidest. Deine Regeln liegen in
`~/.claude/team-regeln/` auf deinem Rechner, gehen der Basis vor und bleiben bei Updates erhalten. Dieses Repo ändert
sich dadurch nicht. Anpassen kannst du jederzeit mit „Teams einrichten“.

## Persönliche Einstellungen (optional)

Lege `~/.claude/team-config.md` an. Die Teams lesen sie zu Beginn, sie bleibt außerhalb des Repos:

```markdown
# Team-Einstellungen
- Sprache: Deutsch (Österreich)
- Eigenes Corporate Design: /Pfad/zur/datei.md (gilt nur bei eigenen Projekten)
- Geschmacks-Bibliothek: /Pfad/zum/ordner (geschmack.md + Referenzbilder in Unterordnern; Maßstab fürs Design-Team)
- Website-Checkliste: /Pfad/zur/checkliste.md
- Lernprotokoll-Ordner: ~/.claude/team-lernprotokoll
- Eigene Regeln: ~/.claude/team-regeln (Standard, Zeile nur nötig bei anderem Ort)

## Motion
- sfx-Pack: /Pfad/zu/Soundeffekten (leer = Sound wird im Code erzeugt)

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
Eigener Code und Texte: MIT. Fremdes Material, darunter die Vorlage des Motion-Teams, fällt nicht darunter: siehe `THIRD_PARTY.md`.
