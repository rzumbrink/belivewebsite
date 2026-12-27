# Onderzoek (stand van zaken)
- **Interne inventaris:** zie `.claude/STUDIO.md` (hergebruikte skills/plugins). `hallmark`, `astryx` en `ui-ux-pro-max` zijn lege stubs (7 regels) en zijn niet gebruikt.
- **Extern (Awwwards, Godly, Land-book, Mobbin, lokale concurrenten):** NIET gedaan. De netwerk-allowlist blokkeert deze hosts. Opties: de eigenaar laat de hosts toe, of levert referentie-screenshots aan. De concepten A en B rusten dus op vakkennis, niet op actuele referenties.
- **Licenties:** nieuwe lettertypen Cormorant Garamond en Fraunces (SIL OFL 1.1, via npm `@fontsource`), lokaal gehost in `fonts/`.

---
# Concurrentie- en inspiratieonderzoek, ronde 1 (2026-12-23)

## Bereikbaarheid (curl/Chromium vanuit de sandbox, 2026-12-23)
- **Bereikt, pagina leesbaar:** aman.com, soneva.com. Hero-media en scripts van derden werden deels geblokkeerd; de screenshots tonen daardoor alleen kop, navigatie en CTA.
- **Geblokkeerd door de site zelf (403/429/Cloudflare-check):** land-book.com, siteinspire.com, sixsenses.com, comohotels.com, designhotels.com, mrandmrssmith.com. Awwwards: verbinding valt weg. Godly: alleen een redirect. Mobbin: 200, maar app-gegevens zitten achter login.
- **Niet bereikbaar:** espacobelive.com.br (geen publieke DNS/host down), oneandonlyresorts.com.
- **Lokale concurrenten** (salons in Caucaia/Fortaleza): niet op de allowlist, dus niet onderzocht. De eigenaar kan 3–5 hosts toevoegen of screenshots aanleveren.

Dit zijn dus 2 referenties, geen 8–12 (de skill vraagt er 8–12). De onderstaande principes zijn beperkt tot wat zichtbaar was; geen 1-op-1-kopie.

## Waargenomen (aman.com, soneva.com, 2026-12-23)
- Aman: warm crèmeachtige achtergrond, gecentreerd woordmerk, navigatie verstopt achter "Menu", **één** gevulde knop rechtsboven ("Reserve"). Titel en beschrijving noemen de belofte en "Book".
- Soneva: donkere hero, gecentreerd woordmerk, de hero is één taak: het boekingsformulier (bestemming, data, gasten). Meta-description eindigt op "Book direct for exclusive offers" (directe boeking als voordeel).

## Principes voor Belivê (geen pixels)
1. **Eén actie, één naam.** Beide sites noemen de boekactie overal hetzelfde. Belivê gebruikt "Agende online" (balk, prijzen, mobiele balk) en "Agendar meu horário" (hero). Voorstel: dezelfde zin overal, bv. "Agendar horário".
2. **Directe boeking als voordeel noemen** in meta-description en hero ("agende online, sem esperar"). Belivê doet dit al in de hero; de meta-description kan erbij.
3. **Rust boven volheid.** Beide gebruiken veel lege ruimte en een korte navigatie. Belivê heeft 7 menu-items plus CTA op desktop; "Vagas" kan naar de footer of een kleinere link.
4. **Eigen sterkte behouden:** de ronde vormen en kopertint uit het salon zijn onderscheidend; geen reden dit aan te passen.

## Niet onderzocht / open
Awwwards/Godly/Land-book-referenties, lokale concurrenten en prijstransparantie bij andere salons. Daarvoor zijn toegankelijke hosts of aangeleverde screenshots nodig.
