# Prompt — Website Belivê (salão de beleza)

Copie tudo abaixo da linha e cole na ferramenta de IA (Claude, v0, Lovable, Bolt etc.).

---

## Papel
Você é um designer de UI/UX sênior e desenvolvedor front-end, especialista em sites de alta conversão para salões de beleza e negócios locais no Brasil.

## Objetivo
Criar o site do **Belivê – Espaço de Beleza** (Caucaia/CE). Metas, em ordem de prioridade:
1. Fazer a visitante **agendar** (Trinks) ou **chamar no WhatsApp** em menos de 3 toques.
2. Transmitir confiança: prova social, fotos reais, preços claros, localização.
3. Ser encontrado no Google (SEO local) e carregar rápido no celular (4G).

## Público
Mulheres de 20 a 55 anos de Caucaia e região, que acessam **90% pelo celular**, vindas do Instagram (@eb_espacobelive), Google Maps e indicação. Querem ver resultados, preço e horário rápido.

## Dados do negócio (usar exatamente)
- Nome: Belivê – Espaço de Beleza · Endereço: R. João Forte, 589 – Padre Romualdo, Caucaia – CE, 61602-275
- WhatsApp/telefone: (85) 99818-4831 (wa.me/5585998184831)
- Agendamento online: https://www.trinks.com/belive
- Horário: segunda a sábado, 9h às 19h
- Pagamento: PIX, cartão de crédito e débito, dinheiro, vale-presente
- Serviços: Cabelo (a partir de R$ 40), Manicure e pedicure (a partir de R$ 15), Sobrancelhas e cílios (a partir de R$ 15), Maquiagem (a partir de R$ 150, também a domicílio), Estética facial (a partir de R$ 70), massagem, spa dos pés

## Estilo visual
- Moderno, elegante e acolhedor; feminino sem ser infantil. Muito espaço em branco, tipografia grande, cantos arredondados.
- Paleta baseada no logo (`logo.png`): neutros quentes + um tom de destaque para botões. Contraste mínimo AA (4.5:1).
- Fonte de títulos com personalidade (serif elegante ou display) + sans-serif legível no corpo. Máx. 2 famílias.
- Fotos reais do salão e dos trabalhos (antes/depois), não banco de imagens. Microanimações sutis ao rolar (fade/slide); respeitar `prefers-reduced-motion`.

## Estrutura da página (uma página, nesta ordem)
1. **Faixa de aviso** (promoção/horário especial, some após a data).
2. **Header fixo** com logo, menu âncora e botão **"Agendar"** sempre visível.
3. **Hero**: título focado no benefício ("Realce sua beleza, do seu jeito"), subtítulo curto, 2 CTAs — **Agendar online** (principal) e **Falar no WhatsApp** (secundário) — e selo "⭐ nota no Google · X avaliações". Foto/vídeo curto de fundo, otimizado.
4. **Faixa de confiança**: horário de hoje ("Aberto agora até 19h"), formas de pagamento, localização.
5. **Serviços** em cards por categoria, com "a partir de R$" e botão que leva ao agendamento da categoria.
6. **Tabela de preços** em abas/acordeão, com busca e filtro por categoria.
7. **Pacotes e promoções** com validade e CTA.
8. **Galeria de trabalhos** (grid + antes/depois), integrada ao Instagram.
9. **Equipe**: foto, nome, especialidade, botão "Agendar com ela".
10. **Depoimentos** reais do Google (nome, estrelas, foto opcional).
11. **FAQ** (agendamento, ordem de chegada, pagamento, cancelamento) — também em HTML para SEO.
12. **Como chegar**: mapa embutido (carregamento sob demanda), endereço, botão "Abrir rota".
13. **Vagas / trabalhe conosco** (opcional).
14. **Rodapé**: contatos, Instagram, horário, link de privacidade (LGPD).

## Conversão (obrigatório)
- Botão flutuante de WhatsApp no celular + **barra fixa inferior** com "Agendar" e "WhatsApp".
- Cada serviço abre WhatsApp com **mensagem pré-preenchida** ("Olá! Quero agendar *Mechas softglow*").
- Um CTA principal por seção; texto de botão orientado à ação ("Quero agendar", não "Enviar").
- Gatilhos honestos: avaliações reais, vagas da semana, promoção com data final. Sem urgência falsa.
- Rastrear eventos: clique em WhatsApp, clique em Agendar, clique em Ligar, clique em Rota (Google Analytics 4 + Meta Pixel, preparados mas desligados até ter os IDs).

## Técnico
- **Mobile-first**, responsivo de 360px a 1440px; alvos de toque ≥ 44px; sem rolagem horizontal.
- HTML semântico, CSS moderno (variáveis, grid/flex), JavaScript leve e sem dependências pesadas.
- Performance: LCP < 2,5 s, CLS < 0,1; imagens WebP/AVIF com `srcset`, `loading="lazy"`, dimensões definidas; vídeo só sob demanda; fontes com `font-display: swap`.
- Acessibilidade WCAG 2.1 AA: foco visível, `alt` descritivo, labels, navegação por teclado, hierarquia de títulos.
- **SEO local**: `<title>` e meta description com "salão de beleza em Caucaia", JSON-LD `BeautySalon` (endereço, horário, telefone, avaliações, serviços), Open Graph, canonical, `sitemap.xml`, `robots.txt`, `llms.txt`. Conteúdo importante (serviços, preços, FAQ) deve estar em HTML, não só em JavaScript.
- Todo o conteúdo editável em **um único arquivo** (`conteudo.js`) para a dona atualizar preços, promoções e equipe sem mexer no código.
- Site estático, sem build, publicável em Vercel/Netlify/GitHub Pages.

## Tom de voz
Português do Brasil, caloroso, direto e confiante. Frases curtas. Sem jargão. Trate a cliente por "você".

## Entrega
Código completo e funcional, com comentários curtos, mais um checklist final: Lighthouse (Performance/Acessibilidade/SEO ≥ 90), teste em celular real e teste dos botões de WhatsApp e agendamento.
