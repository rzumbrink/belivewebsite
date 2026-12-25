---
name: robert-immersive
description: "Ontwerp optionele 3D en interactieve rondleiding"
disable-model-invocation: true
---

# Ontwerp optionele 3D en interactieve rondleiding
Input: $ARGUMENTS. Vraag ontbrekende taak-ID, projectprofiel, scope, bewijs en toestemming. Lees studio/CLAUDE-STUDIO.md, STANDAARD.md, VEILIGHEID.md, ROL-MAPPING.md en relevante profiel. Bestaande strengere regels prevaleren. Alleen lokaal en read-only tot expliciet akkoord; geen installatie, externe actie, push, merge of deploy.

## Werkwijze
1. Definieer concrete gebruikerstaak, assetrecht, budget en fallback; geen 3D als decoratie.
2. Gebruik bestaande WebGL/Three.js alleen met toestemming; geef statische foto/plattegrond als default alternatief.
3. Lazy load, compressie, touch/keyboard, geen autostart zware assets; respecteer reduced motion.
4. Test unsupported GPU, mobile en offline; geen externe runtime of Blender-installatie.

## Acceptatie
Go/no-go + lokaal prototypeplan en fallback.

## Handoff
Taak-ID | rol | project/ref | scope | resultaat | bewijs | status PASS/BLOCK/NOT RUN | risico | volgende actie. Gebruik studio/templates/review.md; meld aannames en wat niet getest is. Stop bij onbekende kosten of privacy/scopeconflict.
