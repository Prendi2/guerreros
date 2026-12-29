/* Estudio: mapa interactivo del ser humano y práctica de particular y universal.
   Recibe lo que necesita de app.js: { h, SFX, shuffle, save, av (progreso de estudio), pensar, tema } */
window.SerHumano = (function () {
  var C, H = HUMANO, U = UNIVERSAL, subM = 'explora', subU = 'jardin', escI = 0;
  function F(id) { return H.fac.filter(function (f) { return f[0] === id; })[0]; }
  function G(id) { return H.grupos.filter(function (g) { return g[0] === id; })[0]; }
  /* los tres niveles: verde, azules y amarillo */
  var NIVELES = { veg: ['Vegetativo', '#4fd06f', ['veg']], sen: ['Sensitivo', '#4aa8ff', ['ext', 'int', 'ape']], esp: ['Intelectivo', '#ffd447', ['esp']] };
  function nivel(g) { return g === 'veg' || g === 'esp' ? g : 'sen'; }
  function col(f) { return G(f[2])[2]; }
  function tabs(lista, val, fn, etiqueta) {
    return C.h('div', { class: 'tabs', role: 'group', 'aria-label': etiqueta }, lista.map(function (q) {
      return C.h('button', { class: 'chip' + (val === q[0] ? ' on' : ''), 'aria-pressed': val === q[0] ? 'true' : 'false', onclick: function () { C.SFX.click(); fn(q[0]); } }, [q[1]]);
    }));
  }

  /* ---------- La figura ---------- */
  function zona(id, dentro) { var f = F(id); return '<g class="z z-' + id + '" data-f="' + id + '" style="--c:' + col(f) + '" tabindex="0" role="button" aria-label="' + f[1] + '">' + dentro + '</g>'; }
  function orbe(x, y, icono) { return '<circle class="halo" cx="' + x + '" cy="' + y + '" r="44"/><circle class="a" cx="' + x + '" cy="' + y + '" r="29"/>' + icono; }
  /* parte según el avatar; el alumno puede cambiarla */
  function esMujer() { var v = C.av().huM; return v == null ? !!C.mujer : !!v; }
  function figura() {
    var X = FIGURA[esMujer() ? 'mujer' : 'hombre'], rayos = '', i, a; for (i = 0; i < 12; i++) { a = i * Math.PI / 6; rayos += 'M' + (92 + Math.cos(a) * 35).toFixed(1) + ' ' + (62 + Math.sin(a) * 35).toFixed(1) + 'L' + (92 + Math.cos(a) * 43).toFixed(1) + ' ' + (62 + Math.sin(a) * 43).toFixed(1); }
    function niv(n, y, w, t) { return '<g class="niv" data-n="' + n + '" style="--c:' + NIVELES[n][1] + '"><rect x="' + (692 - w) + '" y="' + y + '" width="' + w + '" height="56" rx="5"/><text x="' + (692 - w / 2) + '" y="' + (y + 36) + '">' + t + '</text></g>'; }
    return '<svg viewBox="0 0 700 850" class="hum" role="group" aria-label="Figura del ser humano con sus facultades">' +
      '<defs><radialGradient id="hu-f" cx="33%" cy="42%" r="78%"><stop offset="0" stop-color="#33405a"/><stop offset=".5" stop-color="#151c2c"/><stop offset="1" stop-color="#07090f"/></radialGradient>' +
      '<linearGradient id="hu-c" gradientUnits="userSpaceOnUse" x1="-150" y1="0" x2="150" y2="0"><stop offset="0" stop-color="#5d5850"/><stop offset=".3" stop-color="#a39b8c"/><stop offset=".45" stop-color="#cfc6b4"/><stop offset=".62" stop-color="#a0988a"/><stop offset="1" stop-color="#4b473f"/></linearGradient>' +
      '<linearGradient id="hu-p" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#57524a"/><stop offset=".6" stop-color="#a89f90"/><stop offset="1" stop-color="#d6cdbb"/></linearGradient>' +
      '<filter id="hu-b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '<g id="hu-sil">' + X.sil + '</g><clipPath id="hu-tor"><path d="' + X.torso + '"/></clipPath><clipPath id="hu-cer"><path d="M-90-22C-92-72-56-100-10-101 34-101 62-78 64-46 64-26 38-18 14-12-10-4-28 14-54 12-78 10-88 0-90-22Z"/></clipPath></defs>' +
      '<rect class="fon" width="700" height="850" fill="url(#hu-f)"/>' +
      '<g class="cielo"><circle cx="230" cy="420" r="205"/><circle cx="230" cy="420" r="300"/><circle cx="230" cy="420" r="395"/></g>' +
      '<ellipse cx="230" cy="806" rx="120" ry="13" fill="#000" opacity=".5"/>' +
      '<g transform="translate(230 0)"><use href="#hu-sil" class="alma"/><use href="#hu-sil" class="canto"/>' + (X.peloA ? '<path class="pelo" d="' + X.peloA + '"/>' : '') + '<use href="#hu-sil" class="piedra"/>' +
      '<g class="som" filter="url(#hu-b)">' + X.som + '<path d="' + X.cara.luz + '"/></g><g class="lin">' + X.lin + '<path d="' + X.cen + '"/><path d="' + X.cara.lin + '"/></g>' +
      '<g clip-path="url(#hu-tor)"><path class="ropa" d="' + X.ropa + '"/></g><path class="labio" d="' + X.cara.labio + '"/><path class="ojos" d="' + X.cara.ojo + '"/><path class="pelo" d="' + X.pelo + '"/>' +
      '<g class="z z-piel" data-f="tacto" style="--c:' + col(F('tacto')) + '"><use href="#hu-sil" class="borde"/></g>' +
      zona('movimiento', '<g class="a">' + X.pierna + '</g><path class="tr" d="M-66 640h-34M-62 672h-50M-64 704h-30M66 640h34M62 672h50M64 704h30"/>') +
      zona('tacto', '<g class="a">' + X.mano + '</g><path class="tr" d="M-164 446q-10 24 0 50M164 446q10 24 0 50"/>') +
      zona('crecimiento', '<path class="a" d="M-45 470c-7-8 3-17 10-10 9-7 18 2 11 11l-1 84c9 8-1 19-9 12-7 7-18-1-10-11zM45 470c7-8-3-17-10-10-9-7-18 2-11 11l1 84c-9 8 1 19 9 12 7 7 18-1 10-11z"/>') +
      zona('nutricion', '<path class="a" d="M-2 284c8-3 11 6 12 15 12-7 30 1 30 21 0 25-24 38-44 31-14-5-18-18-9-24 13-7 13-20 11-43z"/>') +
      zona('reproduccion', '<path class="a" d="M0 428v-20c-17 2-25-9-24-23 15 0 24 8 24 19 0-13 9-23 25-23 1 16-8 27-25 27z"/>') +
      zona('concupiscible', '<path class="a" d="M36 254c-27-18-34-34-31-46 5-14 24-14 31 0 7-14 26-14 31 0 3 12-4 28-31 46z"/>') +
      zona('irascible', '<path class="a" d="M-36 256c-21-2-29-19-21-34 4-8 11-12 11-23 10 4 14 11 14 19 5-4 7-9 6-17 14 11 19 26 14 40-4 10-13 15-24 15z"/>') + '</g>' +
      '<path class="arco" d="M120 74C156 92 172 92 188 82M340 74C304 92 288 92 272 82"/>' +
      zona('inteligencia', orbe(92, 62, '<path class="ic" d="' + rayos + '"/><path class="ic" d="M76 62q16-18 32 0q-16 18-32 0z"/><circle class="icf" cx="92" cy="62" r="5"/>')) +
      zona('voluntad', orbe(368, 62, '<circle class="ic" cx="368" cy="62" r="17"/><path class="icf" d="M368 40l7 20-7 24-7-24z"/>')) +
      '<path class="lup-l" d="M268 108L420 176M262 132L446 372"/><circle class="lupa" cx="546" cy="262" r="146"/>' +
      '<clipPath id="hu-lup"><circle cx="546" cy="262" r="143"/></clipPath><g clip-path="url(#hu-lup)"><g transform="translate(546 268)"><path class="perf" d="' + X.perf + '"/><path class="pelo" d="' + X.peloP + '"/>' +
      '<path class="lin ceja" d="M42-20q18-13 36-5"/><path class="lin" d="M76 100q-14 6-30 2M88 65q-10 2-20-2M34 60q-4 26-18 46"/><g class="cer" clip-path="url(#hu-cer)"><path class="cer-f" d="M-100-110H80V30H-100z"/>' +
      zona('sensorio', '<path class="a" d="M32-130H90V20H32C46-20 46-60 32-130Z"/>') + zona('imaginacion', '<path class="a" d="M-8-130H29C43-60 43-20 29 20H-8C6-20 6-70-8-130Z"/>') +
      zona('cogitativa', '<path class="a" d="M-50-130H-11C3-70 3-20-11 20H-50C-36-20-36-70-50-130Z"/>') + zona('memoria', '<path class="a" d="M-110-130H-53C-39-70-39-20-53 20H-110Z"/>') +
      '<path class="surco" d="M-84-34q14-16 24 0t22-4M-74-64q14-14 24 2t20-6M-60-10q16-12 26 2M-24-84q12 14 24 2t22 8M-22-48q14-12 22 4t20-4M-14-18q14-10 26 0M30-66q12-10 20 6M32-36q12-8 24 4"/></g>' +
      zona('vista', '<path class="a" d="M46-6q16-15 32-3q-13 15-32 3z"/><circle class="icf" cx="66" cy="-7" r="4.5"/><path class="tr" d="M96-22l22-8M98-10h24"/>') +
      zona('oido', '<path class="a" d="' + X.oreja + '"/><path class="tr" d="M-40 14q-9 16 0 32M-50 8q-13 22 0 44"/>') +
      zona('olfato', '<path class="a" d="M85 6c5 10 16 19 20 27 1 6-8 8-15 8-10 0-15-6-12-14 2-6 5-12 7-21z"/><path class="tr" d="M112 24q7-8 14 0M112 40q7 8 14 0"/>') +
      zona('gusto', '<path class="a" d="M64 60q12-7 24-10q9 2 8 7-3 5-8 8 6 3 6 8-2 6-10 7-14-4-20-20z"/>') + '</g></g>' +
      '<text class="niv-t" x="692" y="630">Tres niveles</text>' + niv('esp', 640, 170, 'Intelectivo') + niv('sen', 702, 240, 'Sensitivo') + niv('veg', 764, 310, 'Vegetativo') +
      '<g class="rot" aria-live="polite"></g></svg>';
  }
  /* prende las facultades de la lista; el resto se apaga */
  function prende(svg, ids, rotulo) {
    svg.classList.toggle('foco', !!ids.length);
    svg.classList.toggle('espiritu', ids.indexOf('inteligencia') >= 0 || ids.indexOf('voluntad') >= 0);
    [].forEach.call(svg.querySelectorAll('.z'), function (z) { z.classList.toggle('on', ids.indexOf(z.getAttribute('data-f')) >= 0); });
    var r = svg.querySelector('.rot'); r.innerHTML = '';
    if (rotulo) { r.innerHTML = '<rect x="396" y="436" width="296" height="58" rx="6"/><text x="544" y="474"></text>'; r.lastChild.textContent = rotulo; r.firstChild.style.stroke = ids.length && F(ids[0]) ? col(F(ids[0])) : ''; }
  }
  function alNivel(svg, fn) { [].forEach.call(svg.querySelectorAll('.niv'), function (g) { var n = g.getAttribute('data-n'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Nivel ' + NIVELES[n][0].toLowerCase()); g.addEventListener('click', function () { fn(n); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(n); } }); }); }
  function delNivel(n) { return H.fac.filter(function (f) { return nivel(f[2]) === n; }).map(function (f) { return f[0]; }); }
  function alTocar(svg, elegir, mirar) {
    function de(e) { var z = e.target.closest && e.target.closest('.z'); return z && z.getAttribute('data-f'); }
    svg.addEventListener('click', function (e) { var f = de(e); if (f) elegir(f); });
    svg.addEventListener('keydown', function (e) { var f = de(e); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(f); } });
    if (mirar) {
      svg.addEventListener('pointerover', function (e) { if (e.pointerType !== 'touch') mirar(de(e)); });
      svg.addEventListener('pointerleave', function () { mirar(null); });
      svg.addEventListener('focusin', function (e) { var f = de(e); if (f && e.target.matches(':focus-visible')) mirar(f); });
    }
  }
  var QUIEN = { 3: 'La tienen las plantas, los animales y las personas.', 2: 'La tienen los animales y las personas.', 1: 'Entre los seres vivos que vemos, solo la persona la tiene.' };
  function ficha(f) {
    var g = G(f[2]);
    return C.h('div', { class: 'hu-ficha', style: '--c:' + col(f) }, [C.h('small', { class: 'hu-g' }, ['Nivel ' + NIVELES[nivel(f[2])][0].toLowerCase() + (nivel(f[2]) === 'sen' ? ' · ' + g[1] : '')]), C.h('h3', {}, [f[1]]), C.h('p', { class: 'hu-que' }, [f[3]]),
      C.h('b', { class: 'hu-t' }, [f[2] === 'ape' && f[0] !== 'movimiento' ? 'Sus afectos' : 'Sus operaciones']), C.h('ul', { class: 'hu-ops' }, f[4].map(function (o) { return C.h('li', {}, [o]); })),
      C.h('p', {}, [C.h('b', {}, ['Por ejemplo: ']), f[5]]), C.h('p', { class: 'hu-quien q' + f[6] }, [QUIEN[f[6]]]), f[7] ? C.h('p', { class: 'hu-ojo' }, [f[7]]) : null]);
  }
  function lienzo() { var d = C.h('div', { class: 'hu-fig', html: figura() }); return { caja: d, svg: d.firstChild }; }

  function mapa(app, ctx) {
    C = ctx; var sec = C.h('div', { class: 'panel hu' }); app.appendChild(sec);
    (function pinta() {
      sec.innerHTML = '';
      sec.appendChild(C.h('h2', {}, ['El mapa del ser humano']));
      sec.appendChild(tabs([['explora', 'Explorar'], ['seres', 'Planta, perro o persona'], ['afectos', 'Los afectos'], ['accion', 'En acción'], ['reto', 'Encuéntrala']], subM, function (v) { subM = v; pinta(); }, 'Formas de usar el mapa'));
      var L = lienzo(), m = esMujer();
      L.caja.appendChild(C.h('div', { class: 'hu-hm', role: 'group', 'aria-label': 'Figura' }, [['Hombre', false], ['Mujer', true]].map(function (q) { return C.h('button', { class: m === q[1] ? 'on' : '', 'aria-pressed': m === q[1] ? 'true' : 'false', onclick: function () { C.SFX.click(); C.av().huM = q[1]; C.save(); pinta(); } }, [q[0]]); })));
      var lado = C.h('div', { class: 'hu-lado' });
      var guia = C.h('p', { class: 'hu-guia' });
      sec.appendChild(guia); sec.appendChild(C.h('div', { class: 'hu-dos' }, [L.caja, lado]));
      ({ explora: explora, seres: seres, afectos: verAfectos, accion: accion, reto: reto })[subM](L.svg, lado, guia);
      sec.appendChild(C.h('p', { class: 'muted small' }, ['Los lugares del mapa ayudan a recordar; no son un plano del cuerpo. Es una sola persona la que siente, entiende y quiere.']));
    })();
  }
  function explora(svg, lado, guia) {
    var fijo = null, v = C.av().hu = C.av().hu || {}, det = C.h('div', { class: 'hu-det' }), lista = C.h('div', { class: 'hu-lista' }), cuenta = C.h('p', { class: 'muted small' });
    guia.textContent = 'Pasa el mouse por la figura, o tócala, y mira qué facultad se ilumina. Haz clic para dejarla fija.';
    function muestra(id) {
      det.innerHTML = '';
      if (!id) { prende(svg, []); det.appendChild(C.h('div', { class: 'hu-ficha vacia' }, [C.h('h3', {}, ['¿Qué puede hacer un ser humano?']), C.h('p', {}, ['Cada luz es una facultad: un poder para realizar un tipo de acción. Hay ' + H.fac.length + '. Recórrelas todas.'])])); }
      else { var f = F(id); prende(svg, [id], f[1]); det.appendChild(ficha(f)); if (H.afectos[id]) { if (fijo === id) det.appendChild(afectos(id)); else det.appendChild(C.h('p', { class: 'hu-guia' }, ['Haz clic y se abre el mapa de sus afectos.'])); } }
      [].forEach.call(lista.querySelectorAll('[data-f]'), function (b) { b.classList.toggle('on', b.getAttribute('data-f') === id); });
    }
    alNivel(svg, function (n) {
      C.SFX.click(); fijo = null; muestra(null); prende(svg, delNivel(n), 'Nivel ' + NIVELES[n][0].toLowerCase()); svg.querySelector('.rot rect').style.stroke = NIVELES[n][1];
      det.innerHTML = ''; det.appendChild(C.h('div', { class: 'hu-ficha', style: '--c:' + NIVELES[n][1] }, [C.h('h3', {}, ['Nivel ' + NIVELES[n][0].toLowerCase()]), C.h('p', { class: 'hu-que' }, [H.niveles[n]]), C.h('ul', { class: 'hu-ops' }, delNivel(n).map(function (i) { return C.h('li', { style: 'border-color:' + col(F(i)) }, [F(i)[1]]); }))]));
    });
    function grupo(g) { var ids = H.fac.filter(function (f) { return f[2] === g[0]; }).map(function (f) { return f[0]; }); fijo = null; muestra(null); prende(svg, ids, g[1]); det.innerHTML = ''; det.appendChild(C.h('div', { class: 'hu-ficha', style: '--c:' + g[2] }, [C.h('h3', {}, [g[1]]), C.h('p', { class: 'hu-que' }, [g[3]]), C.h('ul', { class: 'hu-ops' }, ids.map(function (i) { return C.h('li', {}, [F(i)[1]]); }))])); }
    function anota(id) { if (!v[id]) { v[id] = 1; C.save(); } var n = H.fac.filter(function (f) { return v[f[0]]; }).length; cuenta.textContent = n === H.fac.length ? '¡Recorriste las ' + n + ' facultades! Ahora prueba «Encuéntrala».' : 'Has estudiado ' + n + ' de ' + H.fac.length + '.'; [].forEach.call(lista.querySelectorAll('[data-f]'), function (b) { b.classList.toggle('visto', !!v[b.getAttribute('data-f')]); }); }
    function elige(id) { C.SFX.click(); fijo = fijo === id ? null : id; muestra(fijo); if (fijo) anota(id); }
    H.grupos.forEach(function (g) {
      lista.appendChild(C.h('div', { class: 'hu-fila', style: '--c:' + g[2] }, [C.h('button', { class: 'hu-gr', onclick: function () { C.SFX.click(); grupo(g); } }, [g[1]])].concat(H.fac.filter(function (f) { return f[2] === g[0]; }).map(function (f) {
        return C.h('button', { class: 'hu-b', style: '--c:' + col(f), 'data-f': f[0], onclick: function () { elige(f[0]); } }, [f[1].replace('Apetito c', 'C').replace('Apetito i', 'I')]);
      }))));
    });
    alTocar(svg, elige, function (id) { muestra(id || fijo); });
    lista.appendChild(cuenta); lado.appendChild(det); lado.parentNode.classList.add('con-lista'); lado.parentNode.appendChild(lista);
    muestra(null); anotaInicial();
    function anotaInicial() { var n = H.fac.filter(function (f) { return v[f[0]]; }).length; cuenta.textContent = 'Has estudiado ' + n + ' de ' + H.fac.length + '.'; [].forEach.call(lista.querySelectorAll('[data-f]'), function (b) { b.classList.toggle('visto', !!v[b.getAttribute('data-f')]); }); }
  }
  function seres(svg, lado, guia) {
    guia.textContent = 'Elige un ser vivo y mira qué parte de este mapa comparte con nosotros.';
    var det = C.h('div', { 'aria-live': 'polite' }), bs = C.h('div', { class: 'hu-seres' });
    function pon(s) {
      var ids = H.fac.filter(function (f) { return f[6] >= s[0]; }).map(function (f) { return f[0]; });
      prende(svg, ids, s[1] + ': ' + ids.length + ' de ' + H.fac.length); svg.querySelector('.rot rect').style.stroke = '#ffd447';
      [].forEach.call(bs.children, function (b) { var o = b.getAttribute('data-s') === String(s[0]); b.classList.toggle('on', o); b.setAttribute('aria-pressed', o ? 'true' : 'false'); });
      det.innerHTML = ''; det.appendChild(C.h('div', { class: 'hu-ficha', style: '--c:' + ({ 3: '#4fd06f', 2: '#4aa8ff', 1: '#ffd447' })[s[0]] }, [C.h('h3', {}, [s[1]]), C.h('p', {}, [s[2]]), C.h('ul', { class: 'hu-ops' }, H.grupos.filter(function (g) { return H.fac.some(function (f) { return f[2] === g[0] && f[6] >= s[0]; }); }).map(function (g) { return C.h('li', { style: 'border-color:' + g[2] }, [g[1]]); }))]));
    }
    H.seres.forEach(function (s) { bs.appendChild(C.h('button', { class: 'hu-ser', 'data-s': s[0], onclick: function () { C.SFX.click(); pon(s); } }, [s[1]])); });
    lado.appendChild(bs); lado.appendChild(det);
    lado.appendChild(C.pensar('', '¿La diferencia entre el perro y la persona es solo de cantidad, como tener mejor olfato?', 'No. El perro nos gana en olfato y en oído, y sigue siendo perro. Entender y querer no son «más» de lo mismo: son otra clase de poder, que alcanza lo universal.'));
    lado.appendChild(C.h('button', { class: 'btn', onclick: function () { C.SFX.click(); C.irUniversal(); } }, ['Practicar esta diferencia →']));
    pon(H.seres[0]);
  }
  /* mapa de los afectos: bien y mal en columnas, el contrario se ilumina junto con el elegido */
  function afectos(id) {
    var A = H.afectos[id], caja = C.h('div', { class: 'af', role: 'group', 'aria-label': 'Afectos del ' + F(id)[1].toLowerCase() }), det = C.h('div', { class: 'af-det', 'aria-live': 'polite' }), fijo = null, bs = {};
    function ver(k) {
      var a = A.l.filter(function (x) { return x[0] === k; })[0];
      Object.keys(bs).forEach(function (i) { bs[i].classList.toggle('on', i === k); bs[i].classList.toggle('con', !!a && a[4] === i); });
      det.innerHTML = '';
      if (!a) { det.appendChild(C.h('p', { class: 'muted' }, ['Pasa el mouse por un afecto, o tócalo.'])); return; }
      det.className = 'af-det ' + a[3];
      det.appendChild(C.h('p', { class: 'af-def' }, [C.h('b', {}, [a[0] + ': ']), a[1]])); det.appendChild(C.h('p', {}, [C.h('b', {}, ['En un partido: ']), a[2]]));
      det.appendChild(C.h('p', { class: 'muted small' }, [a[4] ? 'Su contrario: ' + a[4].toLowerCase() + '.' : 'Va sola: no tiene contrario.']));
    }
    function boton(a) {
      var b = bs[a[0]] = C.h('button', { class: 'af-b ' + a[3], onclick: function () { C.SFX.click(); fijo = fijo === a[0] ? null : a[0]; ver(fijo || a[0]); } }, [a[0]]);
      b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') ver(a[0]); }); b.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') ver(fijo); }); b.addEventListener('focus', function () { if (b.matches(':focus-visible')) ver(a[0]); });
      return b;
    }
    caja.appendChild(C.h('div', { class: 'af-raiz' }, [F(id)[1]])); caja.appendChild(C.h('p', { class: 'af-mira' }, [A.mira]));
    caja.appendChild(C.h('div', { class: 'af-t' }, [C.h('span', {}, [''])].concat(A.col.map(function (c) { return C.h('b', { class: 'af-c' }, [c]); }))));
    A.fil.forEach(function (t, i) { caja.appendChild(C.h('div', { class: 'af-t' }, [C.h('span', { class: 'af-f' }, [t]), boton(A.l[i * 2]), boton(A.l[i * 2 + 1])])); });
    if (A.l[A.fil.length * 2]) caja.appendChild(C.h('div', { class: 'af-t sola' }, [C.h('span', { class: 'af-f' }, [A.sola]), boton(A.l[A.fil.length * 2])]));
    ver(null); caja.appendChild(det); return caja;
  }
  function verAfectos(svg, lado, guia) {
    guia.textContent = 'Los afectos son la respuesta de los dos apetitos. Todos se definen igual: qué me pasa, ante qué bien o mal y cómo está ese bien o mal.';
    var c = C.h('div');
    function pon(id) { prende(svg, [id], F(id)[1]); c.innerHTML = ''; c.appendChild(tabs([['concupiscible', 'Concupiscible'], ['irascible', 'Irascible']], id, pon, 'Apetito')); c.appendChild(afectos(id)); }
    alTocar(svg, function (id) { if (H.afectos[id]) { C.SFX.click(); pon(id); } });
    lado.appendChild(c); pon('concupiscible');
  }
  function accion(svg, lado, guia) {
    var paso = 0, E;
    guia.textContent = 'Un momento de tu vida, paso a paso. Antes de avanzar, adivina qué facultad se va a encender.';
    function pinta(mueve) {
      E = H.escenas[escI]; lado.innerHTML = '';
      lado.appendChild(tabs(H.escenas.map(function (e, i) { return [i, e.t]; }), escI, function (i) { escI = i; paso = 0; pinta(); }, 'Escena'));
      var f = F(E.p[paso][0]); prende(svg, [f[0]], f[1]);
      lado.appendChild(C.h('ol', { class: 'hu-pasos', 'aria-live': 'polite' }, E.p.slice(0, paso + 1).map(function (p, i) { var x = F(p[0]); return C.h('li', { class: i === paso ? 'on' : '', style: '--c:' + col(x) }, [C.h('b', {}, [x[1]]), C.h('span', {}, [p[1]])]); })));
      var fin = paso === E.p.length - 1;
      if (fin) lado.appendChild(C.h('div', { class: 'ojo' }, [C.h('b', {}, ['¿Hasta dónde llegaría un perro?']), C.h('p', {}, [E.f])]));
      var b = C.h('button', { class: 'btn', onclick: function () { C.SFX.click(); paso = fin ? 0 : paso + 1; pinta(true); } }, [fin ? 'Ver de nuevo' : 'Siguiente →']);
      lado.appendChild(C.h('div', { class: 'row' }, [paso ? C.h('button', { class: 'btn ghost', onclick: function () { C.SFX.click(); paso--; pinta(true); } }, ['← Atrás']) : null,
        fin ? C.h('button', { class: 'btn ghost', onclick: function () { C.SFX.click(); var ids = E.p.slice(0, E.perro).map(function (p) { return p[0]; }); prende(svg, ids, 'Lo que tendría un perro'); } }, ['Solo lo del perro']) : null, b]));
      if (mueve) b.focus({ preventScroll: true });
    }
    pinta();
  }
  function reto(svg, lado, guia) {
    guia.textContent = 'Lee la situación y toca en la figura, o en la lista, la facultad que actúa.';
    var Q = C.shuffle(H.reto).slice(0, 10), i = 0, ok = 0, malas = 0, listo = false, av = C.av();
    function pinta() {
      lado.innerHTML = ''; prende(svg, []); listo = false; malas = 0;
      if (i >= Q.length) {
        if (!(av.huR >= ok)) { av.huR = ok; C.save(); }
        C.SFX.ok(); prende(svg, H.fac.map(function (f) { return f[0]; }), 'La persona completa');
        lado.appendChild(C.h('div', { class: 'hu-ficha', style: '--c:#ffd447' }, [C.h('h3', {}, ['Encontraste ' + ok + ' de ' + Q.length + ' a la primera']), C.h('p', {}, [ok >= 8 ? 'Conoces muy bien el mapa.' : 'Vuelve a «Explorar» y repasa las que te costaron.']), C.h('p', { class: 'muted small' }, ['Tu mejor resultado: ' + av.huR + ' de ' + Q.length + '. No cuenta para nota.'])]));
        lado.appendChild(C.h('button', { class: 'btn', onclick: function () { C.SFX.click(); Q = C.shuffle(H.reto).slice(0, 10); i = ok = 0; pinta(); } }, ['Otra ronda'])); return;
      }
      lado.appendChild(C.h('p', { class: 'muted small' }, ['Situación ' + (i + 1) + ' de ' + Q.length + ' · ' + ok + ' a la primera']));
      lado.appendChild(C.h('p', { class: 'hu-sit' }, [Q[i][0]]));
      lado.appendChild(C.h('div', { class: 'hu-res', 'aria-live': 'polite' }));
      lado.appendChild(C.h('div', { class: 'hu-lista solo' }, H.grupos.map(function (g) { return C.h('div', { class: 'hu-fila', style: '--c:' + g[2] }, H.fac.filter(function (f) { return f[2] === g[0]; }).map(function (f) { return C.h('button', { class: 'hu-b', style: '--c:' + col(f), 'data-f': f[0], onclick: function () { responde(f[0]); } }, [f[1].replace('Apetito c', 'C').replace('Apetito i', 'I')]); })); })));
    }
    function responde(id) {
      if (listo || i >= Q.length) return;
      var bien = Q[i][1], f = F(id), r = lado.querySelector('.hu-res'); r.innerHTML = '';
      if (id === bien || malas >= 1) {
        listo = true; if (id === bien) { if (!malas) ok++; C.SFX.ok(); } else C.SFX.bad();
        prende(svg, [bien], F(bien)[1]);
        r.appendChild(C.h('div', { class: 'hu-fb ' + (id === bien ? 'si' : 'no') }, [C.h('b', {}, [id === bien ? '¡Eso es!' : 'Era: ' + F(bien)[1]]), C.h('p', {}, [F(bien)[1] + '. ' + F(bien)[3]])]));
        var b = C.h('button', { class: 'btn', onclick: function () { i++; pinta(); } }, [i === Q.length - 1 ? 'Ver resultado' : 'Siguiente →']); r.appendChild(b); b.focus({ preventScroll: true });
      } else {
        malas++; C.SFX.bad(); prende(svg, [id], f[1]);
        r.appendChild(C.h('div', { class: 'hu-fb no' }, [C.h('b', {}, ['Tocaste: ' + f[1]]), C.h('p', {}, [f[3] + ' ¿Es eso lo que ocurre aquí? Prueba una vez más.'])]));
      }
    }
    alTocar(svg, responde, function (id) { if (!listo) prende(svg, id ? [id] : [], id ? F(id)[1] : ''); });
    pinta();
  }

  /* ---------- Particular y universal ---------- */
  var PASOS = [['jardin', '1. El jardín'], ['parejas', '2. Parejas'], ['quita', '3. Quita y deja'], ['clasifica', '4. Clasifica'], ['quien', '5. ¿Perro o persona?'], ['pensar', '6. Para pensar']];
  function universal(app, ctx) {
    C = ctx; var sec = C.h('div', { class: 'panel hu un' }); app.appendChild(sec);
    (function pinta() {
      sec.innerHTML = '';
      sec.appendChild(C.h('h2', {}, ['Particular y universal']));
      sec.appendChild(C.h('div', { class: 'un-defs' }, [C.h('p', { class: 'par' }, [C.h('b', {}, ['Particular: ']), 'uno solo, aquí y ahora. Lo captan los sentidos. «Este perro».']), C.h('p', { class: 'uni' }, [C.h('b', {}, ['Universal: ']), 'lo que vale para todos. Lo capta la inteligencia. «Perro».'])]));
      sec.appendChild(tabs(PASOS, subU, function (v) { subU = v; pinta(); }, 'Pasos'));
      var c = C.h('div'); sec.appendChild(c);
      ({ jardin: jardin, parejas: parejas, quita: quita, clasifica: clasifica, quien: quien, pensar: pensar })[subU](c);
      var n = PASOS.map(function (p) { return p[0]; }).indexOf(subU);
      if (PASOS[n + 1]) sec.appendChild(C.h('div', { class: 'row un-sig' }, [C.h('button', { class: 'btn ghost', onclick: function () { C.SFX.click(); subU = PASOS[n + 1][0]; pinta(); sec.scrollIntoView({ block: 'start' }); } }, ['Seguir con ' + PASOS[n + 1][1].slice(3) + ' →'])]));
    })();
  }
  function rosa(x, y) { return '<path class="tallo" d="M' + x + ' ' + (y + 40) + 'V' + y + '"/><circle cx="' + x + '" cy="' + y + '" r="11" fill="#d92f45"/><path d="M' + (x - 5) + ' ' + y + 'a5 5 0 1 1 5 5" fill="none" stroke="#7d1022" stroke-width="2.5"/>'; }
  function escenaJardin() {
    function o(id, s) { return '<g class="ob" data-o="' + id + '" tabindex="0" role="button">' + s + '</g>'; }
    return '<svg viewBox="0 0 900 460" class="jar" role="group" aria-label="Un jardín con un perro y una niña">' +
      '<defs><linearGradient id="ja-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa7e0"/><stop offset="1" stop-color="#e9f3dc"/></linearGradient><linearGradient id="ja-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fae4d"/><stop offset="1" stop-color="#3c7330"/></linearGradient></defs>' +
      '<g class="mundo"><rect width="900" height="460" fill="url(#ja-c)"/><circle cx="790" cy="70" r="34" fill="#ffe27a"/><path d="M0 230L120 130 210 200 330 90 470 210 590 140 720 220 820 160 900 210V280H0z" fill="#8fb0c8"/><path d="M330 90l-34 30 20 4 14-10 16 12 20-6z" fill="#fff"/>' +
      '<rect y="232" width="900" height="228" fill="url(#ja-p)"/><path d="M0 240c60-24 120-14 170-2s150 6 210-6 170-14 240 2 190 6 280-6v20H0z" fill="#4d8a3a"/>' +
      o('camino', '<path d="M420 460C430 390 520 360 500 300 492 270 520 250 540 240H580C560 262 556 280 566 306 588 370 540 400 545 460Z" fill="#c9b28a"/><path d="M450 430h40M500 400h34M510 360h38M522 320h26M530 280h20" stroke="#a48a5e" stroke-width="6" stroke-linecap="round"/>') +
      o('arbol', '<ellipse cx="150" cy="352" rx="120" ry="16" fill="#2a5423" opacity=".6"/><path d="M130 350c10-50 8-90 4-130h36c-4 40-2 80 12 130z" fill="#7a5230"/><path d="M144 340c4-40 4-70 2-104M160 330c-2-30-2-60 0-90" stroke="#573719" stroke-width="3" fill="none"/><path d="M60 180c-20-50 24-76 48-70 8-50 84-56 98-12 44-8 66 36 46 64 14 34-20 62-54 50-22 26-64 24-82 4-30 10-58-8-56-36z" fill="#2f7a35"/><path d="M90 150c10-24 34-26 48-14M170 110c18-8 34 0 40 14M150 190c16 10 36 8 48-6" stroke="#58a552" stroke-width="6" fill="none" stroke-linecap="round"/>') +
      o('rosas', '<path d="M250 372c0-30 26-44 56-40 26-16 78-8 80 30z" fill="#2c6a2e"/>' + [[268, 340], [296, 322], [326, 330], [352, 318], [376, 342]].map(function (p) { return rosa(p[0], p[1]); }).join('')) +
      o('banca', '<path d="M610 300h150v12H610zM606 330h158v14H606zM622 344v40M748 344v40M622 300v34M748 300v34M610 278h150v12H610z" fill="#8c5a2c" stroke="#5e3a18" stroke-width="6" stroke-linejoin="round"/>') +
      o('letrero', '<path d="M826 292h10v96h-10z" fill="#6b4524"/><rect x="776" y="232" width="112" height="66" rx="4" fill="#f3e3b8" stroke="#6b4524" stroke-width="5"/><text x="832" y="260">No pisar</text><text x="832" y="282">el pasto</text>') +
      o('regadera', '<path d="M596 408h50v40h-50z" fill="#2f6fc0"/><path d="M596 420l-34-20-8 10 42 30zM646 414c26-4 26 28 0 28" fill="none" stroke="#2f6fc0" stroke-width="8"/><path d="M548 396l16-6-6 22z" fill="#2f6fc0"/>') +
      o('pelota', '<circle cx="352" cy="426" r="18" fill="#ffd22e"/><path d="M336 418q16 10 32 0M340 438q12-8 24 0" stroke="#b98a00" stroke-width="3" fill="none"/>') +
      /* perro */
      '<g transform="translate(410 330)"><path d="M10 40c-14-10-16-28-8-38 4 14 8 22 20 26h44c8-22 18-32 34-32 8 0 20 6 26 16 6 4 4 12-4 14-10 4-18 2-22 6 2 18-4 26-8 32l2 36H82l-4-28H40l-6 28H20l2-34c-6-6-10-14-12-26z" fill="#8a5527"/><path d="M84 0c-10 2-14 18-8 28 8 0 14-12 14-24z" fill="#5b3414"/><circle cx="104" cy="8" r="3" fill="#1b0f05"/><circle cx="127" cy="14" r="4" fill="#1b0f05"/></g>' +
      /* niña */
      '<g transform="translate(690 326)"><path d="M12 84V54M30 84V54" stroke="#2b3c63" stroke-width="10"/><path d="M4 58L12 12h20l10 46z" fill="#c03a55"/><path d="M12 18L-8 40M32 18l20 16" stroke="#e8b38c" stroke-width="7" stroke-linecap="round"/><circle cx="22" cy="-6" r="17" fill="#e8b38c"/><path d="M4-2c-6-26 14-32 22-26 16 0 18 18 12 34-2-14-8-18-16-20-6 6-12 8-18 12z" fill="#3b2314"/><circle cx="17" cy="-5" r="2" fill="#1b0f05"/><circle cx="28" cy="-5" r="2" fill="#1b0f05"/></g></g>' +
      '<g class="olores"><path d="M320 300q-14-18 0-36t0-36M352 296q-14-18 0-36t0-36M170 330q-14-18 0-36M690 262q-14-18 0-36t0-36M356 392q-10-12 0-26M512 420q-12-14 0-30"/></g><g class="nombres"></g></svg>';
  }
  function jardin(c) {
    var ojos = 'perro', sel = null, caja = C.h('div', { class: 'un-jar', html: escenaJardin() }), svg = caja.firstChild, det = C.h('div', { class: 'un-det', 'aria-live': 'polite' }), bot = C.h('div', { class: 'tabs un-ojos', role: 'group', 'aria-label': 'Quién mira' });
    c.appendChild(C.h('p', { class: 'hu-guia' }, ['El perro y la niña están en el mismo lugar. Cambia de mirada y recorre las cosas con el mouse o el dedo.']));
    c.appendChild(bot); c.appendChild(caja); c.appendChild(det);
    var POS = { arbol: [150, 90], rosas: [318, 300], banca: [650, 268], letrero: [826, 218], regadera: [606, 396], pelota: [330, 404], camino: [545, 262] };
    function pinta() {
      svg.setAttribute('class', 'jar ' + ojos); bot.innerHTML = '';
      [['perro', 'Como el perro'], ['persona', 'Como la niña']].forEach(function (q) { bot.appendChild(C.h('button', { class: 'chip' + (ojos === q[0] ? ' on' : ''), 'aria-pressed': ojos === q[0] ? 'true' : 'false', onclick: function () { C.SFX.click(); ojos = q[0]; pinta(); } }, [q[1]])); });
      svg.querySelector('.nombres').innerHTML = ojos === 'persona' ? U.jardin.map(function (o) { var p = POS[o[0]], w = o[1].length * 11 + 22; return '<rect x="' + (p[0] - w / 2) + '" y="' + (p[1] - 19) + '" width="' + w + '" height="27" rx="4"/><text x="' + p[0] + '" y="' + p[1] + '">' + o[1] + '</text>'; }).join('') : '';
      [].forEach.call(svg.querySelectorAll('.ob'), function (g) { var id = g.getAttribute('data-o'), o = U.jardin.filter(function (x) { return x[0] === id; })[0]; g.classList.toggle('on', id === sel); g.setAttribute('aria-label', o[1]); });
      det.innerHTML = '';
      var o = U.jardin.filter(function (x) { return x[0] === sel; })[0];
      if (!o) det.appendChild(C.h('p', { class: 'un-lee' }, [ojos === 'perro' ? 'Aquí no hay nombres. Hay olores, brillos, calor, cosas que se mueven. Toca algo.' : 'Ahora cada cosa tiene un nombre, y cada nombre es una idea. Toca algo.']));
      else if (ojos === 'perro') { det.appendChild(C.h('p', { class: 'un-siente' }, [o[2]])); det.appendChild(C.h('p', { class: 'muted small' }, ['Para contártelo tuvimos que usar palabras. El perro no las tiene: solo siente esto.'])); }
      else { det.appendChild(C.h('h3', {}, [o[1]])); det.appendChild(C.h('div', { class: 'un-defs' }, [C.h('p', { class: 'par' }, [C.h('b', {}, ['Lo que ves: ']), o[3]]), C.h('p', { class: 'uni' }, [C.h('b', {}, ['Lo que entiendes: ']), o[4]])])); }
      det.appendChild(preg);
    }
    var preg = C.pensar('', '¿Y dónde está «el jardín»?', 'No está en ninguna de estas cosas por separado. «Jardín» es una idea: un terreno que alguien cultiva para que sea bello y agradable. La niña la entiende al ver el conjunto. El perro tiene delante el pasto, el árbol y las rosas, pero no ve un jardín. Vive ahí feliz, sin saber dónde está.');
    function de(e) { var g = e.target.closest && e.target.closest('.ob'); return g && g.getAttribute('data-o'); }
    function va(id) { if (id && id !== sel) { sel = id; pinta(); } }
    svg.addEventListener('pointerover', function (e) { if (e.pointerType !== 'touch') va(de(e)); });
    svg.addEventListener('click', function (e) { va(de(e)); });
    svg.addEventListener('focusin', function (e) { va(de(e)); });
    pinta();
  }
  function parejas(c) {
    c.appendChild(C.h('p', { class: 'hu-guia' }, ['Mira el caso particular y di en voz alta de qué idea universal es un ejemplo. Después da vuelta la tarjeta.']));
    c.appendChild(C.h('div', { class: 'un-par' }, U.parejas.map(function (p) {
      var b = C.h('button', { class: 'un-carta', 'aria-expanded': 'false', onclick: function () { C.SFX.click(); var v = b.classList.toggle('vuelta'); b.setAttribute('aria-expanded', v ? 'true' : 'false'); b.lastChild.textContent = v ? p[1] : '¿Universal?'; } }, [C.h('small', {}, ['Particular']), C.h('span', {}, [p[0]]), C.h('b', {}, ['¿Universal?'])]);
      return b;
    })));
    c.appendChild(C.h('div', { class: 'ojo' }, [C.h('b', {}, ['Fíjate']), C.h('p', {}, [U.porque])]));
    c.appendChild(C.pensar('', 'Un mismo particular puede ser ejemplo de varios universales. ¿De cuáles es ejemplo Cachupín?', 'De perro, de mamífero, de animal, de ser vivo y también de mascota. Cachupín es uno solo, pero la inteligencia capta en él muchas ideas.'));
  }
  var quitaI = 0;
  function quita(c) {
    c.appendChild(C.h('p', { class: 'hu-guia' }, ['Así trabaja tu inteligencia: deja de lado lo que cambia y se queda con lo que hace que la cosa sea lo que es. Eso se llama abstraer.']));
    var z = C.h('div'), hechos = C.av().qu = C.av().qu || {}; c.appendChild(z);
    (function pinta() {
      var Q = U.quita[quitaI], falta = Q[3].filter(function (r) { return !r[1]; }).length; z.innerHTML = '';
      z.appendChild(tabs(U.quita.map(function (q, i) { return [i, (hechos[q[0]] ? '✔ ' : '') + q[0]]; }), quitaI, function (i) { quitaI = i; pinta(); }, 'Concepto'));
      z.appendChild(C.h('p', { class: 'hu-sit' }, ['Quita todo lo que puedes sacar sin que deje de ser «' + Q[0].toLowerCase() + '».']));
      var msg = C.h('p', { class: 'un-msg', 'aria-live': 'polite' }, ['Toca un rasgo para quitarlo.']), fin = C.h('div');
      z.appendChild(C.h('div', { class: 'un-rasgos' }, C.shuffle(Q[3]).map(function (r) {
        var b = C.h('button', { class: 'un-rasgo', onclick: function () {
          if (r[1]) { C.SFX.bad(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); msg.textContent = 'Este no se puede quitar. ' + r[2]; return; }
          C.SFX.slash(); b.classList.add('fuera'); b.disabled = true; falta--; msg.textContent = 'Fuera. ' + r[2];
          if (!falta) { C.SFX.ok(); hechos[Q[0]] = 1; C.save(); [].forEach.call(z.querySelectorAll('.un-rasgo:not(.fuera)'), function (x) { x.classList.add('queda'); x.disabled = true; });
            fin.appendChild(C.h('div', { class: 'un-fin' }, [C.h('small', {}, ['Te quedaste con el concepto']), C.h('h3', {}, [Q[0]]), C.h('p', {}, [Q[1] + '.']), C.h('p', { class: 'muted' }, ['Vale para ' + Q[2] + '.']),
              quitaI < U.quita.length - 1 ? C.h('button', { class: 'btn', onclick: function () { C.SFX.click(); quitaI++; pinta(); } }, ['Siguiente concepto →']) : C.h('p', {}, ['El perro no puede hacer este ejercicio: siempre se queda con este olor, esta forma, este momento.'])])); }
        } }, [r[0]]); return b;
      })));
      z.appendChild(msg); z.appendChild(fin);
    })();
  }
  /* rondas de dos botones, para «Clasifica» y «¿Perro o persona?» */
  function ronda(z, cfg) {
    var Q = cfg.items(), i = 0, ok = 0, racha = 0, malos = [];
    (function pinta() {
      z.innerHTML = '';
      if (i >= Q.length) {
        var av = C.av(), k = cfg.clave; av.rec = av.rec || {}; if (!(av.rec[k] >= ok)) { av.rec[k] = ok; C.save(); }
        z.appendChild(C.h('div', { class: 'un-fin' }, [C.h('h3', {}, [ok + ' de ' + Q.length]), C.h('p', {}, [ok === Q.length ? '¡Perfecto! Distingues muy bien.' : ok >= Q.length * .7 ? 'Vas muy bien. Mira las que te engañaron.' : 'Lee con calma las razones y vuelve a intentarlo.']), C.h('p', { class: 'muted small' }, ['Tu mejor resultado: ' + av.rec[k] + ' de ' + Q.length + '. No cuenta para nota.']),
          malos.length ? C.h('ul', { class: 'un-malos' }, malos.map(function (m) { return C.h('li', {}, [C.h('b', {}, [m[0]]), ' ' + cfg.nombre[m[1]] + '. ' + m[2]]); })) : null, C.h('button', { class: 'btn', onclick: function () { C.SFX.click(); ronda(z, cfg); } }, ['Otra ronda'])])); return;
      }
      var q = Q[i], fb = C.h('div', { 'aria-live': 'polite' }), hecho = false;
      z.appendChild(C.h('div', { class: 'qprog' }, [C.h('i', { style: 'width:' + i / Q.length * 100 + '%' })]));
      z.appendChild(C.h('p', { class: 'muted small' }, [(i + 1) + ' de ' + Q.length + (racha > 1 ? ' · ' + racha + ' seguidas' : '')]));
      z.appendChild(C.h('p', { class: 'un-frase' }, [q[0]]));
      z.appendChild(C.h('div', { class: 'un-dos' }, cfg.op.map(function (o) {
        return C.h('button', { class: 'un-op ' + o[0], 'data-o': o[0], onclick: function () {
          if (hecho) return; hecho = true; var bien = o[0] === q[1];
          if (bien) { ok++; racha++; C.SFX.ok(); } else { racha = 0; malos.push(q); C.SFX.bad(); }
          [].forEach.call(z.querySelectorAll('.un-op'), function (x) { x.disabled = true; x.classList.add(x.getAttribute('data-o') === q[1] ? 'bien' : 'fuera'); });
          fb.appendChild(C.h('div', { class: 'hu-fb ' + (bien ? 'si' : 'no') }, [C.h('b', {}, [bien ? '¡Bien!' : 'Es: ' + cfg.nombre[q[1]]]), C.h('p', {}, [q[2]])]));
          var b = C.h('button', { class: 'btn', onclick: function () { i++; pinta(); } }, [i === Q.length - 1 ? 'Ver resultado' : 'Siguiente →']); fb.appendChild(b); b.focus({ preventScroll: true });
        } }, [C.h('b', {}, [o[1]]), C.h('small', {}, [o[2]])]);
      })));
      z.appendChild(fb);
    })();
  }
  var clasN = 0;
  function clasifica(c) {
    c.appendChild(tabs(U.niveles.map(function (n, i) { return [i, n[0]]; }), clasN, function (i) { clasN = i; c.innerHTML = ''; clasifica(c); }, 'Nivel'));
    c.appendChild(C.h('p', { class: 'hu-guia' }, [U.niveles[clasN][1]]));
    var z = C.h('div'); c.appendChild(z);
    ronda(z, { clave: 'cl' + clasN, items: function () { return C.shuffle(U.clasifica[clasN]).slice(0, 12); }, nombre: { p: 'Particular', u: 'Universal' }, op: [['p', 'Particular', 'uno solo'], ['u', 'Universal', 'vale para todos']] });
  }
  function quien(c) {
    c.appendChild(C.h('p', { class: 'hu-guia' }, ['¿Lo puede hacer también un perro, o hace falta entender lo universal?']));
    var z = C.h('div'); c.appendChild(z);
    ronda(z, { clave: 'quien', items: function () { return C.shuffle(U.quien).slice(0, 12); }, nombre: { d: 'También un perro', h: 'Solo una persona' }, op: [['d', 'También un perro', 'basta con sentir, recordar y el instinto'], ['h', 'Solo una persona', 'hay que entender']] });
  }
  function pensar(c) {
    c.appendChild(C.h('p', { class: 'hu-guia' }, ['Una diferencia inmensa: el animal vive entre cosas particulares; la persona, además, las entiende. Piensa cada caso antes de mirar la respuesta.']));
    U.pensar.forEach(function (x) { c.appendChild(C.pensar(x[0], x[2], x[3], x[1])); });
  }
  return { mapa: mapa, universal: universal, ronda: function (ctx, z, cfg) { C = ctx; ronda(z, cfg); } };
})();
