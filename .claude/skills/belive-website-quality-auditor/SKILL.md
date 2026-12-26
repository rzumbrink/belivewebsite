---
name: "belive-website-quality-auditor"
description: "Controleert de website van salão Belivê op inhoud, werking, mobiel, snelheid, SEO, toegankelijkheid, LGPD en merkbeleving, en rapporteert zonder iets te wijzigen. Gebruik bij 'audit de site'."
---

# Website-audit Belivê

Rapporteer in het Nederlands; voorgestelde siteteksten in pt-BR.

## Grenzen
- Alleen lezen: geen code wijzigen, niet pushen, mergen of publiceren, geen instellingen aanpassen. Herstellen gebeurt na akkoord (via de skill belive-website-onderhoud, als die beschikbaar is).
- Geen extra kosten.
- Verzin geen cijfers. Wat niet gemeten kon worden, heet 'niet gemeten' met de reden.

## Voorbereiding
1. Stel vast wat je controleert: de live site of een branch/preview. Standaard: live.
2. Controleer welk adres live is (espacobelive.com.br of belivewebsite.vercel.app).
3. Lees de code uit repository rzumbrink/belivewebsite (conteudo.js, index.html, app.js, belive.css) en, als die beschikbaar is, de inhoudsregels uit belive-website-onderhoud.

## Controles
1. **Inhoud**: adres (R. João Forte, 589, Padre Romualdo, Caucaia), openingstijden, 'com hora marcada e por ordem de chegada', team, vacatures, verlopen promoties, placeholders, taalfouten in pt-BR.
2. **Prijzen en diensten**: vergelijk met Trinks of claude/servicos-belive-trinks.md en vermeld de datum van de bron. Open geen klantgegevens.
3. **Werking**: alle links en knoppen, WhatsApp (5585998184831), Instagram (@eb_espacobelive), kaart, winkel, consolefouten. Verstuur geen berichten of bestellingen.
4. **Mobiel en desktop**: beide bekijken; overlap, horizontaal scrollen, leesbaarheid, grootte van tikdoelen.
5. **Snelheid**: LCP (goed tot 2,5 s), INP (tot 200 ms), CLS (tot 0,1), zware afbeeldingen.
6. **SEO en lokaal**: title, meta description, koppen, alt-teksten, LocalBusiness-schema, sitemap, robots.txt, canonical, resten van SEU-DOMINIO, gelijke naam/adres/telefoon als op Google Bedrijfsprofiel.
7. **Toegankelijkheid**: contrast, toetsenbordbediening, formulierlabels, beweging uit bij prefers-reduced-motion.
8. **LGPD en veiligheid**: privacytekst, toestemming voor tracking, toestemming voor foto's van personen (navragen), geen sleutels of persoonsgegevens in de code, HTTPS.
9. **Merk en beleving**: licht en elegant, duidelijk herkenbaar als Belivê, wow-effect op de homepage, duidelijke route naar afspraak. Markeer dit als oordeel, niet als meting.

## Rapport
- Eerst een oordeel in één zin: publiceerbaar, publiceerbaar na herstel, of niet publiceerbaar.
- Tabel: prioriteit (Kritiek, Belangrijk, Verbetering), bevinding, bewijs (pagina, bestand of meting), voorgestelde oplossing.
- Daarna kort: wat niet gecontroleerd is.
- Sluit af met de vraag welke punten hersteld mogen worden.