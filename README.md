# Belivê – website

Site de uma página (mobile primeiro) do Espaço Belivê, Caucaia/CE. Hospedagem: Vercel.

## Como funciona

| Arquivo | Função |
|---|---|
| `conteudo.js` | **Todo o conteúdo**: dados do salão, serviços, preços, fotos, produtos, equipe, avaliações, vagas, FAQ |
| `src/layout.html` | moldura comum (cabeçalho, rodapé, barra fixa); as páginas (início, 5 serviços, contato) são montadas em `scripts/build.js` |
| `src/extra.css` | estilos das páginas novas (vem depois do tema) |
| `src/belive.css` | aparência |
| `src/app.js` | lógica (menu, filtros, ampliar fotos, “aberto agora”) |
| `scripts/build.js` | junta tudo em `dist/` (HTML completo, sitemap, robots, llms.txt, dados estruturados) |
| `scripts/fotos.py` | converte fotos novas para WebP em vários tamanhos |
| `vercel.json` | comando de build, cache e cabeçalhos de segurança |

O Vercel roda `node scripts/build.js` a cada deploy; não há dependências.

## Tarefas comuns

- **Mudar preço, serviço, vaga, texto:** edite `conteudo.js`.
- **Ligar/desligar vagas:** `vagas.ativo` true/false.
- **Link do Trinks:** `config.trinks`. Vazio = o botão “Agende online” abre o WhatsApp.
- **Nova foto:** coloque em `fotos-novas/`, rode `python3 scripts/fotos.py`, e inclua o nome em `galeria` (ou `produtos` com `'foto:nome'`).
- **Ver localmente:** `npm run preview` e abra http://localhost:8000 (servidor com URLs limpas, como no Vercel).
- **Domínio próprio:** troque `config.site` em `conteudo.js` (canonical, sitemap, Open Graph).

O build avisa no terminal sobre tudo que ainda está por preencher.

## Fotos da equipe

Cada pessoa em `conteudo.js` → `equipe` tem **um** campo de foto (`foto`):

- `foto: ''` (vazio) → aparece o fundo elegante com a inicial do nome.
- `foto: 'regi'` → aparece a foto, recortada para caber no arco.

Passo a passo para uma foto nova:
1. Crie a pasta `fotos-novas/` e coloque lá o arquivo, **com o nome da pessoa em minúsculas**: `regi.jpg` (ou .png/.webp).
2. Rode `python3 scripts/fotos.py` — gera `img/regi-480.webp`, `-800.webp`, `-1200.webp` e atualiza `img/manifest.json`.
3. Em `conteudo.js`, troque `foto: ''` por `foto: 'regi'`.

Formato: retrato na vertical, proporção **4:5** (ideal 1200 × 1500 px, mínimo 800 × 1000), rosto centralizado na metade de cima. O recorte automático é centralizado.

## Ontwerpconcepten (AI Web Design Studio)

`node scripts/build.js` bouwt standaard concept A (Luxury Editorial, gekozen). `THEME=base` bouwt de vorige site, `THEME=b` concept B (beide `noindex`); `OUT=dist-x` kiest de uitvoermap. Rapport, screenshots en werkwijze: `docs/studio/` en `.claude/STUDIO.md`. QA-scripts: `scripts/qa/`.

## Páginas e medição

`conteudo.js` → `paginas` define as 5 páginas de serviço (título, descrição, fotos, equipe, mensagem do WhatsApp); `faq.<slug>` traz as perguntas de cada uma e `faq.geral` as da página de contato. A página `/mechas` continua existindo (gerada de `precos` e `galeria`). A medição de cliques e visitas é o `src/medicao.js` (Google Ads + GA4, só depois do aceite do aviso de cookies), ligada em `config.medicao`. O vídeo do início só começa a carregar depois que a página abriu (melhor LCP). QA: `node scripts/qa/links.js dist` e `node scripts/qa/func.js dist`.
