# Belivê – Fase 2: plano (sitemap, wireframes, zoekwoorden, homepage-tekst, fotolijst)

Regels: niets verzonnen. Alles komt uit `conteudo.js`; wat ontbreekt staat als **[PREENCHER]**.

## 1. Sitemap (8 URL's, schoon, geen diepte > 2)

| URL | Pagina | Hoofdzoekwoord | Secundair |
|---|---|---|---|
| `/` | Início | salão de beleza em Caucaia | salão Padre Romualdo, Belivê Caucaia |
| `/cabelo` | Cabelo e mechas | mechas em Caucaia | corte e escova Caucaia, coloração, hidratação, botox capilar, progressiva |
| `/unhas` | Manicure e pedicure | manicure em Caucaia | alongamento de unhas Caucaia, esmaltação em gel, spa dos pés |
| `/sobrancelhas-e-cilios` | Sobrancelhas e cílios | design de sobrancelha em Caucaia | henna, brow lamination, lash lifting, nanoblading |
| `/maquiagem-e-noivas` | Maquiagem e noivas | maquiagem em Caucaia | maquiagem de noiva, penteado, maquiagem a domicílio |
| `/estetica-e-depilacao` | Estética, depilação e massagem | limpeza de pele em Caucaia | depilação Caucaia, hidragloss, massagem relaxante |
| `/sobre-e-contato` | Salão, equipe, como chegar, horário, FAQ | salão Padre Romualdo Caucaia | R. João Forte 589, estacionamento |
| `/privacidade` | Política de privacidade (LGPD) | – | – |

Fora do menu principal: **Produtos** (retirada no salão) vira seção curta na página de contato com link ao WhatsApp, **Vagas** vai para o rodapé (`/sobre-e-contato#vagas`). Redirect 301 de `belivewebsite.vercel.app` para `espacobelive.com.br` quando o domínio estiver ligado. Sitemap.xml e canonical por página.

Menu (5 itens): Cabelo · Unhas · Sobrancelhas e cílios · Maquiagem · Estética e depilação · Salão e contato. Botão fixo: **Agendar** (Trinks) + **WhatsApp**.

## 2. Wireframe por página (mobile primeiro)

### Início `/`
1. Cabeçalho: logo · menu · botão Agendar.
2. **Hero:** foto real do salão (círculo/arco) *acima da dobra* + H1 + 1 frase + 2 botões (Agendar / WhatsApp) + linha "Aberto agora · R. João Forte, 589".
3. **Faixa de confiança:** 4,6 no Google (22 avaliações) · aberto desde dez/2025 · estacionamento grátis · pagamento PIX/cartão.
4. **6 cartões de serviço** (foto, 1 frase, "a partir de", link para a página do serviço).
5. **Por que a Belivê** (3 pontos reais, ver texto).
6. **Trabalhos** (galeria de 8 fotos reais + link Instagram).
7. **Avaliações** (3 reais do Google).
8. **Equipe** (faixa horizontal, 12 pessoas).
9. **Como chegar** (mapa estático, horário, botões Rota/Waze).
10. **CTA final** + rodapé (NAP, Instagram, privacidade, vagas).

### Página de serviço (`/cabelo`, `/unhas`, …) – mesmo molde
1. H1 com "em Caucaia" + 2 frases + botão Agendar.
2. Foto de trabalho real (hero da página).
3. Lista dos serviços com preço e duração (da tabela existente).
4. Nota "a partir de" (texto atual).
5. 3–4 fotos de trabalho.
6. FAQ específica (3–5 perguntas, vindas das 24 atuais, sem preço duplicado: o preço vem da tabela).
7. Profissionais da área (ex.: Naty – hair colorist).
8. CTA Agendar + WhatsApp com mensagem pré-preenchida do serviço.

### `/sobre-e-contato`
Hero com foto do salão · história curta [PREENCHER pela Belivê] · equipe · endereço, mapa, horários (incl. feriados) · como pagar · FAQ geral (horário, estacionamento, atrasos, vale-presente, crianças) · produtos (retirada) · vagas.

## 3. Dados técnicos por página
- `<title>` ≤ 60 caracteres, descrição ≤ 155, 1 H1, canonical próprio, Open Graph com foto real, JSON-LD: `BeautySalon` (home e contato), `Service` + `BreadcrumbList` (serviços), `FAQPage` (só onde houver FAQ).
- **Remover** `aggregateRating` do schema (não permitido para LocalBusiness); a nota continua visível como texto com fonte.
- NAP idêntico em todo lugar e igual ao Google Bedrijfsprofiel: Espaço Belivê · R. João Forte, 589 – Padre Romualdo, Caucaia – CE, 61602-275 · (85) 99818-4831.
- Medição (grátis, LGPD): eventos `clique_whatsapp`, `clique_agendar`, `clique_rota` sem cookies e sem dados pessoais; texto da política de privacidade atualizado.

## 4. Texto da homepage (pt-BR)

**Title:** Salão de beleza em Caucaia – Padre Romualdo | Belivê
**Description:** Cabelo, mechas, unhas, sobrancelhas, maquiagem e depilação no Padre Romualdo, em Caucaia. Segunda a sábado, 9h às 19h. Agende online ou pelo WhatsApp.

**Hero**
- Kicker: Padre Romualdo · Caucaia, CE
- H1: Salão de beleza em Caucaia, com horário marcado e carinho de verdade
- Texto: Cabelo, unhas, sobrancelhas, maquiagem e depilação em um só lugar. Escolha o serviço, veja o valor e agende em poucos toques.
- Botões: **Agendar meu horário** · **Chamar no WhatsApp**
- Linha: Aberto agora · fecha às 19h · R. João Forte, 589

