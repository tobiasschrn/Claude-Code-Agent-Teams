# Stack: Skripte und Automatisierung (Python, Node, Shell)

- Sprache nach Aufgabe: Shell für kurze Abläufe aus Systembefehlen, Python für Daten und Dateien, Node wenn das Projekt
  schon Node nutzt.
- **Sicher vor schnell:** Skripte, die Dateien ändern, verschieben oder löschen, haben einen Probelauf (`--dry-run`,
  Standard an) und zeigen, was passieren würde. Löschen nur in einen Papierkorb- bzw. Archivordner, außer die Person
  will ausdrücklich endgültig löschen.
- Pfade mit Leerzeichen und Umlauten testen (macOS, iCloud, OneDrive). Keine festen Pfade zum eigenen Benutzer im Code;
  Pfade als Argument oder Konfiguration.
- Python: `python3`, nur Standardbibliothek wenn möglich; sonst virtuelle Umgebung im Projekt und `requirements.txt`.
  Fremde Dateien mit `python3 -I` verarbeiten.
- Shell: `set -euo pipefail`, Variablen in Anführungszeichen, `zsh`/`bash` angeben.
- Hilfe-Ausgabe (`--help`) und eine kurze Anleitung oben im Skript.
- Wiederkehrende Abläufe (Zeitplan): erst manuell erfolgreich laufen lassen, dann einplanen, und nur mit Ja.
- Mit echten (kopierten) Beispieldaten testen und das Ergebnis zeigen.
