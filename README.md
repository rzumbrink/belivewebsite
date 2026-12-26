# Belivê – website

Site de uma página (mobile primeiro) do Espaço Belivê, Caucaia/CE. Hospedagem: Vercel.

## Como funciona

| Arquivo | Função |
|---|---|
| `conteudo.js` | **Todo o conteúdo**: dados do salão, serviços, preços, fotos, produtos, equipe, avaliações, vagas, FAQ |
| `src/vagas.html` | página /vagas (texto em `conteudo.js` → `vagas`) |
| `src/index.html` | estrutura da página (com espaços `{{...}}` preenchidos pelo build) |
| `src/servico.html` | modelo das páginas de serviço (`paginas` em `conteudo.js`) |
| `src/belive.css` | aparência (vai dentro da própria página, sem arquivo separado) |
| `src/app.js` | lógica (menu, filtros, ampliar fotos, “aberto agora”) |
| `scripts/build.js` | junta tudo em `dist/` (HTML completo, sitemap, robots, llms.txt, dados estruturados) |
| `scripts/fotos.py` | converte fotos novas para WebP em vários tamanhos |
| `vercel.json` | comando de build, cache e cabeçalhos de segurança |

O Vercel roda `node scripts/build.js` a cada deploy; não há dependências.

## Tarefas comuns

- **Mudar preço, serviço, vaga, texto:** edite `conteudo.js`.
- **Ligar/desligar vagas:** `vagas.ativo` true/false (página /vagas, faixa e link no menu).
- **Link do Trinks:** `config.trinks`. Vazio = o botão “Agende online” abre o WhatsApp.
- **Nova foto:** coloque em `fotos-novas/`, rode `python3 scripts/fotos.py`, e inclua o nome em `galeria` (ou `produtos` com `'foto:nome'`).
- **Ver localmente:** `npm run preview` e abra http://localhost:8000.
- **Domínio próprio:** troque `config.site` em `conteudo.js` (canonical, sitemap, Open Graph).

O build avisa no terminal sobre tudo que ainda está por preencher, datas vencidas e preços diferentes do Trinks (`dados/README.md`).

Imagens, vídeo, fontes e `app.js` saem em `dist/` com a versão no nome. Só os arquivos usados por alguma página são publicados.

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