**Faixa de confiança** (todos os dados já estão no repositório)
- 4,6 no Google · 22 avaliações
- Aberto desde dezembro de 2025
- Estacionamento grátis para clientes
- PIX, cartões, dinheiro e vale-presente

**Serviços** – título: *O que você quer fazer hoje?*
- Cabelo e mechas – "Corte, escova, coloração, mechas, progressiva e tratamentos." a partir de R$ 40
- Manicure e pedicure – "Mão, pé, esmaltação em gel, alongamento e spa dos pés." a partir de R$ 15
- Sobrancelhas e cílios – "Design, henna, brow lamination, lash lifting e nanoblading." a partir de R$ 15
- Maquiagem e penteado – "Social, artística e de noiva. Também a domicílio." a partir de R$ 150
- Estética facial – "Limpeza de pele, hidragloss e spa facial." a partir de R$ 70
- Depilação e massagem – "Rosto e corpo, e massagem relaxante de 50 minutos." a partir de R$ 20

**Por que a Belivê** (só afirmações verificáveis)
1. *Preço claro antes de começar.* Tabela completa no site e avaliação antes do serviço, para você saber o valor antes.
2. *Uma equipe para tudo.* Cabelo, unhas, pele e maquiagem sob o mesmo teto, com 12 profissionais. [PREENCHER: confirmar o número atual]
3. *Fácil de chegar.* Estacionamento grátis, Waze e rota no Google Maps a um toque.

**Avaliações** – título: *Quem já veio fala por nós* (usar as 3 já publicadas do Google; manter autor e fonte).

**Trabalhos** – "Fotos de trabalhos feitos aqui na Belivê." + botão Instagram @eb_espacobelive.

**CTA final:** *Pronta para o seu horário?* Agende online ou fale com a gente pelo WhatsApp. · [Agendar] [WhatsApp]

## 5. Lista de fotos (você fotografa; sempre com autorização de quem aparece)

Geral: celular na horizontal e na vertical, lente limpa, formato original (não enviar por WhatsApp comprimido: use Drive/AirDrop), mínimo 2000 px no lado maior. Luz: janela ou luz do dia ao lado; **sem flash**; evite luz de cima misturada com LED colorido. Peça autorização por escrito (WhatsApp serve) de qualquer pessoa reconhecível.

| # | Foto | Uso | Enquadramento e luz |
|---|---|---|---|
| 1 | **Fachada** com o número 589 e a rua | Início, contato, Google | Da calçada, de dia, sem carros na frente, horizontal |
| 2 | **Recepção/entrada** com o logo | Hero alternativo, Sobre | Luz natural, linhas retas, vertical 4:5 |
| 3 | **Espelho redondo com anel de LED** | Hero (marca) | Espelho em foco, sem aparecer o celular; LED ligado, luz ambiente baixa |
| 4 | **Estações de cabelo** (cadeiras pretas + madeira) | Cabelo, Início | Altura do peito, ângulo 3/4, tudo arrumado |
| 5 | **Lavatórios** | Cabelo | Mesmo cuidado, sem produtos soltos |
| 6 | **Bancada de manicure** com esmaltes | Unhas | De cima e de lado, esmaltes em cores, luz de janela |
| 7 | **Sala de estética** (maca, vapor) | Estética | Sem cliente ou com autorização; luz suave |
| 8 | **Mimo / cafezinho** na bandeja com o logo | Início, Sobre | Mesa limpa, luz lateral |
| 9–14 | **Antes/depois de mechas e coloração** (6 clientes) | Cabelo, Início | Mesma posição e luz nos dois; costas e frente; cabelo seco; fundo liso e claro |
| 15–18 | **Unhas** – 4 trabalhos (gel, alongamento, francesinha, decoração) | Unhas | Mão apoiada em fundo claro, luz de janela, foco nas unhas |
| 19–21 | **Sobrancelha/cílios** antes/depois | Sobrancelhas | Rosto de frente, macro, luz frontal suave |
| 22–24 | **Maquiagem** (social, noiva) e **penteado** | Maquiagem | Rosto 3/4, luz de janela à frente, sem filtro |
| 25 | **Estética facial** em atendimento (ou só mãos e produtos) | Estética | Sem rosto reconhecível, a menos que haja autorização |
| 26 | **Equipe**: retrato de cada profissional (12) | Sobre | Mesmo fundo claro, mesma altura da câmera, meio corpo, luz de janela, uniforme ou camisa preta; **substitui as selfies** |
| 27 | **Equipe junta** na frente do espelho/logo | Sobre, Início | Todas visíveis, horizontal |
| 28 | **Pessoa recebendo clientes** na recepção (Mariana) | Início | Sorrindo, natural |

Prioridade: **#1, #3, #4, #26, #9–14** primeiro (maior efeito).

## 6. Pendências para você (o que não posso inventar)
- [PREENCHER] Confirmar o link correto do Trinks (hoje `https://www.trinks.com/belive`, não verificado).
- [PREENCHER] Preço da progressiva (hoje "Sob consulta").
- [PREENCHER] História curta do salão e diferenciais reais (para a página Sobre).
- [PREENCHER] Número atual de profissionais, e autorização para publicar nome/foto de cada uma.
- [PREENCHER] Domínio: ligar `espacobelive.com.br` ao projeto na Vercel (e DNS no Registro.br).
- Google Bedrijfsprofiel: confirmar nome, categoria, telefone, horários iguais ao site.
