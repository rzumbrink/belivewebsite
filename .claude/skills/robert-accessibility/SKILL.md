---
name: robert-accessibility
description: "Controleer WCAG 2.2 AA en inclusieve bediening"
disable-model-invocation: true
---

# Controleer WCAG 2.2 AA en inclusieve bediening
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Check headings/landmarks, alt, formulierlabels, focus, naam/rol/waarde en toetsenbord.
2. Controleer 4.5:1 text/3:1 grote tekst en non-text, zoom/reflow, target size, reduced motion.
3. Test keyboard-only, screenreader indien beschikbaar en error recovery; geautomatiseerde scans zijn aanvullend.
4. Noteer WCAG-criterium, bewijs, ernst, remedie en retest.

## Acceptatie
Accessibility issue log, geen certificeringsclaim.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
