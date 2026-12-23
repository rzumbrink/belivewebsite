---
name: visual-quality-assurance
description: Visuele QA: screenshots, overflowcontrole, functionele rooktest, kritiek door aparte reviewers.
---

# Visual Quality Assurance

Niemand beoordeelt zijn eigen werk: een andere rol kijkt naar de screenshots en schrijft kritiek.

## Workflow
1. Bouw het thema: `THEME=<id> OUT=dist-<id> node scripts/build.js`.
2. Maak screenshots 390/820/1440 px van hero en elke sectie (Playwright, `deviceScaleFactor` 1 voor intern gebruik).
3. Draai de functionele rooktest: ankers, menu, prijs-tabs, filters, lightbox, CTA-links, JSON-LD, geen JS-fouten.
4. Draai Lighthouse mobiel en desktop; noteer scores.
5. Reviewer schrijft maximaal 5 concrete verbeterpunten, ontwikkelaar verwerkt, herhaal tot geen blokkades.

## Kwaliteitsnormen
- Geen horizontale overflow, geen afgeknipte tekst, geen overlappende elementen.
- Alle CTA-links bereiken hun doel.
- Resterende beperkingen worden gedocumenteerd, niet verzwegen.

## Controleprocedure
- [ ] Rapport per thema met screenshots, scores en open punten.
- [ ] Creative Director tekent af of keurt af.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
