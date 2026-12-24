# Belivê – Fase 4: controle e entrega (nada publicado)

Branch: `claude/gallant-hamilton-c8ltcv` · PR #9 (rascunho) · sem merge · produção (`main`) intacta.

> **Atualização 24/12:** a `main` andou (nome Espaço Belivê, bairro Itambé, domínio no ar via Cloudflare, medição Google Ads/GA4 com aviso de cookies, página /mechas, vídeo no início, loja desligada). Tudo isso foi integrado à branch. A medição da Vercel (fase 3) foi retirada: vale a da main. O vídeo agora carrega só depois do load (LCP mobile do início 10,4 s → 2,5 s; a `main` tem hoje o mesmo problema, Performance 75).

## Resultados dos testes (build local = o que o Vercel publica)
| Teste | Resultado |
|---|---|
| Lighthouse mobile (8 páginas testadas: início, 5 serviços, contato) | Performance 96–99, Acessibilidade 100, Boas práticas 100, SEO 100 |
| Lighthouse desktop (início) | 100 / 100 / 100 / 100 |
| LCP mobile (início / serviço / contato) | 2,2 s / 2,6 s / 2,7 s · CLS 0 · TBT 0–90 ms |
| Links internos, âncoras, imagens, srcset, H1 único, títulos únicos | 8 páginas ok (`scripts/qa/links.js`) |
| Rooktest mobile (63 verificações: abrir, erros de JS, menu, lightbox, busca, FAQ, mapa, JSON-LD, botões Trinks/WhatsApp, barra fixa) | tudo ok (`scripts/qa/func.js`) |
| Rolagem horizontal em 320, 360, 390, 820 e 1440 px, 8 páginas | nenhuma |
| Formulários | o site não tem formulário: contato só por WhatsApp e Trinks (menos dados pessoais, mais simples para a LGPD) |
| Medição de cliques | a da `main` (`medicao.js`, só após aceite do aviso) vale em todas as páginas |

Não testado: leitor de tela real, iPhone físico, e o domínio `espacobelive.com.br` (ainda não responde).

## Antes → depois
| | Antes (main) | Depois (branch) |
|---|---|---|
| Estrutura | 1 página longa (~20.000 px no celular) | 8 páginas: início, 5 serviços, contato, privacidade |
| Palavras-chave | só no texto e nas FAQ | uma página por serviço + Caucaia (title, description, H1, canonical, schema próprios) |
| HTML do início | 120 KB | 42 KB |
| Foto no topo (celular) | só texto; foto abaixo da dobra | foto real do salão com o logo, acima do texto |
| Confiança | espalhada | faixa com 4 dados reais + 3 avaliações + "Por que a Belivê" |
| Caminho para agendar | botão no topo e barra fixa | igual + botão em cada página, WhatsApp com mensagem do serviço |
| Produtos (79 itens) | no meio da página | só na página de contato |
| Vagas | no meio da página | contato e rodapé |
| FAQ | 24 perguntas repetidas com preços | 12 gerais + 2–5 por serviço, sem preços duplicados |
| Schema | BeautySalon (com nota própria) + FAQ | BeautySalon, Service, BreadcrumbList, FAQ por página; nota própria removida |
| Medição | nenhuma | cliques em WhatsApp / Agendar / Rota / Instagram, sem cookies |
| Privacidade | sem estatísticas | texto atualizado (23/12/2026) |
| Lighthouse mobile | 94 / 100 / 100 / 100 | 96–99 / 100 / 100 / 100 |

## O que VOCÊ precisa fazer
**Antes de publicar**
1. Conferir a preview e dar o ok para o merge (eu não faço merge sem sua autorização).
2. Confirmar que `https://www.trinks.com/belive` é o link certo.
3. Depois do merge: no Search Console, enviar o novo `sitemap.xml` e pedir indexação das 5 páginas de serviço (`/cabelo`, `/unhas`, `/sobrancelhas-e-cilios`, `/maquiagem-e-noivas`, `/estetica-e-depilacao`).

**Google Bedrijfsprofiel (Google Meu Negócio)**
- Nome, endereço (R. João Forte, 589 – Padre Romualdo, Caucaia – CE, 61602-275), telefone (85) 99818-4831 e horários **exatamente iguais** ao site (inclusive feriados).
- Site: `https://espacobelive.com.br`; link de agendamento: Trinks; categoria principal "Salão de beleza".
- Subir fotos reais (lista abaixo), responder todas as avaliações, pedir avaliação às clientes (o site já tem o botão "Avaliar a Belivê").
- Serviços no perfil: copiar os nomes da tabela do site.

**Search Console**
- Adicionar a propriedade do domínio `espacobelive.com.br` (verificação por DNS), enviar `https://espacobelive.com.br/sitemap.xml` e pedir indexação da página inicial e das 5 páginas de serviço.

**Fotos (prioridade conforme `fase2-plano.md`, seção 5)**
- #1 fachada com o número 589 · #3 espelho com anel de LED · #4 estações de cabelo · #26 retratos da equipe com o mesmo fundo (substituem as selfies; a Regi tem foto diferente das demais) · #9–14 antes/depois de mechas.
- Autorização por escrito (WhatsApp serve) de qualquer pessoa reconhecível.
- Fotos de produtos: as atuais têm ~150 px; 56 dos 79 produtos não têm foto.

**Textos que só você sabe**
- História curta do salão e 2–3 diferenciais reais (página "Salão e contato").
- Preço da progressiva (hoje "Sob consulta").
- Número atual de profissionais e quem aceita aparecer com nome e foto.
