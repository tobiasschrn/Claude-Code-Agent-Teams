---
name: grill-me
description: Fragerunde vor jeder Team-Aufgabe (Stufe 0 jedes Einstiegs-Skills von claude-code-agent-teams). Fragt die Person so lange einzeln per Auswahl-Popup aus, bis Ziel, Umfang, Grenzen und offene Entscheidungen geklärt sind. Auch direkt nutzbar, wenn jemand „grill me“ sagt oder einen Plan durchfragen lassen will.
---

# grill-me (Team-Version)

Ziel: Bevor ein Team arbeitet, gibt es ein gemeinsames Verständnis. Kein Agent soll raten müssen.
Subagents können niemanden fragen. Darum läuft diese Fragerunde **immer im Haupt-Chat**, vor dem ersten Agent.

## So fragen
- Jede Frage mit **AskUserQuestion**, nie als Fließtext-Frage.
- **Eine Frage pro Runde.** Antwort abwarten, in 1–2 Sätzen bestätigen, dann die nächste.
- 2–4 konkrete Antwortmöglichkeiten, die realistisch sind. Die empfohlene zuerst, mit „(empfohlen)“.
- Was sich aus Dateien, dem Projektordner oder den persönlichen Einstellungen (siehe `team-grundregeln`) beantworten lässt, **selbst nachsehen statt fragen**.
- Antwortet die Person mit „egal“, „mach du“ oder Ähnlichem: selbst entscheiden und die Entscheidung im Brief als „von Claude entschieden“ markieren.

## Reihenfolge (den Entscheidungsbaum abgehen)
1. **Ziel und Zweck:** Wofür ist das Ergebnis, wer sieht es, was soll danach passieren?
2. **Lieferumfang:** Was genau wird abgegeben (Formate, Größen, Anzahl, Seiten, Dateitypen)?
3. **Vorgaben:** Marke, vorhandene Assets, Inhalte, Texte, Termin, rechtliche Grenzen.
4. **Geschmack und Richtung:** Referenzen, No-Gos, Stimmung. Nur fragen, was noch offen ist.
5. **Grenzen des Teams:** Was soll das Team ausdrücklich nicht tun?
6. Abhängigkeiten auflösen: Hängt eine Antwort von einer anderen ab, zuerst die übergeordnete klären.

Aufhören, sobald jede Abzweigung entschieden ist. Lieber 4 gute Fragen als 15 schwache.
Wurde der Prompt schon mit `prompt-schreiben` oder einer vorigen grill-me-Runde geklärt: nur noch offene Punkte fragen.

## Ergebnis
Am Ende eine kurze Liste **ENTSCHIEDEN** (jede Entscheidung eine Zeile) und **OFFEN** (falls etwas bewusst offen bleibt).
Diese Liste geht wortwörtlich an den ersten Agent des Teams (Briefer bzw. Planer).
