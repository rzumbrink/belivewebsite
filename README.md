# Belivê – website

Website van Belivê – Espaço de Beleza (R. João Forte, 589, Padre Romualdo, Caucaia/CE).
Statische site: geen build-stap, geen server nodig. Elke host voor statische sites werkt (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

## Bestanden

| Bestand | Wat staat erin |
|---|---|
| `index.html` | structuur van de pagina en SEO-gegevens |
| `conteudo.js` | **alle inhoud**: diensten en prijzen, pakketten, promoties, producten, team, reviews, vacatures, contact |
| `app.js` | logica (tabs, zoeken, galerij, kaart) |
| `rastreio.js` | GA4/Meta Pixel + cookiebanner (alleen met toestemming en ingevulde codes in `conteudo.js`); ook gebruikt door de lokale pagina's |
| `scripts/paginas.js` | genereert `/mechas-caucaia/`, `/manicure-caucaia/`, `/sobrancelhas-caucaia/` en `sitemap.xml` uit `conteudo.js` |
| `belive.css` | stijl |
| `privacidade.html` | privacybeleid |
| `img/`, `video/`, `logo.png` | foto's en video's |
| `robots.txt`, `llms.txt` | voor zoekmachines en AI-zoekdiensten |

Bijna elke wijziging (prijs, dienst, product, vacature) hoort alleen in `conteudo.js`.

**Na elke wijziging in `conteudo.js`:** draai `node scripts/prerender.js`. Dat zet diensten, prijzen en veelgestelde vragen ook als gewone HTML in `index.html` (tussen de `<!--pre:…-->`-markeringen), zodat Google ze leest zonder JavaScript. Draai daarna ook `node scripts/paginas.js` (lokale pagina's + sitemap). Commit de gewijzigde bestanden.

Tests: `npm test` is niet ingesteld; gebruik `npx playwright test --trace off`.

## Lokaal bekijken

Open `index.html` in de browser, of start een kleine server in deze map:

```
python3 -m http.server 8000
```

en ga naar http://localhost:8000.

## Bij het koppelen van een eigen domein

Het testadres `https://belivewebsite.vercel.app` staat nu op deze plekken; vervang het door het echte domein:
- `index.html`: canonical, `og:url`, `og:image` en `url`/`image`/`logo` in de gestructureerde gegevens
- `sitemap.xml` en `robots.txt`

Meld daarna de site aan bij Google Search Console (met de sitemap) en zet het adres in het Google Bedrijfsprofiel.
