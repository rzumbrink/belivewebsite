---
name: responsive-design
description: Responsive design: mobile-first lay-outs, fluïde typografie, rails/grids, safe-areas en foldable/tablet-gedrag.
---

# Responsive Design

Het merendeel van de lokale bezoekers komt via een middenklasse telefoon. Mobiel is het ontwerp, desktop is de uitbreiding.

## Workflow
1. Ontwerp 390 px eerst; voeg breakpoints toe waar de inhoud breekt (640, 900, 1100), niet voor apparaten.
2. Gebruik `clamp()` voor type en ruimte, `min()`/`minmax()` voor grids, `dvh` voor volledige hoogte.
3. Horizontale rails: `scroll-snap`, `scroll-padding`, zichtbare aanwijzing dat er meer is.
4. Respecteer `env(safe-area-inset-bottom)` voor vaste balken.
5. Afbeeldingen: `srcset` + passende `sizes` per layout, expliciete `width`/`height`.

## Kwaliteitsnormen
- Geen horizontale scroll op de pagina (rails uitgezonderd), 320–1920 px.
- Tekst ≥ 16 px op mobiel, regelbreedte 45–75 tekens.
- Tapdoelen ≥ 44×44 px, tussenruimte ≥ 8 px.

## Controleprocedure
- [ ] Screenshots 390/820/1440 px + 320 px randtest.
- [ ] Overflowcheck per breakpoint.
- [ ] Landschapsstand telefoon (844×390) bekeken.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
