---
name: performance-optimization
description: Prestaties: Core Web Vitals, afbeeldingen, fonts, kritieke pad. Doel Lighthouse ≥ 95.
---

# Performance Optimization

De baseline is 96 mobiel. Een redesign mag dat niet verslechteren.

## Workflow
1. Hero-afbeelding: `fetchpriority=high`, preload met `imagesrcset`, juiste `sizes`.
2. Fonts: woff2 `latin`-subset, `font-display:swap`, max. 2 preloads.
3. Afbeeldingen: WebP, meerdere breedtes, `loading=lazy` onder de vouw, vaste afmetingen.
4. Geen third-party scripts; kaart pas laden na klik (reeds zo).
5. Cache-headers immutable voor assets met hash (zie `vercel.json`).

## Kwaliteitsnormen
- LCP ≤ 2.5 s (lab, mobiel 4G), CLS ≤ 0.05, TBT ≤ 100 ms.
- Totale transfer eerste scherm < 500 KB.
- Nieuwe fontbestanden alleen als ze in dat thema gebruikt worden.

## Controleprocedure
- [ ] `npx lighthouse` mobiel + desktop, rapporteer scores en LCP/CLS/TBT.
- [ ] Vergelijk met baseline in `docs/studio/baseline.md`.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
