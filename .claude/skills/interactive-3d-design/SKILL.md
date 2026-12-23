---
name: interactive-3d-design
description: Interactief 3D (Three.js / React Three Fiber): alleen inzetten waar het merk of de conversie er aantoonbaar mee wint.
---

# Interactive 3D Design

3D is een uitzondering, geen standaard. Voor een salon in Caucaia met middenklasse telefoons telt snelheid zwaarder dan spektakel.

## Workflow
1. Overweeg eerst CSS 3D, SVG en video; 3D alleen als ze het signatuurmoment niet halen.
2. Laad Three.js lui (dynamic import na `requestIdleCallback`/intersection) en nooit boven de vouw als LCP-element.
3. Biedt altijd een statische poster/fallback voor `prefers-reduced-motion`, geen WebGL, lage batterij en `Save-Data`.
4. Budget: ≤ 150 KB extra JS gzip, ≤ 30 fps acceptabel op low-end, pauzeer buiten beeld.
5. Assets alleen met open licentie (CC0/CC-BY) en bronvermelding in `docs/`.

## Kwaliteitsnormen
- De pagina blijft volledig bruikbaar en boekbaar zonder 3D.
- Geen bibliotheek zonder vermelding van licentie en versie.
- Geen eigen shaders die ongetest crashen op iOS Safari.

## Controleprocedure
- [ ] Meet LCP/TBT mét en zonder 3D en rapporteer het verschil.
- [ ] Test op 4x CPU-throttling en 'Slow 4G'.
- [ ] Bevestig fallback door WebGL uit te zetten.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
