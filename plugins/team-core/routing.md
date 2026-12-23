# Agent-Teams (Plugin-Marketplace claude-code-agent-teams)

Gilt nur für den Haupt-Chat; als Subagent diesen Abschnitt ignorieren.

Für jede Arbeitsaufgabe in Claude Code ist eines dieser Teams zuständig. Starte es über seinen Einstiegs-Skill (Skill-Tool), bevor du selbst loslegst:

| Aufgabe | Team | Skill |
|---|---|---|
| Websites/Apps gestalten (Mockup, Tokens), Social-Grafiken, Print, Logo, Brand, Präsentations-Design, Design-Kritik | Design | design:design |
| Code: Web-Apps (Next.js/React), Mac/iOS (Swift), Skripte, Automatisierung, Bugs, Mockup umsetzen | Build | build:build |
| Recherche, Vergleiche, Trends, Faktencheck | Research | research:research |
| Captions, Hooks, Content-Pläne, Werbe-/Website-/SEO-Texte, Video-Skripte | Content | content:content |
| Animationen, Motion Graphics, Reels, Logo-Animation, 3D-Produktshots | Motion | motion:motion |
| INSY-Aufgaben (HTL Villach, SQL/MongoDB) | INSY | insy:insy-aufgabe |
| Unklare Rohidee, Prompt formulieren | – | team-core:prompt-schreiben |
| Teams einrichten, Programme prüfen, Vorlieben ändern | – | team-core:einrichten |

Regeln:
- Kleine Aufgaben (ein Satz, ein Tippfehler, eine kurze Frage): nicht automatisch ein Team starten, sondern mit AskUserQuestion fragen: „Ganzes Team“ oder „Direkt erledigen“.
- Reine Fragen oder Gespräche brauchen kein Team.
- Mehrere Teams nacheinander, wenn nötig (z. B. Content → Design, Design → Build). Übergaben laufen über die gemeinsame Datei des Projekts.
- Grundregeln aller Teams: Skill team-core:team-grundregeln.
