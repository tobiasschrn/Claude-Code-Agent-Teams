---
name: einrichten
description: Richtet die Agent-Teams auf einem neuen Rechner ein oder passt sie an – prüft Programme je Team, stellt fünf kurze Fragen (Sprache, Nutzung, eigene Marke, Geschmack und Referenzbilder, No-Gos) und legt ~/.claude/team-config.md und eigene Regeln an. Verwenden nach der ersten Installation oder wenn die Person „Teams einrichten“, „team-config anlegen“ oder „Vorlieben ändern“ sagt.
---

# Teams einrichten

Ziel: In wenigen Minuten startklar. Kurz halten, keine privaten Angaben verlangen, jede Frage ist überspringbar.
Zuerst `team-core:team-grundregeln` lesen (Abschnitt 1 und 6). Gibt es `~/.claude/team-config.md` oder
`~/.claude/team-regeln/` schon: lesen, nichts überschreiben, nur nach Rückfrage ändern.

## 1. Programme prüfen
Betriebssystem feststellen, installierte Teams ansehen (`claude plugin list`) und nur prüfen, was diese Teams brauchen:

| Programm | Prüfen | Nötig für |
|---|---|---|
| Node.js ab 22 | `node --version` | alle mit Skripten: design, build, motion, insy |
| Chrome, Chromium, Edge oder Brave | `node <design-plugin>/skills/design/scripts/render.mjs check` | design, motion, Browser-Tests in build |
| ffmpeg | `ffmpeg -version` | motion |
| Python 3 mit numpy, Pillow, scipy | `python3 -c "import numpy, PIL, scipy"` | motion |
| Blender | `blender --version` bzw. Programme-Ordner | optional: motion, nur 3D |
| opencv-python | `python3 -c "import cv2"` | optional: motion, Einbau in gefilmtes Material |
| pdfinfo (poppler) | `pdfinfo -v` | optional: design, Print-Prüfung |
| Docker/OrbStack mit `postgres` und `mongo`, pgAdmin, Compass | `docker ps` | nur insy (HTL Villach) |

Ergebnis als kurze Liste: vorhanden, fehlt und nötig, fehlt und optional. Fehlendes **nie ungefragt installieren**:
Befehl für das Betriebssystem zeigen, fragen, dann erst ausführen.

## 2. Fünf Fragen (AskUserQuestion, eine nach der anderen, immer mit „Überspringen“)
1. **Sprache und Ton** der Antworten und Texte.
2. **Wofür** die Teams vor allem genutzt werden (Social, Websites, Print, Code, Recherche, Video).
3. **Eigene Marke:** Gibt es ein Corporate Design (Datei oder Ordner)? Gilt nur bei eigenen Projekten.
4. **Geschmack:** Mit der mitgelieferten Basis starten (empfohlen) oder eigene Referenzbilder dazunehmen (Ordner)?
   Bei eigenen Bildern: jedes ansehen und eine `geschmack.md` in den Ordner schreiben, pro Bild wie in
   `referenzen.md` des Design-Teams: was zu sehen ist, warum es wirkt, was schiefgeht, Regel.
5. **No-Gos:** Was sollen die Teams nie tun?

## 3. Speichern
- `~/.claude/team-config.md` mit den beantworteten Punkten nach der Vorlage in der README. Übersprungenes weglassen.
- No-Gos und Vorlieben als eigene Regeln (Grundregeln Abschnitt 6). Widersprüche zur Basis und zwischen Referenzbildern
  und Basis sofort per Rückfrage klären. Nur Dateien dieser Person ändern, nie das Plugin oder dessen GitHub-Repo.

## 4. Abschluss
In wenigen Zeilen: welche Teams bereit sind, was noch fehlt, wo die Einstellungen liegen, und ein passender
Beispielauftrag. Dazu: „Neuen Chat öffnen, dann ist alles geladen. Sag einfach, wenn dir etwas nicht gefällt, das Team
fragt dann, ob es sich das merken soll.“
