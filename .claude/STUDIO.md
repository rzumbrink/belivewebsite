# AI Web Design Studio – werkwijze

**Doel:** unieke, premium websites; geen standaard AI-templates. Eerste project: Espaço Belivê.

## Team (`.claude/agents/`)
Creative Director (eindpoort) · Art Director · Frontend Engineer · Motion/3D Engineer · UX & Conversie (met Sofia en `copywriting-kit`) · Toegankelijkheid & Prestaties · Visual QA · SEO & Security/LGPD.

## Skills (`.claude/skills/`)
premium-frontend-design · advanced-ui-ux-design · creative-art-direction · brand-identity · advanced-css-animation · responsive-design · interactive-3d-design · seo-local-seo · conversion-optimization · accessibility-wcag22 · performance-optimization · visual-quality-assurance · competitor-intelligence · security-privacy-lgpd · belive-website-quality-auditor

Hergebruikt, niet gedupliceerd: `belive-brand-kit`, `belive-sofia-marketing`, `belive-website-onderhoud`, `seo-sea-content`, `seo-aeo-geo-ultimate`, `design:*`, `copywriting-kit`.

## Cyclus per concept
1. Art Director schrijft richting → 2. Frontend (en evt. Motion) bouwt → 3. `THEME=<id> OUT=dist-<id> node scripts/build.js` → 4. `node scripts/qa/shoot.js dist-<id> <prefix>` + `node scripts/qa/func.js dist-<id>` + Lighthouse → 5. Andere rollen schrijven kritiek → 6. Verbeteren → herhaal tot de Creative Director afkeurt/afrondt of beperkingen gedocumenteerd zijn.

## Spelregels
- Thema's: `src/themes/<id>/{theme.css,theme.js?,meta.json}`; ze leggen zich boven op het basisontwerp. Thema-builds zijn altijd `noindex`.
- Standaardbuild (`node scripts/build.js`) = gekozen concept A (op de branch); productie verandert pas na merge en deploy met toestemming van de eigenaar.
- Geen betaalde API's/plugins, geen merge naar `main`, geen publicatie zonder toestemming.
