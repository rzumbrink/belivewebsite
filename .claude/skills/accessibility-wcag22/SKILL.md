---
name: accessibility-wcag22
description: Toegankelijkheid WCAG 2.2 AA. Gebruik naast `design:accessibility-review`.
---

# Accessibility Wcag22

Toegankelijkheid is een releasepoort, geen nice-to-have.

## Workflow
1. Contrast: tekst ≥ 4.5:1, grote tekst/UI ≥ 3:1; meet, schat niet.
2. Focus zichtbaar en niet verborgen door vaste balken (WCAG 2.4.11).
3. Doelgrootte ≥ 24 px (2.5.8), wij mikken op 44 px.
4. Zichtbare label = toegankelijke naam (2.5.3).
5. Landmarks, koppenvolgorde, 'skip link', tabs/accordeon met juiste ARIA en toetsenbord.
6. `prefers-reduced-motion` en `prefers-contrast` gerespecteerd.

## Kwaliteitsnormen
- Lighthouse Accessibility = 100 en handmatige check.
- Geen informatie alleen via kleur.
- Alle interactieve elementen bereikbaar met toetsenbord.

## Controleprocedure
- [ ] Lighthouse a11y + axe-achtige check.
- [ ] Tab-door-test van boven naar beneden.
- [ ] Zoom 200% en tekstgrootte 200% zonder verlies van inhoud.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
