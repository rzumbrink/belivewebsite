---
name: premium-frontend-design
description: Premium frontend: unieke, onderhoudbare HTML/CSS/JS voor merk-websites op internationaal niveau. Gebruik bij het bouwen of herbouwen van pagina's, thema's en componenten.
---

# Premium Frontend Design

Bouw geen template, bouw een merk. Elke pagina heeft één herkenbaar signatuurmoment en een consistent systeem eronder.

## Workflow
1. Lees eerst `art-direction` en `brand-identity`: zonder richting niet bouwen.
2. Begin mobile-first (390 px), daarna 820 en 1440 px.
3. Definieer tokens (kleur, type-schaal, spacing, radius) als CSS-variabelen vóór componenten.
4. Bouw semantisch: header/nav/main/section/footer, één h1, logische koppen, echte knoppen en links.
5. Gebruik de bestaande architectuur van het project (statische build + `conteudo.js`); voeg geen framework toe zonder aantoonbaar voordeel.
6. Houd inhoud in data, niet in markup: tekst en prijzen blijven aanpasbaar door de eigenaar.

## Kwaliteitsnormen
- Maximaal 2 lettertypefamilies, zelf gehost (woff2, `font-display:swap`, preload alleen de kritieke).
- Geen gradients als decoratie, geen standaard kaartgrids, geen emoji-iconen, geen stockachtige hero's.
- Witruimte is ontworpen: een ritme van ruim/strak per sectie, niet overal dezelfde padding.
- Geen horizontale overflow op 320–1920 px; tapdoelen ≥ 44 px.
- CSS < 40 KB, JS < 15 KB voor de standaardpagina; geen render-blokkerende third-party scripts.

## Controleprocedure
- [ ] Screenshot op 390/820/1440 px: houdt de compositie stand?
- [ ] `node scripts/ov.js`-achtige overflowcheck: scrollWidth = innerWidth.
- [ ] Lighthouse ≥ 95 op alle vier categorieën (noindex-previews zijn uitgezonderd voor SEO).
- [ ] Creative Director keurt visueel goed of af, met reden.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
