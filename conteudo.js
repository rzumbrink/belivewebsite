/* =====================================================================
   CONTEÚDO DO SITE BELIVÊ
   Tudo o que aparece no site vem deste arquivo: textos, serviços, preços,
   produtos, equipe, fotos, avaliações e vagas. O layout (index.html, belive.css)
   e a lógica (app.js) não precisam ser editados para mudar o conteúdo.

   Depois de editar, rode:  node scripts/build.js   (o Vercel faz isso sozinho no deploy)
   O build avisa no terminal sobre qualquer item ainda por preencher (PREENCHER).
   ===================================================================== */

window.BELIVE = {

  /* ---------- Dados gerais ---------- */
  config: {
    site: 'https://espacobelive.com.br',               // domínio próprio (sem barra no final)
    nome: 'Espaço Belivê',
    razaoSocial: 'Espaço Belivê',
    cnpj: '53.852.169/0001-36',
    whatsapp: '5585998184831',                       // DDI + DDD + número, só dígitos
    telefone: '(85) 99818-4831',
    instagram: 'https://www.instagram.com/eb_espacobelive/',
    instagramUser: '@eb_espacobelive',

    /* Agendamento online (Trinks). PREENCHER: cole aqui o link da Belivê no Trinks.
       Enquanto estiver vazio, o botão "Agende online" abre o WhatsApp com uma mensagem de agendamento. */
    trinks: 'https://www.trinks.com/belive',

    /* Medição de conversões do Google Ads. Vazio = desligada (sem aviso de cookies, nada muda no site).
       googleAds: ID 'AW-…'; whatsapp e agendamento: rótulos das ações de conversão. */
    medicao: { googleAds: 'AW-17813062377', whatsapp: '8abZCJ6VutMdEOmF961C', agendamento: '5sn1CKGVutMdEOmF961C', analytics: 'G-7J92W9STJN' },

    endereco: 'R. João Forte, 589',
    bairro: 'Itambé',
    cidade: 'Caucaia',
    uf: 'CE',
    cep: '61602-275',
    lat: -3.7246507,
    lng: -38.6565448,
    placeId: 'ChIJqff157K1wAcRhChKLC249Gg',          // Google Maps (usado nos links de mapa, rota e avaliação)

    horarioTexto: 'Segunda a sábado, das 9h às 19h',
    atendimento: 'Atendemos com hora marcada ou por ordem de chegada',
    inauguracao: 'dezembro de 2025',
    pagamento: 'PIX, cartões de crédito e débito, dinheiro e vale-presente',

    /* Horário (0 = domingo … 6 = sábado): [abre, fecha] em horas. Dia ausente = fechado. */
    horarios: { 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 19] },
    /* Datas especiais (AAAA-MM-DD): [abre, fecha] ou null = fechado. */
    excecoes: { '2026-12-25': null, '2026-12-27': [9, 16], '2027-01-01': null }
  },

  /* ---------- Textos de busca (Google) e compartilhamento ---------- */
  seo: {
    titulo: 'Salão de beleza em Caucaia: mechas, unhas e make | Espaço Belivê',
    descricao: 'Mechas, corte, unhas, sobrancelhas e maquiagem em Caucaia. Seg a sáb, 9h às 19h. Veja os preços e agende online.'
  },

  /* ---------- Início ---------- */
  hero: {
    video: 'hero-video-6',   // img/<naam>.mp4 + .webp (eerste beeld); leeg = foto
    titulo: 'Salão de beleza em Caucaia, com hora marcada e carinho de verdade',
    texto: 'Salão de beleza em Itambé, próximo ao Padre Romualdo, em Caucaia – CE. Mechas, cabelo, unhas, sobrancelhas, maquiagem e depilação. Agende online ou venha direto.',
    foto: 'mechas-ondas',
    fotoAlt: 'Cliente sorrindo com cabelo loiro iluminado e ondulado, sentada no salão Belivê',
    foto2: 'cachos-luzes',
    foto2Alt: 'Cabelo cacheado com luzes douradas'
  },

  /* Faixa de confiança (só dados já confirmados acima) */
  confianca: [
    { icone: 'brilho', texto: '4,6 no Google', sub: '22 avaliações' },
    { icone: 'calendario', texto: 'Aberto desde dezembro de 2025', sub: 'Itambé, Caucaia' },
    { icone: 'pin', texto: 'Estacionamento grátis', sub: 'para clientes' },
    { icone: 'relogio', texto: 'Segunda a sábado', sub: 'das 9h às 19h' }
  ],

  /* "Por que a Belivê": só afirmações verificáveis. */
  porque: {
    titulo: 'Por que escolher a Belivê',
    itens: [
      { t: 'Preço claro antes de começar', p: 'A tabela completa está aqui no site e, quando o valor depende do cabelo, avaliamos antes e informamos o preço antes do serviço.' },
      { t: 'Uma equipe para tudo', p: 'Cabelo, unhas, sobrancelhas, maquiagem, pele e depilação sob o mesmo teto, com profissionais de cada área.' },
      { t: 'Fácil de chegar', p: 'Estacionamento grátis para clientes, rota no Google Maps e Waze a um toque.' }
    ]
  },
  destaquesTitulo: 'Trabalhos feitos aqui na Belivê',
  /* fotos da galeria (campo "foto") mostradas na home, nesta ordem */
  destaques: ['mechas-ondas', 'trab-penteado', 'trab-unhas', 'brow-antes-depois', 'castanho-luzes', 'trab-make', 'salao', 'cadeiras'],

  /* ---------- Páginas de serviço ----------
     tabs = categorias de `precos` mostradas na página; fotos = nomes de `galeria`; quem = nomes de `equipe`. */
  paginas: [
    { slug: 'cabelo', menu: 'Cabelo', cardNome: 'Cabelo e mechas',
      title: 'Mechas e cabelo em Caucaia – corte, escova, coloração | Belivê',
      desc: 'Mechas, coloração, corte, escova, hidratação e botox capilar em Caucaia, no Itambé. Veja os valores e agende na Belivê.',
      h1: 'Cabelo e mechas em Caucaia',
      intro: 'Corte, escova, coloração, mechas e luzes, progressiva e tratamentos como botox, nutrição, reconstrução e acidificação. Veja os valores e agende o seu horário.',
      zona: 'serviço de cabelo', tabs: ['Cabelo'], foto: 'camadas-luzes',
      fotoAlt: 'Cabelo médio em camadas com luzes claras',
      fotos: ['mechas-ondas', 'cachos-luzes', 'castanho-luzes', 'camadas-luzes', 'liso-longo', 'trab-cabelo'],
      quem: ['Regi', 'Naty', 'Mikael', 'John'],
      msg: 'Olá! Vim pelo site da Belivê e quero agendar um serviço de cabelo.' },
    { slug: 'unhas', menu: 'Unhas', cardNome: 'Manicure e pedicure',
      title: 'Manicure e pedicure em Caucaia – gel e alongamento | Belivê',
      desc: 'Manicure, pedicure, esmaltação em gel, alongamento de unhas e spa dos pés em Caucaia, no Itambé. Agende na Belivê.',
      h1: 'Manicure e pedicure em Caucaia',
      intro: 'Mão, pé, esmaltação em gel, alongamento, blindagem, spa dos pés e plástica podal, feitos por manicures da nossa equipe.',
      tabs: ['Mãos e pés'], foto: 'trab-unhas', fotoAlt: 'Unhas antes e depois da esmaltação',
      fotos: ['trab-unhas', 'unhas'],
      quem: ['Daniele', 'Thais', 'Milena', 'Dora', 'Lidia'],
      msg: 'Olá! Vim pelo site da Belivê e quero agendar manicure/pedicure.' },
    { slug: 'sobrancelhas-e-cilios', menu: 'Sobrancelhas', cardNome: 'Sobrancelhas e cílios',
      title: 'Design de sobrancelha em Caucaia – henna e lash lifting | Belivê',
      desc: 'Design de sobrancelha, henna, brow lamination, lash lifting e nanoblading em Caucaia, no Itambé. Agende na Belivê.',
      h1: 'Design de sobrancelha e cílios em Caucaia',
      intro: 'Design, henna, brow lamination, lash lifting, nano fios e nanoblading para valorizar o seu olhar.',
      tabs: ['Sobrancelha & cílios'], foto: 'trab-sobrancelha', fotoAlt: 'Sobrancelhas e cílios após brow e lash lifting',
      fotos: ['trab-sobrancelha', 'brow-antes-depois', 'lash-lifting-antes-depois', 'henna-sobrancelha', 'linha-sobrancelha'],
      quem: ['Deborah'],
      msg: 'Olá! Vim pelo site da Belivê e quero agendar sobrancelha/cílios.' },
    { slug: 'maquiagem-e-noivas', menu: 'Maquiagem', cardNome: 'Maquiagem e penteado',
      title: 'Maquiagem e noivas em Caucaia – social e penteado | Belivê',
      desc: 'Maquiagem social, artística e de noiva, penteados e atendimento a domicílio em Caucaia. Veja os valores e agende na Belivê.',
      h1: 'Maquiagem e penteado em Caucaia',
      intro: 'Maquiagem social, artística e de noiva, com ou sem cílios, e penteados. Também atendemos a domicílio.',
      tabs: ['Maquiagem'], foto: 'trab-make', fotoAlt: 'Maquiagem com olho esfumado',
      fotos: ['trab-make', 'trab-penteado'],
      quem: ['Ariadina'],
      msg: 'Olá! Vim pelo site da Belivê e quero agendar maquiagem/penteado.' },
    { slug: 'estetica-e-depilacao', menu: 'Estética', cardNome: 'Estética, depilação e massagem',
      title: 'Limpeza de pele e depilação em Caucaia | Belivê',
      desc: 'Limpeza de pele, hidragloss, spa facial, depilação e massagem relaxante em Caucaia, no Itambé. Agende na Belivê.',
      h1: 'Limpeza de pele, depilação e massagem em Caucaia',
      intro: 'Limpeza de pele, hidragloss, spa facial, depilação de rosto e corpo e massagem relaxante de 50 minutos.',
      tabs: ['Estética facial', 'Depilação', 'Massagem'], foto: 'spa-vapor', fotoAlt: 'Cliente deitada recebendo tratamento facial com vapor',
      fotos: ['spa-vapor', 'limpeza-mascara', 'hidragloss-rosa', 'axila-antes-depois-2', 'massagem-vela'],
      quem: ['Deborah'],
      msg: 'Olá! Vim pelo site da Belivê e quero agendar estética/depilação.' }
  ],

  /* ---------- Serviços (cartões). "tab" = categoria da tabela de preços abaixo ---------- */
  servicosTexto: 'Tudo para cabelo, unhas, sobrancelhas, maquiagem, pele e depilação em um só lugar, no Itambé, em Caucaia. Escolha a área e veja os valores.',
  servicos: [
    { pagina: 'cabelo', nome: 'Cabelo', icone: 'tesoura', foto: 'liso-longo', pos: '50% 20%', desde: 'a partir de R$ 40', tab: 'Cabelo',
      texto: 'Corte, escova, coloração, mechas e luzes, progressiva, hidratação e tratamentos como botox, nutrição, reconstrução e acidificação.' },
    { pagina: 'unhas', nome: 'Manicure e pedicure', icone: 'esmalte', foto: 'unhas', pos: '50% 60%', desde: 'a partir de R$ 15', tab: 'Mãos e pés',
      texto: 'Mão, pé, esmaltação em gel, alongamento, blindagem, spa dos pés e plástica podal.' },
    { pagina: 'sobrancelhas-e-cilios', nome: 'Sobrancelhas e cílios', icone: 'olho', foto: 'trab-sobrancelha', pos: '50% 35%', desde: 'a partir de R$ 15', tab: 'Sobrancelha & cílios',
      texto: 'Design, henna, brow lamination, lash lifting, nano fios e nanoblading.' },
    { pagina: 'maquiagem-e-noivas', nome: 'Maquiagem', icone: 'pincel', foto: 'trab-make', pos: '50% 30%', desde: 'a partir de R$ 150', tab: 'Maquiagem',
      texto: 'Maquiagem social, artística e de noiva, com ou sem cílios. Também atendemos a domicílio.' },
    { pagina: 'estetica-e-depilacao', nome: 'Estética facial', icone: 'brilho', foto: 'limpeza-mascara', pos: '50% 45%', desde: 'a partir de R$ 70', tab: 'Estética facial',
      texto: 'Limpeza de pele, limpeza profunda, hidragloss e spa facial.' },
    { pagina: 'estetica-e-depilacao', nome: 'Depilação e massagem', icone: 'folha', foto: 'massagem-vela', pos: '50% 50%', desde: 'a partir de R$ 20', tab: 'Depilação',
      texto: 'Depilação de rosto e corpo e massagem relaxante de 50 minutos.' }
  ],
  precosNota: 'Os valores “a partir de” dependem do comprimento e do volume do cabelo, da quantidade de produto e do resultado desejado. Avaliamos antes de começar e informamos o valor antes do serviço.',

  /* ---------- Tabela de preços ----------
     Formato: ['Serviço', 'Preço', 'Duração (opcional)'] – 'A R$' = "a partir de". */
  precos: {
    'Cabelo': [
      ['Corte + lavagem','R$ 80'],['Corte + finalização','R$ 150'],['Escova','A R$ 50'],['Escova orgânica','A R$ 250','3h'],['Chapinha / waves','A R$ 50','1h'],
      ['Progressiva','Sob consulta'], /* PREENCHER: preço da progressiva (não estava na tabela anterior) */
      ['Lavagem especial','R$ 40'],['Lavagem terapêutica','R$ 60'],['Hidratação','A R$ 80'],['Nutrição','A R$ 70'],['Nutri infusion extreme / intense','R$ 150'],
      ['Reconstrução','A R$ 150'],['Botox capilar','A R$ 150','3h'],['Terapia com algas','A R$ 160'],['Acidificação','A R$ 100'],['Dark oil Sebastian','A R$ 120'],
      ['Coloração base','R$ 60','2h'],['Coloração raiz','R$ 160'],['Retoque de raiz','A R$ 120'],['Coloração global','A R$ 320','3h'],['Cobertura de base','A R$ 200','2h'],
      ['Color shine','R$ 150'],['Tonalização Glow colour','A R$ 150'],['Mechas brunette glow','A R$ 450','5h'],['Mechas softglow','A R$ 600','5h'],['Mechas blond protect','A R$ 700','5h'],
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

  /* ---------- Fotos (só fotos suas, em img/) ----------
     foto = nome-base do arquivo (gerado por scripts/fotos.py), grupo = filtro abaixo.
     A primeira foto de cada grupo aparece primeiro na galeria. */
  galeriaFiltros: [
    { id: 'todas', nome: 'Todas' },
    { id: 'cabelo', nome: 'Cabelo' },
    { id: 'maquiagem', nome: 'Maquiagem e penteado' },
    { id: 'unhas', nome: 'Unhas' },
    { id: 'sobrancelhas', nome: 'Sobrancelhas' },
    { id: 'estetica', nome: 'Estética' },
    { id: 'depilacao', nome: 'Depilação e massagem' },
    { id: 'espaco', nome: 'O salão' }
  ],
  galeria: [
    { foto: 'mechas-ondas', destaque: true, grupo: 'cabelo', legenda: 'Mechas e ondas', alt: 'Cabelo loiro iluminado e ondulado' },
    { foto: 'cachos-luzes', grupo: 'cabelo', legenda: 'Cachos com luzes', alt: 'Cabelo cacheado com luzes douradas' },
    { foto: 'liso-longo', grupo: 'cabelo', legenda: 'Liso longo', alt: 'Cabelo preto, liso e longo, com franja lateral' },
    { foto: 'castanho-luzes', grupo: 'cabelo', legenda: 'Castanho com luzes', alt: 'Cabelo castanho longo com luzes caramelo e ondas' },
    { foto: 'camadas-luzes', grupo: 'cabelo', legenda: 'Camadas e luzes', alt: 'Cabelo médio em camadas com luzes claras' },
    { foto: 'trab-cabelo', grupo: 'cabelo', legenda: 'Mechas', alt: 'Cabelo loiro iluminado com ondas' },
    { foto: 'cabelo-loiro-ondas', grupo: 'cabelo', legenda: 'Loiro iluminado', alt: 'Cabelo loiro longo com ondas soltas' },
    { foto: 'cabelo-loiro-volume', grupo: 'cabelo', legenda: 'Loiro com volume', alt: 'Cabelo loiro com ondas volumosas' },
    { foto: 'cabelo-mel-franja', grupo: 'cabelo', legenda: 'Mel com franja cortina', alt: 'Cabelo longo em tons de mel com franja cortina' },
    { foto: 'cabelo-liso-medio', grupo: 'cabelo', legenda: 'Liso médio', alt: 'Cabelo castanho liso e médio, com as pontas mais longas na frente' },
    { foto: 'cabelo-castanho-mel', grupo: 'cabelo', legenda: 'Castanho com mechas mel', alt: 'Cabelo castanho longo ondulado com mechas cor de mel' },
    { foto: 'trab-make', destaque: true, grupo: 'maquiagem', legenda: 'Maquiagem social', alt: 'Maquiagem com olho esfumado' },
    { foto: 'trab-penteado', grupo: 'maquiagem', legenda: 'Penteado', alt: 'Penteado preso com mechas soltas' },
    { foto: 'make-olho-marrom', grupo: 'maquiagem', legenda: 'Maquiagem em tons terrosos', alt: 'Maquiagem com sombra marrom, delineado e gloss nos lábios' },
    { foto: 'make-penteado-preso', grupo: 'maquiagem', legenda: 'Maquiagem e penteado', alt: 'Penteado preso com mechas onduladas e maquiagem em tons neutros' },
    { foto: 'make-detalhe', grupo: 'maquiagem', legenda: 'Detalhe do olhar', alt: 'Close de maquiagem com delineado, cílios e gloss' },
    { foto: 'make-vestido-vermelho', grupo: 'maquiagem', legenda: 'Produção para festa', alt: 'Maquiagem e penteado semipreso com cachos, vestido vermelho' },
    { foto: 'trab-unhas', destaque: true, grupo: 'unhas', legenda: 'Unhas – antes e depois', alt: 'Unhas antes e depois da esmaltação' },
    { foto: 'trab-sobrancelha', grupo: 'sobrancelhas', legenda: 'Brow e lash lifting', alt: 'Sobrancelhas e cílios após brow e lash lifting' },
    { foto: 'brow-antes-depois', grupo: 'sobrancelhas', legenda: 'Design de sobrancelhas – antes e depois', alt: 'Sobrancelhas antes e depois do design' },
    { foto: 'lash-lifting-antes-depois', grupo: 'sobrancelhas', legenda: 'Lash lifting – antes e depois', alt: 'Cílios antes e depois do lash lifting' },
    { foto: 'henna-sobrancelha', grupo: 'sobrancelhas', legenda: 'Henna de sobrancelhas', alt: 'Sobrancelha com henna aplicada' },
    { foto: 'linha-sobrancelha', grupo: 'sobrancelhas', legenda: 'Design com linha', alt: 'Design de sobrancelha feito com linha' },
    { foto: 'spa-vapor', grupo: 'estetica', legenda: 'Limpeza de pele com vapor', alt: 'Cliente deitada recebendo tratamento facial com vapor' },
    { foto: 'limpeza-mascara', grupo: 'estetica', legenda: 'Máscara facial', alt: 'Aplicação de máscara no rosto durante a limpeza de pele' },
    { foto: 'hidragloss-rosa', grupo: 'estetica', legenda: 'Hidragloss (lábios)', alt: 'Lábios hidratados durante o hidragloss' },
    { foto: 'axila-antes-depois-2', grupo: 'depilacao', legenda: 'Depilação de axilas', alt: 'Axila antes e depois da depilação com cera' },
    { foto: 'massagem-vela', grupo: 'depilacao', legenda: 'Massagem relaxante', alt: 'Massagem na perna com óleo de uma vela de massagem' },
    { foto: 'salao-logo', destaque: true, grupo: 'espaco', legenda: 'Nosso salão', alt: 'Logo Belivê em um grande círculo iluminado na parede, ao lado de duas cadeiras' },
    { foto: 'cadeiras', grupo: 'espaco', legenda: 'Área de cabelo', alt: 'Cadeira de corte preta com detalhe em madeira, em frente ao espelho do salão' },
    { foto: 'lavatorios', grupo: 'espaco', legenda: 'Lavatórios', alt: 'Dois lavatórios com cadeiras pretas e estante de madeira com produtos profissionais' },
    { foto: 'unhas', grupo: 'espaco', legenda: 'Espaço de unhas', alt: 'Mesa de manicure com esmaltes' },
    { foto: 'salao', grupo: 'espaco', legenda: 'Ambiente', alt: 'Vista do salão com espelhos grandes, cadeiras e luz de LED no teto' },
    { foto: 'cafe', grupo: 'espaco', legenda: 'Um mimo para você', alt: 'Bebidas servidas em uma bandeja diante do logo Belivê' }
  ],

  /* ---------- Produtos (loja de retirada) ----------
     Formato: [nome, marca, categoria, preço, 'foto:arquivo', [variações opcionais]]
     Só aparecem produtos com 'foto:...' (regra do site). Os sem foto ficam aqui, prontos para quando houver foto. */
  lojaConfig: {
    ativa: false,   // false = seção "Produtos" fica fora do site (os dados abaixo ficam guardados). Troque para true para mostrar de novo.
    aviso: 'Retirada no salão, de segunda a sábado, das 9h às 19h. Não fazemos entrega.',
    mensagem: 'Reserve pelo WhatsApp e retire quando quiser.'
  },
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
    ['Dream Shield', 'London', 'Óleos e tratamentos', 133, 'oleo'],
    ['Umectante CMC', 'London', 'Óleos e tratamentos', 181, 'pote'],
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

  /* ---------- Equipe ----------
     foto: '' (vazio) = fundo elegante com a inicial do nome.
     foto: 'nome'     = foto img/nome-*.webp (rode scripts/fotos.py antes). Ver README, seção "Fotos da equipe". */
  equipe: [
    { nome: 'Regi', funcao: 'Cabelo', foto: '' },
    { nome: 'Naty', funcao: 'Hair colorist', foto: '', insta: 'naty_brota' },
    { nome: 'Mikael', funcao: 'Cabelo e beleza', foto: '', insta: '_mikaelmedeirosbeauty' },
    { nome: 'John', funcao: 'Cabelo', foto: '' },
    { nome: 'Ariadina', funcao: 'Maquiagem', foto: '', insta: 'ariadinamakeup__' },
    { nome: 'Deborah', funcao: 'Estética, sobrancelhas e cílios', foto: '' },
    { nome: 'Daniele', funcao: 'Manicure', foto: '' },
    { nome: 'Thais', funcao: 'Manicure', foto: '' },
    { nome: 'Milena', funcao: 'Manicure', foto: '' },
    { nome: 'Dora', funcao: 'Manicure', foto: '' },
    { nome: 'Lidia', funcao: 'Manicure', foto: '' },
    { nome: 'Mariana', funcao: 'Recepção', foto: '' }
  ],

  /* ---------- Vagas (ativo: false esconde a seção e o link do menu) ---------- */
  vagas: {
    ativo: true,
    titulo: 'Estamos contratando',
    texto: 'Procuramos cabeleireiro(a) especialista em mechas. Trabalho por comissão. Envie seu portfólio pelo WhatsApp.',
    botao: 'Quero me candidatar',
    mensagem: 'Olá! Tenho interesse na vaga da Belivê.',
    imagem: 'vaga-cabeleireiro-itambe',
    imagemAlt: 'Cartaz da vaga para cabeleireiro(a) na Belivê'
  },

  /* ---------- Avaliações: só reais. A nota abaixo vem do Google; apague "nota" se não quiser mostrá-la. ---------- */
  depoimentos: [
    { texto: 'Salão lindo, profissionais incríveis, super acolhedor e serviço de excelência!', autor: 'Cliente', fonte: 'Google' },
    { texto: 'O melhor ambiente da cidade, atenção do começo ao fim. Recomendo de olhos fechados.', autor: 'Carlos W.', fonte: 'Google' },
    { texto: 'Fui muito bem acolhida, não tenho do que reclamar, irei voltar com certeza.', autor: 'Ary T.', fonte: 'Google' },
    { texto: 'Receptividade, educação, cordialidade, excelência e atenção.', autor: 'Maiara', fonte: 'Trinks' },
    { texto: 'O serviço oferecido é impecável, profissionais muito capacitados, uma experiência incrível!', autor: 'Monica S.', fonte: 'Google' }
  ],
  nota: { valor: '4,6', total: 22, fonte: 'Google' },

  /* ---------- Perguntas frequentes ---------- */
  faq: {
    geral: [
      { p: "Preciso agendar ou posso ir sem hora marcada?", r: "Atendemos com hora marcada e também por ordem de chegada. Para serviços mais longos, como mechas, coloração, alongamento de unhas e nanoblading, recomendamos agendar para garantir o seu horário." },
      { p: "Como faço para agendar?", r: "Pelo agendamento online aqui no site (Trinks), escolhendo o serviço, a profissional e o horário, ou pelo WhatsApp (85) 99818-4831." },
      { p: "Qual é o horário de funcionamento?", r: "De segunda a sábado, das 9h às 19h." },
      { p: "A Belivê abre em feriados?", r: "No fim de ano: 25/12 e 01/01 fechado; no domingo 27/12, das 9h às 16h. Confira sempre o horário atualizado aqui no site." },
      { p: "Onde fica a Belivê?", r: "Na R. João Forte, 589, no bairro Itambé, em Caucaia (CE), CEP 61602-275. Temos estacionamento grátis para clientes." },
      { p: "Quais formas de pagamento vocês aceitam?", r: "PIX, cartões de crédito e débito, dinheiro e vale-presente." },
      { p: "Quanto tempo dura cada serviço?", r: "Depende do serviço e do cabelo. Alguns exemplos: mechas cerca de 5 horas, coloração global cerca de 3 horas, alongamento de unhas cerca de 3h15, penteado cerca de 2 horas, nanoblading cerca de 2 horas e massagem relaxante 50 minutos. Na hora de agendar, informamos o tempo previsto." },
      { p: "Por que alguns preços são \"a partir de\"?", r: "O valor final depende do comprimento e do volume do cabelo, da quantidade de produto e do resultado desejado. Fazemos uma avaliação antes de começar e informamos o valor antes do serviço." },
      { p: "E se eu me atrasar ou precisar cancelar?", r: "Avise o quanto antes pelo WhatsApp, assim podemos remarcar e liberar o horário para outra cliente." },
      { p: "Quais produtos vocês usam?", r: "Trabalhamos com marcas profissionais como Wella, Sebastian, London, Truss e WU. Muitos deles você também encontra na nossa loja.", rSemLoja: "Trabalhamos com marcas profissionais como Wella, Sebastian, London, Truss e WU." },
      { p: "Vocês entregam os produtos da loja?", loja: true, r: "Por enquanto, não. Os produtos da loja são retirados aqui no salão, de segunda a sábado, das 9h às 19h. Reserve pelo WhatsApp e retire quando quiser." },
      { p: "Vocês têm vale-presente?", r: "Sim! O vale-presente é uma ótima opção para aniversários e datas especiais. Peça pelo WhatsApp." }
    ],
    cabelo: [
      { p: "Onde fazer mechas em Caucaia?", r: "Na Belivê, no Itambé (R. João Forte, 589). Fazemos mechas brunette glow, softglow e blond protect, além de tonalização e tratamentos para cabelo com mechas. Os valores estão na tabela desta página." },
      { p: "Vocês fazem teste de mechas?", r: "Sim. O teste de mechas mostra como o seu cabelo reage antes do procedimento completo. O valor está na tabela de preços." },
      { p: "Quanto tempo levam as mechas e a coloração?", r: "Mechas levam cerca de 5 horas e coloração global cerca de 3 horas. Na hora de agendar, informamos o tempo previsto para o seu cabelo." },
      { p: "Onde fazer corte e escova em Caucaia?", r: "Na Belivê, no Itambé. Fazemos corte, escova, hidratação, nutrição, reconstrução e botox capilar. Veja os valores na tabela desta página." },
      { p: "Vocês atendem crianças?", r: "Sim. Temos tratamento capilar kids." }
    ],
    unhas: [
      { p: "Onde fazer manicure e pedicure em Caucaia?", r: "Na Belivê, no Itambé. Fazemos mão e pé, esmaltação em gel, alongamento, blindagem, spa dos pés e plástica podal." },
      { p: "Quanto tempo leva o alongamento de unhas?", r: "O alongamento em acrílico, gel ou polygel leva cerca de 3h15. Recomendamos agendar para garantir o horário." },
      { p: "Vocês atendem crianças?", r: "Sim. Temos esmaltação infantil." }
    ],
    'sobrancelhas-e-cilios': [
      { p: "Onde fazer sobrancelha em Caucaia?", r: "Na Belivê, no Itambé. Fazemos design simples e personalizado, henna, brow lamination, lash lifting e nanoblading." },
      { p: "Quanto tempo leva o nanoblading?", r: "Cerca de 2 horas. Recomendamos agendar com antecedência." }
    ],
    'maquiagem-e-noivas': [
      { p: "Onde fazer maquiagem em Caucaia?", r: "Na Belivê, no Itambé. Fazemos maquiagem social com ou sem cílios e maquiagem artística." },
      { p: "Fazem maquiagem e penteado para noivas e eventos?", r: "Sim. Fazemos maquiagem de noiva, maquiagem social, maquiagem artística e penteados. Para casamentos e formaturas, agende com antecedência." },
      { p: "Vocês atendem a domicílio?", r: "Sim, para maquiagem social, penteado e babyliss. Consulte a disponibilidade pelo WhatsApp." }
    ],
    'estetica-e-depilacao': [
      { p: "Onde fazer limpeza de pele em Caucaia?", r: "Na Belivê, no Itambé. Fazemos limpeza de pele, limpeza de pele profunda, spa facial e hidragloss." },
      { p: "Onde fazer depilação em Caucaia?", r: "Na Belivê, no Itambé. Fazemos depilação de rosto e corpo. Veja a lista completa na tabela desta página." },
      { p: "Quanto tempo dura a massagem relaxante?", r: "50 minutos." }
    ]
  }
};
