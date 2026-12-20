# Belivê – website

Website van Belivê – Espaço de Beleza (R. João Forte, 589, Padre Romualdo, Caucaia/CE).
Statische site: geen build-stap, geen server nodig. Elke host voor statische sites werkt (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

## Bestanden

| Bestand | Wat staat erin |
|---|---|
| `index.html` | structuur van de pagina en SEO-gegevens |
| `conteudo.js` | **alle inhoud**: diensten en prijzen, pakketten, promoties, producten, team, reviews, vacatures, contact |
| `app.js` | logica (tabs, zoeken, galerij, kaart) |
| `belive.css` | stijl |
| `privacidade.html` | privacybeleid |
| `img/`, `video/`, `logo.png` | foto's en video's |
| `robots.txt`, `llms.txt` | voor zoekmachines en AI-zoekdiensten |

Bijna elke wijziging (prijs, dienst, product, vacature) hoort alleen in `conteudo.js`.

## Lokaal bekijken

Open `index.html` in de browser, of start een kleine server in deze map:

```
python3 -m http.server 8000
```

en ga naar http://localhost:8000.

## Nog te doen na de koppeling met een domein

- In `robots.txt` (en eventueel `index.html`/`llms.txt`) `SEU-DOMINIO` vervangen door het echte domein.
