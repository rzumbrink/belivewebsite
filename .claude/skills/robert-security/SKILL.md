---
name: robert-security
description: "Controleer privacy, security, toegang en kosten"
disable-model-invocation: true
---

# Controleer privacy, security, toegang en kosten
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Maak dataflow, trust boundaries, permissions en threat checklist.
2. Test lokaal met fixtures: rolontzegging, validatie, XSS/CSRF, sessies, geen gegevens in logs/build.
3. Inventariseer externe calls, licenties, secrets en kosten; gebruik cost guard.
4. Markeer unknown als BLOCK, geen exploit live, geen productieacties.

## Acceptatie
Risicolog + cost decision en menselijke gates.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
