/* ============================================================================
   CONFIGURAÇÃO CENTRAL DO SITE
   Tudo o que muda de um cliente para outro está neste arquivo. O restante do
   site (index.html, js/app.js) lê estes dados e não precisa ser editado.
   Textos entre aspas; separe os itens de uma lista por vírgula.
   ============================================================================ */
window.SITE = {

  /* ---------- 1. O ESTÚDIO ---------- */
  estudio: {
    // Nome curto: aparece no logotipo (em maiúsculas), no rodapé e na mensagem do WhatsApp.
    nome: "Soleira",
    // Nome completo: título da aba, rodapé, direitos autorais e leitores de tela.
    nomeCompleto: "Soleira Arquitetura e Interiores",
    // Linha pequena ao lado do logotipo.
    subtitulo: "arquitetura e interiores",
    // Frase principal da primeira tela (título h1).
    slogan: "Casas, interiores e espaços de trabalho desenhados a partir da luz, do lugar e de quem vai habitá-los.",
  },

  /* ---------- 2. SITE: COR, IMAGENS E COMPARTILHAMENTO ---------- */
  site: {
    // Cor de destaque (foco do teclado, item ativo, detalhes). Mantém o tema escuro.
    corDestaque: "#e6ac5c",
    // Endereço final do site, com a barra no fim. Usado na pré-visualização do WhatsApp.
    url: "https://pedroathur29.github.io/arquitect/",
    // Descrição para buscadores e para a pré-visualização ao compartilhar o link.
    descricao: "Soleira é um estúdio de arquitetura e interiores em São Paulo. Casas, interiores e espaços de trabalho, com galerias, ficha técnica e contato direto por WhatsApp.",
    // Imagem da pré-visualização (JPG ou PNG de 1200x630, dentro de img/). WhatsApp não lê AVIF.
    imagemCompartilhamento: "img/og.jpg",
    // Pasta das fotos e larguras (em pixels) geradas para cada foto, para o navegador escolher a mais leve.
    pastaImagens: "img/",
    largurasImagem: [640, 800, 1024, 1280, 1600],
  },

  /* ---------- 3. CONTATO ---------- */
  contato: {
    whatsapp: {
      // Número COM DDD e sem 55, sem espaços ou traços. ATENÇÃO: este é um número de exemplo, troque pelo do cliente.
      numero: "11900000000",
      // Mensagem do botão flutuante e do botão da seção de contato.
      mensagem: "Olá! Vim pelo site da Soleira e gostaria de conversar sobre um projeto.",
      // Abertura da mensagem montada pelo formulário. {estudio} vira o nome curto do estúdio.
      aberturaFormulario: "Olá! Vim pelo site da {estudio} e gostaria de conversar sobre um projeto.",
    },
    // E-mail principal (aparece no rodapé como link) e e-mail de imprensa (deixe "" para ocultar).
    email: "contato@soleira.arq",
    emailImprensa: "imprensa@soleira.arq",
    // Telefone fixo, escrito como será exibido (deixe "" para ocultar).
    telefone: "+55 11 5555-0140",
    // Endereço: uma linha por item da lista.
    endereco: ["Rua Exemplo, 410, Pinheiros", "São Paulo, SP"],
    // Horário de atendimento.
    horarios: "Segunda a sexta, 9h às 18h",
    // Redes sociais. Com "url" viram link; sem "url" aparecem só como texto.
    redes: [
      { nome: "Instagram", usuario: "@soleira.arq", url: "" },
      { nome: "Pinterest", usuario: "soleiraarquitetura", url: "" },
    ],
  },

  /* ---------- 4. AVISO DO RODAPÉ ---------- */
  // Único aviso de demonstração do site. Para um site real, deixe "" e ele some.
  aviso: "Site de demonstração · estúdio, equipe e projetos ilustrativos",

  /* ---------- 5. TEXTOS DAS SEÇÕES ---------- */
  textos: {
    // Texto do botão do topo e do botão da primeira tela (levam ao formulário).
    botaoIniciar: "Iniciar um projeto",
    // Seção Estúdio.
    estudioTitulo: "Poucos projetos por vez, do terreno à última peça.",
    estudioLead: "A Soleira é um escritório de arquitetura e interiores que trabalha com poucos projetos por vez. Partimos do terreno, da orientação solar e da rotina de quem vai ocupar o espaço, e só depois chegamos à forma.",
    estudioTexto: "Somos arquitetos, designers de interiores e desenhistas de mobiliário trabalhando no mesmo ateliê. Cada projeto é acompanhado do primeiro croqui à última peça posicionada, com a mesma equipe do início ao fim.",
    // Seção Equipe.
    equipeTitulo: "Quem desenha o projeto acompanha a obra.",
    equipeNota: "Um grupo pequeno, de propósito.",
    // Seção Projetos.
    projetosTitulo: "Projetos",
    projetosSubtitulo: "Filtre por tipologia e abra cada projeto para ver a galeria completa, a ficha técnica e as imagens ampliadas.",
    projetosNota: "Fotografias de referência do banco Unsplash, com o crédito de cada imagem.",
    // Seção Serviços.
    servicosTitulo: "Projetos completos ou só a etapa que você precisa.",
    // Seção Contato.
    contatoTitulo: "Tem um terreno, um imóvel ou uma ideia?",
    contatoTexto: "Conte um pouco sobre o que você imagina e continue a conversa pelo WhatsApp.",
    // Texto que aparece depois de criar a mensagem do WhatsApp.
    privacidade: "Privacidade (LGPD): este site não armazena nenhum dado. O que você preenche só é usado para montar a mensagem que você mesmo envia pelo WhatsApp.",
    // Rótulo dos créditos de foto.
    creditoFoto: "Foto de referência no Unsplash",
  },

  /* ---------- 6. FOTOS PRINCIPAIS ---------- */
  // Cada bloco aponta para uma foto em img/ (mesmas regras de "arquivo", "alt", "legenda" e "unsplash" dos projetos).
  fotos: {
    // Primeira tela. "palavra" é o nome gigante sobre a foto; "projeto" é o id do projeto que o link abre.
    topo: { arquivo: "talude-4", largura: 1600, altura: 1280, alt: "Casas baixas na restinga sob um céu nublado", palavra: "Talude", projeto: "casa-talude", legenda: "Casa Talude, Litoral norte, SP." },
    // Foto da seção Estúdio.
    estudio: { arquivo: "norte-2", largura: 1600, altura: 1172, alt: "Poltrona junto à janela do estúdio", legenda: "Estúdio Luz Norte.", unsplash: "Kh4tedFdHz4" },
    // Faixa da seção Equipe.
    equipe: { arquivo: "cota-4", largura: 1600, altura: 1067, alt: "Sala de reunião voltada para a rua", unsplash: "ov_ctAopIoI" },
    // Foto de abertura da frase de filosofia.
    filosofia: { arquivo: "brisa-3", largura: 1600, altura: 1171, alt: "Claraboias no teto da galeria principal do pavilhão", legenda: "Pavilhão Brisa, claraboias da galeria principal.", unsplash: "Z6NZgwnhEG8" },
    // Foto do painel de contato.
    contato: { arquivo: "patina-1", largura: 1600, altura: 1000, alt: "Sala aberta para a grande janela", unsplash: "vIbxvHj9m9g" },
  },

  /* ---------- 7. FILOSOFIA ---------- */
  filosofia: {
    // Frase grande (primeira parte) e sua continuação (segunda parte, mais discreta).
    titulo: "A soleira é o lugar entre o dentro e o fora.",
    continuacao: "É ali, entre a rua e a casa, entre a parede e a luz, que a arquitetura começa.",
    // Três princípios, cada um com foto, título e texto.
    principios: [
      { foto: { arquivo: "norte-1", largura: 1600, altura: 1067, alt: "Estar com vista para o jardim" }, titulo: "Primeiro a luz, depois a forma.", texto: "Todo projeto começa por um estudo de insolação. Janelas, beirais e aberturas são posicionados antes de qualquer decisão estética." },
      { foto: { arquivo: "brisa-2", largura: 1600, altura: 1067, alt: "Concreto curvo com textura de tábuas" }, titulo: "Poucos materiais, usados como são.", texto: "Concreto, madeira, pedra e cal, sem revestimentos que imitem outra coisa. Preferimos poucos materiais bem resolvidos a muitos acabamentos sobrepostos." },
      { foto: { arquivo: "aresta-1", largura: 1600, altura: 1067, alt: "Volume de concreto entre as árvores" }, titulo: "Espaços que melhoram com o tempo.", texto: "Detalhes que aceitam manutenção, plantas que crescem, superfícies que ganham pátina." },
    ],
  },

  /* ---------- 8. EQUIPE ---------- */
  equipe: [
    { /* nome */ nome: "Helena Moraes", /* função */ funcao: "Sócia fundadora, arquiteta", /* descrição curta */ texto: "Conduz o desenho dos projetos residenciais e a pesquisa sobre construção com terra." },
    { nome: "Rafael Ito", funcao: "Sócio, arquiteto", texto: "Responsável pelos projetos comerciais e pela coordenação técnica do ateliê." },
    { nome: "Clara Nunes", funcao: "Design de interiores", texto: "Cuida de paletas, iluminação e curadoria de peças." },
    { nome: "Bruno Castilho", funcao: "Coordenação de obras", texto: "Acompanha cada obra semanalmente, do canteiro à entrega." },
    { nome: "Marina Sá", funcao: "Mobiliário", texto: "Desenha as peças sob medida e faz a ponte com os marceneiros." },
    { nome: "Téo Albuquerque", funcao: "Visualização e maquetes", texto: "Produz maquetes físicas de estudo e as imagens dos projetos." },
  ],

  /* ---------- 9. PROJETOS ---------- */
  // Filtros da seção Projetos, na ordem em que aparecem. "Todos" é automático.
  categorias: ["Residencial", "Interiores", "Comercial", "Cultural", "Hospitalidade"],
  projetos: [
  {
  // Identificador do projeto: vira o endereço #id e não pode repetir.
    id: "casa-aresta",
  // Palavra grande que aparece sobre a foto (curta, de preferência uma só).
    palavra: "Aresta",
  // Nome completo do projeto.
    nome: "Casa Aresta",
  // Tipologia: precisa ser igual a um dos itens de "categorias" acima.
    tipologia: "Residencial",
  // Local e ano do projeto.
    local: "Serra da Mantiqueira, MG", ano: "2025",
  // Área construída, escrita como será exibida.
    area: "420 m²",
  // Resumo (aparece no topo da página do projeto) e descrição mais longa.
    resumo: "Uma casa de fim de semana em concreto aparente, implantada entre as árvores da encosta.",
    descricao: "O estar é todo envidraçado e se abre para a mata; os quartos ficam em um volume fechado, iluminado por aberturas pontuais. Escadas de pedra acompanham o desnível do terreno sem cortes de terra.",
  // Materiais principais, na ficha técnica.
    materiais: "Concreto aparente, vidro, freijó",
  // Galeria. A primeira imagem é a capa. "arquivo" é o nome da foto em img/ sem a largura (ex.: aresta-1 usa aresta-1-640.avif ... aresta-1-1600.avif) ou o nome completo com extensão (ex.: minha-foto.jpg).
  // "largura" e "altura" são as dimensões da foto (evitam saltos de layout); "alt" descreve a imagem para quem não enxerga;
  // "legenda" aparece na galeria; "unsplash" é o código da foto no Unsplash (gera o link de crédito). Para outro crédito, use  credito: { texto: "Foto: Fulana", url: "https://..." }.
    imagens: [
      { arquivo: "aresta-1", largura: 1600, altura: 1067, alt: "Volume de concreto aparente da Casa Aresta entre as árvores da encosta", legenda: "Volume de concreto entre as árvores", unsplash: "MOO8gDj6XFU" },
      { arquivo: "aresta-2", largura: 1600, altura: 1067, alt: "Sala de estar com lareira e grandes aberturas com vista para a mata", legenda: "Estar com lareira e vista para a mata", unsplash: "WZqmoZrQ1vU" },
      { arquivo: "aresta-3", largura: 1600, altura: 1081, alt: "Escada de pedra no acesso da casa", legenda: "Escada de pedra no acesso", unsplash: "HU9CjnRWEMM" },
      { arquivo: "aresta-4", largura: 1600, altura: 1200, alt: "Fachada da casa em concreto e madeira", legenda: "Fachada em concreto e madeira", unsplash: "F-slnkFvcag" },
    ],
  },
  {
    id: "apartamento-patina",
    palavra: "Pátina",
    nome: "Apartamento Pátina",
    tipologia: "Interiores",
    local: "Higienópolis, São Paulo", ano: "2024",
    area: "186 m²",
    resumo: "Reforma de um apartamento dos anos 1950 que devolve ao plano original a luz e a ventilação cruzada.",
    descricao: "Paredes não estruturais foram removidas para unir sala, jantar e cozinha em um único ambiente voltado para as janelas. Uma paleta neutra e poucos móveis de madeira deixam a luz como protagonista.",
    materiais: "Piso de madeira, cal, carvalho",
    imagens: [
      { arquivo: "patina-1", largura: 1600, altura: 1000, alt: "Sala do apartamento aberta para a grande janela, com luz natural", legenda: "Sala aberta para a grande janela", unsplash: "vIbxvHj9m9g" },
      { arquivo: "patina-2", largura: 1600, altura: 1067, alt: "Sala de jantar e de estar integradas no mesmo ambiente", legenda: "Jantar e estar integrados", unsplash: "y8j0gmhtS-4" },
      { arquivo: "patina-3", largura: 1600, altura: 1067, alt: "Cozinha com ilha voltada para o jardim", legenda: "Cozinha com ilha voltada para o jardim", unsplash: "VgyN_CWXQVM" },
      { arquivo: "patina-4", largura: 1600, altura: 1200, alt: "Canto de leitura do apartamento", legenda: "Canto de leitura", unsplash: "77JACslA8G0" },
    ],
  },
  {
    id: "pavilhao-brisa",
    palavra: "Brisa",
    nome: "Pavilhão Brisa",
    tipologia: "Cultural",
    local: "Recife, PE", ano: "2025",
    area: "960 m²",
    resumo: "Um pavilhão de exposições em concreto, desenhado para filtrar o sol e deixar o vento passar.",
    descricao: "Volumes maciços sombreiam a praça de acesso, e claraboias zenitais levam luz controlada às galerias. A ventilação natural dispensa ar-condicionado em boa parte do ano.",
    materiais: "Concreto aparente, concreto pré-moldado, vidro",
    imagens: [
      { arquivo: "brisa-1", largura: 1600, altura: 983, alt: "Volumes de concreto do pavilhão contra o céu", legenda: "Volumes de concreto contra o céu", unsplash: "XK0faa4_mCQ" },
      { arquivo: "brisa-2", largura: 1600, altura: 1067, alt: "Parede de concreto curvo com textura de tábuas de madeira", legenda: "Concreto curvo com textura de tábuas", unsplash: "knOOfAu9geA" },
      { arquivo: "brisa-3", largura: 1600, altura: 1171, alt: "Claraboias no teto da galeria principal do pavilhão", legenda: "Claraboias da galeria principal", unsplash: "Z6NZgwnhEG8" },
      { arquivo: "brisa-4", largura: 1600, altura: 1067, alt: "Sombras projetadas sobre a fachada oeste do pavilhão", legenda: "Sombras na fachada oeste", unsplash: "qCiM4yTEDUY" },
    ],
  },
  {
    id: "casa-talude",
    palavra: "Talude",
    nome: "Casa Talude",
    tipologia: "Residencial",
    local: "Litoral norte, SP", ano: "2026",
    area: "310 m²",
    resumo: "Uma casa à beira-mar encaixada no terreno, com a vegetação de restinga preservada.",
    descricao: "Volumes baixos se acomodam ao relevo e deixam a vista livre para o mar. As varandas avançam sobre as rochas e funcionam como extensão das salas.",
    materiais: "Madeira, concreto, pedra local",
    imagens: [
      { arquivo: "talude-1", largura: 1600, altura: 1067, alt: "Casa entre a vegetação de restinga, com o mar ao fundo", legenda: "Casa entre a restinga e o mar", unsplash: "QZcvymi2GUQ" },
      { arquivo: "talude-2", largura: 1600, altura: 1067, alt: "Varanda da casa avançando sobre as rochas", legenda: "Varanda sobre as rochas", unsplash: "FqXYIevdhV4" },
      { arquivo: "talude-3", largura: 1600, altura: 1067, alt: "Casa implantada no alto da encosta", legenda: "Implantação no alto da encosta", unsplash: "Fvl87ypHhig" },
      { arquivo: "talude-4", largura: 1600, altura: 1280, alt: "Casas baixas na restinga sob um céu nublado", legenda: "Casas nas dunas ao entardecer", unsplash: "I65cBxLMfxg" },
    ],
  },
  {
    id: "loja-vertice",
    palavra: "Vértice",
    nome: "Loja Vértice",
    tipologia: "Comercial",
    local: "Jardins, São Paulo", ano: "2024",
    area: "140 m²",
    resumo: "Loja-conceito para uma marca de objetos, tratada como uma pequena galeria.",
    descricao: "Superfícies discretas e prateleiras contínuas em madeira conduzem o olhar para as peças. A iluminação é toda indireta, com fachos pontuais sobre os expositores.",
    materiais: "Microcimento, carvalho, aço",
    imagens: [
      { arquivo: "vertice-1", largura: 1600, altura: 1067, alt: "Sala de exposição da loja com iluminação indireta", legenda: "Sala de exposição com luz indireta", unsplash: "ho1PCkyOafE" },
      { arquivo: "vertice-2", largura: 1600, altura: 1125, alt: "Prateleiras contínuas de madeira com objetos expostos", legenda: "Prateleiras contínuas em madeira", unsplash: "AobPxS0psf0" },
      { arquivo: "vertice-3", largura: 1600, altura: 1067, alt: "Expositores de objetos na loja", legenda: "Expositores de objetos", unsplash: "q0CNR8R8oLg" },
    ],
  },
  {
    id: "refugio-mata",
    palavra: "Mata",
    nome: "Refúgio Mata",
    tipologia: "Hospitalidade",
    local: "Chapada dos Veadeiros, GO", ano: "2026",
    area: "1.280 m²",
    resumo: "Pousada de cabanas de madeira distribuídas entre as árvores, sem cortes no terreno.",
    descricao: "Cada cabana tem uma única grande abertura voltada para a vegetação e um deck elevado. A área comum reúne restaurante e piscina em torno de um jardim nativo.",
    materiais: "Madeira certificada, pedra, vidro",
    imagens: [
      { arquivo: "mata-1", largura: 1600, altura: 1067, alt: "Cabana de madeira com deck em meio à floresta", legenda: "Cabana com deck na floresta", unsplash: "kiv1ggvkgQk" },
      { arquivo: "mata-2", largura: 1600, altura: 1067, alt: "Interior de cabana com lareira", legenda: "Interior com lareira", unsplash: "bQTVoJHrkO0" },
      { arquivo: "mata-3", largura: 1600, altura: 1067, alt: "Suíte em madeira clara", legenda: "Suíte em madeira clara", unsplash: "WWYF8Lts8Ho" },
      { arquivo: "mata-4", largura: 1600, altura: 900, alt: "Piscina da área comum da pousada", legenda: "Piscina da área comum", unsplash: "TVvfTUQiT54" },
    ],
  },
  {
    id: "estudio-luz-norte",
    palavra: "Luz Norte",
    nome: "Estúdio Luz Norte",
    tipologia: "Interiores",
    local: "Curitiba, PR", ano: "2025",
    area: "92 m²",
    resumo: "Ateliê e moradia para uma ilustradora, desenhado em torno da luz difusa.",
    descricao: "Tons claros e marcenaria em madeira natural liberam a maior parede para a mesa de trabalho. A luz nunca entra direta: é rebatida por superfícies brancas.",
    materiais: "Freijó, cal, linho",
    imagens: [
      { arquivo: "norte-1", largura: 1600, altura: 1067, alt: "Sala de estar com vista para o jardim", legenda: "Estar com vista para o jardim", unsplash: "BOYGjCdPx9o" },
      { arquivo: "norte-2", largura: 1600, altura: 1172, alt: "Poltrona junto à janela do estúdio", legenda: "Poltrona junto à janela", unsplash: "Kh4tedFdHz4" },
      { arquivo: "norte-3", largura: 1600, altura: 1068, alt: "Detalhe da área de trabalho do ateliê", legenda: "Detalhe da área de trabalho", unsplash: "BlIhVfXbi9s" },
      { arquivo: "norte-4", largura: 1600, altura: 1068, alt: "Escada que leva ao mezanino", legenda: "Escada para o mezanino", unsplash: "tXxyqjaXvRs" },
    ],
  },
  {
    id: "edificio-cota-40",
    palavra: "Cota 40",
    nome: "Edifício Cota 40",
    tipologia: "Comercial",
    local: "Belo Horizonte, MG", ano: "2026",
    area: "6.400 m²",
    resumo: "Edifício de escritórios com fachada de lâminas verticais e térreo aberto para a cidade.",
    descricao: "O térreo é uma galeria pública com café e passagem entre duas ruas. As lâminas verticais variam conforme a orientação, reduzindo a carga térmica sem fechar a vista.",
    materiais: "Concreto branco, alumínio, vidro de controle solar",
    imagens: [
      { arquivo: "cota-1", largura: 1600, altura: 1061, alt: "Fachada de concreto com varandas do edifício", legenda: "Fachada em concreto com varandas", unsplash: "doEfe6C3F-A" },
      { arquivo: "cota-2", largura: 1600, altura: 589, alt: "Lâminas verticais da fachada norte", legenda: "Lâminas verticais da fachada norte", unsplash: "C274N2pBVUc" },
      { arquivo: "cota-3", largura: 1600, altura: 1140, alt: "Pavimento livre com pé-direito duplo", legenda: "Pavimento livre com pé-direito duplo", unsplash: "0-ypHJxt1-w" },
      { arquivo: "cota-4", largura: 1600, altura: 1067, alt: "Sala de reunião voltada para a rua", legenda: "Sala de reunião voltada para a rua", unsplash: "ov_ctAopIoI" },
    ],
  },
  ],

  /* ---------- 10. SERVIÇOS ---------- */
  // "foto" escolhe uma imagem de um projeto: id do projeto e posição da imagem na galeria (começa em 0).
  servicos: [
    {
      // Nome, descrição, lista de entregas e foto do serviço.
      titulo: "Arquitetura residencial",
      descricao: "Casas novas e reformas completas, do estudo do terreno à entrega das chaves.",
      itens: ["Estudo de implantação e insolação","Projeto legal e executivo","Coordenação de projetos complementares"],
      foto: { projeto: "casa-aresta", indice: 3 },
    },
    {
      titulo: "Design de interiores",
      descricao: "Apartamentos, casas e escritórios pensados a partir da rotina de quem usa.",
      itens: ["Layout e marcenaria","Paleta de materiais e cores","Iluminação e curadoria de peças"],
      foto: { projeto: "apartamento-patina", indice: 1 },
    },
    {
      titulo: "Arquitetura comercial",
      descricao: "Lojas, restaurantes e espaços de trabalho que traduzem a identidade de uma marca.",
      itens: ["Conceito espacial","Projeto de vitrine e exposição","Manual de implantação para novas unidades"],
      foto: { projeto: "loja-vertice", indice: 0 },
    },
    {
      titulo: "Mobiliário sob medida",
      descricao: "Peças únicas desenhadas para cada projeto e produzidas com marceneiros parceiros.",
      itens: ["Desenho e protótipo","Especificação de madeiras","Acompanhamento de produção"],
      foto: { projeto: "refugio-mata", indice: 2 },
    },
    {
      titulo: "Consultoria e viabilidade",
      descricao: "Antes de comprar um terreno ou imóvel, um estudo rápido do que é possível construir.",
      itens: ["Estudo de massa","Análise de legislação","Estimativa de custo e prazo"],
      foto: { projeto: "edificio-cota-40", indice: 1 },
    },
  ],

  /* ---------- 11. PROCESSO ---------- */
  processo: {
    titulo: "Cinco etapas, com entregas ao fim de cada uma.",
    subtitulo: "Toque em um número para ver o que acontece em cada etapa e o que entra no desenho. Durações ilustrativas para uma casa de médio porte.",
    // Legenda sob a planta.
    nota: "Desenho ilustrativo de uma casa.",
    // As planta tem cinco camadas, uma por etapa: mantenha cinco etapas.
    etapas: [
      {
        // Nome, duração completa, duração curta (botão), o que acontece e o que entra no desenho.
        titulo: "Escuta",
        duracao: "2 semanas",
        texto: "Visita ao lugar, conversas com a família ou a equipe, programa de necessidades e leitura do terreno ou do imóvel.",
        entraNoDesenho: "terreno, curvas de nível, norte e sol",
      },
      {
        titulo: "Estudo preliminar",
        duracao: "4 semanas",
        texto: "Partido arquitetônico, implantação, maquetes físicas de estudo e as primeiras imagens do projeto.",
        entraNoDesenho: "os volumes da casa",
      },
      {
        titulo: "Anteprojeto",
        duracao: "6 semanas",
        texto: "Plantas, cortes e fachadas definidos, materiais escolhidos e primeira estimativa de custo da obra.",
        entraNoDesenho: "paredes, portas, janelas e ambientes",
      },
      {
        titulo: "Projeto executivo",
        duracao: "10 semanas",
        texto: "Detalhamento completo, marcenaria, iluminação e projetos complementares compatibilizados.",
        entraNoDesenho: "medidas, marcenaria e bancadas",
      },
      {
        titulo: "Obra e curadoria",
        duracao: "a partir da semana 22, conforme a obra",
        duracaoCurta: "conforme a obra",
        texto: "Visitas semanais, aprovação de amostras, escolha de peças e entrega do espaço pronto para habitar.",
        entraNoDesenho: "móveis, deck e jardim",
      },
    ],
  },
};
