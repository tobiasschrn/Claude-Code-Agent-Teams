# Prompt-Hülle (immer gleich)

Jeder Prompt hat diese Abschnitte in dieser Reihenfolge, in GROSSBUCHSTABEN als Überschrift, darunter kurze
Spiegelstriche. Abschnitte, die für den Fall nichts hergeben, bleiben stehen mit „– entfällt“ (dann sieht jeder Agent,
dass es bewusst leer ist). Fall-Bausteine aus `faelle.md` füllen die Abschnitte mit den passenden Unterpunkten.
Was nach dem Fragen noch offen ist: `[OFFEN: Vorschlag …]`.

```
<AUFTRAG – ein bis zwei Sätze: Was soll entstehen, womit (Werkzeug/Skill/Engine), für wen, Umfang/Länge.>

KONTEXT
- Worum es geht, für wen, warum jetzt.
- Erlaubte Fakten (nur diese dürfen vorkommen, nichts dazuerfinden):
  - …
- Quellen: Ordner, Dateien, Vault-Notizen, URLs (absolute Pfade).

ZIEL
- Wie sieht „fertig und gut“ aus, in einem Satz.
- Kernaussage / Hauptfunktion / Kernfrage.
- Pflicht-Inhalte in fester Reihenfolge:
  1. …

INHALT
- <Fall-Baustein: Geschichte, Leitmotiv, Szenen / Funktionen / Gliederung / Teilaufgaben>
- Wer entwirft was (Claude selbst / vorgegeben, dann wortwörtlich hier).

FORMAT
- <Fall-Baustein: Auflösung, fps, Länge, Plattform / Dateityp, Umfang, Sprache, Struktur>

STIL
- <Fall-Baustein: Look mit exakten Werten / Tonfall / Code-Stil>
- Vermeiden: …

ABLAUF
- <Fall-Baustein: Bewegung, Kamera, Easing / Arbeitsschritte, Technik / Reihenfolge>

TON
- <nur Motion/Video: Musik, SFX-Quelle, Sound-Liste, Voiceover – sonst „– entfällt“>

QUALITÄTSKONTROLLE
- Woran geprüft wird (messbar), wie oft, was protokolliert wird.

REGELN
- Modus: mit Freigaben (Standard) / autonom (nur wenn die Person es ausdrücklich sagt).
- Verboten: …
- Was Claude selbst entscheiden darf und was nicht.

ABGABE
- Welche Dateien mit welchem Namen, wohin, was zusätzlich (Bestätigungen, Liste der Änderungen, Vault-Notiz).

ENTSCHIEDEN
- Was Claude beim Schreiben selbst festgelegt hat (z. B. weil die Person „entscheid du“ gesagt hat), je eine Zeile
  mit kurzem Grund. Diese Punkte gelten als freigegeben und werden nicht noch einmal gefragt.
  (oder „nichts, alles von der Person“)

OFFEN
- [OFFEN: …] (oder „nichts offen“)
```

## Schreibregeln (machen den Prompt eindeutig)
- **Eine Aussage pro Zeile.** Keine verschachtelten Sätze, keine „und/oder“-Konstruktionen.
- **Messbar statt Adjektiv:** „18 s, 60 fps“, „#CD4126“, „mind. 4 Runden“ statt „kurz“, „rot“, „gründlich“.
  Wo nur ein Gefühl geht: ein Vergleich („wie auf der Startseite von wrrap.at“).
- **Exakte Werte wortwörtlich** übernehmen (Hex, px, Easing, BPM, Dateinamen, Pfade).
- **Reihenfolgen nummerieren**, Mengen aufzählen, nie „usw.“ oder „…“ im fertigen Prompt.
- **Wie genau erscheint etwas?** Bei Logos, Formen, Texten und UI immer die Technik nennen: Maske/Freilegen,
  Linie nachziehen (nur bei echten Linien, nicht bei gefüllten Formen), Skalieren, Einblenden aus Unschärfe,
  Hereinfahren. Nie nur „zeichnet sich“, „erscheint“ oder „kommt rein“.
- **Verbote ausdrücklich** schreiben (was soll NICHT passieren), nicht nur Wünsche.
- **Erlaubte Fakten als geschlossene Liste**: alles andere ist verboten zu erfinden.
- **Begriffe gleich halten:** ein Ding hat einen Namen im ganzen Prompt (nicht „Band“, dann „Linie“, dann „Schleife“).
- **Keine Widersprüche:** autonom ↔ Freigaben, Länge ↔ Menge der Szenen, „stumm funktionieren“ ↔ Voiceover-Pflicht.
- Deutsch, du-Form an den Agent, kurz, keine Füllwörter („bitte“, „eventuell“, „möglichst“ nur wenn es wirklich so gemeint ist).
