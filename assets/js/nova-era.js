// Nova Era: Land of Empires. Página do jogo (/nova-era/) e diário (/nova-era/diario/).
// O português está no próprio HTML; aqui ficam o inglês e a galeria.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var PASTA = '/assets/img/nova-era/';

  // Galeria: arquivo grande g-NN.webp + miniatura g-NN-p.webp. Para trocar uma foto, troque os dois.
  var FOTOS = [
    { arq: 'g-01', pt: 'O começo de uma vila', en: 'The start of a village' },
    { arq: 'g-02', pt: 'Colheita na lavoura', en: 'Harvest time in the fields' },
    { arq: 'g-03', pt: 'Uma casa subindo, viga por viga', en: 'A house going up, beam by beam' },
    { arq: 'g-04', pt: 'Muralha terminada, com gente de olho', en: 'The wall is done, and people came to look' },
    { arq: 'g-05', pt: 'Arqueiro na muralha, e visita chegando', en: 'An archer on the wall, and visitors on the way' },
    { arq: 'g-06', pt: 'Mosqueteiros marchando pela cidade', en: 'Musketeers marching through town' },
    { arq: 'g-07', pt: 'Canhão mirando a muralha', en: 'A cannon aimed at the wall' },
    { arq: 'g-08', pt: 'Cavalaria avançando pelo campo', en: 'Cavalry crossing the field' },
    { arq: 'g-09', pt: 'Uma torre que não aguentou', en: 'A tower that did not make it' },
    { arq: 'g-10', pt: 'Metralhadores e tanques nos anos 1940', en: 'Machine gunners and tanks in the 1940s' },
    { arq: 'g-11', pt: 'Consertando a casa depois do ataque', en: 'Fixing the house after the attack' },
    { arq: 'g-12', pt: 'A cidade inteira, dentro da muralha', en: 'The whole city, inside its walls' }
  ];

  // português: lido do HTML, para não manter o texto em dois lugares
  var pt = { neTitulo: 'Nova Era: Land of Empires · Flying Apollo Studios', diTitulo: 'Uma cidade por cena · Nova Era: Land of Empires', paPrev: 'Foto anterior', paNext: 'Próxima foto', paOpen: 'Abrir foto' };
  document.querySelectorAll('main [data-t], .pa-hero [data-t]').forEach(function (el) { pt[el.getAttribute('data-t')] = el.textContent; });
  document.querySelectorAll('[data-t-alt]').forEach(function (el) { pt[el.getAttribute('data-t-alt')] = el.alt; });

  FAS.textos({ pt: pt, en: {
    neTitulo: 'Nova Era: Land of Empires · Flying Apollo Studios', paPrev: 'Previous photo', paNext: 'Next photo', paOpen: 'Open photo',
    paKicker: 'New game · in development',
    paLead: 'A real-time strategy game. You start with a medieval village, live through three eras and hold the wall when the neighbours decide to show up.',
    paWatch: 'Watch the trailer', paPlat: 'In development for PC',
    paTrKicker: 'Trailer', paTrTitle: 'From the fields to the siege',
    paTrText: 'A village wakes up, grows and goes to war. Two and a half minutes, all of it recorded inside the game.',
    paInTitle: 'First the village, then the empire',
    paIn1: 'Every match starts small: a command center, four villagers and a hero. From there it is up to you. Where to plant, where the road goes, when to train soldiers and when it is wiser to put up another stretch of wall.',
    paIn2: 'Across the map, someone else is doing the same. Play against the computer or with friends. The last one standing wins.',
    paF1k: 'Village', paF1t: 'Everyone has a job to do',
    paF1p: 'Villagers farm, milk the cows, chop down trees, break rock and carry it all to the depot. Buildings go up in stages, with foundations, beams and a roof, and you can see who is working on each one.',
    paF2k: 'Three eras', paF2t: 'From swords to tanks',
    paF2p: 'A match runs through the Middle Ages, the 1800s and the 1940s. Each era brings new houses, clothes and troops. What you already had stays up, in the old style, until you decide to upgrade it.',
    paF3k: 'Siege', paF3t: 'A good wall is a tested wall',
    paF3p: 'Cannons open breaches, houses catch fire, towers fall into ruins. You defend with walls, gates, towers and trenches that fill with river water. Once the fight is over, the villagers go out and fix things.',
    paF4k: 'Commander or hero', paF4t: 'Watch from above or walk the street',
    paF4p: 'Run everything from above, like a classic strategy game, or take over the hero in first or third person. The hero fights, chops wood and helps on building sites alongside everyone else.',
    paAlt1: 'Villager milking a cow', paAlt2: 'City with 1940s buildings', paAlt3: 'Cannon fire opening a breach in the wall', paAlt4: '1940s street with an ox, a truck and villagers',
    paGaKicker: 'Images', paGaTitle: 'Shots taken in the game',
    paDiKicker: 'Development diary', paDiTitle: 'One city per scene', paDiLink: 'Read',
    paStTitle: 'When is it out?',
    paStText: 'We do not have a date yet. The game is in development and what you see here may change before release. Newsletter subscribers will be the first to know.',
    paStBtn: 'Get updates',
    diTitulo: 'One city per scene · Nova Era: Land of Empires', diKicker: 'Nova Era · Development diary', diH1: 'One city per scene',
    di1: 'The Nova Era: Land of Empires trailer has 32 scenes, and the game filmed them itself. We wrote a script with the position of every house, every soldier and the camera. The game reads it, builds everything from scratch, films a few seconds, takes it all down and moves on to the next one.',
    diAlt1: 'City seen from above', diCap1: 'This city exists for a few seconds. After the scene, the land is empty again.',
    diS1: 'Everybody in a red suit',
    di2: 'In the game, every person gets a random face, hair, outfit and height. When we set up the scenes, the draw kept giving the same result, and the main street filled up with twins in the same red suit. Now everyone who walks into a scene gets a draw of their own.',
    diAlt2: 'Villagers on a city street', diCap2: 'The street after the fix.',
    diS2: 'Soldiers do not wait for the camera',
    di3: 'The battles were a different kind of trouble. Soldiers spotted the enemy and charged before the scene began, so by the time the camera opened the fight was nearly over. The answer was to send the troops in only once we were already recording. The broken walls had a surprise too: on the inside, they glowed like light bulbs. We turned the light down and only the embers are left.',
    diAlt3: 'Villagers running from burning houses', diCap3: 'The shots and the damage are the same as in a match.',
    diS3: 'What is game and what is party',
    di4: 'Building, harvesting, combat, fire and repairs work this way in a match. The fireworks and the cheering were made for the trailer and, for now, only exist there.',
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
    v.src = '/assets/video/nova-era-fundo.mp4';
    v.addEventListener('playing', function () { v.classList.add('on'); });
    $('paFundo').appendChild(v);
    var p = v.play();
    if (p) p.catch(function () {});
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { var q = v.play(); if (q) q.catch(function () {}); } else v.pause();
    }).observe($('paFundo'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    FAS.montarTopo($('topo'), 'nova-era');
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
