# Build-Regeln (für alle Stacks)

## 1. Vor dem Schreiben
- Erst lesen, dann schreiben: betroffene Dateien, Nachbarcode, Projekt-`CLAUDE.md`, README, `package.json` bzw. Projektdatei.
- **Vorhandenes nutzen:** Hilfsfunktionen, Komponenten, Stil, Ordnerstruktur und Benennung des Projekts übernehmen.
  Keine neue Bibliothek, wenn es eine vorhandene oder ein paar Zeilen auch tun.
- **Aktuelle Doku statt Gedächtnis:** Für Bibliotheken die installierte Version prüfen und deren Doku lesen
  (context7, falls verfügbar; sonst offizielle Doku per WebFetch). Besonders bei Next.js, React, Tailwind, Supabase,
  SwiftUI, die sich oft ändern.

## 2. Beim Schreiben
- Kleine, nachvollziehbare Schritte. Ein Schritt = eine Sache, danach prüfen.
- **Tests zuerst, wo es Tests gibt:** erst einen Test, der das gewünschte Verhalten bzw. den Fehler zeigt und
  fehlschlägt, dann der Code, der ihn grün macht. Gibt es kein Testsystem: einen kleinen reproduzierbaren Check
  (Skript, Befehl, Browser-Schritt) festlegen.
- Einfach vor clever. Keine Abstraktion für einen einzigen Fall. Kein toter Code, keine auskommentierten Blöcke.
- Fehler sichtbar behandeln: keine leeren `catch`, verständliche Fehlermeldungen für Nutzer, Details ins Log.
- Eingaben von außen prüfen (Formulare, APIs, Dateien, URL-Parameter).
- Kommentare nur, wo das Warum nicht offensichtlich ist.

## 3. Fehlersuche
1. **Reproduzieren:** genaue Schritte, Fehlermeldung, erwartetes vs. tatsächliches Verhalten.
2. **Eingrenzen:** Daten am Weg verfolgen (Logs, Debugger, kleinste fehlschlagende Variante), bis die Ursache
   belegt ist. Hypothese aufschreiben, gezielt prüfen.
3. **Ursache beheben, nicht das Symptom.** Ein Fix pro Hypothese. Zwei gescheiterte Versuche → zurück zu 2.
4. Test, der den Fehler zeigt, bleibt als Schutz.

## 4. Fertig heißt
- Build und Lint laufen ohne neue Fehler, Typprüfung grün, Tests grün (Befehle und Ergebnis nennen).
- Das Verhalten wurde **wirklich ausgeführt** (App gestartet, Seite im Browser geöffnet, Skript laufen lassen) und
  angesehen. „Sollte funktionieren“ ist nicht fertig.
- Kein Debug-Code, keine Geheimnisse, keine unbeabsichtigten Änderungen im Diff (`git diff` lesen).
- Ehrlich sagen, was nicht geprüft werden konnte.

## 5. Sicherheit
- Geheimnisse nur in Umgebungsvariablen, `.env` in `.gitignore`. Nie Schlüssel im Client-Code.
- Authentifizierung und Berechtigungen auf dem Server prüfen, nie nur im Client.
- SQL nur parametrisiert, HTML-Ausgabe escapen, Uploads auf Typ und Größe prüfen.
- Abhängigkeiten nur aus bekannten Quellen; neue Pakete im Plan nennen.

## 6. Git (siehe Grundregeln)
Nichts committen, pushen, mergen oder deployen ohne ausdrückliches Ja. Vorschlag für Branch und Nachricht in
`plan.md`. Nie `--force`, nie Verlauf umschreiben, nie Hooks überspringen.
