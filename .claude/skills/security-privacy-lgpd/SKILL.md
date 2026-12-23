---
name: security-privacy-lgpd
description: Beveiliging en privacy (LGPD): headers, secrets, third-party, cookies, privacybeleid.
---

# Security Privacy Lgpd

Persoonsgegevens en secrets verlaten de repo en de browser niet zonder reden.

## Workflow
1. Geen secrets, tokens of persoonsgegevens in code, commits of screenshots.
2. Geen niet-essentiële cookies/trackers zonder toestemming; liever geen analytics tot toestemming bestaat.
3. Third-party (Google Maps) alleen na klik, zoals nu; geen externe fonts of CDN's.
4. Houd beveiligingsheaders uit `vercel.json`; voeg CSP toe alleen na test.
5. Privacybeleid blijft kloppen met wat de site werkelijk doet (CNPJ, contact, rechten LGPD).
6. Werk uitsluitend op eigen branches; merge/publiceer niets zonder toestemming van de eigenaar.

## Kwaliteitsnormen
- Geen nieuwe externe hosts zonder vermelding in het rapport.
- Alle dependencies en fonts met open licentie, vermeld.
- `npm audit`/licentiecheck bij elke nieuwe dependency.

## Controleprocedure
- [ ] Grep naar sleutels/tokens vóór elke commit.
- [ ] Lijst alle uitgaande verzoeken van de pagina (Playwright netwerk-log): alleen eigen domein vóór interactie.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
