# Belivê website – audit en drie visuele richtingen
Datum: 2026-12-23 · Branch: claude/keen-faraday-jfecy5 · Status: PLAN, geen code gewijzigd
Methode: lokale build (`node scripts/build.js`), Chromium/Playwright op 390 px (mobiel) en 1440 px (desktop), broncode gelezen, contrast berekend. Geen Lighthouse, geen veldmetingen.

## 1. Audit

### Samenvatting
De site is al sterk: één pagina, mobile-first, lokale fonts, geen trackers, geen console-fouten, geen horizontale scroll, skip-link, landmarks, JSON-LD. Er is geen blokkerend defect gevonden. De grootste kansen zitten in (a) het testdomein, (b) de lengte van de pagina door ~80 producten, (c) een paar contrast- en tapdoelpunten.

### Gemeten
| Onderwerp | Resultaat |
|---|---|
| Console-/paginafouten (390 en 1440) | 0 |
| Horizontale overflow pagina | geen (scrollWidth = viewport) |
| Requests / overdracht eerste load (mobiel) | 12 requests, ca. 345 kB (HTML 117 kB, Montserrat 38 kB, hero-afbeeldingen 20–25 kB) |
| HTML-grootte | 117 kB (productlijst staat volledig inline) |
| Afbeeldingen | 69 `<img>`; alle met `alt` attribuut; 7 met leeg alt (decoratief); 1 zonder width/height; 2 niet lazy (hero, verwacht) |
| Koppen | 1× H1, logische H2/H3; maar ~80 H3 voor producten |
| Dubbele id's | geen |
| `lang` | pt-BR |
| Structured data | BeautySalon + FAQPage, geldig JSON |
| Contrast `ink-2` op achtergrond | 5,74:1 (OK) |
| Contrast `taupe` (#A89580) op achtergrond | 2,75:1 – onder 3:1 voor UI-iconen (`.facts .ic`, `.dot`) |
| Tapdoelen < 44 px (mobiel) | 2: logo-link 133×40, "Abrir no Google Maps" 152×18 (boven 24 px-minimum niet gehaald voor de laatste) |
| Overflow-elementen mobiel | alleen filterchips (bedoelde horizontale scroll) |

### Bevindingen
| # | Ernst | Domein | Bevinding | Voorstel |
|---|---|---|---|---|
| 1 | Hoog | SEO | canonical, sitemap en Open Graph wijzen naar `belivewebsite.vercel.app` (testadres) | Eigen domein invullen in `config.site` zodra Robert het bevestigt; niet raden |
| 2 | Midden | Conversie/UX | Productlijst (~80 items, alle met eigen H3) maakt de pagina erg lang; 56 producten zonder foto | Inklapbaar per categorie of aparte pagina `/produtos`; foto's pas aanvullen bij goedgekeurde assets |
| 3 | Midden | Toegankelijkheid | Taupe-iconen/dot 2,75:1 | Donkerder taupe (≥3:1, bv. ca. #8C7762) voor UI-elementen |
| 4 | Midden | Toegankelijkheid | "Abrir no Google Maps" 18 px hoog; logo-link 40 px hoog | Minimaal 44 px tapgebied |
| 5 | Midden | Inhoud | Prijs "Progressiva" = "Sob consulta" | Prijs aanleveren via goedgekeurde bron |
| 6 | Laag | Prestaties | Alle productmarkup inline in HTML (117 kB) | Met punt 2 oplossen; geen nieuwe dependency nodig |
| 7 | Laag | Prestaties | 1 afbeelding zonder afmetingen (CLS-risico) | width/height toevoegen |
| 8 | Laag | Privacy/SEO | `privacidade.html` bestaat; controleer of die klopt met werkelijk gebruik | Inhoud laten nalopen door eigenaar |

### Niet uitgevoerd (beperkingen)
- Geen Lighthouse-runs (tool niet beschikbaar zonder installatie; geen nieuwe dependency toegevoegd). Geen LCP/INP/CLS-cijfers.
- Niet getest: 360/768/1024 px, 200% zoom, schermlezer, toetsenbordtraject volledig, menu/tabs-gedrag, reduced-motion visueel.
- Niet geverifieerd tegen live bron: boekingslink, WhatsApp-nummer, prijzen, openingstijden, "boekingsstop"-gate uit het profiel.
- Alleen de lokale build bekeken, niet de live Vercel-site.

## 2. Drie visuele richtingen (alleen concepten; niets gebouwd)
Gemeenschappelijk: behoud logo, bestaande goedgekeurde foto's, pt-BR teksten, URL's en boekingsflow; maximaal 2 fontfamilies lokaal; één primaire CTA per sectie.

### A · Editorial Atelier (evolutie van nu)
- Idee: tijdschriftgevoel; meer witruimte, grote Gilda Display-koppen, asymmetrisch raster met boogvormige foto's als huisstijlmotief.
- Kleur: marfim #FBF9F6, grafiet #4A423D, één warme accentkleur (donkerder taupe).
- Hero: grote boogfoto + korte kop; CTA "Agendar meu horário".
- Nav: huidige topbalk, minder items. Mobiel: sticky onderbalk met Agenda/WhatsApp.
- Motion: subtiele fade-in ≤ 250 ms, reduced-motion respecteren.
- Risico: weinig. Onderhoud: laag (zelfde stack). Verschilt het minst van nu.

### B · Functioneel Modern (conversiefocus)
- Idee: snel kiezen en boeken; dienst-tegels bovenaan ("Cabelo", "Unhas", "Sobrancelhas"…), prijs en duur zichtbaar, vaste "Agende online"-balk.
- Kleur: dezelfde basis, sterker contrast op knoppen, statuskleuren voor open/gesloten.
- Hero: kleiner, direct dienstkeuze + openingsstatus + route.
- Producten verplaatst naar eigen pagina met zoeken/filter.
- Risico: minder sfeer; vereist betrouwbare prijsbron. Onderhoud: middel.

### C · Immersief Boutique (opt-in beweging)
- Idee: sfeerbeeld van het salon fullscreen, langzame beeldwissel van voor/na-werk, parallax alleen bij hover/scroll met statisch alternatief.
- Kleur: dieper grafiet/cacao als donker accentvlak met marfim tekst (contrast ≥ 4,5:1).
- Hero: fullscreen salonfoto (goedgekeurd), kop in serif, galerij als horizontale film.
- Risico: zwaardere afbeeldingen, performancebudget (hero < 300 kB), toegankelijkheid van beweging; alleen met goede foto's. Onderhoud: hoog.

### Aanbeveling
Combineer A (look) met uit B de dienst-tegels, de aparte productpagina en de sticky onderbalk. C alleen als er professionele salonfoto's zijn.

## 3. Voorgestelde volgorde (na akkoord van Robert)
1. Kleine fixes zonder ontwerpkeuze: contrast taupe, tapdoelen, width/height (1 commit, lokaal getest).
2. Productsectie herstructureren (inklapbaar of eigen pagina).
3. Gekozen richting uitwerken als lokale mockup met goedgekeurde assets.
4. Visual-QA op 360/390/768/1024/1440 en 200% zoom + 3 lokale Lighthouse-runs (na akkoord op tool).
5. Domein invullen zodra bekend.

Rollback: elke stap een aparte commit op de werkbranch; terugdraaien met `git revert`. Niets gepusht naar productie zonder aparte toestemming.
