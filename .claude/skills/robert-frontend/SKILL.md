---
name: robert-frontend
description: "Implementeer goedgekeurde frontend in bestaande stack"
disable-model-invocation: true
---

# Implementeer goedgekeurde frontend in bestaande stack
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Inspecteer package scripts, routes, bestaande components, diff en approved branch.
2. Maak klein plan en behoud API/data-contracten; gebruik semantische HTML, CSS en TS/JS volgens project.
3. Na akkoord: hergebruik bestaande UI, schrijf states en mocks, geen dependency zonder apart akkoord.
4. Run goedgekeurde bestaande tests/build lokaal; controleer diff, rollback en regressies.

## Acceptatie
Kleine lokale diff plus tests; geen deploy.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
