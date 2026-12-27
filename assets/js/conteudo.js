// Conteudo publico da Home. Edite aqui: jogos, lojas, videos e bastidores.
// Video sem `youtube` mostra "Video ainda nao publicado"; capa sem `cover` mostra "Capa em breve".
(function () {
  'use strict';

  // Link de cada loja por jogo. Botao sem link nao aparece no site.
  // Ex.: play: 'https://play.google.com/store/apps/details?id=com.flyingapollo.raremin'
  // emDev: true = jogo ainda não lançado (não conta em "jogos publicados"). plataforma: texto fixo quando ainda não há loja.
  // pagina: endereço da página própria do jogo.
  var GAMES = [
    { id: 'nova-era', name: 'Nova Era: Land of Empires', icon: '/assets/img/nova-era/icone.webp',
      scene: '/assets/img/nova-era/hero.webp',
      shots: ['/assets/img/nova-era/vila.webp', '/assets/img/nova-era/eras.webp', '/assets/img/nova-era/cerco.webp'],
      stores: {}, emDev: true, plataforma: 'PC', pagina: '/nova-era/',
      pt: { genre: 'Estratégia em tempo real', tagline: 'Comece com uma vila, atravesse três eras e defenda o que você construiu.',
        desc: 'Você cuida de uma vila medieval até ela virar uma cidade dos anos 1940. Plante, construa, treine tropas e aguente o cerco, jogando contra o computador ou com amigos. Dá para comandar do alto ou descer e controlar o herói.',
        price: 'Em desenvolvimento', priceNote: 'Ainda sem data de lançamento', rating: 'Primeiro no computador' },
      en: { genre: 'Real-time strategy', tagline: 'Start with a village, live through three eras and defend what you built.',
        desc: 'Look after a medieval village until it becomes a 1940s city. Farm, build, train troops and hold out through the siege, against the computer or with friends. Command from above, or step down and control the hero.',
        price: 'In development', priceNote: 'No release date yet', rating: 'On computers first' } },
    { id: 'projeto-alem', name: 'Projeto Além', icon: '/assets/img/projeto-alem/icone.webp',
      scene: '/assets/img/projeto-alem/hero.webp',
      shots: ['/assets/img/projeto-alem/construir.webp', '/assets/img/projeto-alem/explorar.webp', '/assets/img/projeto-alem/combate.webp'],
      stores: {}, emDev: true, plataforma: 'PC', pagina: '/projeto-alem/',
      pt: { genre: 'Espaço aberto · Construção', tagline: 'Monte sua nave, escolha um rumo e viva a sua aventura. O espaço está aberto.',
        desc: 'Nosso novo jogo se passa num espaço aberto, sem caminho obrigatório. Você constrói as naves, as bases e os mecanismos que quiser, bloco por bloco, e sai por aí: minerar, negociar, socorrer alguém ou comprar uma briga.',
        price: 'Em desenvolvimento', priceNote: 'Ainda sem data de lançamento', rating: 'Primeiro no computador' },
      en: { genre: 'Open space · Building', tagline: 'Build your ship, pick a heading and live your own adventure. Space is wide open.',
        desc: 'Our new game takes place in open space, with no set path. You build the ships, bases and machinery you want, block by block, and head out: mine, trade, rescue someone or pick a fight.',
        price: 'In development', priceNote: 'No release date yet', rating: 'On computers first' } },
    { id: 'fallstate', name: 'Fallstate: Claim the World', icon: '/assets/img/games/fallstate-icon.png',
      scene: null, shots: [],
      stores: { play: '', apple: '' },
      pt: { genre: 'Estratégia', tagline: 'Conquiste territórios, erga sua base e reivindique o mundo, um pedaço de cada vez.',
        desc: 'Em Fallstate você começa com uma única base e expande seu domínio pelo mapa. Gerencie recursos, fortaleça suas posições e decida quando avançar. Cada território conquistado muda o equilíbrio do mundo.',
        price: 'Grátis', priceNote: 'Com compras opcionais no app', rating: 'Classificação na loja' },
      en: { genre: 'Strategy', tagline: 'Conquer territory, raise your base and claim the world, one piece at a time.',
        desc: 'In Fallstate you start with a single base and expand your reach across the map. Manage resources, fortify your positions and choose when to push forward. Every territory you take shifts the balance of the world.',
        price: 'Free', priceNote: 'Optional in-app purchases', rating: 'Rating shown on store' } },
    { id: 'rare-minerals', name: 'Rare Minerals Inc.', icon: '/assets/img/games/rare-minerals-icon.png',
      scene: null, shots: [],
      stores: { play: '', apple: '' },
      pt: { genre: 'Idle · Tycoon', tagline: 'Perfure mais fundo, encontre gemas raras e transforme uma mina pequena em um império.',
        desc: 'Comece com uma broca simples e cave camada por camada. Descubra rubis, esmeraldas e safiras, melhore seus equipamentos e automatize a operação até ter a maior mineradora do subsolo.',
        price: 'Grátis', priceNote: 'Com anúncios e compras no app', rating: 'Classificação na loja' },
      en: { genre: 'Idle · Tycoon', tagline: 'Drill deeper, find rare gems and turn a small mine into an empire.',
        desc: 'Start with a simple drill and dig layer by layer. Uncover rubies, emeralds and sapphires, upgrade your gear and automate the operation until you run the biggest mining company underground.',
        price: 'Free', priceNote: 'Ads and in-app purchases', rating: 'Rating shown on store' } },
    { id: 'shelf-and-sell', name: 'Shelf & Sell', icon: '/assets/img/games/shelf-and-sell-icon.png',
      scene: null, shots: [],
      stores: { play: '', apple: '', steam: '' },
      pt: { genre: 'Simulação', tagline: 'Abasteça as prateleiras, defina os preços e faça a lojinha do bairro virar o maior mercado da cidade.',
        desc: 'Gerencie seu próprio mercado: organize prateleiras, escolha produtos, ajuste preços e atenda clientes. Reinvista os lucros para ampliar a loja, contratar funcionários e desbloquear novas seções.',
        price: 'Grátis', priceNote: 'Com compras opcionais no app', rating: 'Classificação na loja' },
      en: { genre: 'Simulation', tagline: 'Stock the shelves, set the prices and turn the corner shop into the biggest market in town.',
        desc: 'Run your own store: arrange shelves, pick products, tune prices and serve customers. Reinvest your profits to expand, hire staff and unlock new sections.',
        price: 'Free', priceNote: 'Optional in-app purchases', rating: 'Rating shown on store' } }
  ];
  // scene: imagem de fundo do hero, ideal 2560x1440 (16:9), JPG/WebP <= 500 KB, assunto nos 60% da direita.
  // shots: ate 3 capturas 16:9 para o modal do jogo, ex.: ['/assets/img/games/rare-1.webp'].

  var STORES = {
    play: { name: 'Google Play', mark: 'G', plat: 'Android', pt: 'Disponível no', en: 'Get it on' },
    apple: { name: 'App Store', mark: 'A', plat: 'iOS', pt: 'Baixar na', en: 'Download on the' },
    steam: { name: 'Steam', mark: 'S', plat: 'PC', pt: 'Disponível na', en: 'Available on' }
  };

  // youtube: so o ID do video (ex.: 'dQw4w9WgXcQ'). arquivo: video .mp4 do proprio site (usado se nao houver youtube). cover: capa 16:9 opcional.
  // DEVLOG com `pagina` vira artigo: o botao mostra "Ler" e abre a pagina.
  // Anterior (sem capa nem video): label 'Devlog #07', pt 'Construindo o Bioma Vulcânico', en 'Building the Volcanic Biome'.
  // Anterior: cover '/assets/img/projeto-alem/diario.webp', pagina '/projeto-alem/diario/', label 'Projeto Além', pt 'Como gravamos o trailer', en 'How we recorded the trailer'.
  var DEVLOG = { youtube: null, cover: '/assets/img/nova-era/diario.webp', pagina: '/nova-era/diario/', label: 'Nova Era: Land of Empires',
    pt: 'Uma cidade por cena', en: 'One city per scene' };
  var TRAILERS = [
    { game: 'Nova Era: Land of Empires', kind: 'trailer', youtube: null, arquivo: '/assets/video/nova-era-trailer.mp4', cover: '/assets/img/nova-era/capa-trailer.webp' },
    { game: 'Projeto Além', kind: 'trailer', youtube: null, arquivo: '/assets/video/projeto-alem-trailer.mp4', cover: '/assets/img/projeto-alem/capa-trailer.webp' },
    { game: 'Fallstate: Claim the World', kind: 'trailer', youtube: null, cover: null },
    { game: 'Rare Minerals Inc.', kind: 'gameplay', youtube: null, cover: null },
    { game: 'Shelf & Sell', kind: 'preview', youtube: null, cover: null }
  ];

  // Projetos publicos (secao Bastidores): [titulo, etapa] em cada idioma e progresso em %.
  // Textos vindos do design: ajuste para o andamento real. Sem `pct`, a barra nao aparece.
  var WIP = [
    { game: 'Nova Era: Land of Empires', icon: '/assets/img/nova-era/icone.webp', pt: ['Novo jogo de estratégia', 'Em desenvolvimento'], en: ['New strategy game', 'In development'] },
    { game: 'Projeto Além', icon: '/assets/img/projeto-alem/icone.webp', pt: ['Novo jogo de espaço aberto', 'Em desenvolvimento'], en: ['New open space game', 'In development'] },
    { game: 'Rare Minerals Inc.', icon: '/assets/img/games/rare-minerals-icon.png', pt: ['Versão 2.0 · Bioma Vulcânico', 'Beta'], en: ['Version 2.0 · Volcanic Biome', 'Beta'], pct: 82 },
    { game: 'Fallstate', icon: '/assets/img/games/fallstate-icon.png', pt: ['Atualização 1.4 · Alianças', 'Produção'], en: ['Update 1.4 · Alliances', 'Production'], pct: 64 },
    { game: 'Shelf & Sell', icon: '/assets/img/games/shelf-and-sell-icon.png', pt: ['Chegando ao PC pela Steam', 'Alpha'], en: ['Coming to PC on Steam', 'Alpha'], pct: 45 },
  ];

  window.FAS_CONTEUDO = { GAMES: GAMES, STORES: STORES, DEVLOG: DEVLOG, TRAILERS: TRAILERS, WIP: WIP };
})();
