// Projeto Além: página do jogo (/projeto-alem/) e diário (/projeto-alem/diario/).
// O português está no próprio HTML; aqui ficam o inglês e a galeria.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var PASTA = '/assets/img/projeto-alem/';

  // Galeria: arquivo grande g-NN.webp + miniatura g-NN-p.webp. Para trocar uma foto, troque os dois.
  var FOTOS = [
    { arq: 'g-01', pt: 'A Pioneira a caminho do planeta', en: 'The Pioneira on its way to the planet' },
    { arq: 'g-02', pt: 'Descendo no deserto', en: 'Coming down in the desert' },
    { arq: 'g-03', pt: 'Duas naves capitais frente a frente', en: 'Two capital ships face to face' },
    { arq: 'g-04', pt: 'Rebocador puxando um asteroide', en: 'A tug hauling an asteroid' },
    { arq: 'g-05', pt: 'Dentro da Estação Meridiano', en: 'Inside Meridiano Station' },
    { arq: 'g-06', pt: 'Asteroide entrando na atmosfera', en: 'Asteroid entering the atmosphere' },
    { arq: 'g-07', pt: 'Nave acidentada pedindo socorro', en: 'A crashed ship calling for help' },
    { arq: 'g-08', pt: 'Torreta no convés, com o planeta ao fundo', en: 'Deck turret with the planet behind it' },
    { arq: 'g-09', pt: 'Porto Alvorada, uma base no deserto', en: 'Porto Alvorada, a base in the desert' },
    { arq: 'g-10', pt: 'Doca Sete, um estaleiro em órbita', en: 'Doca Sete, a shipyard in orbit' },
    { arq: 'g-11', pt: 'A batalha vista da ponte de comando', en: 'The battle seen from the bridge' },
    { arq: 'g-12', pt: 'Uma nave partida em duas', en: 'A ship broken in two' }
  ];

  // português: lido do HTML, para não manter o texto em dois lugares
  var pt = { paTitulo: 'Projeto Além · Flying Apollo Studios', diTitulo: 'Como gravamos o trailer · Projeto Além', paPrev: 'Foto anterior', paNext: 'Próxima foto', paOpen: 'Abrir foto' };
  document.querySelectorAll('main [data-t], .pa-hero [data-t]').forEach(function (el) { pt[el.getAttribute('data-t')] = el.textContent; });
  document.querySelectorAll('[data-t-alt]').forEach(function (el) { pt[el.getAttribute('data-t-alt')] = el.alt; });

  FAS.textos({ pt: pt, en: {
    paTitulo: 'Projeto Além · Flying Apollo Studios', paPrev: 'Previous photo', paNext: 'Next photo', paOpen: 'Open photo',
    paKicker: 'New game · in development',
    paLead: 'An open space game. You build your ship, pick where to go and figure out what to do once you get there.',
    paWatch: 'Watch the trailer', paPlat: 'In development for PC',
    paTrKicker: 'Trailer', paTrTitle: 'Almost three minutes out there',
    paTrText: 'A rescue in the desert, an asteroid dropped on a base and a fight between two huge ships. All of it recorded inside the game.',
    paInTitle: 'Space is yours to mess with',
    paIn1: 'There is no right path in Projeto Além. You can spend the whole night putting a ship together, go mine an asteroid, set up a base in the middle of the desert, or take a job at a station and see how it goes.',
    paIn2: 'Everything is made of blocks: hull, engines, tanks, doors, beds, cannons. You snap them in, hook them up to power and use them. Crash, and it breaks where it hit. Fixing it is on you.',
    paF1k: 'Building', paF1t: 'Ships, bases and six-wheeled rovers',
    paF1p: 'Start with a cockpit and an engine, then keep adding. Inside you can fit whatever you like: a command bridge, sleeping quarters, a workshop, a kitchen. Happy with it? Save the design and use it again.',
    paF2k: 'Machinery', paF2t: 'Things that actually work',
    paF2p: 'Rotors, solar panels that fold out, magnetic locks, pipes carrying ore to the refinery. Wire it all to a button panel and let the base run. There is even a drone that repairs your ship on its own.',
    paF3k: 'Exploration', paF3t: 'From space to the ground, no loading screen',
    paF3p: 'You leave orbit, cross the atmosphere and land. The ground can be dug up, and it keeps the marks of whatever fell on it. Along the way there are asteroids, stations, outposts and people calling for help on the radio.',
    paF4k: 'Combat', paF4t: 'When talking does not help',
    paF4p: 'Turrets, missiles, lasers, cannons and shields. Every shot takes a piece off, and a ship can break in half. If you would rather stay out of it, a good route and plenty of engine work too.',
    paAlt1: 'The Pioneira ship parked in the desert', paAlt2: 'Command bridge with consoles and screens', paAlt3: 'A base on the desert planet, among rock walls', paAlt4: 'Capital ship firing a broadside',
    paGaKicker: 'Images', paGaTitle: 'Shots taken in the game',
    paDiKicker: 'Development diary', paDiTitle: 'How we recorded the trailer', paDiLink: 'Read',
    paStTitle: 'When is it out?',
    paStText: 'We do not have a date yet. The game is in development and a lot of what you see here will change before release. Newsletter subscribers will be the first to know.',
    paStBtn: 'Get updates', paCredit: 'Sky imagery:',
    diTitulo: 'How we recorded the trailer · Projeto Além', diKicker: 'Projeto Além · Development diary', diH1: 'How we recorded the trailer',
    di1: 'The first Projeto Além trailer has 24 shots, and every one of them came from inside the game. The ships are made of the same blocks players use, the shots do real damage and the crater stays there afterwards. The only rehearsed part is the directing: we wrote the path of each ship and each camera, and the game does the rest.',
    diAlt1: 'Survivor waving at the rescue ship in the desert', diCap1: 'Distress calls are part of the game. This one got its own camera.',
    diS1: 'The asteroid',
    di2: 'In the second part, a ship tows an asteroid and drops it on a base. The impact opens the crater, throws dust into the air and knocks down whatever was nearby. In the first tests some walls were left hanging in the air with nothing under them. That one was on us: the base did not notice it had been split. We fixed it, and the fix applies to anything you build in the game.',
    diAlt2: 'The asteroid hitting the base', diCap2: 'The moment of impact.',
    diS2: 'Two very large ships',
    di3: 'The battle at the end took the most work. Two capital ships shoot at each other, with shields, turrets, fires on board and people running down the corridor. With every cannon firing at once the game stuttered. We went looking for the reason and found it where we least expected: in the maths behind the engine flames, not the gunfire.',
    diAlt3: 'Battle between two capital ships', diCap3: 'Every hole in the hull is a block that is no longer there.',
    diS3: 'And the recording',
    di4: 'Four recordings went in the bin before the one that counted. In one of them the game opened behind another window, and what we captured was the wrong screen. For the final version we only trimmed the black between scenes and adjusted the volume.',
    di5: 'The game is still in development, so what you see in the trailer may change. When there is news, it will show up here.',
    diBtn1: 'Watch the trailer', diBtn2: 'About the game'
  } });

  var foto = -1;
  function legenda(f) { return f[FAS.lang] || f.pt; }
  function pintar() {
    document.querySelectorAll('[data-t-alt]').forEach(function (el) { el.alt = FAS.t(el.getAttribute('data-t-alt')); });
    var g = $('paGaleria');
    if (!g) return;
    g.innerHTML = FOTOS.map(function (f, i) {
      return '<button type="button" data-abrir="' + i + '" aria-label="' + FAS.esc(FAS.t('paOpen') + ': ' + legenda(f)) + '"><img src="' + PASTA + f.arq + '-p.webp" width="640" height="360" loading="lazy" decoding="async" alt=""></button>';
    }).join('');
    if (foto >= 0) mostrar(foto);
  }
  function mostrar(i) {
    foto = (i + FOTOS.length) % FOTOS.length;
    var f = FOTOS[foto];
    $('fotoImg').src = PASTA + f.arq + '.webp';
    $('fotoImg').alt = $('fotoLegenda').textContent = legenda(f);
    $('fotoNum').textContent = (foto + 1) + ' / ' + FOTOS.length;
    $('fotoModal').classList.add('aberto');
    document.body.style.overflow = 'hidden';
  }
  function fechar() {
    if (foto < 0) return;
    var b = document.querySelector('[data-abrir="' + foto + '"]');
    foto = -1;
    $('fotoModal').classList.remove('aberto');
    document.body.style.overflow = '';
    if (b) b.focus({ preventScroll: true });
  }

  // vídeo mudo atrás do título: só no computador, sem economia de dados nem movimento reduzido
  function fundoEmVideo() {
    var c = navigator.connection;
    if (FAS.mobile() || (c && c.saveData) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('aria-hidden', 'true');
    v.src = '/assets/video/projeto-alem-fundo.mp4';
    v.addEventListener('playing', function () { v.classList.add('on'); });
    $('paFundo').appendChild(v);
    var p = v.play();
    if (p) p.catch(function () {});
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { var q = v.play(); if (q) q.catch(function () {}); } else v.pause();
    }).observe($('paFundo'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    FAS.montarTopo($('topo'), 'alem');
    FAS.montarRodape($('rodape'));
    FAS.aplicarTextos();
    pintar();
    FAS.aoTrocarIdioma(pintar);
    FAS.revelar();
    if (!$('paFundo')) return;
    fundoEmVideo();
    $('paVerTrailer').addEventListener('click', function () { var p = $('paVideo').play(); if (p) p.catch(function () {}); });
    $('paGaleria').addEventListener('click', function (e) {
      var b = e.target.closest('[data-abrir]');
      if (!b) return;
      mostrar(+b.getAttribute('data-abrir'));
      $('fotoModal').querySelector('[data-fechar-foto]').focus();
    });
    $('fotoModal').addEventListener('click', function (e) {
      var d = e.target.closest('[data-foto]');
      if (d) return mostrar(foto + +d.getAttribute('data-foto'));
      if (e.target === $('fotoModal') || e.target.closest('[data-fechar-foto]')) fechar();
    });
    document.addEventListener('keydown', function (e) {
      if (foto < 0) return;
      if (e.key === 'Escape') fechar();
      if (e.key === 'ArrowRight') mostrar(foto + 1);
      if (e.key === 'ArrowLeft') mostrar(foto - 1);
    });
  });
})();
