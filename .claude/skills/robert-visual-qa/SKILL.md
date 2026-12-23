---
name: robert-visual-qa
description: "Kritische visuele en functionele regressiereview"
disable-model-invocation: true
---

# Kritische visuele en functionele regressiereview
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Laat reviewer verschillen en eigen werk onafhankelijk bekijken; gebruik fixture en baseline.
2. Loop routes, device matrix, states, keyboard, errors, loading en empty cases.
3. Controleer screenshots visueel op clipping, contrast, overlap, long labels en consistentie.
4. Classificeer BLOCK/major/minor, reproduceerstappen, eigenaar en hertest.

## Acceptatie
Reviewrapport; BLOCK of PASS met bewijs.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
