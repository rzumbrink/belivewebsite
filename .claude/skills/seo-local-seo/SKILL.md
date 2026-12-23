---
name: seo-local-seo
description: SEO en lokale SEO voor een salon: titels, schema, NAP-consistentie, Google Bedrijfsprofiel. Orkestreert bestaande skills.
---

# Seo Local Seo

Niet opnieuw uitvinden: gebruik `seo-aeo-geo-ultimate` (seo-local, seo-schema, seo-page) en `seo-sea-content`. Deze skill bewaakt dat een redesign het gevonden worden niet schaadt.

## Workflow
1. Leg vóór het redesign vast: title, meta description, h1/h2-structuur, JSON-LD, canonical, sitemap, `llms.txt`.
2. Houd alles in de build gegenereerd uit `conteudo.js` (dubbele waarheid vermijden).
3. NAP (naam, adres, telefoon) identiek in header/footer/schema/Google-profiel.
4. Zoektermen in koppen blijven (bv. 'Salão de beleza em Caucaia').
5. Previews/thema's altijd `noindex,nofollow`; alleen de gekozen versie gaat index.

## Kwaliteitsnormen
- Geen verborgen tekst, geen keyword-stuffing.
- Structured data komt overeen met zichtbare inhoud.
- Alle afbeeldingen met betekenisvolle `alt` (pt-BR).

## Controleprocedure
- [ ] Vergelijk gerenderde `<title>`, description, koppen en JSON-LD vóór/na (diff).
- [ ] Lighthouse SEO = 100 op de productieversie.
- [ ] Controleer sitemap en robots.txt na elke build.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
