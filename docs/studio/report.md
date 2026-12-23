# Belivê – rapport concepten A en B (Fase 6, ronde 1)

Gemeten op 2026-12-23 met Lighthouse 12 (lokale server, mobiel, gesimuleerde 4G) en Playwright/Chromium. Previews zijn `noindex`; daarom toont SEO 69 bij A en B, en dat is bedoeld. Bij publicatie van de gekozen versie wordt SEO weer 100 (de tags zijn dan gelijk aan het huidige productiegedrag).

| | Huidige site | A Luxury Editorial | B Modern Beauty |
|---|---|---|---|
| Performance (mobiel) | 96 | 95 | 95 |
| Accessibility | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO | 100 | 69 (noindex) | 69 (noindex) |
| LCP / FCP / TBT / CLS | 2,7 s / 1,4 s / 0 / 0 | 2,8 s / 1,5 s / 20 ms / 0 | 2,9 s / 1,5 s / 0 / 0 |
| CSS (onverkleind) | 24 KB | 32 KB | 32 KB |
| Horizontale overflow 390/820/1440 | n.v.t. | geen | geen |
| Functionele rooktest (ankers, menu, tabs, filter, lightbox, CTA→Trinks, JSON-LD, JS-fouten) | ok | ok | ok |

Alle drie zitten op of dicht bij de 95-doelstelling. A en B zijn 1 punt lager op performance dan de huidige site (extra thema-CSS en een webfont). Dat is niet weggewerkt.

## Screenshots
`docs/studio/screens/`: `base-*`, `a-*`, `b-*` (d = desktop 1440, m = mobiel 390).

## Kritiek (Visual QA / Creative Director, ronde 1) en status
1. **A: sectiekoppen braken op desktop in 3 regels** met veel leegte rechts. Opgelost (kolombreedte 1,7:1, max. 68 px).
2. **A/B: contrast van kickers** 4,3–4,5:1. Opgelost (donkerder taupe/accent). Beide nu 100 op Accessibility.
3. **Instagram-links team**: zichtbare tekst stond niet in de toegankelijke naam (WCAG 2.5.3). Opgelost in `scripts/build.js`, wat ook de standaardbuild verbetert.
4. **B: horizontale overflow op mobiel (3 px)** door knop met `nowrap`. Opgelost.
5. **Open, buiten code om:** teamfoto's zijn telefoonselfies met weinig resolutie, "Regi" heeft geen foto, en 56 van 79 producten hebben geen foto (de foto's zelf zijn ~150 px breed). A toont ze groot en B in tegels; beide verraden de bronkwaliteit. Nieuwe professionele foto's leveren meer op dan elke verdere CSS-ronde.
6. **Open:** B gebruikt één gradient als leesbaarheidsfilter onder galerijbijschriften. Dat is functioneel, geen decoratie.

## Concept C (Immersive Premium)
Niet gebouwd (advies: eerst A of B kiezen). Zou GSAP/ScrollTrigger plus lui geladen Three.js vragen en past alleen als losse hero bovenop de winnaar, volgens `interactive-3d-design`.

## Niet uitgevoerd
- Awwwards/Godly/Land-book/Mobbin en concurrentieonderzoek: hosts niet bereikbaar vanuit deze omgeving (netwerk-allowlist). Zie `research.md`.
- Chrome DevTools MCP en Context7: niet geïnstalleerd (geen toestemming gevraagd/gekregen); Playwright en Lighthouse dekten de behoefte.
- Tablet is als screenshot gemaakt (820 px) maar niet handmatig beoordeeld per sectie.
