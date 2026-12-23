# Belivê – website

Site de uma página (mobile primeiro) do salão Belivê – Espaço de Beleza, Caucaia/CE. Hospedagem: Vercel.

## Como funciona

| Arquivo | Função |
|---|---|
| `conteudo.js` | **Todo o conteúdo**: dados do salão, serviços, preços, fotos, produtos, equipe, avaliações, vagas, FAQ |
| `src/index.html` | estrutura da página (com espaços `{{...}}` preenchidos pelo build) |
| `src/belive.css` | aparência |
| `src/app.js` | lógica (menu, filtros, ampliar fotos, “aberto agora”, mapa) |
| `scripts/build.js` | junta tudo em `dist/` (HTML completo, sitemap, robots, llms.txt, dados estruturados) |
| `scripts/fotos.py` | converte fotos novas para WebP em vários tamanhos |
| `vercel.json` | comando de build, cache e cabeçalhos de segurança |

O Vercel roda `node scripts/build.js` a cada deploy; não há dependências.

## Tarefas comuns

- **Mudar preço, serviço, vaga, texto:** edite `conteudo.js`.
- **Ligar/desligar vagas:** `vagas.ativo` true/false.
- **Link do Trinks:** `config.trinks`. Vazio = o botão “Agende online” abre o WhatsApp.
- **Nova foto:** coloque em `fotos-novas/`, rode `python3 scripts/fotos.py`, e inclua o nome em `galeria` (ou `produtos` com `'foto:nome'`).
- **Ver localmente:** `npm run preview` e abra http://localhost:8000.
- **Domínio próprio:** troque `config.site` em `conteudo.js` (canonical, sitemap, Open Graph).

O build avisa no terminal sobre tudo que ainda está por preencher.

## Ontwerpconcepten (AI Web Design Studio)

`node scripts/build.js` bouwt standaard concept A (Luxury Editorial, gekozen). `THEME=base` bouwt de vorige site, `THEME=b` concept B (beide `noindex`); `OUT=dist-x` kiest de uitvoermap. Rapport, screenshots en werkwijze: `docs/studio/` en `.claude/STUDIO.md`. QA-scripts: `scripts/qa/`.
