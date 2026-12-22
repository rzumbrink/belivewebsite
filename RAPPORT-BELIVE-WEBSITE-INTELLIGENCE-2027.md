# BELIVÊ WEBSITE INTELLIGENCE & OPTIMIZATION 2027
**Fase 1 (Onderzoek) + Fase 2 (Advies)** · 22 december 2026 · Status: **wacht op uw goedkeuring, er is niets gewijzigd of geïnstalleerd**

> **Eerlijkheidsverklaring.** Dit rapport scheidt strikt tussen **GEMETEN** (door mij uitgevoerd op de huidige code), **BEOORDEELD** (mijn professionele oordeel op basis van code en screenshots) en **TE VERIFIËREN** (kennis uit mijn achtergrond die ik in deze sessie niet live kon controleren: netwerk is beperkt tot een allowlist). Doelen worden nergens als resultaat gepresenteerd.

---

## 1. Management samenvatting

De huidige site is **beter dan de gemiddelde salonsite**: statisch, snel, schoon, goede technische SEO-basis, Trinks/WhatsApp-flow aanwezig, LGPD-banner, prijzen als echte HTML. Maar hij is **nog niet "premium/onderscheidend"**:

1. **Het merk wordt niet getoond, alleen beschreven.** De hero toont een leeg interieur; geen gezichten, geen resultaten. Voor een beautymerk is dat het grootste gemiste conversiemoment.
2. **Beeldmateriaal is te klein/zwak voor luxe**: teamfoto's 150×150 px, werkfoto's ~450×600 px, producten 125×125 px (getekende illustraties), slechts één echte voor/na (nagels).
3. **Lokale SEO is dun**: één pagina op een testdomein (`belivewebsite.vercel.app`), geen landingspagina's per dienst/wijk ("mechas em Caucaia", "manicure Padre Romualdo").
4. **Geen meetbaarheid**: GA4 en Meta Pixel staan leeg; we weten dus niet wat werkt.
5. **Mobiel is een lange scroll** (11.461 px hoog op 390 px breed) met veel secties; CLS faalt op mobiel (0,168 > 0,1).
6. **Risico's**: zelf-geplaatste `aggregateRating` in schema.org; gratis Vercel-Hobby is voor niet-commercieel gebruik (TE VERIFIËREN in actuele voorwaarden); geen security-headers.

Aanbeveling: **geen herbouw in een zwaar framework.** Behoud de statische architectuur (`conteudo.js` als enige inhoudsbron is een sterk punt), voeg een klein, gratis build-/test-stuk toe en investeer in **echte fotografie, lokale pagina's, meting en een luxere visuele laag**.

---

## 2. Fase 1 – Wat is er daadwerkelijk onderzocht

| Onderdeel | Gedaan? |
|---|---|
| Repo-analyse (structuur, code, content, SEO, privacy) | ✅ |
| Lighthouse mobiel + desktop, lokaal | ✅ GEMETEN |
| axe-core (WCAG 2.0/2.1/2.2 A+AA, automatisch) mobiel + desktop | ✅ GEMETEN |
| Screenshots mobiel (390 px) en desktop (1440 px) | ✅ |
| Concurrentieonderzoek 15 sites | ⚠️ **NIET live uitgevoerd** (zie §5) |
| Onafhankelijke audit door de Belivê-AI-medewerkers | ⚠️ **Niet mogelijk**: Sofia/Lucas/Camila/Registro zijn operationele skills (marketing, financiën, personeel), geen website-auditors. Ik heb de audit zelf uitgevoerd en per domein de relevante skills (SEO, UX, copy, design) als methodiek gebruikt. Ze zijn dus **niet onafhankelijk** van elkaar. |
| Live Trinks-klanttraject doorlopen | ⚠️ Niet mogelijk (Trinks/Google-hosts geblokkeerd in sandbox); alleen code-analyse |

### Gemeten feiten (lokaal, `python -m http.server`, headless Chromium)

