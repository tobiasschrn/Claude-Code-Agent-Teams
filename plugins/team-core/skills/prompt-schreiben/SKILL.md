---
name: prompt-schreiben
description: Schreibt aus Rohidee der Person einen eindeutigen Prompt in einer festen Hülle (immer gleiche Abschnitte), abgestimmt auf den Fall (Motion/SaaS-Animation, Code, HTL-Aufgabe, Text, Sonstiges). Klärt Lücken mit grill-me, prüft auf Missverständnisse und bereitet die Übergabe an Skills und Agents vor, vor allem motion:motion (Prompt-Abschnitte passen 1:1 auf brief.md). Verwenden, wenn die Person einen Prompt schreiben, verbessern oder „sauber formulieren“ lassen will, oder bevor eine Animation mit unklarer Rohidee gestartet wird.
---

# Prompt schreiben

Ziel: Ein Prompt, den jeder Agent beim ersten Lesen genau so versteht, wie die Person es meint. Die **Hülle bleibt
immer gleich** (`huelle.md`), der **Inhalt wird auf den Fall abgestimmt** (`faelle.md`). Lies beide Dateien zu Beginn.

## Ablauf

### 1. Rohidee aufnehmen
- Worte der Person wortwörtlich festhalten (sie kommen am Ende unter „Ursprüngliche Idee“ in die Notiz).
- Ist ein bestehender Prompt dabei: nicht neu erfinden, sondern in die Hülle übertragen und verbessern.

### 2. Fall bestimmen
A Motion/SaaS-Animation · B Code · C HTL-Aufgabe · D Text · E Sonstiges (siehe `faelle.md`).
Bei Animation, Reel, Logo-Animation, Produktvideo, Motion Ad immer Fall A.

### 3. Selbst klären, bevor du fragst
- Vault: `Kontext/INDEX.md` → passende Projektnotiz, bei HTL `HTL/htl-ueberblick.md`.
- Projektordner, vorhandene Assets, Brand-Guidelines, frühere Prompts (z. B. `Kontext/Projekte/*-prompt.md`).
- Website des Produkts: Design-Werte (Hex, Schriften, Radius, Schatten) auslesen statt fragen.
- Alles, was so beantwortet ist, nicht mehr fragen.

### 4. grill-me-Runde
- Lade den Skill `anthropic-skills:grill-me` und folge ihm: **eine Frage pro Runde mit AskUserQuestion**, 2–4 konkrete
  Optionen, deine Empfehlung als erste Option mit „(empfohlen)“.
- Fragen aus `faelle.md` für den Fall, in der dort angegebenen Reihenfolge, nur die noch offenen.
- Frag nur, was das Ergebnis wirklich ändert. Stopp, wenn jeder Hüllen-Abschnitt gefüllt, bewusst „– entfällt“ oder
  bewusst `[OFFEN]` ist.
- Sagt die Person „entscheid du“ / „mach einfach“ / „nimm irgendwas“: keine Fragen mehr, selbst entscheiden und jede
  Entscheidung im Abschnitt ENTSCHIEDEN festhalten.

### 5. Prompt in der Hülle schreiben
- Abschnitte exakt wie in `huelle.md`, Reihenfolge nie ändern, nichts weglassen.
- Unterpunkte aus dem Fall-Baustein. Schreibregeln aus `huelle.md` einhalten.
- Ganzer Prompt in einem Codeblock, damit er 1:1 kopiert werden kann.

### 6. Missverständnis-Check (vor dem Zeigen, selbst durchgehen)
- [ ] Würde ein fremder Agent ohne Vorwissen etwas anders verstehen? Jede solche Stelle präzisieren.
- [ ] Jedes Adjektiv ohne Zahl/Vergleich ersetzt (kurz, schön, modern, clean, schnell …).
- [ ] Erlaubte Fakten als geschlossene Liste, keine Fakten außerhalb davon im Prompt.
- [ ] Keine Widersprüche (Modus, Länge ↔ Menge, stumm ↔ Voiceover, Verbote ↔ Wünsche).
- [ ] Jeder Begriff durchgehend gleich benannt.
- [ ] Bei jedem Logo, jeder Form, jedem Text steht, mit welcher Technik es erscheint (Maske, Linie, Skalieren …),
      passend zur Art der Datei (gefüllte Form ≠ Linie).
- [ ] Alles, was Claude selbst festgelegt hat, steht unter ENTSCHIEDEN.
- [ ] Abgabe konkret: Dateinamen, Ort, Format.
- [ ] Fall A: jeder Pflicht-Unterpunkt aus der Zuordnungstabelle vorhanden oder `[OFFEN]`; Engine-Regel
      (3D → Blender, 2D → Remotion) eingehalten.

### 7. Zeigen und Freigabe
- Prompt zeigen, darunter 2–3 Zeilen: was du selbst entschieden hast, was noch offen ist.
- Auf klares „passt“/„ja“ warten. Anmerkungen einarbeiten und neu zeigen.

### 8. Speichern (Vault, ohne Aufforderung)
- Als Notiz `Kontext/Projekte/<projekt>-prompt.md` (bei HTL `HTL/<Fach>/…`), Aufbau wie
  `Kontext/Projekte/wrrap-vorstellungsvideo-prompt.md`: Titel, „Zuletzt aktualisiert“, Status, Prompt im Codeblock,
  „Ursprüngliche Idee“, „Verwandt“ mit Wiki-Links. Regeln aus `Kontext/UPDATE_PROTOCOL.md`.
- Neue Version eines bestehenden Prompts: Datei umschreiben, alte Version nach `Claude outputs/archiv/`.

### 9. Übergabe
- Frag mit AskUserQuestion, ob es direkt losgehen soll (Optionen: „Jetzt starten“, „Nur speichern“).
- **Fall A → `motion:motion`:** Skill laden, Projektordner nennen, Prompt **wortwörtlich** übergeben.
  Hinweis an den Haupt-Chat: „Prompt kommt aus prompt-schreiben (Hülle). Abschnitte 1:1 nach brief.md übertragen,
  grill-me ist erledigt, ENTSCHIEDEN gilt als freigegeben, nur noch `[OFFEN]`-Punkte fragen.“ Diesen Hinweis gibt der Haupt-Chat an
  `motion:brief-reviewer` weiter.
- **Fall C mit INSY → `insy-aufgabe`**, andere Fälle → passender Skill oder direkt arbeiten, immer mit dem Prompt wortwörtlich.

## Wichtig
- Nichts über Produkt, Marke oder Aufgabe erfinden. Was du nicht weißt: fragen oder `[OFFEN]`.
- Modus „autonom“ nur, wenn die Person es ausdrücklich sagt.
- Keine Gesundheits-, Adress- oder sonstigen heiklen Personendaten in Prompts.
