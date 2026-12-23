---
name: robert-performance
description: "Meet en verbeter webperformance"
disable-model-invocation: true
---

# Meet en verbeter webperformance
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Gebruik bestaand build-pad, lokale server, fictieve data en zelfde instellingen.
2. Meet 3 Lighthouse runs als geïnstalleerd; medianen en environment, lab vs field; geen fake scores.
3. Inspecteer LCP asset, JS, fonts, layout shift, CPU/network; optimaliseer eerst grootste bottleneck.
4. Vergelijk before/after, budget en regressies.

## Acceptatie
Tabel baseline/after, gemeten of not-run.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
