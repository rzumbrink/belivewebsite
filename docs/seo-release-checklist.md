# SEO-wijzigingen: release- en rollbackchecklist

Wat er is gewijzigd (branch `claude/gifted-bohr-yrwnwn`, niet op main):
- 4 nieuwe dienstpagina's (`/manicure-pedicure`, `/cabeleireiro`, `/sobrancelhas`, `/maquiagem`), gegenereerd uit `conteudo.js` (`paginas` + `precos` + `faq` + `galeria`) met `src/servico.html`.
- Sitemap bevat alle pagina's; `lastmod` = datum laatste commit van de bronbestanden (geen builddatum); zonder git geen `lastmod`. `changefreq`/`priority` weggelaten.
- Footer "Serviços" met echte links naar alle dienstpagina's.
- `pausaAgenda` in `conteudo.js` (standaard `null` = niets verandert). Bij een object worden "Agende online"-knoppen "Fale pelo WhatsApp", verdwijnt `ReserveAction` uit het schema en verschijnt de tekst als melding.

## Vóór livegang
1. Eigenaar bevestigt prijzen en dat de diensten beschikbaar zijn (let op: "Progressiva" = Sob consulta).
2. Bepaal of de boekingsstop geldt: zet `pausaAgenda` aan en pas de FAQ "Como faço para agendar?" aan (noemt nog Trinks).
3. `node scripts/build.js` zonder waarschuwingen; `cd scripts/qa && node func.js ../../dist`.
4. Preview-build (`THEME=b`) controleren: alle pagina's `noindex,nofollow`.
5. Na deploy: `curl -I` van elke nieuwe URL (200), sitemap openen, Rich Results Test op de nieuwe pagina's, in Search Console de sitemap opnieuw indienen en URL-inspectie op de nieuwe pagina's.

## Rollback
- Snel: Vercel/Cloudflare vorige deployment terugzetten, of `git revert <merge-commit>` op main.
- Alleen de pauze uitzetten: `pausaAgenda: null`.
- Verwijderde pagina's krijgen een echte 404; haal ze ook uit Search Console als dat nodig is.