| Meting | Mobiel | Desktop |
|---|---|---|
| Lighthouse Performance | **92** | 100 |
| Lighthouse Accessibility | 100 | 100 |
| Lighthouse Best Practices | 100 | 100 |
| Lighthouse SEO | 100 | 100 |
| LCP | 1,9 s ✅ | 0,5 s ✅ |
| CLS | **0,168 ❌ (>0,1)** | 0,048 ✅ |
| TBT (proxy voor INP) | 50 ms | 0 ms |
| Totaal gewicht | 1.355 KiB | idem |
| axe-core schendingen | 0 | 0 |
| Paginahoogte | **11.461 px** | 9.642 px |

**Voorbehouden:** lab-meting op localhost zonder CDN/HTTP-cache en zonder Google Fonts (host geblokkeerd in sandbox, fallbackfont gebruikt). De echte CLS/LCP kan afwijken; INP is veldmetriek en **niet gemeten**. axe vindt slechts een deel van de toegankelijkheidsproblemen; handmatige WCAG 2.2-test (toetsenbord, schermlezer, focus, 24 px targets) is nog niet gedaan. Google Maps-iframe laadde niet in mijn omgeving (alleen sandbox-beperking).

### Belangrijkste bevindingen in de code
- **Sterk:** één inhoudsbestand (`conteudo.js`), prerender-script voor SEO, `BeautySalon`-JSON-LD, FAQ, openingstijden + uitzonderingen, consent vóór tracking, skip-link, mobiele actiebalk (Agendar/WhatsApp/Como chegar), lazy-loaded Trinks-iframe.
- **Zwak:** geen build/minificatie/tests/CI; Lighthouse meldt unminified CSS/JS, unused CSS, ongedimensioneerde afbeeldingen, geen cache-headers; `app.js`/CSS in zeer lange regels (onderhoudbaarheid); geen `vercel.json` met headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
- **Content-gaten:** `pacotes: []` (leeg), geen VIP Club, vale-presente alleen via WhatsApp, Instagram = link i.p.v. feed, 5 testimonials waarvan één anoniem ("Cliente"); promobanner loopt **vandaag** af (22/12).
- **Afbeeldingen:** alle JPG, geen WebP/AVIF, geen `srcset`; hero = 4 mp4's (0,5–0,9 MB) met poster.

---

## 3. Kritische audit (0–100)

Scores zijn **mijn oordeel**, onderbouwd door metingen waar mogelijk. Bewust streng.

| Onderdeel | Score | Onderbouwing | Belangrijkste verbetering |
|---|---|---|---|
| Design | 72 | Rustige taupe/crème palette, Gilda Display + Montserrat, nette componenten. Maar uitwisselbaar met elke "elegante salon-template"; veel kaart/tab-patronen. | Eigen visuele taal (zie §6) |
| Luxe uitstraling | 62 | Wit/grijs en dunne lettertypes zijn netjes, niet luxe. Luxe komt van fotografie, ruimte, typografisch ritme en detail, en dat ontbreekt. | Editorial fotografie, grotere typografie, meer witruimte |
| Originaliteit | 55 | Structuur (hero → diensten → prijzen → team → FAQ → loket) is standaard. Magnetische knoppen/tekst-reveal zijn goed, maar niet onderscheidend. | Signature-element (bijv. interactieve voor/na, "Belivê-ritueel" storytelling) |
| Gebruiksvriendelijkheid | 78 | Duidelijke CTA's, zoek/filter op prijzen, orkest via WhatsApp-sacola. Veel secties & tabs. | Kortere weg: dienst → prijs → boeken |
| Mobiele ervaring | 72 | Actiebalk sterk; maar 11.461 px scroll en CLS 0,168. | Compactere mobiele volgorde, CLS-fix |
| SEO | 78 | Lighthouse 100, maar dat is hygiëne. Eén URL, testdomein, geen contentdiepte. | Eigen domein + dienstpagina's |
| Local SEO | 55 | Goede NAP + schema + geo-tags. Geen landingspagina's, geen interne wijk/dienst-structuur, GBP-koppeling onbekend. | 6–8 lokale pagina's + GBP-optimalisatie |
| Performance | 80 | Mobiel 92, CLS faalt, geen moderne afbeeldingsformaten, geen minificatie. Doel ≥95 haalbaar. | AVIF/WebP, minify, CLS-fix |
| Conversie | 74 | Trinks + WhatsApp overal; maar geen social proof met gezichten, geen urgentie/aanbod boven de vouw, geen meting. | Resultaten-bewijs, hero-CTA per dienst, tracking |
| Toegankelijkheid | 85 | axe 0 schendingen, skip-link, aria. Handmatige WCAG 2.2 AA niet getest; dunne grijze 300-gewicht tekst (`--soft #7E756D`) vraagt contrastcontrole; video-autoplay. | Handmatige audit |
| Beveiliging | 60 | Weinig aanvalsoppervlak (statisch). Geen security-headers/CSP, externe iframes (Trinks, Maps) zonder `sandbox`/`referrerpolicy`, `innerHTML` met escaping (OK maar fragiel). | Headers + CSP |
| Codekwaliteit | 68 | Goede inhoudsscheiding; geen tests/lint/build, dichte regels. | Prettier/ESLint, Playwright-tests, CI |
| Merkidentiteit | 78 | Logo, kleur en toon consistent en passend bij Braziliaanse doelgroep. Merk is "vriendelijk-netjes", niet "premium-onderscheidend". | Merkverhaal + fotografierichtlijnen |
| **Gemiddelde** | **70** | | |

