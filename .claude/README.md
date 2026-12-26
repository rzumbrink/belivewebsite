# Belivê – .claude (één plek voor team, skills en werkwijze)

Alles wat Claude voor de Belivê-site gebruikt staat hier. Werkwijze: `STUDIO.md`. Rapporten: `../docs/studio/`.

## Welke tool voor welke taak (geen dubbel gebruik)
| Taak | Gebruik |
|---|---|
| Prijs/tekst/foto/vacature wijzigen | skill `belive-website-onderhoud` (of `conteudo.js`) |
| Nieuw ontwerp bouwen | agents `art-director` → `frontend-engineer` (+ `motion-3d-engineer`) |
| Eindoordeel | agent `creative-director` |
| Audit van de live site (alleen lezen) | skill `belive-website-quality-auditor` (alleen deze kopie; verwijder de plugin-kopie) |
| SEO | agent `seo-security-guardian` → skills `seo-local-seo` (bewaker), `seo-aeo-geo-ultimate` (uitvoering), `seo-sea-content` (content) |
| Merk | `brand-identity` (regels) op basis van `belive-brand-kit` (assets) |
| Toegankelijkheid + snelheid | agent `a11y-performance-auditor` (skills `accessibility-wcag22`, `performance-optimization`) |
| Visuele test | agent `visual-qa-reviewer` + `scripts/qa/` |
| Conversie/tekst | agent `ux-conversion-strategist` + `copywriting-kit` |
| Marketing/ads | `belive-sofia-marketing` (niet `marketing:*` of `small-business:*`) |

## Jaarwissel / onderhoud
- `pausaAgenda` in `conteudo.js` staat op 31/12 en **verloopt niet vanzelf**: op `null` zetten en opnieuw deployen.
- Footer-jaar (`©`) volgt de builddatum: deploy in 2027 nodig.
