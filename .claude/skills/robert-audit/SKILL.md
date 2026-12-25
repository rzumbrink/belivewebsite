---
name: robert-audit
description: "Audit bestaande website, concurrentie en risico’s"
disable-model-invocation: true
---

# Audit bestaande website, concurrentie en risico’s
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Inventariseer routes, componenten, assets, integraties, screenshots en tests.
2. Maak baseline per device en concrete user journey; bewaar logs/screenshots lokaal.
3. Analyseer maximaal 3–5 relevante referenties met bron, datum en overdraagbare principes; alleen approved read-only onderzoek of lokaal materiaal.
4. Scoor bewijs voor design, UX, performance, SEO en risk; prioriteer impact × effort.

## Acceptatie
Auditrapport met bewijs, top 5 verbeteringen en niet-getest.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