---

## 4. Fase 2 – Aanbevolen skills, plugins en tools

**Principe:** eerst wat **al aanwezig** is (kosteloos, al vertrouwd), dan alleen aantoonbaar nuttige gratis open-source tools. Alle kosten: **R$ 0,00**. Licentie-/onderhoudsstatus-kolommen zijn **TE VERIFIËREN** bij installatie (ik kon officiële pagina's niet live raadplegen).

### P1 – Essentieel

| Tool | Bron / installatie | Functie & meerwaarde voor Belivê | Toegang / risico | Kosten | Verantwoordelijk |
|---|---|---|---|---|---|
| **Reeds geïnstalleerde skills**: `ui-ux-pro-max`, `seo-aeo-geo-ultimate` (seo-local, seo-schema, seo-images, seo-technical), `copywriting-kit`, `design:*` (accessibility-review, design-critique), `belive-brand-kit`, `belive-website-onderhoud` | Al aanwezig in deze omgeving, **geen installatie** | Design-critique, lokale SEO, schema, Braziliaans PT-copy, merkconsistentie | Alleen repo-toegang; geen extra | 0 | Sofia (marketing/content), Brand-kit, Website-onderhoud |
| **Playwright** (+ `@playwright/test`) | npm, Apache-2.0, playwright.dev | Automatische desktop/mobiele tests, screenshots voor/na, klantreis-test (Google → prijs → Trinks) | Draait lokaal; devDependency; laag risico | 0 | Dev-team (code) |
| **Lighthouse / Lighthouse CI** | npm, Apache-2.0, Google | Reproduceerbare prestatiemeting + regressiebewaking | Lokaal; laag | 0 | Dev-team |
| **axe-core (@axe-core/playwright)** | npm, MPL-2.0, Deque | Automatische WCAG-check in tests | Lokaal; laag | 0 | Dev-team |
| **sharp** (of Squoosh CLI) | npm, Apache-2.0 | AVIF/WebP + `srcset` genereren uit originelen | Lokaal | 0 | Dev-team |
| **Google Search Console + GA4** | Eigen Google-account, gratis | Indexatie, zoekopdrachten, bezoekersgedrag; activeert al aanwezige hook in `conteudo.js` (achter consent) | Eigenaarschap van domein/Google-account door u; LGPD: consent al aanwezig | 0 | Sofia |
| **Schema.org / JSON-LD** | Standaard, geen installatie | `Service`, `FAQPage`, `OfferCatalog`, `BreadcrumbList` per pagina; **verwijder/herzie `aggregateRating`** | Geen | 0 | SEO-skill |

### P2 – Sterk aanbevolen

| Tool | Bron | Meerwaarde | Risico | Kosten | Wie |
|---|---|---|---|---|---|
| **Native CSS (scroll-driven animations, View Transitions)** | Webstandaard | Subtiele luxe animaties **zonder bibliotheek**; 0 KB JS | Browserondersteuning → progressive enhancement + `prefers-reduced-motion` | 0 | Dev/Design |
| **Chrome DevTools MCP** | Google, GitHub `ChromeDevTools/chrome-devtools-mcp`, Apache-2.0 (TE VERIFIËREN) | Live debuggen van CLS/LCP, netwerk, console; aanvulling op Playwright | Krijgt volledige browsertoegang → alleen op localhost/preview gebruiken | 0 | Dev-team |
| **Eigen domein + gratis host zonder commerciële beperking** (Cloudflare Pages of GitHub Pages) | Zie risico | Vercel Hobby is volgens mijn kennis **niet voor commercieel gebruik** (TE VERIFIËREN); een salon is commercieel. Een eigen `.com.br` kost geld (**niet activeren zonder uw akkoord**) | Domeinregistratie = kosten → uw beslissing | Domein ≈ R$ 40/jaar (optioneel) | Eigenaar |
| **Microsoft Clarity** (heatmaps, sessie-opnames) | clarity.microsoft.com, gratis | Laat zien waar mobiele bezoekers afhaken | Persoonsgegevens → alleen na consent, maskering aan; LGPD-update privacybeleid | 0 | Sofia |
| **Windsor.ai (reeds gekoppeld)** | Bestaand abonnement | Authentieke Google-reviews en GBP-statistieken lezen (read-only), Instagram-inzichten | Alleen **lees**-acties gebruiken; géén publiceren zonder akkoord | Binnen bestaand plan (limieten TE CONTROLEREN) | Sofia |
| **Prettier + ESLint + Stylelint** | npm, MIT | Schone, leesbare code | Geen | 0 | Dev-team |

### P3 – Optionele verbetering

| Tool | Opmerking |
|---|---|
| **GSAP** | Sinds 2025 gratis incl. commerciële plugins (TE VERIFIËREN); alleen nodig voor complexe timeline-/scrub-animaties die CSS niet haalt. +~30–70 KB. |
| **Motion (vanilla)** | Klein, MIT; alternatief voor GSAP bij springs/gestures. Kies **één** van GSAP/Motion, nooit beide. |
| **Context7 MCP** | Actuele bibliotheek-docs voor Claude; nuttig bij GSAP/Playwright-werk. Stuurt querytekst naar externe dienst: geen klantgegevens meesturen. |
| **Vercel MCP** | Alleen als host Vercel blijft; anders vervalt. |
| **Astro (statische site-generator)** | Overweeg pas bij >10 pagina's; levert componenten + automatische afbeeldingsoptimalisatie. Migratierisico → eerst proberen na lokale landingspagina's. |
| **Cloudflare Web Analytics** | Cookieloze, privacyvriendelijke aanvulling (bij Cloudflare-hosting). |

### P4 – Niet aanbevolen

| Tool | Reden |
|---|---|
| **shadcn/ui + React** | Vereist herbouw naar React; geen meerwaarde voor een statische site; hogere complexiteit en JS-gewicht. |
| **Tailwind CSS** | Herschrijven van 46 KB werkende CSS zonder meetbare winst; extra buildstap. |
| **Three.js** | Zwaar (LCP/INP/batterij op goedkope Android-telefoons); past niet bij doelgroep/devices. |
| **Lenis (smooth scroll)** | Verslechtert toegankelijkheid/INP; scroll-hijacking past niet bij "premium en rustig". |
| **Google Places API voor reviews** | **Betaald** (pay-per-use) → verboden door R$ 0-limiet. Gebruik handmatig geselecteerde, bronvermelde reviews of Windsor-read-only. |
| **Figma MCP** | Geen Figma-bestanden bestaand; vereist account/plan. Alleen heroverwegen als een designer Figma gaat gebruiken. |
| **GitHub MCP** | Dubbelop: `gh` CLI is al beschikbaar en voldoende. |
| **Betaalde proefabonnementen / AI-beeldgeneratoren voor "foto's"** | Strijdig met kosten- en authenticiteitseis (echte Belivê-beelden). |

*Overlap vermeden:* Playwright ≻ losse screenshot-tools; native CSS ≻ GSAP/Motion/Lenis; één analytics-hoofdtool (GA4) + optioneel Clarity.

---

## 5. Concurrentieonderzoek

**Status: niet uitgevoerd op 15 live websites.** Mijn sessie mag alleen een beperkte lijst hosts bereiken; ik wil geen bevindingen verzinnen. Wat ik **wel** kan leveren zonder verzinsels:

**Analyseraster (per site te scoren):** eerste indruk · typografie · kleur · fotografie · animatie · navigatie · dienstpresentatie · prijzen zichtbaar? · team · online boeken (aantal klikken) · mobiel · conversie-elementen · SEO (titel, schema, lokale pagina's) · originaliteit.

**Voorgestelde benchmarkset (kandidaten, niet geanalyseerd):** 8 Braziliaanse premium salons/hair studios (o.a. uit Fortaleza, São Paulo, Rio, geselecteerd via Google-zoekopdrachten "salão de beleza premium [stad]"), 4 internationale luxe hair/beauty-salons (Londen/New York/Parijs), 3 beautymerken (voor fotografie/typografie).

**Hypotheses die de analyse moet bevestigen of weerleggen** (TE VERIFIËREN): premium salons tonen mensen + resultaten boven de vouw; prijzen worden vaak verborgen (Belivê's open prijslijst is een **onderscheidende troef** in de Braziliaanse lokale markt); WhatsApp is de dominante conversiekanaal in Brazilië; weinig lokale sites hebben dienst-/wijkpagina's.

**Vervolg:** na uw akkoord voer ik dit uit via WebSearch/Playwright in de implementatiefase (of u staat de benodigde hosts toe) en lever de matrix als bijlage.

---

## 6. Verbeterstrategie (ontwerp-richting, geen implementatie)

**Merkpositionering:** *"Beleza com cuidado"*, warm-luxe, Nordeste-Brazilië: rustig, persoonlijk, resultaatgericht. Geen koude minimalistische template-look.

| Thema | Voorstel | Effort | Impact |
|---|---|---|---|
| Hero | Echte portretten/resultaten i.p.v. leeg interieur; één primaire CTA (Agendar) + WhatsApp; autoplay-video blijft, met stilstaand beeld bij reduced-motion/data-saver | M | Hoog |
| Fotografie | **Eén fotoshoot** (telefoon + daglicht volstaat) van team, resultaten, details; export 2400 px, wij leveren AVIF/WebP | M (uw tijd) | Zeer hoog |
| Voor/na | Interactieve slider (CSS/JS, toegankelijk) voor mechas, nagels, wenkbrauwen; **toestemming klant** (LGPD) vastleggen | M | Hoog |
| Prijslijst | Bestaande filter/sacola behouden; boven prijs "Boek deze dienst" deep-link naar Trinks/WhatsApp met dienst vooringevuld | S | Hoog |
| Lokale SEO | 6–8 pagina's: Mechas/Coloração, Manicure & Pedicure, Sobrancelhas & Cílios, Maquiagem noiva, Estética facial, Padre Romualdo/Caucaia; unieke tekst, interne links, `Service`-schema, GBP-link | L | Hoog |
| Team | Betere portretten (≥600 px), specialisme + "boek met [naam]" | S | Middel |
| Reviews | Alleen authentieke, bronvermelde reviews (Google/Trinks) met link naar origineel; **`aggregateRating` uit JSON-LD** tenzij beleid-conform | S | Middel (risicobeperking) |
| Promo/VIP/Cadeaubon | VIP Club = WhatsApp-lijst met opt-in (LGPD) + voordelen; cadeaubon-pagina met vaste bedragen en WhatsApp-bestelling; geen online betaling (kosten/compliance) | M | Middel-Hoog |
| Instagram | Statische, handmatig bijgewerkte selectie van 6 echte posts (geen API/betaalde widget) | S | Middel |
| Mobiel | Secties inkorten/in accordeons; CLS-fix (afmetingen op media, fontmetrics); sticky actiebalk behouden | M | Hoog |
| Animaties | Subtiel, CSS-first, `prefers-reduced-motion` respecteren | S | Middel |
| Meting | GA4 + Search Console achter consent; events: klik Agendar/WhatsApp/prijs/dienst | S | Zeer hoog |
| Security | `vercel.json`/`_headers`: CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy; `sandbox`/`referrerpolicy` op iframes | S | Middel |

**Klanttraject-test (te automatiseren met Playwright):** Google "mechas em Caucaia" → landingspagina → resultaten/voor-na → prijs → "Agendar" → Trinks. Metrics: klikken tot boeking (doel ≤3), tijd, mobiele bruikbaarheid. **Nog niet uitgevoerd.**

---

## 7. Installatieplan (pas ná uw goedkeuring)

1. **Alles op branch** `claude/busy-pasteur-cwnt1n`, nooit `main`; PR alleen op uw verzoek, geen merge, geen live publicatie.
2. Fase 3: `devDependencies` (Playwright, Lighthouse, axe, sharp, Prettier) in `package.json`; **geen** runtime-bibliotheken toevoegen zonder reden. Alle pakketten `npm audit` + broncode/maintainer-check.
3. Fase 4 in kleine commits per thema (afbeeldingen → CLS/performance → SEO-pagina's → conversie → design-laag).
4. Fase 5: Playwright (Chromium, 390/768/1440 px), Lighthouse, axe + handmatige WCAG 2.2-checklist.
5. Fase 6: vóór/na-rapport met screenshots en échte metingen.

**Wat ik van u nodig heb:** (a) echte foto's/video's of tijd voor een shoot, (b) toestemming van klanten voor voor/na, (c) eigenaarschap Search Console/GA4, (d) beslissing over eigen domein en host, (e) bevestiging Trinks-URL en of Trinks widgets/deeplinks per dienst ondersteunt (TE VERIFIËREN).

## 8. Risicoanalyse

| Risico | Kans | Impact | Maatregel |
|---|---|---|---|
| Kosten sluipen binnen (domein, betaalde API's/hosting) | Middel | Hoog | Alleen R$ 0; elke kostenpost eerst vragen |
| Vercel Hobby = niet-commercieel | Middel | Middel | Voorwaarden controleren; verhuizen naar Cloudflare/GitHub Pages |
| LGPD (tracking, voor/na foto's, VIP-lijst) | Middel | Hoog | Consent vóór tracking (aanwezig), schriftelijke fototoestemming, privacybeleid bijwerken |
| Misleidende reviews/`aggregateRating` | Middel | Hoog | Alleen echte, bronvermelde reviews; schema herzien |
| Regressie bestaande functies (sacola, prijsfilter, Trinks) | Middel | Hoog | Playwright-regressietests vóór wijzigen; kleine commits |
| Zware animaties schaden mobiel | Laag | Middel | CSS-first, performance-budget in CI |
| Externe tools met brede toegang (MCP) | Laag | Hoog | Alleen op localhost/preview; minimale rechten |

## 9. Verwachte resultaten (doelen, **geen** behaalde resultaten)

| Metriek | Nu (gemeten, lab) | Doel |
|---|---|---|
| Lighthouse Perf. mobiel | 92 | ≥95 |
| CLS mobiel | 0,168 | ≤0,1 |
| LCP mobiel | 1,9 s | ≤2,5 s (behouden) |
| INP | niet gemeten | ≤200 ms (veldmeting na GA4/CrUX) |
| A11y / BP / SEO | 100/100/100 | ≥95 handhaven + handmatige WCAG 2.2 AA |
| Lokale landingspagina's | 0 | 6–8 |
| Meting | geen | GA4 + Search Console actief |

Of dit leidt tot meer klanten kan pas na meting worden gezegd; ik geef daar geen belofte over.

---

## 10. Beslissing gevraagd

Ik ga **niet** door naar Fase 3 zonder uw akkoord. Bevestig a.u.b.: (1) de P1-selectie, (2) welke P2-items, (3) of ik het concurrentieonderzoek live mag uitvoeren, (4) of ik een eerste preview-branch mag bouwen.
