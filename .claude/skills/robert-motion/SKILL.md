---
name: robert-motion
description: "Maak subtiele toegankelijke micro-interacties"
disable-model-invocation: true
---

# Maak subtiele toegankelijke micro-interacties
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Kies functie: feedback, state of orientatie; vermijd decoratieve overload.
2. Gebruik bestaande CSS transform/opacity; GSAP/Motion alleen indien al aanwezig en nodig.
3. Respecteer reduced motion, stop/skip, geen scroll hijack/autoplay geluid.
4. Vergelijk met statische variant, meet layout shift en responsiveness.

## Acceptatie
Motion spec + gereduceerde variant.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
