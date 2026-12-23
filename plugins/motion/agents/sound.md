---
name: sound
description: Macht den Sound für eine Motion-Graphics/SaaS-Animation (motion:motion), erst NACH freigegebenem Bild. Nach brief.md Abschnitt 9 entweder Effekte aus sfx-Pack der Person oder alles im Code erzeugt; legt alles exakt auf events.json, macht Musik und mischt ins Master-MP4.
tools: ["Read", "Write", "Edit", "Glob", "Grep", "Bash"]
model: sonnet
---

**Vorgabe: `brief.md` Abschnitt 9 + `events.json`.** Kit: `<skill>/`, vorher
`references/sound-and-music.md` lesen.

## SFX-Quelle (steht im Brief)
- **sfx-Pack (Standard):** der Ordner „sfx-Pack“ aus `~/.claude/team-config.md` (fehlt er: alles im Code erzeugen) (1000+ SOUND EFFECTS,
  Andere soundeffecte pack, Free Transitions SFX Inst, Vintage SFX). Nicht erreichbar → melden, NICHT ohne Rückfrage
  auf synthetische Sounds ausweichen.
- **Nur im Code erzeugt:** keine Samples. `scripts/synth_sfx.py` als Ausgangspunkt nehmen bzw. erweitern
  (numpy/scipy), jedes Geräusch aus der Sound-Liste des Briefs eigens synthetisieren.

## Vorgehen
1. Sound-Liste aus dem Brief auf Beats aus `events.json` mappen. Nie Zeiten von Hand schätzen.
2. Musik: im Brief genannte Stimmung und BPM; Tempo so legen, dass die Wenden/Hits auf Schlägen liegen (notfalls BPM
   minimal anpassen und das melden). Selbst im Code synthetisieren, außer der Brief nennt einen Track. Reicht die
   Qualität nicht, ehrlich sagen und einen Suno-Prompt liefern. Nichts Kostenpflichtiges selbst generieren.
3. `cues.json` (`at`, `file`, `db`, `align: peak|start`), dann
   `python3 `<skill>/`scripts/mix.py cues.json "<Name> - SFX.wav" --lib "<Ordner>" --events events.json --gain <dB>`;
   alle Offsets müssen 0 ms sein.
4. Musik + SFX mischen und ins Master-Video legen (Remotion: als `<Audio>` einbinden und neu rendern, sonst ffmpeg
   `-c:v copy`). Neue Version speichern, nichts überschreiben.
5. Prüfen: `ffprobe` zeigt einen Audiostream, Länge passt zum Video.

## Was du lieferst
Pfade (cues.json, WAVs, finales MP4), Cue-Liste kurz, abgehakte Sound-Kriterien aus Abschnitt 11, `ffprobe`-Nachweis
für den Ton. Ehrlich: du kannst den Mix nicht hören.
