/* =====================================================================
   CONTEÚDO DO SITE BELIVÊ
   Edite este arquivo para mudar textos, preços, equipe, fotos, pacotes,
   promoções e depoimentos. Não é preciso mexer no index.html nem no app.js.
   ===================================================================== */

window.BELIVE = {

  /* ---------- Configurações gerais ---------- */
  config: {
    whatsapp: '5585998184831',                       // DDI + DDD + número, só dígitos
    trinks: 'https://www.trinks.com/belive',         // página de agendamento online
    instagram: 'https://www.instagram.com/eb_espacobelive/',
    instagramUser: '@eb_espacobelive',
    maps: 'https://www.google.com/maps/search/?api=1&query=Espa%C3%A7o+Beliv%C3%AA+Caucaia&query_place_id=ChIJqff157K1wAcRhChKLC249Gg',
    mapsEmbed: 'https://maps.google.com/maps?q=Espa%C3%A7o%20Beliv%C3%AA%2C%20R.%20Jo%C3%A3o%20Forte%20589%2C%20Caucaia%20-%20CE&z=16&hl=pt-BR&output=embed',
    telefone: '(85) 99818-4831',
    endereco: 'R. João Forte, 589 – Padre Romualdo (Itambé)',
    cidade: 'Caucaia – CE, 61602-275',
    horario: 'Segunda a sábado, das 9h às 19h',
    pagamento: 'PIX, cartões de crédito e débito, dinheiro e vale-presente',

    /* Horário de funcionamento (0 = domingo … 6 = sábado): [abre, fecha] em horas */
    horarios: { 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 19] },
    /* Datas especiais: [abre, fecha] ou null = fechado */
    excecoes: { '2026-12-20': [9, 16], '2026-12-25': null, '2026-12-27': [9, 16], '2027-01-01': null },

    /* Rastreamento: preencha quando tiver os códigos. Vazio = desligado. */
    googleAnalytics: '',   // ex.: 'G-XXXXXXXXXX'
    metaPixel: ''          // ex.: '123456789012345'
  },

  /* ---------- Faixa de aviso no topo (some sozinha após a data final) ---------- */
  aviso: {
    texto: 'Belivê faz 1 ano! Venha comemorar com a gente nos dias 21 e 22 de dezembro.',
    link: '#promocoes',
    ate: '2026-12-22'
  },

  /* ---------- Faixa animada abaixo do início (nomes de serviços da tabela) ---------- */
  fita: ['Mechas softglow', 'Botox capilar', 'Esmaltação em gel', 'Brow lamination', 'Lash lifting', 'Maquiagem social', 'Nanoblading', 'Limpeza de pele', 'Spa dos pés', 'Coloração global', 'Penteado', 'Massagem relaxante'],

  /* ---------- Serviços (cartões) ---------- */
  servicos: [
    { nome: 'Cabelo', desde: 'a partir de R$ 40', texto: 'Corte, escova, coloração, mechas, tonalização e tratamentos como botox, nutrição, reconstrução e acidificação.', tab: 'Cabelo', cursor: 'tesoura', foto: 'trab-cabelo', icone: 'tesoura' },
    { nome: 'Manicure e pedicure', desde: 'a partir de R$ 15', texto: 'Mão, pé, esmaltação em gel, alongamento, blindagem, spa dos pés e plástica podal.', tab: 'Mãos e pés', cursor: 'batom', foto: 'trab-unhas', icone: 'esmalte' },
    { nome: 'Sobrancelhas e cílios', desde: 'a partir de R$ 15', texto: 'Design, henna, brow lamination, lash lifting, nano fios e nanoblading.', tab: 'Sobrancelha & cílios', foto: 'trab-sobrancelha', icone: 'olho' },
    { nome: 'Maquiagem', desde: 'a partir de R$ 150', texto: 'Maquiagem social, artística e de noiva, com ou sem cílios. Também atendemos a domicílio.', tab: 'Maquiagem', cursor: 'pincel', foto: 'trab-make', icone: 'pincel' },
    { nome: 'Estética facial', desde: 'a partir de R$ 70', texto: 'Limpeza de pele, limpeza profunda, hidragloss e spa facial.', tab: 'Estética facial', foto: 'salao', icone: 'brilho' },
    { nome: 'Depilação e massagem', desde: 'a partir de R$ 20', texto: 'Depilação de rosto e corpo e massagem relaxante de 50 minutos.', tab: 'Depilação', foto: 'lavatorios', icone: 'folha' }
  ],

  /* ---------- Tabela de preços (A = "a partir de") ---------- */
  /* Formato: ['Serviço', 'Preço', 'Duração (opcional)'] – 'A R$' = a partir de */
  precos: {
    'Cabelo': [
      ['Corte + lavagem','R$ 80'],['Corte + finalização','R$ 150'],['Escova','A R$ 50'],['Escova orgânica','A R$ 250','3h'],['Chapinha / waves','A R$ 50','1h'],
      ['Lavagem especial','R$ 40'],['Lavagem terapêutica','R$ 60'],['Hidratação','A R$ 80'],['Nutrição','A R$ 70'],['Nutri infusion extreme / intense','R$ 150'],
      ['Reconstrução','A R$ 150'],['Botox capilar','A R$ 150','3h'],['Terapia com algas','A R$ 160'],['Acidificação','A R$ 100'],['Dark oil Sebastian','A R$ 120'],
      ['Coloração base','R$ 60','2h'],['Coloração raiz','R$ 160'],['Retoque de raiz','A R$ 120'],['Coloração global','A R$ 320','3h'],['Cobertura de base','A R$ 200','2h'],
      ['Color shine','R$ 150'],['Tonalização Glow colour','A R$ 150'],['Mechas brunette glow','A R$ 450'],['Mechas softglow','A R$ 600','5h'],['Mechas blond protect','A R$ 700','5h'],
      ['Decapagem com acidificação','A R$ 350','3h'],['Teste de mechas','R$ 20'],['Nagô','R$ 250','2h'],['Tererê','R$ 60'],['Penteado','R$ 120','2h'],['Tratamento Kids','R$ 60']
    ],
    'Mãos e pés': [
      ['Mão','R$ 35'],['Pé','R$ 35'],['Pé e mão','R$ 60'],['Esmaltação simples','R$ 25'],['Esmaltação em gel','R$ 80'],['Esmaltação infantil','R$ 20'],
      ['Francesinha','R$ 15'],['Decoração','A R$ 30'],['Banho de gel','R$ 100'],['Blindagem','R$ 80'],['Alongamento acrílico / gel / polygel','A R$ 120','3h15'],
      ['Manutenção','R$ 100'],['Postiça realista','A R$ 80'],['Remoção de alongamento','A R$ 30'],['Remoção de esmaltação em gel','R$ 20'],
      ['Clareamento de unhas','R$ 55'],['Spa dos pés','R$ 100'],['Escalda pés','R$ 100'],['Plástica podal','A R$ 100']
    ],
    'Sobrancelha & cílios': [
      ['Design simples','R$ 35'],['Design personalizado','R$ 50'],['Aplicação de henna','R$ 15'],['Aplicação de tintura','R$ 15'],['Descoloração de sobrancelha','R$ 20'],
      ['Nutrição Master','R$ 50'],['Brow lamination','R$ 120'],['Brow repair','R$ 130'],['Lash lifting','R$ 130'],['Nano fios','R$ 420','2h'],['Nanoblading','R$ 600','2h']
    ],
    'Maquiagem': [
      ['Maquiagem social sem cílios','R$ 150'],['Maquiagem social com cílios','R$ 170'],['Maquiagem artística','A R$ 150'],['Maquiagem noiva civil + cílios','R$ 400'],
      ['Maquiagem a domicílio sem cílios','R$ 150'],['Maquiagem a domicílio com cílios','R$ 170'],['Penteado a domicílio','R$ 120'],['Babyliss a domicílio','A R$ 30']
    ],
    'Estética facial': [
      ['Spa facial','R$ 70'],['SPA facial natural','R$ 99'],['Hidragloss','R$ 99'],['Limpeza de pele','R$ 180'],['Limpeza de pele profunda','R$ 210']
    ],
    'Depilação': [
      ['Buço','R$ 20'],['Nariz','R$ 20'],['Axilas','R$ 20'],['Barriga','R$ 20'],['Seio','R$ 20'],['Braços','R$ 35'],['Meia perna','R$ 30'],['Perna inteira','R$ 65'],
      ['Virilha completa','R$ 55'],['Rosto terço','R$ 35'],['Rosto completo','R$ 60'],['Epilação facial','R$ 45'],['Clareamento de áreas','R$ 50']
    ],
    'Massagem': [['Massagem relaxante','R$ 180','50 min']]
  },

  /* ---------- Promoções (com data final opcional: some sozinha depois) ----------
     de = data de início (opcional): até lá o site mostra "Começa em"; depois, "Termina em" (só nos últimos 7 dias) */
  promocoes: [
    { titulo: 'Aniversário de 1 ano', quando: '21 e 22 de dezembro', texto: 'Dois dias de comemoração com muita alegria. Aproveite para ficar linda para as festas: cabelo, mechas, escova, unhas, sobrancelhas e maquiagem.', de: '2026-12-21', ate: '2026-12-22', destaque: true },
    { titulo: 'Horário especial de fim de ano', quando: 'Dezembro', texto: 'Segunda a sábado das 9h às 19h e domingos das 9h às 16h. Fechado nos dias 25/12 e 01/01.', ate: '2027-01-01' }
  ],

  /* ---------- Pacotes ---------- */
  /* Coloque aqui só pacotes oficiais. Lista vazia = a parte de pacotes não aparece no site.
     Exemplo: { nome: 'Mãos e pés', itens: ['Mão', 'Pé'], preco: 'R$ 60', nota: 'Manicure e pedicure no mesmo horário.' } */
  pacotes: [],

  /* ---------- Antes e depois (fotos em img/) ---------- */
  antesDepois: { antes: 'unhas-antes', depois: 'unhas-depois', legenda: 'Esmaltação – antes e depois' },

  /* ---------- Vídeo da vaga (pasta video/) ---------- */
  videoVaga: { video: 'video/vaga-manicure.mp4', capa: 'video/vaga-manicure.jpg' },


  /* ---------- LOJA (produtos para revenda, preços do Trinks) ----------
     Formato: [nome, marca, categoria, preço, tipo, opções]
     tipo = desenho do produto: 'frasco', 'pote', 'oleo', 'tubo', 'spray', 'kit'
     opções = lista de variações (aroma/linha) – opcional
     Para usar foto real: troque o tipo por 'foto:nome-do-arquivo' (em img/) */
  lojaConfig: {
    soComFoto: true,   // true = mostra só produtos com foto; false = mostra todos
    entrega: '',   // ainda não fazemos entregas: só retirada no salão
    retirada: 'Retirada grátis no salão',
    pagamento: ['PIX', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro']
  },
  /* Loja ligada/desligada. false = esconde a loja, a sacola, os links "Loja" e as perguntas sobre a loja.
     Depois de mudar, rode: node scripts/prerender.js */
  lojaAtiva: false,

  /* Produtos temporariamente fora da loja (continuam na lista abaixo; apague o nome daqui para reativar) */
  produtosInativos: ['Dream Shield', 'Umectante CMC'],

  produtos: [
    ['Shampoo Oil Reflections 250 ml', 'Wella', 'Shampoo', 102.99, 'foto:prod-0'],
    ['Shampoo Fusion Premium 250 ml', 'Wella', 'Shampoo', 102.99, 'foto:prod-1'],
    ['Shampoo Blondor Plex', 'Wella', 'Shampoo', 118, 'foto:prod-2'],
    ['Shampoo Dark Oil Silky Shine', 'Sebastian', 'Shampoo', 186, 'foto:prod-3'],
    ['Shampoo Sebastian', 'Sebastian', 'Shampoo', 155, 'frasco'],
    ['Shampoo Control Repair', 'London', 'Shampoo', 100, 'frasco'],
    ['Shampoo Linha CMC', 'London', 'Shampoo', 100, 'foto:prod-6'],
    ['Shampoo Linha Fiber', 'London', 'Shampoo', 100, 'frasco'],
    ['Shampoo Algas', 'M Karrari', 'Shampoo', 102, 'frasco'],
    ['Shampoo MK Herbs 250 ml', 'M Karrari', 'Shampoo', 95, 'frasco'],
    ['Shampoo Aloe Vera', 'WU', 'Shampoo', 98, 'frasco'],
    ['Shampoo Bio Carbon', 'WU', 'Shampoo', 57, 'foto:prod-11'],
    ['Shampoo Hidroline', 'WU', 'Shampoo', 73.5, 'frasco'],
    ['Shampoo Tutano', 'WU', 'Shampoo', 51, 'foto:prod-13'],
    ['Shampoo Vinho', 'WU', 'Shampoo', 51, 'foto:prod-14'],
    ['Shampoo Frutas e Ervas', 'WU', 'Shampoo', 42, 'frasco', ['Maçã', 'Cocktel', 'Alho', 'Pós-química', 'Argan', 'Mandioca', 'Banana e Mel']],

    ['Condicionador Oil Reflections 200 ml', 'Wella', 'Condicionador', 148, 'foto:prod-16'],
    ['Condicionador Fusion Premium 200 ml', 'Wella', 'Condicionador', 148, 'foto:prod-17'],
    ['Condicionador Blondor Plex 200 ml', 'Wella', 'Condicionador', 136, 'foto:prod-18'],
    ['Condicionador Dark Oil Smooth & Shine', 'Sebastian', 'Condicionador', 160, 'foto:prod-19'],
    ['Condicionador Control Repair', 'London', 'Condicionador', 100, 'frasco'],
    ['Condicionador Linha CMC', 'London', 'Condicionador', 100, 'frasco'],
    ['Condicionador Linha Fiber', 'London', 'Condicionador', 100, 'frasco'],
    ['Condicionador Algas 300 ml', 'M Karrari', 'Condicionador', 104, 'frasco'],
    ['Condicionador Bio Carbon', 'WU', 'Condicionador', 57, 'frasco'],
    ['Condicionador Hidroline', 'WU', 'Condicionador', 73.5, 'frasco'],
    ['Condicionador Tutano', 'WU', 'Condicionador', 51, 'frasco'],
    ['Condicionador Vinho', 'WU', 'Condicionador', 51, 'frasco'],
    ['Condicionador Frutas e Ervas', 'WU', 'Condicionador', 42, 'foto:prod-28', ['Maçã', 'Cocktel', 'Alho', 'Pós-química', 'Argan', 'Mandioca', 'Banana e Mel']],

    ['Máscara Oil Reflections 150 ml', 'Wella', 'Máscara', 165, 'foto:prod-29'],
    ['Máscara Fusion Premium 150 ml', 'Wella', 'Máscara', 165, 'foto:prod-30'],
    ['Máscara Blond', 'Wella', 'Máscara', 165, 'foto:prod-31'],
    ['Máscara Dark Oil', 'Sebastian', 'Máscara', 205, 'foto:prod-32'],
    ['Máscara Sebastian', 'Sebastian', 'Máscara', 195, 'pote'],
    ['Máscara Control Repair', 'London', 'Máscara', 110, 'foto:prod-34'],
    ['Máscara Linha CMC', 'London', 'Máscara', 110, 'pote'],
    ['Máscara Linha Fiber', 'London', 'Máscara', 110, 'pote'],
    ['Máscara Algas', 'M Karrari', 'Máscara', 140, 'pote'],
    ['Máscara Algas + Óleos Vegetais 250 g', 'M Karrari', 'Máscara', 148.5, 'pote'],
    ['Máscara Hidroline', 'WU', 'Máscara', 82.5, 'pote'],
    ['Máscara Bio Carbon', 'WU', 'Máscara', 55, 'foto:prod-40'],
    ['Máscara Tutano', 'WU', 'Máscara', 57, 'foto:prod-41'],
    ['Máscara Vinho', 'WU', 'Máscara', 57, 'foto:prod-42'],
    ['Máscara Frutas e Ervas', 'WU', 'Máscara', 65, 'pote', ['Maçã', 'Cocktel', 'Pós-química', 'Argan', 'Mandioca', 'Banana e Mel']],
    ['Máscara de Tratamento', 'WU', 'Máscara', 67, 'pote', ['Inamite', 'Carga de Queratina', 'Desmaio Capilar', 'Biocarbon']],

    ['Óleo Wella Luxe Oil Ultimate 30 ml', 'Wella', 'Óleos e tratamentos', 147.99, 'oleo'],
    ['Óleo Oil Reflections 30 ml', 'Wella', 'Óleos e tratamentos', 103.82, 'foto:prod-46'],
    ['Óleo Oil Reflections Light 30 ml', 'Wella', 'Óleos e tratamentos', 103.82, 'oleo'],
    ['Dark Oil 30 ml', 'Sebastian', 'Óleos e tratamentos', 110, 'foto:prod-48'],
    ['Óleo Sebastian', 'Sebastian', 'Óleos e tratamentos', 90, 'oleo'],
    ['Oil London 90 ml', 'London', 'Óleos e tratamentos', 140, 'oleo'],
    ['Dream Shield', 'London', 'Óleos e tratamentos', 133, 'foto:prod-dream-shield'],
    ['Umectante CMC', 'London', 'Óleos e tratamentos', 181, 'foto:prod-umectante-cmc'],
    ['Sérum Reconstrutor', 'London', 'Óleos e tratamentos', 170, 'oleo'],
    ['Blend de Óleos Hydrater 60 ml', 'M Karrari', 'Óleos e tratamentos', 164, 'oleo'],
    ['Bifásico', 'WU', 'Óleos e tratamentos', 68, 'spray'],
    ['Instant Dose', 'Truss', 'Óleos e tratamentos', 60, 'tubo'],
    ['Blond Revolution', 'Truss', 'Óleos e tratamentos', 40, 'tubo'],

    ['Elixir Keep Color', 'London', 'Finalizadores', 135, 'oleo'],
    ['Fiber Multifuncional', 'London', 'Finalizadores', 90, 'spray'],
    ['Shape Definer', 'London', 'Finalizadores', 103, 'spray'],
    ['Pasta Modeladora', 'London', 'Finalizadores', 103, 'pote'],
    ['Leave-in Algas 250 ml', 'M Karrari', 'Finalizadores', 135, 'frasco'],
    ['Leave-in Solution Antifrizz 260 ml', 'M Karrari', 'Finalizadores', 138.5, 'frasco'],
    ['Leave-in Hidroline', 'WU', 'Finalizadores', 73.5, 'frasco'],
    ['Max Cachos – definidor de cachos', 'WU', 'Finalizadores', 57, 'frasco'],
    ['Max Liso', 'WU', 'Finalizadores', 195, 'frasco'],
    ['Farda – spray', 'WU', 'Finalizadores', 85, 'spray'],
    ['Perfume para cabelo', 'WU', 'Finalizadores', 60, 'spray'],
    ['Reparador de pontas', 'WU', 'Finalizadores', 51, 'oleo'],

    ['Shampoo infantil', 'WU', 'Infantil', 58, 'frasco'],
    ['Condicionador infantil', 'WU', 'Infantil', 58, 'frasco'],
    ['Leave-in infantil', 'WU', 'Infantil', 58, 'frasco'],
    ['Máscara infantil', 'WU', 'Infantil', 75, 'pote'],

    ['Kit Max Cachos', 'WU', 'Kits', 179, 'kit'],

    ['BB Cream', 'WU', 'Corpo e outros', 63, 'tubo'],
    ['Body Splash', 'WU', 'Corpo e outros', 89, 'spray'],
    ['Esfoliante', 'WU', 'Corpo e outros', 53, 'pote'],
    ['Banho de Lua', 'WU', 'Corpo e outros', 55, 'pote']
  ],

  /* ---------- Equipe (foto: nome do arquivo em img/, ou vazio) ---------- */
  equipe: [
    { nome: 'Regi', funcao: 'Cabelo', foto: '' },
    { nome: 'Naty', funcao: 'Hair colorist', foto: 'naty', insta: 'naty_brota' },
    { nome: 'Mikael', funcao: 'Cabelo e beleza', foto: 'mikael', insta: '_mikaelmedeirosbeauty' },
    { nome: 'John', funcao: 'Cabelo', foto: 'john' },
    { nome: 'Ariadina', funcao: 'Maquiagem', foto: 'ariadina', insta: 'ariadinamakeup__' },
    { nome: 'Deborah', funcao: 'Estética, sobrancelhas e cílios', foto: 'deborah' },
    { nome: 'Daniele', funcao: 'Manicure', foto: 'daniele' },
    { nome: 'Thais', funcao: 'Manicure', foto: 'thais' },
    { nome: 'Dora', funcao: 'Manicure', foto: 'dora' },
    { nome: 'Lidia', funcao: 'Manicure', foto: 'lidia' },
    { nome: 'Mariana', funcao: 'Recepção', foto: '' }
  ],

  /* ---------- Galeria (grupo: 'trabalhos' ou 'espaco') ---------- */
  galeria: [
    { foto: 'trab-cabelo', legenda: 'Mechas', grupo: 'trabalhos', alt: 'Cabelo loiro iluminado com ondas' },
    { foto: 'trab-make', legenda: 'Maquiagem social', grupo: 'trabalhos', alt: 'Maquiagem com olho esfumado' },
    { foto: 'trab-penteado', legenda: 'Penteado', grupo: 'trabalhos', alt: 'Penteado preso com mechas soltas' },
    { foto: 'trab-unhas', legenda: 'Unhas – antes e depois', grupo: 'trabalhos', alt: 'Unhas antes e depois da esmaltação' },
    { foto: 'trab-sobrancelha', legenda: 'Brow & lash lift', grupo: 'trabalhos', alt: 'Sobrancelhas e cílios após brow e lash lift' },
    { foto: 'salao-logo', legenda: 'Nosso salão', grupo: 'espaco', alt: 'Parede com o logo Belivê iluminado' },
    { foto: 'cadeiras', legenda: 'Área de cabelo', grupo: 'espaco', alt: 'Cadeiras de corte' },
    { foto: 'lavatorios', legenda: 'Lavatórios', grupo: 'espaco', alt: 'Lavatórios e produtos profissionais' },
    { foto: 'unhas', legenda: 'Espaço de unhas', grupo: 'espaco', alt: 'Mesa de manicure com esmaltes' },
    { foto: 'salao', legenda: 'Ambiente', grupo: 'espaco', alt: 'Vista do salão com espelhos' },
    { foto: 'cafe', legenda: 'Um mimo para você', grupo: 'espaco', alt: 'Bebidas servidas às clientes' }
  ],

  /* ---------- Depoimentos (avaliações reais do Google e do Trinks) ---------- */
  depoimentos: [
    { texto: 'Salão lindo, profissionais incríveis, super acolhedor e serviço de excelência!', autor: 'Cliente', fonte: 'Google' },
    { texto: 'O melhor ambiente da cidade, atenção do começo ao fim. Recomendo de olhos fechados.', autor: 'Carlos W.', fonte: 'Google' },
    { texto: 'Fui muito bem acolhida, não tenho do que reclamar, irei voltar com certeza.', autor: 'Ary T.', fonte: 'Google' },
    { texto: 'Receptividade, educação, cordialidade, excelência e atenção.', autor: 'Maiara', fonte: 'Trinks' },
    { texto: 'O serviço oferecido é impecável, profissionais muito capacitados, uma experiência incrível!', autor: 'Monica S.', fonte: 'Google' }
  ],
  nota: { valor: '4,6', total: 22, fonte: 'Google' },

  /* ---------- Perguntas frequentes: edite, acrescente ou apague à vontade ---------- */
  faq: [
    { p: "Preciso agendar ou posso ir sem hora marcada?", r: "Atendemos com hora marcada e também por ordem de chegada. Para serviços mais longos, como mechas, coloração, alongamento de unhas e nanoblading, recomendamos agendar para garantir o seu horário." },
    { p: "Como faço para agendar?", r: "Pelo agendamento online aqui no site (Trinks), escolhendo o serviço, a profissional e o horário, ou pelo WhatsApp (85) 99818-4831." },
    { p: "Qual é o horário de funcionamento?", r: "De segunda a sábado, das 9h às 19h." },
    { p: "Quanto tempo dura cada serviço?", r: "Depende do serviço e do cabelo. Alguns exemplos: mechas cerca de 5 horas, coloração global cerca de 3 horas, alongamento de unhas cerca de 3h15, penteado cerca de 2 horas, nanoblading cerca de 2 horas e massagem relaxante 50 minutos. Na hora de agendar, informamos o tempo previsto." },
    { p: "Por que alguns preços são \"a partir de\"?", r: "O valor final depende do comprimento e do volume do cabelo, da quantidade de produto e do resultado desejado. Fazemos uma avaliação antes de começar e informamos o valor antes do serviço." },
    { p: "Onde fazer mechas em Caucaia?", r: "Na Belivê, no Padre Romualdo (R. João Forte, 589). Fazemos mechas brunette glow (a partir de R$ 450), softglow (a partir de R$ 600) e blond protect (a partir de R$ 700), além de tonalização e tratamentos para cabelo com mechas. O teste de mechas custa R$ 20." },
    { p: "Onde fica a Belivê?", r: "Na R. João Forte, 589, no bairro Padre Romualdo (Itambé), em Caucaia (CE), CEP 61602-275. Temos estacionamento grátis para clientes." },
    { p: "Vocês fazem teste de mechas?", r: "Sim. O teste de mechas custa R$ 20 e mostra como o seu cabelo reage antes do procedimento completo." },
    { p: "Quais formas de pagamento vocês aceitam?", r: "PIX, cartões de crédito e débito, dinheiro e vale-presente." },
    { p: "Tem estacionamento?", r: "Sim, estacionamento grátis para clientes. Estamos na R. João Forte, 589 – Padre Romualdo, Caucaia." },
    { p: "Vocês atendem crianças?", r: "Sim. Temos esmaltação infantil e tratamento capilar kids." },
    { p: "Vocês atendem a domicílio?", r: "Sim, para maquiagem social, penteado e babyliss. Consulte a disponibilidade pelo WhatsApp." },
    { p: "Fazem maquiagem e penteado para noivas e eventos?", r: "Sim. Fazemos maquiagem de noiva, maquiagem social com ou sem cílios, maquiagem artística e penteados. Para casamentos e formaturas, agende com antecedência." },
    { p: "Quais produtos vocês usam?", r: "Trabalhamos com marcas profissionais como Wella, Sebastian, London, Truss e WU." },
    { p: "E se eu me atrasar ou precisar cancelar?", r: "Avise o quanto antes pelo WhatsApp, assim podemos remarcar e liberar o horário para outra cliente." },
    { loja: true, p: "Vocês entregam os produtos da loja?", r: "Por enquanto, não. Os produtos da loja são retirados aqui no salão, de segunda a sábado, das 9h às 19h. Monte sua sacola no site, finalize pelo WhatsApp e retire quando quiser." },
    { p: "Vocês têm vale-presente?", r: "Sim! O vale-presente é uma ótima opção para aniversários e datas especiais. Peça pelo WhatsApp." }
  ]
};
