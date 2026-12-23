---
name: advanced-ui-ux-design
description: Advanced UI/UX: informatiearchitectuur, gebruikersflows, hiërarchie en interactiepatronen voor conversiegerichte lokale-dienstensites.
---

# Advanced Ui Ux Design

Ontwerp vanuit de taak van de bezoeker: 'wat kost het, is het goed, waar is het, hoe boek ik'. Elke schermkeuze verkort die weg.

## Workflow
1. Schrijf de top-3 bezoekerstaken op (voor een salon: boeken, prijs zien, route/openingstijd).
2. Teken de flow tot boeken: maximaal 2 taps vanaf elke sectie (sticky boekactie).
3. Orden secties op beslissingsvolgorde: bewijs en aanbod vóór verhaal.
4. Toets elk patroon: rail, tabs, accordeon, filter; kies het patroon dat scrollen op mobiel verkort.
5. Definieer lege, laad- en foutstaten (kaart niet geladen, geen JS, geen foto).

## Kwaliteitsnormen
- Eén primaire actie per scherm; secundaire acties visueel ondergeschikt.
- Gedrag is voorspelbaar: dezelfde component werkt overal hetzelfde.
- Progressieve verbetering: alles werkt zonder JavaScript (inhoud, prijzen, links).
- Mobiele pagina ≤ ~15 schermhoogtes tenzij het verhaal het vraagt.

## Controleprocedure
- [ ] Heuristische review (Nielsen) via `design:design-critique`.
- [ ] Doorloop handmatig de boekflow op 390 px met één duim.
- [ ] Test met toetsenbord en met `prefers-reduced-motion`.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
