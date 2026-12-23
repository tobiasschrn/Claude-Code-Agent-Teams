# Fall-Bausteine

Die Hülle bleibt immer gleich. Pro Fall kommen diese Unterpunkte in die Abschnitte und diese Fragen in die
grill-me-Runde (nur stellen, was du nicht selbst aus Ordner, Vault oder Website beantworten kannst).

---

## A. Motion / SaaS-Animation / Reel / Logo-Animation (→ `motion:motion`)

Der Prompt ist so gebaut, dass `motion:brief-reviewer` ihn 1:1 in `brief.md` übertragen kann.
Zuordnung Prompt-Abschnitt → `brief.md` (Vorlage `<skill>/`brief-template.md`):

| Prompt | brief.md | Unterpunkte (Pflicht im Prompt) |
|---|---|---|
| AUFTRAG | 1 Kopf, 4, 5 | Projektname, Länge, Plattform, Engine (3D → Blender, 2D → Remotion automatisch) |
| KONTEXT | 2 Produkt und Fakten | Marke/Produkt/URL, für wen, Versprechen in einem Satz, **erlaubte Fakten**, eigene Marke oder Spec-Ad |
| ZIEL | 2, 3 | Kernaussage, **Pflicht-Momente in fester Reihenfolge**, Ende (Logo, Claim, URL/CTA) |
| INHALT | 3 Geschichte | Hook in der ersten Sekunde → Lösung → Ende, **Leitmotiv** und was es in jeder Phase tut, Tonfall der Texte, wer Szenen/Texte entwirft, Übergänge (jede Szene entsteht aus der Bewegung, keine Überblendung, kein harter Schnitt) |
| FORMAT | 4 Format | Auflösung · Seitenverhältnis · fps · exakte Länge, Plattform, **Sicherheitszonen** in px, funktioniert stumm ja/nein, Mindest-Textgröße |
| STIL | 5, 6 Look | 2D/3D + Engine, Level, UI echt (Screenshots) oder nachgebaut (welche Ansichten), Platzhalterbilder, **Design-Tokens** (Hex, Radius, Schatten, Schriften, Logo-Quelle, App-Icon), Vermeiden-Liste |
| ABLAUF | 7 Bewegung | Easing (cubic-bezier), Versatz, Kamera immer in Bewegung + Art der Fahrten, Tiefe/Unschärfe, Text-Animation, Bewegungsunschärfe-Methode |
| TON | 9 Ton | Musik (Code / eigener Track / Suno-Prompt), Stimmung, BPM, **SFX-Quelle** (sfx-Pack Standard / nur Code), Sound-Liste Geräusch → Bewegung, Voiceover ja/nein |
| QUALITÄTSKONTROLLE | 10 | Stills alle 0,5 s + an Übergängen, mit Sicherheitszonen, Prüfkriterien, Mindestrunden |
| REGELN | 1 Modus, 3 Verboten | Modus (Freigaben/autonom), verbotene Layouts/Effekte/Inhalte, rechtliche Punkte |
| ABGABE | 12 Abgabe | Dateinamen, Cover-Standbild, Ton-Bestätigung, Rundenliste |
| ENTSCHIEDEN | 13 Änderungsprotokoll (v1) + jeweiliger Abschnitt | Claudes eigene Festlegungen, gelten als freigegeben |
| OFFEN | Lücken als `[OFFEN]` | |

Abschnitt 8 (Assets) füllt `motion:asset-scout`. Im Prompt unter KONTEXT → Quellen nur angeben, wo gesucht werden soll
und was die Person schon geliefert hat.

**grill-me-Fragen (Reihenfolge):**
1. Idee/Kernaussage in einem Satz – und welches Leitmotiv trägt alles?
2. 2D oder 3D (nur wenn unklar) → bestimmt die Engine.
3. Plattform, Format, Länge (z. B. Reel 1080×1920, 9:16, 25/60 fps, 15–20 s).
4. Pflicht-Momente und ihre Reihenfolge; Ende/CTA.
5. Look: Design-Werte von Website/Brand übernehmen? Echte Screenshots vorhanden?
6. Ton: Musik woher, SFX-Pack oder Code, Voiceover?
7. Modus: mit Freigaben oder autonom?
8. Verbote (Layouts, Effekte, Inhalte) und eigene Marke vs. Spec-Ad.

---

## B. Code / Web-App / Feature

| Abschnitt | Unterpunkte |
|---|---|
| AUFTRAG | was gebaut/geändert wird, in welchem Repo (absoluter Pfad), Stack |
| KONTEXT | bestehender Code, relevante Dateien, Vault-Projektnotiz, Deploy (z. B. Railway) |
| ZIEL | Nutzerverhalten, das danach funktioniert (Given/When/Then), Akzeptanzkriterien |
| INHALT | Funktionen in Reihenfolge, Datenmodell, Schnittstellen |
| FORMAT | Dateien/Struktur, Sprache, Tests ja/nein |
| STIL | Design-System/Tokens, Code-Konventionen |
| ABLAUF | Schritte, was zuerst, Branch/Commit-Regeln |
| TON | – entfällt |
| QUALITÄTSKONTROLLE | Tests, Lint, im Browser prüfen, Screenshot |
| REGELN | nicht anfassen, nicht committen/pushen ohne Freigabe, keine Secrets |
| ABGABE | geänderte Dateien, Kurzbericht, Vault-Update |

**grill-me:** Ziel aus Nutzersicht · Repo/Stelle · Akzeptanzkriterien · was nicht verändert werden darf · Commit/Deploy ja/nein.

---

## C. HTL-Aufgabe (Regeln aus `HTL/htl-ueberblick.md` im Vault beachten)

| Abschnitt | Unterpunkte |
|---|---|
| AUFTRAG | Fach, Aufgabennummer, Abgabeform |
| KONTEXT | Angabe wortwörtlich oder Pfad, Theoriekapitel, Vorlage (z. B. insy-aufgaben-vorlage) |
| ZIEL | alle Unterpunkte der Angabe nummeriert |
| INHALT | pro Unterpunkt: was geliefert wird |
| FORMAT | Notiz im Vault `HTL/<Fach>/`, Dateityp der Abgabe, Screenshots |
| STIL | Begriffe aus dem Theoriekapitel, kurz, eigene Worte |
| ABLAUF | Reihenfolge der Unterpunkte, ggf. Skill (z. B. `insy-aufgabe`) |
| TON | – entfällt |
| QUALITÄTSKONTROLLE | jeder Unterpunkt abgehakt, echte Ausgaben statt erfundener |
| REGELN | nichts erfinden, Vorlage einhalten |
| ABGABE | Dateien + Vault-Notiz |

**grill-me:** Angabe vollständig? · Abgabeform/Termin · welche Vorlage · was schon erledigt ist.

---

## D. Text (Mail, Rede, Caption, Bericht, Präsentation)

| Abschnitt | Unterpunkte |
|---|---|
| AUFTRAG | Textart, Empfänger, Länge |
| KONTEXT | Anlass, Vorwissen der Leser, erlaubte Fakten |
| ZIEL | was der Leser danach denkt/tut |
| INHALT | Gliederung/Kernpunkte in Reihenfolge |
| FORMAT | Länge in Wörtern/Minuten, Dateityp |
| STIL | Tonfall, Du/Sie, österreichisches Deutsch, Beispiele für den gewünschten Ton |
| ABLAUF | Entwurf → Freigabe → Endfassung |
| TON | – entfällt (bei Rede: Sprechtempo) |
| QUALITÄTSKONTROLLE | Länge, Fakten, keine KI-Floskeln |
| REGELN | nicht senden ohne Freigabe |
| ABGABE | Datei/Ort |

**grill-me:** Empfänger · gewünschte Reaktion · Länge · Tonfall · was auf keinen Fall drinstehen darf.

---

## E. Sonstiges (Recherche, Planung, Design)

Hülle unverändert verwenden. Unterpunkte selbst aus dem Ziel ableiten. grill-me-Fragen: Ziel · Umfang ·
Quellen · Ergebnisform · was nicht gewollt ist.
