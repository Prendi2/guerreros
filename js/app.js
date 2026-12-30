/* 8° Guerreros del Pensamiento: app del alumno.
   Modos: Estudio, Entrenamiento, Juego (niveles hasta Guerrero del Pensamiento) y Taller con nota. */
(function () {
  var app = document.getElementById('app');
  var P = null;                       // progreso del alumno actual
  var GAME_ORDER = [];                // todos los katas del juego, en orden
  UNIDADES.forEach(function (u) { u.katas.forEach(function (k) { GAME_ORDER.push({ k: k, u: u }); }); });

  /* Ids estables y frecuencia de conjuntos de alternativas (para saber qué se mezcla) */
  var FREQ = {};
  Object.keys(KATAS).forEach(function (kid) {
    var copia = /_t$/.test(kid);        // los talleres repiten ítems: no cuentan para saber qué se mezcla
    KATAS[kid].items.forEach(function (it, i) {
      it.id = kid + ':' + i;
      if (it.t === 'opt' && !copia) { var key = it.opts.join('|'); FREQ[key] = (FREQ[key] || 0) + 1; }
    });
  });
  function mezclable(it) { return it.opts[0] !== 'Verdadero' && (String(it.id).slice(0, 2) === 'e:' || (FREQ[it.opts.join('|')] || 1) === 1); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ordenOpts(it) { var idx = it.opts.map(function (_, i) { return i; }); return mezclable(it) ? shuffle(idx) : idx; }

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  var enTaller = false;               // en el taller con nota la música calla
  function save() { Store.guardar(); }
  function limpiar() { if (!enTaller) Musica.callar(false); app.innerHTML = ''; window.scrollTo(0, 0); document.body.classList.remove('en-quiz'); document.body.classList.remove('con-menu'); document.body.classList.remove('en-mapa'); var sd = document.getElementById('side'); if (sd) sd.innerHTML = ''; }
  document.addEventListener('click', function () { SFX.unlock(); }, { once: true });
  (function brasas() { var c = document.getElementById('brasas'); if (!c) return; for (var i = 0; i < 22; i++) { var e = document.createElement('span'); e.style.cssText = 'left:' + ((Math.random() * 100) | 0) + '%;--d:' + (9 + Math.random() * 12).toFixed(1) + 's;--w:' + (-Math.random() * 18).toFixed(1) + 's;--s:' + (2 + Math.random() * 3).toFixed(1) + 'px;--x:' + ((Math.random() * 120 - 60) | 0) + 'px'; c.appendChild(e); } })();

  /* ---------- rango, XP, avatar ---------- */
  function rango() { return rangoDe(P); }
  /* Textos según el personaje elegido (guerrero o guerrera) */
  var EN_FEM = { 'Buscador': 'Buscadora', 'Explorador': 'Exploradora', 'Cartógrafo': 'Cartógrafa', 'Pensador': 'Pensadora', 'Discípulo del Maestro': 'Discípula del Maestro', 'Guerrero del Pensamiento': 'Guerrera del Pensamiento' };
  function ella() { return !!(P && P.avatar && P.avatar.mujer); }
  function nomRango(r) { return (ella() && EN_FEM[r.nombre]) || r.nombre; }
  function guerrero() { return ella() ? 'guerrera' : 'guerrero'; }
  /* ---------- Armería: piezas que se ganan al avanzar (se calculan con el progreso ya guardado) ---------- */
  var ARMERIA = [
    { id: 'arma', tab: 'Armas', lista: AVATAR.ARMAS, base: 'ninguna', vb: '-6 -4 246 344' },
    { id: 'armadura', tab: 'Armaduras', lista: AVATAR.ARMADURAS, base: 'rango', vb: '18 118 204 170' },
    { id: 'acc', tab: 'Cascos', lista: AVATAR.ACCS, base: 'ninguno', vb: '36 -4 168 160' },
    { id: 'capa', tab: 'Capas', lista: AVATAR.CAPAS, base: 'rango', vb: '-6 -4 252 344' }
  ];
  function ganada(x) { return x.fin ? !!(P.final && P.final.done) : x.niv ? nivelesSuperados(P) >= x.niv : P.xp >= (x.xp || 0); }
  function comoGanar(x) {
    if (x.fin) return 'Supera la Prueba del Maestro';
    if (x.niv) return 'Supera el nivel ' + x.niv + ': ' + KATAS[GAME_ORDER[x.niv - 1].k].titulo.replace(/^.*?·\s*/, '');
    return 'Llega a ' + x.xp + ' XP (llevas ' + P.xp + ')';
  }
  function piezas() { var l = []; ARMERIA.forEach(function (c) { c.lista.forEach(function (x) { if (x.niv || x.xp || x.fin) l.push({ c: c, x: x }); }); }); return l; }
  function ganadas() { return piezas().filter(function (q) { return ganada(q.x); }); }
  /* lo equipado; los perfiles antiguos que llevaban la espada a la espalda la conservan */
  function equipado(c) {
    var v = P.avatar[c.id];
    if (!v) v = c.id === 'arma' && (P.avatar.espada || P.final && P.final.done) ? 'mandoble' : c.base;
    var x = c.lista.filter(function (q) { return q.id === v; })[0];
    return x && ganada(x) ? v : c.base;
  }
  function avatarHTML(opts) {
    var r = rango(), fin = P.final && P.final.done, o = Object.assign({}, P.avatar);
    ARMERIA.forEach(function (c) { o[c.id] = equipado(c); });
    Object.assign(o, opts && opts.con);
    return AVATAR.svg(o, r.color, { animo: opts && opts.animo, tier: fin ? 6 : Math.max(0, RANGOS.indexOf(r)), aura: opts && opts.aura != null ? opts.aura : fin });
  }
  function ganarXP(n) { P.xp += n; }

  /* ---------- menú lateral y cabecera ---------- */
  var NAV = [
    ['inicio', 'mapa', 'Mapa', function () { inicio(); }],
    ['estudio', 'estudio', 'Estudio', function () { estudio(); }],
    ['entrenar', 'entrenar', 'Entrenar', function () { entrenar(); }],
    ['juego', 'juego', 'Juego', function () { juego(); }],
    ['taller', 'taller', 'Taller', function () { tallerMenu(); }],
    ['avatar', 'avatar', 'Mi avatar', function () { irAvatar(); }],
    ['reporte', 'reporte', 'Mi reporte', function () { reporte(); }]
  ];
  function activoDe(t) {
    t = t || '';
    if (/Estudio/.test(t)) return 'estudio'; if (/Entrenamiento/.test(t)) return 'entrenar';
    if (/Juego|^Nivel/.test(t)) return 'juego'; if (/avatar/i.test(t)) return 'avatar';
    if (/Taller/i.test(t)) return 'taller'; if (/reporte/i.test(t)) return 'reporte'; if (t === 'Inicio') return 'inicio';
    return '';
  }
  function menu(titulo) {
    var side = document.getElementById('side'); if (!side) return;
    var r = rango(), perf = Store.perfil(), act = activoDe(titulo), xpNivel = P.xp % 150;
    side.innerHTML = '';
    side.appendChild(h('div', { class: 'side-brand' }, [h('span', { class: 'sello', html: EMBLEMA(false) }), h('div', {}, [h('b', {}, ['Guerreros']), h('small', {}, ['del Pensamiento'])])]));
    side.appendChild(h('div', { class: 'side-perfil', onclick: function () { irAvatar(); } }, [
      h('div', { class: 'side-av', html: avatarHTML() }),
      h('div', { class: 'side-quien' }, [
        h('span', { class: 'who-name' }, [perf ? perf.nombre.split(' ')[0] : '']),
        h('span', { class: 'who-rank' }, [nomRango(r)]),
        h('div', { class: 'belt-mini', style: 'background:' + r.color }, []),
        h('div', { class: 'xpbar' }, [h('i', { style: 'width:' + (xpNivel / 150 * 100) + '%' })]),
        h('span', { class: 'who-xp' }, ['Nivel ' + nivelJugador(P.xp) + ' · ' + P.xp + ' XP'])
      ])
    ]));
    var nav = h('nav', { class: 'side-nav' });
    NAV.forEach(function (n) {
      nav.appendChild(h('button', { class: 'nav-it' + (n[0] === act ? ' on' : ''), onclick: function () { SFX.click(); n[3](); } }, [
        h('span', { class: 'nav-k', html: ICO(n[1]) }), h('span', { class: 'nav-t' }, [n[2]])
      ]));
    });
    side.appendChild(nav);
    side.appendChild(h('div', { class: 'side-foot' }, [
      h('button', { class: 'nav-mini', onclick: function () { SFX.click(); panelMusica(); } }, ['♪ Música']),
      h('button', { class: 'nav-mini', title: 'Efectos de sonido', onclick: function (e) { var m = SFX.toggle(); e.currentTarget.textContent = m ? 'Efectos: no' : 'Efectos: sí'; } }, [SFX.isMute() ? 'Efectos: no' : 'Efectos: sí']),
      h('button', { class: 'nav-mini', onclick: function () { entrada(); } }, ['Salir'])
    ]));
    document.body.classList.add('con-menu');
  }
  function barra(titulo, volver) {
    var r = rango();
    menu(titulo);
    return h('div', { class: 'topbar' }, [
      volver ? h('button', { class: 'btn small ghost', onclick: volver }, [volver === inicio ? '← Al mapa' : '← Volver']) : h('span'),
      h('div', { class: 'tb-center' }, [h('strong', {}, [titulo || ''])]),
      h('div', { class: 'tb-chip' }, [r.cinta + ' · Nv ' + nivelJugador(P.xp)])
    ]);
  }

  /* ---------- pantalla de entrada ---------- */
  function entrada() {
    var cu = CURSOS.deUrl(); if (cu) { try { localStorage.setItem('samurais8_curso_pend', JSON.stringify(cu)); } catch (e) {} }
    limpiar(); Store.salir(); P = null;
    app.appendChild(h('div', { class: 'hero-title' }, [
      h('div', { class: 'emblema', html: EMBLEMA(true) }),
      h('p', { class: 'sobre' }, ['Filosofía · 8° básico']),
      h('h1', {}, ['Guerreros del Pensamiento']),
      h('div', { class: 'orn' }, [h('i'), h('b', {}, ['◆']), h('i')]),
      h('p', { class: 'lema' }, ['Entrena la mente. Busca la verdad. Conquista la vida buena.'])
    ]));
    var perfs = Store.perfiles(), ids = Object.keys(perfs);
    var caja = h('div', { class: 'panel' });
    if (G.disponible()) {
      caja.appendChild(h('button', { class: 'btn big', onclick: entrarGoogle }, ['Entrar con mi cuenta del colegio (Google)']));
      caja.appendChild(h('p', { class: 'muted small center' }, ['Así tu progreso queda guardado y puedes seguir desde tu casa.']));
    } else {
      caja.appendChild(h('p', { class: 'aviso' }, ['La cuenta Google del colegio aún no está activada. Por ahora tu progreso se guarda solo en este computador.']));
    }
    if (ids.length) {
      caja.appendChild(h('h3', {}, ['¿Quién entra?']));
      var lista = h('div', { class: 'perfiles' });
      ids.forEach(function (id) {
        var pf = perfs[id];
        lista.appendChild(h('button', { class: 'perfil', onclick: function () { Store.entrar(id, id.indexOf('g_') === 0); P = Store.prog(); inicio(); } }, [
          h('span', { class: 'pf-name' }, [pf.nombre]), h('span', { class: 'muted small' }, [pf.curso || ''])
        ]));
      });
      caja.appendChild(lista);
    }
    caja.appendChild(h('button', { class: 'btn ghost', onclick: nuevoPerfil }, ['＋ Nuevo perfil en este computador']));
    app.appendChild(caja);
    app.appendChild(h('p', { class: 'muted small center' }, ['Profesor: ', h('a', { href: 'profesor.html' }, ['panel del profesor'])]));
  }

  function entrarGoogle() {
    var msg = h('p', { class: 'aviso' }, ['Conectando con Google…']);
    app.appendChild(msg);
    G.login().then(function (u) {
      var id = 'g_' + u.id;
      if (!Store.perfiles()[id]) Store.crear({ id: id, nombre: u.nombre, curso: '', email: u.email, creado: Date.now() });
      Store.entrar(id, true); P = Store.prog();
      return G.cargarProgreso().then(function (rem) { Store.fusionar(rem); P = Store.prog(); });
    }).then(function () {
      var perf = Store.perfil();
      if (!perf.curso) return pedirCurso(); else inicio();
    }).catch(function (e) { msg.textContent = 'No se pudo entrar: ' + e.message; msg.className = 'error'; });
  }
  /* Campo de curso: código del profesor (o enlace) o, si no tiene, el nombre del curso. */
  function campoCurso(actual) {
    var pend = CURSOS.deUrl() || (function () { try { return JSON.parse(localStorage.getItem('samurais8_curso_pend')); } catch (e) { return null; } })();
    var cod = h('input', { type: 'text', placeholder: 'Pega aquí el código o enlace de tu curso', autocomplete: 'off' });
    var libre = h('input', { type: 'text', placeholder: 'Por ejemplo 8°A', autocomplete: 'off' });
    var info = h('p', { class: 'muted small' });
    if (pend) { cod.value = CURSOS.codificar(pend); }
    function leer() {
      var c = CURSOS.decodificar(cod.value);
      info.textContent = c ? '✔ Curso ' + c.c + (c.n ? ' · profesor/a ' + c.n : '') : (cod.value.trim() ? 'Ese código no es válido.' : '');
      info.className = c || !cod.value.trim() ? 'muted small' : 'error';
      return c;
    }
    cod.addEventListener('input', leer);
    var el = h('div', {}, [h('label', {}, ['Código de curso (te lo da tu profesor) ', cod]), info,
      h('label', {}, ['Si no tienes código, escribe tu curso ', libre])]);
    leer();
    return { el: el, valor: function () {
      var c = CURSOS.decodificar(cod.value);
      if (c) return { curso: c.c, info: c };
      if (cod.value.trim()) return { error: 'El código de curso no es válido.' };
      if (libre.value.trim().length >= 2) return { curso: libre.value.trim(), info: null };
      return { error: 'Escribe el código de tu curso o el nombre de tu curso.' };
    } };
  }
  /* Primera elección: guerrero o guerrera. Vale para el avatar y para el mapa del ser humano. */
  function campoFigura(previa) {
    var val = previa === undefined ? null : previa, bs = [['Guerrero', 'Hombre', false], ['Guerrera', 'Mujer', true]].map(function (q) {
      var a = Object.assign({}, P ? P.avatar : { piel: 0, tunica: 0, pelo: 0, acc: 'ninguno', peinado: 'trenza' }, { mujer: q[2] });
      return h('button', { type: 'button', class: 'fig-b' + (val === q[2] ? ' on' : ''), 'aria-pressed': val === q[2] ? 'true' : 'false', onclick: function () { SFX.click(); val = q[2]; bs.forEach(function (b, i) { var o = (i === 1) === val; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o ? 'true' : 'false'); }); } }, [h('span', { class: 'fig-r', 'aria-hidden': 'true', html: AVATAR.svg(a, RANGOS[0].color, { tier: 0 }) }), h('b', {}, [q[0]]), h('small', {}, [q[1]])]);
    });
    return { el: h('div', { class: 'fig', role: 'group', 'aria-label': 'Elige tu figura' }, [h('p', {}, ['Elige tu figura']), h('div', { class: 'fig-2' }, bs), h('p', { class: 'muted small' }, ['Después puedes cambiarla en «Mi avatar».'])]), valor: function () { return val; } };
  }
  function ponerFigura(m) { P.avatar.mujer = m; if (P.estudio) delete P.estudio.huM; }
  function pedirCurso() {
    limpiar();
    var cc = campoCurso(), err = h('p', { class: 'error' }), fig = campoFigura(P.xp ? !!P.avatar.mujer : undefined);
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, ['¡Hola, ' + Store.perfil().nombre.split(' ')[0] + '!']),
      fig.el, cc.el, err,
      h('button', { class: 'btn', onclick: function () {
        var v = cc.valor(); if (fig.valor() === null) { err.textContent = 'Elige tu figura: guerrero o guerrera.'; return; } if (v.error) { err.textContent = v.error; return; }
        ponerFigura(fig.valor()); save(); Store.actualizarPerfil(Store.id(), { curso: v.curso, cursoInfo: v.info }); irAvatar(true, 'aspecto');
      } }, ['Continuar'])
    ]));
  }

  function nuevoPerfil() {
    limpiar(); P = null;
    var fig = campoFigura();
    var nombre = h('input', { type: 'text', placeholder: 'Nombre y apellido', autocomplete: 'off' });
    var cc = campoCurso();
    var err = h('p', { class: 'error' });
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, ['Nuevo perfil']),
      h('label', {}, ['Nombre ', nombre]), fig.el, cc.el, err,
      h('div', { class: 'row' }, [
        h('button', { class: 'btn ghost', onclick: entrada }, ['Volver']),
        h('button', { class: 'btn', onclick: function () {
          var v = cc.valor();
          if (nombre.value.trim().length < 3) { err.textContent = 'Escribe tu nombre y apellido.'; return; }
          if (fig.valor() === null) { err.textContent = 'Elige tu figura: guerrero o guerrera.'; return; }
          if (v.error) { err.textContent = v.error; return; }
          var id = 'l_' + Date.now().toString(36);
          Store.crear({ id: id, nombre: nombre.value.trim(), curso: v.curso, cursoInfo: v.info, creado: Date.now() });
          Store.entrar(id, false); P = Store.prog(); ponerFigura(fig.valor()); Store.guardar(); irAvatar(true, 'aspecto');
        } }, ['Crear mi avatar'])
      ])
    ]));
  }

  /* ---------- inicio: mapa del reino ----------
     Los modos son lugares del mapa y el avatar avanza por la ruta de los 20 niveles.
     Coordenadas en % del mapa: [x, y]; hay un trazado ancho y otro para celular. */
  var MAPA_ANCHO = {
    ruta: [[6, 87], [17, 90], [28, 82], [34, 64], [45, 53], [57, 58], [67, 68], [76, 64], [80, 56], [82, 47.5]],
    lugares: { estudio: [15, 62], entrenar: [40, 27], taller: [60, 27], juego: [84, 27], avatar: [90, 70], reporte: [51, 83] },
    explora: { u1: [36, 90], u2: [67, 80], u3: [70.5, 51] }
  };
  var MAPA_MOVIL = {
    ruta: [[12, 96], [38, 97.5], [50, 91], [50, 76], [50, 60], [46, 48], [53, 40], [50, 34]],
    lugares: { juego: [50, 23], estudio: [23, 38], entrenar: [77, 40.5], taller: [23, 63.5], avatar: [77, 67], reporte: [77, 91] },
    explora: { u1: [24, 81], u2: [77, 79], u3: [77, 53.5] }
  };
  function esMovil() { return window.innerWidth < 760; }
  /* Reparte n puntos a igual distancia sobre una curva suave que pasa por los puntos dados */
  function repartir(ps, n, ax, ay) {
    var c = [];
    for (var i = 0; i < ps.length - 1; i++) for (var t = 0; t < 1; t += .04) {
      var p0 = ps[Math.max(0, i - 1)], p1 = ps[i], p2 = ps[i + 1], p3 = ps[Math.min(ps.length - 1, i + 2)];
      c.push([0, 1].map(function (k) { return .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t); }));
    }
    c.push(ps[ps.length - 1]);
    var d = [0]; for (var j = 1; j < c.length; j++) d.push(d[j - 1] + Math.hypot((c[j][0] - c[j - 1][0]) * ax, (c[j][1] - c[j - 1][1]) * ay));
    var res = [], q = 0;
    for (var m = 0; m < n; m++) { var meta = d[d.length - 1] * m / (n - 1); while (q < d.length - 1 && d[q] < meta) q++; res.push({ x: c[q][0], y: c[q][1], q: q }); }
    return { pts: res, curva: c };
  }
  function trazo(c) { return c.length < 2 ? '' : 'M' + c.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L'); }
  var anchoPintado = null;
  window.addEventListener('resize', function () { if (document.body.classList.contains('en-mapa') && anchoPintado !== esMovil()) inicio(); });
  function inicio() {
    limpiar(); document.body.classList.add('en-mapa'); anchoPintado = esMovil();
    var G0 = anchoPintado ? MAPA_MOVIL : MAPA_ANCHO, r = rango(), sup = nivelesSuperados(P), total = GAME_ORDER.length, fin = !!(P.final && P.final.done);
    var actual = -1; for (var i = 0; i < total; i++) if (nivelAbierto(i) && !superado(GAME_ORDER[i].k)) { actual = i; break; }
    var nombre = Store.perfil().nombre.split(' ')[0];
    function corto(k) { return KATAS[k].titulo.replace(/^Desafío \d · /, ''); }
    var reino = h('div', { class: 'reino' });

    // ruta de niveles
    var rt = repartir(G0.ruta, total, anchoPintado ? 3.75 : 16, 9), hasta = actual < 0 ? (sup >= total ? rt.curva.length : 0) : rt.pts[actual].q + 1;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ruta-svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    /* cada unidad, un tramo de su color; el cambio se marca con un cartel */
    var inicios = GAME_ORDER.map(function (e, n) { return !n || GAME_ORDER[n - 1].u !== e.u ? n : -1; }).filter(function (n) { return n >= 0; });
    svg.innerHTML = inicios.map(function (n, j) { var a = rt.pts[n].q, b = j + 1 < inicios.length ? rt.pts[inicios[j + 1]].q + 1 : rt.curva.length; return '<path style="stroke:' + TERRITORIO[GAME_ORDER[n].u.id][1] + '" d="' + trazo(rt.curva.slice(a, b)) + '"/>'; }).join('') + '<path class="ganado" d="' + trazo(rt.curva.slice(0, hasta)) + '"/>';
    reino.appendChild(svg);
    rt.pts.forEach(function (p, n) {
      var e = GAME_ORDER[n], ab = nivelAbierto(n), hecho = superado(e.k);
      reino.appendChild(h('button', { class: 'hito' + (hecho ? ' hecho' : '') + (n === actual ? ' actual' : '') + (ab ? '' : ' bloq'), style: 'left:' + p.x + '%;top:' + p.y + '%;--c:' + TERRITORIO[e.u.id][1], disabled: ab ? false : 'disabled', title: 'Nivel ' + (n + 1) + ': ' + corto(e.k) + (ab ? '' : ' (cerrado)'), 'aria-label': 'Nivel ' + (n + 1) + ': ' + corto(e.k), onclick: function () { SFX.click(); nivelIntro(n); } }, [String(n + 1)]));
    });

    inicios.forEach(function (n) {
      var u = GAME_ORDER[n].u; reino.appendChild(h('span', { class: 'cambio' + (n ? ' c-' + u.id : ' primero'), style: 'left:' + rt.pts[n].x + '%;top:' + rt.pts[n].y + '%;--c:' + TERRITORIO[u.id][1] }, ['Unidad ' + u.id.slice(1)]));
    });

    // lugares: los modos
    function lugar(id, titulo, sitio, fn, cls) {
      var c = G0.lugares[id];
      reino.appendChild(h('button', { class: 'lugar ' + (cls || ''), style: 'left:' + c[0] + '%;top:' + c[1] + '%', onclick: function () { SFX.click(); fn(); } }, [
        h('span', { class: 'lg-dib', html: LUGAR(id) }),
        h('span', { class: 'lg-cartel' }, [h('b', {}, [titulo]), h('small', {}, [sitio])])
      ]));
    }
    lugar('estudio', 'Estudio', 'La Biblioteca', estudio);
    lugar('entrenar', 'Entrenamiento', 'Campo de práctica', entrenar);
    lugar('taller', 'Taller con nota', 'La Torre del Maestro', tallerMenu);
    lugar('juego', 'Juego', actual >= 0 ? 'Conquista el nivel ' + (actual + 1) : (fin ? 'Reino conquistado' : (sup >= total ? 'Prueba del Maestro' : 'La campaña')), juego, 'principal');
    lugar('avatar', 'Mi avatar', 'La Armería', function () { irAvatar(); });
    lugar('reporte', 'Mi reporte', 'El Mensajero', reporte);

    // lo interactivo de Estudio, a la vista
    [['u1', 'jardin', 'Particular y universal', 'universal'], ['u2', 'humano', 'El ser humano', 'humano'], ['u3', 'vida', 'La vida buena', 'vida']].forEach(function (x) {
      var c = G0.explora[x[0]], u = UNIDADES.filter(function (q) { return q.id === x[0]; })[0]; if (!unidadAbierta(u)) return;
      reino.appendChild(h('button', { class: 'mini', style: 'left:' + c[0] + '%;top:' + c[1] + '%', onclick: function () { SFX.click(); estTab = x[3]; estudio(); window.scrollTo(0, 0); } }, [
        h('span', { class: 'mi-dib', html: MINI[x[1]] }), h('span', { class: 'mi-cartel' }, [h('b', {}, ['Entrena Unidad ' + x[0].slice(1)]), h('small', {}, [x[2]])])
      ]));
    });

    // avatar en su nivel
    if (actual >= 0) {
      var pa = rt.pts[actual];
      reino.appendChild(h('button', { class: 'ficha', style: 'left:' + pa.x + '%;top:' + pa.y + '%', title: 'Ir al nivel ' + (actual + 1), onclick: function () { SFX.click(); nivelIntro(actual); } }, [
        h('span', { class: 'fi-cara', html: avatarHTML().replace('0 0 240 340', '62 6 116 116') }), h('span', { class: 'fi-txt' }, ['Nivel ' + (actual + 1)])
      ]));
    }

    // cartela del guerrero
    var escudos = h('div', { class: 'ct-escudos' });
    RANGOS.concat([RANGO_FINAL]).forEach(function (x) {
      var on = x === RANGO_FINAL ? fin : sup >= x.n;
      escudos.appendChild(h('i', { class: (on ? 'on' : '') + (x.cinta === r.cinta ? ' act' : ''), style: 'background:' + x.color, title: 'Escudo ' + x.cinta.toLowerCase() + (on ? '' : ' (por ganar)') }));
    });
    reino.appendChild(h('div', { class: 'cartela' }, [
      h('button', { class: 'ct-av', title: 'Cambiar mi avatar', onclick: function () { SFX.click(); irAvatar(); }, html: avatarHTML() }),
      h('div', { class: 'ct-info' }, [
        h('b', { class: 'ct-nom' }, [nombre]), h('span', { class: 'ct-rango' }, [nomRango(r) + ' · escudo ' + r.cinta.toLowerCase()]),
        escudos,
        h('div', { class: 'xpbar' }, [h('i', { style: 'width:' + (sup / total * 100) + '%' })]),
        h('span', { class: 'ct-xp' }, [sup + ' de ' + total + ' niveles · ' + P.xp + ' XP'])
      ])
    ]));
    reino.appendChild(h('div', { class: 'reino-btns' }, [
      h('button', { class: 'btn-m musica' + (Musica.actual() ? ' on' : ''), onclick: function () { SFX.click(); panelMusica(); } }, ['♪ ' + (Musica.actual() ? 'Música' : 'Elige tu música')]),
      h('button', { class: 'btn-m', onclick: function (e) { e.currentTarget.textContent = SFX.toggle() ? 'Efectos: no' : 'Efectos: sí'; } }, [SFX.isMute() ? 'Efectos: no' : 'Efectos: sí']),
      h('button', { class: 'btn-m', onclick: function () { entrada(); } }, ['Salir'])
    ]));
    app.appendChild(reino);
  }

  /* ---------- Modo Estudio ---------- */
  function unidadAbierta(u) { return CONFIG.DESBLOQUEO[u.id] !== false; }
  /* Mapa conceptual: tema, x, y (en %), de quién cuelga y frase que los une */
  var MAPA_EST = {
    u1: { raiz: ['El ser humano', 50, 11], n: [
      ['preguntas', 'El arte de preguntar', 17, 42, 0, 'se conoce haciendo'], ['ser', 'Existir y vivir', 50, 42, 0, 'lo primero en él es'], ['grados', 'Los grados de vida', 50, 78, 'ser', 'y la vida tiene'],
      ['boecio', 'La persona', 83, 42, 0, 'es alguien:'], ['casos', '¿Persona o no?', 83, 78, 'boecio', 'ayuda a responder']], mas: [['grados', 'boecio', 'el más alto es el de']] },
    u2: { raiz: ['El ser humano', 50, 8], n: [
      ['cuerpoalma', 'Cuerpo y alma', 15, 20, 0, 'es una unidad de'], ['mapa', 'Las facultades', 50, 33, 0, 'actúa por medio de'],
      ['sentidos', 'Los sentidos', 20, 56, 'mapa', 'siente con'], ['concupiscible', 'Apetito concupiscible', 12, 87, 'sentidos', 'despiertan el'], ['irascible', 'Apetito irascible', 37, 87, 'sentidos', 'y también el'],
      ['inteligencia', 'La inteligencia', 57, 59, 'mapa', 'entiende con'], ['voluntad', 'La voluntad', 85, 44, 'mapa', 'quiere con'], ['libertad', 'La libertad', 87, 87, 'voluntad', 'hace posible'], ['orden', 'Orden y madurez', 62, 87, 'inteligencia', 'al guiar, da']], mas: [] },
    u3: { raiz: ['¿Cómo debiera vivir?', 50, 11], n: [
      ['felicidad', 'La felicidad', 50, 42, 0, 'buscando'], ['espejismos', 'Los espejismos', 16, 42, 'felicidad', 'se confunde con'], ['virtud', 'Virtud y vicio', 50, 78, 'felicidad', 'se alcanza con la'],
      ['responsabilidad', 'La responsabilidad', 16, 78, 'virtud', 'supone'], ['amistad', 'La amistad', 84, 42, 'felicidad', 'necesita'], ['justicia', 'Justicia y misericordia', 84, 78, 'virtud', 'una de ellas es la']], mas: [] }
  };
  var PARADAS = [['idea', 'La idea'], ['defs', 'Definiciones'], ['ejs', 'Ejemplos y contraejemplos'], ['casos', 'Casos de la vida real'], ['pr', 'Preguntas y respuestas']];
  var estTab = 'mapa', estUni = 'u1';
  function avEst() { return P.estudio = P.estudio || { t: {}, f: {} }; }
  function paradas(k) { return avEst().t[k] || (P.estudio.t[k] = {}); }
  function vistas(k) { var v = avEst().t[k] || {}; return PARADAS.filter(function (q) { return v[q[0]]; }).length; }
  /* En el Juego los dos apetitos van mezclados; en el Estudio cada uno tiene su tema */
  var APETITOS = { concupiscible: 'El apetito concupiscible', irascible: 'El apetito irascible' };
  function nomTema(k) { return APETITOS[k] || KATAS[k].titulo.replace(/^.*?·\s*/, ''); }
  function chipsUnidad(val, fn, todas) {
    return h('div', { class: 'tabs', role: 'group', 'aria-label': 'Unidad' }, (todas ? [{ id: '', corto: 'Todas', titulo: '' }] : []).concat(UNIDADES).map(function (u) {
      return h('button', { class: 'chip' + (val === u.id ? ' on' : ''), 'aria-pressed': val === u.id ? 'true' : 'false', disabled: u.id && !unidadAbierta(u) ? 'disabled' : false, onclick: function () { SFX.click(); fn(u.id); } }, [u.id ? u.titulo : u.corto]);
    }));
  }
  function estudio() {
    limpiar();
    app.appendChild(barra('Modo Estudio', inicio));
    if (!unidadAbierta(UNIDADES.filter(function (u) { return u.id === estUni; })[0])) { var ab = UNIDADES.filter(unidadAbierta)[0]; if (ab) estUni = ab.id; }
    app.appendChild(h('div', { class: 'tabs est-tabs' }, [['mapa', 'Mapa conceptual'], ['humano', 'El ser humano'], ['universal', 'Particular y universal'], ['vida', 'La vida buena'], ['glosario', 'Glosario'], ['tarjetas', 'Tarjetas'], ['comparar', 'Comparar']].map(function (q) {
      return h('button', { class: 'chip' + (estTab === q[0] ? ' on' : ''), 'aria-pressed': estTab === q[0] ? 'true' : 'false', onclick: function () { SFX.click(); estTab = q[0]; estudio(); } }, [q[1]]);
    })));
    ({ mapa: estMapa, humano: function () { SerHumano.mapa(app, ctxEst()); }, universal: function () { SerHumano.universal(app, ctxEst()); }, vida: function () { VidaBuena.panel(app, ctxEst()); }, glosario: estGlosario, tarjetas: estTarjetas, comparar: estComparar })[estTab]();
  }
  function ctxEst() { return { h: h, SFX: SFX, shuffle: shuffle, save: save, av: avEst, mujer: P.avatar && P.avatar.mujer, pensar: pensar, avatar: function (animo) { return avatarHTML({ animo: animo, aura: false }); }, irUniversal: function () { estTab = 'universal'; estudio(); window.scrollTo(0, 0); } }; }
  /* temas que tienen práctica interactiva propia */
  var PRACTICA = { mapa: 'humano', sentidos: 'humano', concupiscible: 'humano', irascible: 'humano', voluntad: 'humano', orden: 'humano', grados: 'universal', inteligencia: 'universal', felicidad: 'vida', virtud: 'vida' };
  function estMapa() {
    var M = MAPA_EST[estUni], pos = { 0: [M.raiz[1], M.raiz[2]] }, prof = { 0: 0 };
    app.appendChild(chipsUnidad(estUni, function (id) { estUni = id; estudio(); }));
    M.n.forEach(function (n) { pos[n[0]] = [n[2], n[3]]; });
    var caja = h('div', { class: 'mapa-c alto-' + estUni }), svg = '', lazos = [];
    function une(d, k, txt) { var A = pos[d], B = pos[k], my = (A[1] + B[1]) / 2; svg += '<path vector-effect="non-scaling-stroke" d="M' + A[0] + ' ' + A[1] + (Math.abs(A[1] - B[1]) < 3 ? 'L' : 'C' + A[0] + ' ' + my + ' ' + B[0] + ' ' + my + ' ') + B[0] + ' ' + B[1] + '"/>'; lazos.push(h('span', { class: 'lazo', 'aria-hidden': 'true', style: 'left:' + (A[0] + B[0]) / 2 + '%;top:' + my + '%' }, [txt])); }
    M.n.forEach(function (n) { une(n[4], n[0], n[5]); });
    M.mas.forEach(function (q) { une(q[0], q[1], q[2]); });
    caja.appendChild(h('div', { class: 'mc-lin', html: '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + svg + '</svg>' }));
    lazos.forEach(function (l) { caja.appendChild(l); });
    caja.appendChild(h('div', { class: 'mc-raiz', style: 'left:' + M.raiz[1] + '%;top:' + M.raiz[2] + '%' }, [M.raiz[0]]));
    (function rama(p, d) {
      M.n.filter(function (n) { return n[4] === p; }).forEach(function (n) {
        var v = vistas(n[0]), fin = v === PARADAS.length;
        caja.appendChild(h('div', { class: 'mc-n prof' + d, style: 'left:' + n[2] + '%;top:' + n[3] + '%' }, [h('small', { class: 'mc-lz' }, [n[5]]),
          h('button', { class: 'mc-b' + (fin ? ' fin' : v ? ' va' : ''), onclick: function () { SFX.click(); estudiarTema(n[0]); } }, [h('b', {}, [n[1]]), h('span', { class: 'mc-p', 'aria-label': v + ' de ' + PARADAS.length + ' partes estudiadas' }, PARADAS.map(function (q) { return h('i', { class: paradas(n[0])[q[0]] ? 'si' : '' }); }))])]));
        rama(n[0], d + 1);
      });
    })(0, 1);
    app.appendChild(caja);
    var tot = 0, hechos = 0; UNIDADES.forEach(function (u) { u.katas.forEach(function (k) { tot++; if (vistas(k) === PARADAS.length) hechos++; }); });
    app.appendChild(h('p', { class: 'ayuda-mapa' }, ['Lee el mapa siguiendo las líneas y toca un tema para estudiarlo. Cada punto es una parte: la idea, definiciones, ejemplos, casos y preguntas. Temas completos: ' + hechos + ' de ' + tot + '.']));
  }
  function defin(nombre) { return GLOSARIO.concat(TERMINOS).filter(function (g) { return g[0] === nombre; })[0]; }
  function fichaTermino(g) { return h('div', { class: 'termino' }, [h('h4', {}, [g[0]]), h('p', {}, [g[1]]), h('p', { class: 'muted small' }, ['Ejemplo: ' + g[2]])]); }
  /* pregunta que primero se piensa y después se compara */
  function pensar(titulo, pregunta, respuesta, texto) {
    var r = h('div', { class: 'resp hidden' }, [h('b', {}, ['Una buena respuesta']), h('p', {}, [respuesta])]);
    var b = h('button', { class: 'btn small ghost', 'aria-expanded': 'false', onclick: function () { var ab = r.classList.toggle('hidden'); b.textContent = ab ? 'Ya lo pensé: ver respuesta' : 'Ocultar'; b.setAttribute('aria-expanded', ab ? 'false' : 'true'); SFX.click(); } }, ['Ya lo pensé: ver respuesta']);
    return h('div', { class: 'caso' }, [titulo ? h('h4', {}, [titulo]) : null, texto ? h('p', {}, [texto]) : null, h('p', { class: 'caso-q' }, [pregunta]), b, r]);
  }
  function estudiarTema(k, parada) {
    limpiar();
    var E = ESTUDIO[k], v = paradas(k), n = 0;
    if (!parada) { parada = (PARADAS.filter(function (q) { return !v[q[0]]; })[0] || PARADAS[0])[0]; }
    v[parada] = 1; save();
    PARADAS.forEach(function (q, i) { if (q[0] === parada) n = i; });
    app.appendChild(barra('Estudio', estudio));
    var c = h('div', { class: 'panel tema' }, [h('h2', {}, [nomTema(k)]),
      h('div', { class: 'tabs paradas' }, PARADAS.map(function (q, i) { return h('button', { class: 'chip' + (q[0] === parada ? ' on' : ''), 'aria-pressed': q[0] === parada ? 'true' : 'false', onclick: function () { SFX.click(); estudiarTema(k, q[0]); } }, [(v[q[0]] ? '✔ ' : (i + 1) + '. ') + q[1]]); }))]);
    if (parada === 'idea') {
      c.appendChild(h('p', { class: 'idea' }, [E.idea])); if (E.idea2) c.appendChild(h('p', { class: 'idea' }, [E.idea2]));
      E.rel.forEach(function (t) { c.appendChild(h('p', { class: 'lectura', html: t })); });
      c.appendChild(h('div', { class: 'ojo' }, [h('b', {}, ['No te confundas']), h('p', {}, [E.ojo])]));
    } else if (parada === 'defs') {
      c.appendChild(h('div', { class: 'terminos' }, E.t.map(function (t) { return fichaTermino(defin(t)); })));
    } else if (parada === 'ejs') {
      var col = function (cl, t, l) { return h('div', { class: 'col ' + cl }, [h('h4', {}, [t])].concat(l.map(function (x) { return h('div', { class: 'ej' }, [h('p', {}, [x[0]]), h('p', { class: 'muted small' }, [x[1]])]); }))); };
      c.appendChild(h('div', { class: 'duelo' }, [col('si', '✔ Ejemplos', E.ej), col('no', '✘ Contraejemplos', E.no)]));
    } else if (parada === 'casos') {
      c.appendChild(h('p', { class: 'muted small' }, ['Lee el caso, piensa tu respuesta (o coméntala con alguien) y después compárala.']));
      E.casos.forEach(function (x) { c.appendChild(pensar(x[0], x[2], x[3], x[1])); });
    } else {
      c.appendChild(h('p', { class: 'muted small' }, ['Responde en voz alta o por escrito antes de mirar.']));
      E.pr.forEach(function (x) { c.appendChild(pensar('', x[0], x[1])); });
    }
    var sig = PARADAS[n + 1];
    c.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn ghost', onclick: function () { estTab = 'mapa'; estudio(); } }, ['Volver al mapa']),
      PRACTICA[k] ? h('button', { class: 'btn ghost', onclick: function () { SFX.click(); estTab = PRACTICA[k]; estudio(); } }, [{ humano: 'Verlo en el ser humano', universal: 'Practicar particular y universal', vida: 'Subir la montaña de la virtud' }[PRACTICA[k]]]) : null,
      sig ? h('button', { class: 'btn', onclick: function () { SFX.click(); estudiarTema(k, sig[0]); } }, ['Seguir: ' + sig[1] + ' →']) : h('button', { class: 'btn', onclick: function () { SFX.click(); entrenar(k); } }, ['Entrenar este tema →'])
    ]));
    app.appendChild(c);
  }
  function sinTilde(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function estGlosario() {
    var uni = '', lista = h('div', { class: 'terminos' }), cuenta = h('p', { class: 'muted small', 'aria-live': 'polite' }), caja = h('div');
    var busca = h('input', { type: 'search', placeholder: 'Buscar una palabra', 'aria-label': 'Buscar en el glosario', oninput: pinta });
    function abierta(g) { return UNIDADES.some(function (u) { return u.id === g[3] && unidadAbierta(u); }); }
    function filtro() { caja.innerHTML = ''; caja.appendChild(chipsUnidad(uni, function (id) { uni = id; filtro(); pinta(); }, true)); }
    function pinta() {
      var t = sinTilde(busca.value.trim());
      var l = GLOSARIO.filter(function (g) { return abierta(g) && (!uni || g[3] === uni) && (!t || sinTilde(g[0] + ' ' + g[1]).indexOf(t) >= 0); }).sort(function (x, y) { return x[0].localeCompare(y[0], 'es'); });
      lista.innerHTML = ''; l.forEach(function (g) { lista.appendChild(fichaTermino(g)); });
      cuenta.textContent = l.length ? l.length + (l.length === 1 ? ' palabra' : ' palabras') : 'No hay palabras con «' + busca.value + '». Prueba con otra.';
    }
    filtro(); pinta();
    app.appendChild(h('div', { class: 'panel' }, [h('h2', {}, ['Glosario']), busca, caja, cuenta, lista]));
  }
  function estTarjetas() {
    var f = avEst().f, panel = h('div', { class: 'panel tarjetas' }), mazo;
    function arma() { mazo = shuffle(GLOSARIO.filter(function (g) { return g[3] === estUni; })).sort(function (x, y) { return (f[x[0]] || 0) - (f[y[0]] || 0); }); }
    function pinta(vuelta) {
      panel.innerHTML = '';
      var U = GLOSARIO.filter(function (g) { return g[3] === estUni; }), se = U.filter(function (g) { return f[g[0]]; }).length, g = mazo[0];
      panel.appendChild(h('h2', {}, ['Tarjetas']));
      panel.appendChild(h('p', { class: 'muted' }, ['Di la definición con tus palabras, da vuelta la tarjeta y sé honesto. Las que marques para repasar vuelven a salir.']));
      panel.appendChild(chipsUnidad(estUni, function (id) { estUni = id; arma(); pinta(); }));
      panel.appendChild(h('div', { class: 'qprog' }, [h('i', { style: 'width:' + se / U.length * 100 + '%' })]));
      panel.appendChild(h('p', { class: 'muted small', 'aria-live': 'polite' }, ['Sabes ' + se + ' de ' + U.length]));
      if (!g || f[g[0]]) { panel.appendChild(h('div', { class: 'carta' }, [h('b', {}, ['¡Dominas todas las palabras de esta unidad!']), h('button', { class: 'btn', onclick: function () { U.forEach(function (x) { delete f[x[0]]; }); save(); arma(); pinta(); } }, ['Empezar de nuevo'])])); return; }
      panel.appendChild(h('div', { class: 'carta' + (vuelta ? ' vuelta' : '') }, [h('b', {}, [g[0]])].concat(vuelta ? [h('p', {}, [g[1]]), h('p', { class: 'muted' }, ['Ejemplo: ' + g[2]])] : [])));
      function marca(ok) { return function () { SFX.click(); mazo.shift(); if (ok) { f[g[0]] = 1; mazo.push(g); } else mazo.splice(Math.min(4, mazo.filter(function (x) { return !f[x[0]]; }).length), 0, g); save(); pinta(); }; }
      panel.appendChild(h('div', { class: 'row center' }, vuelta ? [h('button', { class: 'btn ghost', onclick: marca(false) }, ['Repasar']), h('button', { class: 'btn', onclick: marca(true) }, ['La sé'])] : [h('button', { class: 'btn', onclick: function () { SFX.click(); pinta(true); } }, ['Dar vuelta'])]));
      if (vuelta !== undefined) panel.querySelector('.row .btn:last-child').focus({ preventScroll: true });
    }
    arma(); pinta(); app.appendChild(panel);
  }
  function estComparar() {
    var p = h('div', { class: 'panel' }, [h('h2', {}, ['Comparar']), h('p', { class: 'muted' }, ['Parejas de ideas que se confunden fácil. Tapa una columna y trata de completarla.'])]);
    COMPARA.forEach(function (c) {
      var tapa = 0, t = h('table', { class: 'compara' }, [h('thead', {}, [h('tr', {}, [h('th', {}, ['']), h('th', { scope: 'col' }, [c[1]]), h('th', { scope: 'col' }, [c[2]])])]), h('tbody', {}, c[3].map(function (f) { return h('tr', {}, [h('th', { scope: 'row' }, [f[0]]), h('td', {}, [f[1]]), h('td', {}, [f[2]])]); }))]);
      var b = h('button', { class: 'btn small ghost', onclick: function () { SFX.click(); tapa = (tapa + 1) % 3; t.className = 'compara tapa' + tapa; b.textContent = ['Tapar «' + c[1] + '»', 'Tapar «' + c[2] + '»', 'Mostrar todo'][tapa]; } }, ['Tapar «' + c[1] + '»']);
      p.appendChild(h('div', { class: 'comp' }, [h('h3', {}, [c[0]]), t, b]));
    });
    app.appendChild(p);
  }

  /* ---------- Modo Entrenamiento ---------- */
  function poolUnidades(ids) {
    var pool = [];
    UNIDADES.forEach(function (u) {
      if (ids.indexOf(u.id) < 0 || !unidadAbierta(u)) return;
      u.katas.forEach(function (k) { KATAS[k].items.forEach(function (it) { if (it.t === 'opt') pool.push(it); }); });
    });
    return pool;
  }
  function pesoItem(it) { var s = P.items[it.id]; var box = s ? s.b : 0; return (s ? 4 - box : 3) + (s && s.ko ? 1 : 0); }
  function elegirPonderado(pool, n) {
    var res = [], copia = pool.slice();
    while (res.length < n && copia.length) {
      var tot = copia.reduce(function (a, it) { return a + pesoItem(it); }, 0), r = Math.random() * tot, i = 0;
      for (; i < copia.length; i++) { r -= pesoItem(copia[i]); if (r <= 0) break; }
      res.push(copia.splice(Math.min(i, copia.length - 1), 1)[0]);
    }
    return res;
  }
  /* Preguntas propias del entrenamiento (js/entrena.js), en tres dificultades */
  var DIFIC = [['Aprendiz', 'Muy fáciles: reconocer las ideas y las palabras.'], ['Soldado', 'Medianas: distinguir, relacionar y aplicar.'], ['Samurai', 'Difíciles: casos que engañan y errores por descubrir.']];
  var entrDif = 0;
  function poolEntreno(temas, d) {
    var l = [];
    temas.forEach(function (k) { ENTRENA[k][d].forEach(function (q, i) { var vf = typeof q[1] === 'boolean'; l.push({ t: 'opt', id: 'e:' + k + ':' + d + i, q: q[0], opts: vf ? ['Verdadero', 'Falso'] : q.slice(1, -1), ok: vf && !q[1] ? 1 : 0, why: q[q.length - 1] }); }); });
    return l;
  }
  function entrenar(tema) {
    limpiar();
    if (typeof tema !== 'string') tema = '';
    app.appendChild(barra('Modo Entrenamiento', inicio));
    var sel = {}, st = P.entreno = P.entreno || {}; UNIDADES.forEach(function (u) { sel[u.id] = unidadAbierta(u); });
    var panel = h('div', { class: 'panel' }, [h('h2', {}, [tema ? 'Entrenar: ' + (APETITOS[tema] ? 'Los dos apetitos' : nomTema(tema)) : 'Elige tu dificultad']),
      h('p', { class: 'muted' }, ['Practica antes de jugar. Estas preguntas son distintas de las del Juego, no cuentan para nota y las que más fallas aparecen más seguido.'])]);
    var difs = h('div', { class: 'difs', role: 'group', 'aria-label': 'Dificultad' });
    DIFIC.forEach(function (q, d) {
      var s = st[d], b = h('button', { class: 'dif d' + d + (d === entrDif ? ' on' : ''), 'aria-pressed': d === entrDif ? 'true' : 'false', onclick: function () { entrDif = d; SFX.click(); [].forEach.call(difs.children, function (x, i) { x.classList.toggle('on', i === d); x.setAttribute('aria-pressed', i === d ? 'true' : 'false'); }); } }, [
        h('span', { class: 'dif-i', 'aria-hidden': 'true', html: new Array(d + 2).join(ICO('juego')) }), h('b', {}, [q[0]]), h('span', {}, [q[1]]), h('small', {}, [s && s.n ? Math.round(s.ok / s.n * 100) + '% de aciertos en ' + s.n + ' preguntas' : 'Sin intentos todavía'])]);
      difs.appendChild(b);
    });
    panel.appendChild(difs);
    var err = h('p', { class: 'error', role: 'alert' }), nSel = null;
    if (tema) panel.appendChild(h('button', { class: 'link', onclick: function () { entrenar(); } }, ['Entrenar todos los temas']));
    else {
      panel.appendChild(h('div', { class: 'chips' }, UNIDADES.map(function (u) {
        var ab = unidadAbierta(u), b = h('button', { class: 'chip' + (sel[u.id] ? ' on' : ''), 'aria-pressed': sel[u.id] ? 'true' : 'false', disabled: ab ? false : 'disabled', onclick: function () { sel[u.id] = !sel[u.id]; b.classList.toggle('on'); b.setAttribute('aria-pressed', sel[u.id] ? 'true' : 'false'); } }, [(ab ? '' : 'Cerrada · ') + u.titulo]);
        return b;
      })));
      nSel = h('select', {}, [5, 10, 15].map(function (n) { return h('option', { value: n, selected: n === 10 ? 'selected' : false }, [n + ' preguntas']); }));
      panel.appendChild(h('label', {}, ['Cantidad ', nSel]));
    }
    panel.appendChild(err);
    panel.appendChild(h('button', { class: 'btn big', onclick: function () {
      var temas = tema ? (APETITOS[tema] ? Object.keys(APETITOS) : [tema]) : [].concat.apply([], UNIDADES.filter(function (u) { return sel[u.id] && unidadAbierta(u); }).map(function (u) { return u.katas; }));
      if (!temas.length) { err.textContent = 'Elige al menos una unidad.'; return; }
      var d = entrDif, pool = poolEntreno(temas, d), n = tema ? pool.length : +nSel.value;
      function ronda() { return elegirPonderado(pool, n); }
      jugarItems(ronda(), { titulo: 'Entrenamiento ' + DIFIC[d][0], modo: 'entrena', dif: d, volver: function () { entrenar(tema); }, otra: ronda });
    } }, ['¡A entrenar!']));
    app.appendChild(panel);
  }

  /* ---------- Modo Juego ---------- */
  function estrellas(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }
  function superado(kid) { return P.niv[kid] && P.niv[kid].best >= 70; }
  function nivelAbierto(idx) {
    var e = GAME_ORDER[idx];
    if (!unidadAbierta(e.u)) return false;
    return idx === 0 || superado(GAME_ORDER[idx - 1].k) || superado(e.k);
  }
  function jefeAbierto() { return GAME_ORDER.every(function (e) { return superado(e.k); }); }
  function juego() {
    limpiar();
    app.appendChild(barra('Modo Juego', inicio));
    app.appendChild(mapaCampana());
    var ab = jefeAbierto();
    app.appendChild(h('div', { class: 'panel jefe' + (ab ? '' : ' bloq') }, [
      h('h3', {}, ['Prueba del Maestro']),
      h('p', { class: 'muted' }, ['18 preguntas de las 3 unidades. Necesitas 80% para recibir el escudo negro y el título de ' + nomRango(RANGO_FINAL) + '.']),
      ab ? h('button', { class: 'btn big', onclick: function () { pruebaMaestro(); } }, [P.final && P.final.done ? 'Repetir la prueba' : 'Enfrentar al Maestro'])
         : h('p', { class: 'aviso' }, ['Supera los ' + GAME_ORDER.length + ' niveles para desbloquearla (' + nivelesSuperados(P) + '/' + GAME_ORDER.length + ').'])
    ]));
  }
  /* Mapa de campaña: una cinta por unidad y una fortaleza por nivel */
  var TERRITORIO = { u1: ['Unidad 1', '#a8650a'], u2: ['Unidad 2', '#2c7a48'], u3: ['Unidad 3', '#a32a20'] };
  function mapaCampana() {
    var cols = window.innerWidth < 620 ? 2 : window.innerWidth < 1000 ? 3 : 4, paso = cols === 2 ? 142 : 160, y = 0, pts = [], idx = 0, marcado = false;
    var mapa = h('div', { class: 'campana' });
    UNIDADES.forEach(function (u) {
      mapa.appendChild(h('div', { class: 'territorio', style: 'top:' + (y + 26) + 'px;--c:' + TERRITORIO[u.id][1] }, [h('b', {}, [TERRITORIO[u.id][0]]), h('span', {}, [u.titulo.split('·')[1].trim()])]));
      y += 112;
      u.katas.forEach(function (kid, j) {
        var fila = Math.floor(j / cols), c = j % cols; if (fila % 2) c = cols - 1 - c;
        var enFila = Math.min(cols, u.katas.length - fila * cols), x = (c + .5) / cols * 100, dy = ((c % 2) ? 26 : 0) + ((fila + c) % 3) * 7;
        pts.push({ kid: kid, u: u, x: x, y: y + fila * paso + 54 + dy });
      });
      y += Math.ceil(u.katas.length / cols) * paso + 34;
    });
    mapa.style.height = (y + 24) + 'px';
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'ruta-svg'); svg.setAttribute('viewBox', '0 0 100 ' + (y + 24)); svg.setAttribute('preserveAspectRatio', 'none');
    var trazo = '';
    for (var i = 1; i < pts.length; i++) {
      var p = pts[i - 1], q = pts[i], ganado = superado(p.kid), mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
      var d = Math.abs(p.x - q.x) < 2 ? 'M' + p.x + ' ' + p.y + ' C' + (p.x + (p.x > 50 ? 7 : -7)) + ' ' + my + ' ' + (q.x + (p.x > 50 ? 7 : -7)) + ' ' + my + ' ' + q.x + ' ' + q.y : 'M' + p.x + ' ' + p.y + ' C' + mx + ' ' + (p.y + 16) + ' ' + mx + ' ' + (q.y - 16) + ' ' + q.x + ' ' + q.y;
      trazo += '<path d="' + d + '" class="' + (ganado ? 'ganado' : '') + '"/>';
    }
    svg.innerHTML = trazo; mapa.appendChild(svg);
    pts.forEach(function (p, i) {
      var ab = nivelAbierto(i), hecho = superado(p.kid), actual = ab && !hecho && !marcado; if (actual) marcado = true;
      mapa.appendChild(h('button', { class: 'plaza' + (hecho ? ' hecho' : '') + (actual ? ' actual' : '') + (ab ? '' : ' bloq'), style: 'left:' + p.x + '%;top:' + p.y + 'px;--c:' + TERRITORIO[p.u.id][1], disabled: ab ? false : 'disabled', onclick: function () { SFX.click(); nivelIntro(i); } }, [
        h('span', { class: 'pl-dib', html: FORTALEZA(hecho, ab, i) }),
        h('span', { class: 'pl-tit' }, [h('b', {}, [(i + 1) + '']), KATAS[p.kid].titulo.replace(/^Desafío \d · /, '')]),
        h('span', { class: 'pl-est' }, [hecho ? estrellas(P.niv[p.kid].stars) : (actual ? 'Tu próxima batalla' : '')])
      ]));
    });
    return mapa;
  }
  function nivelIntro(i) {
    limpiar();
    var e = GAME_ORDER[i], k = KATAS[e.k], info = P.niv[e.k];
    app.appendChild(barra('Nivel ' + (i + 1), juego));
    var card = h('div', { class: 'panel' }, [
      h('h2', {}, [k.titulo.replace(/^Desafío \d · /, '')]), h('div', { class: 'intro', html: k.intro }),
      h('p', { class: 'muted' }, [info ? 'Tu mejor resultado: ' + info.best + '% ' + estrellas(info.stars) : 'Necesitas 70% para superar el nivel.'])
    ]);
    card.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn', onclick: function () { nivelJugar(i); } }, [info ? 'Jugar de nuevo' : '¡Comenzar!'])
    ]));
    app.appendChild(card);
  }
  function nivelJugar(i) {
    var e = GAME_ORDER[i], k = KATAS[e.k];
    jugarItems(k.items.filter(function (x) { return x.t === 'opt'; }), {
      titulo: 'Nivel ' + (i + 1) + ' · ' + k.titulo.replace(/^Desafío \d · /, ''), modo: 'nivel', kata: e.k, idx: i, umbral: 70, volver: juego
    });
  }
  function pruebaMaestro() {
    var porU = [];
    UNIDADES.forEach(function (u) { porU.push(poolUnidades([u.id])); });
    var sel = [];
    porU.forEach(function (pool) { sel = sel.concat(shuffle(pool).slice(0, 6)); });
    jugarItems(shuffle(sel), { titulo: 'Prueba del Maestro', modo: 'jefe', umbral: 80, volver: juego });
  }

  /* ---------- Motor de preguntas ---------- */
  function jugarItems(items, cfg) {
    var Q = items.map(function (it) { return { it: it, ord: ordenOpts(it) }; });
    var est = { i: 0, ok: 0, combo: 0, mejor: 0, xp: 0, resp: [] };
    function pinta() {
      limpiar(); document.body.classList.add('en-quiz');
      if (est.i >= Q.length) return fin();
      var q = Q[est.i], it = q.it, resp = null, usoPista = false;
      var top = h('div', { class: 'quiz-top' }, [
        h('button', { class: 'btn small ghost', onclick: function () { if (confirm('¿Salir? Perderás el avance de esta ronda.')) cfg.volver(); } }, ['✕']),
        h('div', { class: 'qprog' }, [h('i', { style: 'width:' + (est.i / Q.length * 100) + '%' })]),
        h('div', { class: 'combo' + (est.combo >= 2 ? ' on' : '') }, ['Racha ×' + est.combo])
      ]);
      var card = h('div', { class: 'panel quiz' }, [
        h('p', { class: 'muted small' }, [cfg.titulo + ' · ' + (est.i + 1) + ' de ' + Q.length]),
        h('h2', { class: 'qtext' }, [it.q])
      ]);
      var cont = h('div', { class: 'opts' + (it.opts.length > 3 && Math.max.apply(null, it.opts.map(function (o) { return o.length; })) < 14 ? ' grid' : '') });
      var fb = h('div', { class: 'feedback' });
      var botones = [];
      q.ord.forEach(function (oi) {
        var b = h('button', { class: 'opt', onclick: function () { elegir(oi, b); } }, [it.opts[oi]]);
        botones.push({ oi: oi, b: b }); cont.appendChild(b);
      });
      var pistaBtn = h('button', { class: 'link', onclick: function () { usoPista = true; pistaBtn.replaceWith(h('p', { class: 'hint' }, ['Pista: ' + it.pista])); } }, ['Pedir una pista']);
      function elegir(oi, btn) {
        if (resp !== null) return; resp = oi;
        var ok = oi === it.ok;
        botones.forEach(function (x) { x.b.disabled = true; if (x.oi === it.ok) x.b.classList.add('right'); });
        if (!ok) btn.classList.add('bad');
        P.practica.preguntas++;
        var s = P.items[it.id] || { b: 0, ok: 0, ko: 0 };
        if (ok) {
          est.ok++; est.combo++; est.mejor = Math.max(est.mejor, est.combo); P.practica.aciertos++;
          s.ok++; s.b = Math.min(3, s.b + 1);
          var g = 10 + Math.min(est.combo - 1, 5) * 2 - (usoPista ? 4 : 0); est.xp += g;
          SFX.slash(); setTimeout(function () { est.combo >= 3 ? SFX.combo(est.combo) : SFX.ok(); }, 120);
          FX.fromEl(btn, 26);
          fb.appendChild(h('p', { class: 'fb ok' }, ['✔ ¡Golpe certero! +' + g + ' XP']));
        } else {
          est.combo = 0; s.ko++; s.b = 0; SFX.bad(); FX.shake(card);
          fb.appendChild(h('p', { class: 'fb bad' }, ['✘ Casi. La respuesta correcta está marcada.']));
        }
        P.practica.mejorRacha = Math.max(P.practica.mejorRacha, est.mejor);
        P.items[it.id] = s; est.resp.push(ok);
        fb.appendChild(h('p', { class: 'why' }, [it.why]));
        fb.appendChild(h('button', { class: 'btn', onclick: function () { est.i++; pinta(); } }, [est.i === Q.length - 1 ? 'Ver resultado' : 'Siguiente →']));
        save();
      }
      card.appendChild(cont); if (it.pista) card.appendChild(pistaBtn); card.appendChild(fb);
      app.appendChild(top); app.appendChild(card);
    }
    function fin() {
      var pct = Math.round(est.ok / Q.length * 100);
      var r0 = rango(), nivAntes = nivelJugador(P.xp);
      var umbral = cfg.umbral, pasa = umbral ? pct >= umbral : true;
      var stars = pct === 100 ? 3 : pct >= 85 ? 2 : pct >= 70 ? 1 : 0;
      var extra = 0, nuevoFinal = false, antes = ganadas().map(function (q) { return q.x; });
      if (cfg.modo === 'nivel') {
        if (pasa) {
          var prev = P.niv[cfg.kata], primera = !(prev && prev.best >= 70);
          extra = primera ? 40 + stars * 20 : 10;
          if (!prev || pct > prev.best) P.niv[cfg.kata] = { best: pct, stars: Math.max(stars, prev ? prev.stars : 0), n: (prev ? prev.n : 0) + 1 };
          else prev.n++;
        } else { var pv = P.niv[cfg.kata]; if (!pv) P.niv[cfg.kata] = { best: pct, stars: 0, n: 1 }; else { pv.n++; if (pct > pv.best) pv.best = pct; } }
      } else if (cfg.modo === 'jefe') {
        if (pasa) { nuevoFinal = !(P.final && P.final.done); extra = nuevoFinal ? 300 : 20; P.final = { done: true, best: Math.max(pct, P.final ? P.final.best : 0), fecha: new Date().toISOString() }; }
        else P.final = Object.assign({ done: false }, P.final, { best: Math.max(pct, P.final ? P.final.best || 0 : 0) });
      } else if (cfg.modo === 'entrena') { extra = est.ok * (2 + cfg.dif); var se = P.entreno[cfg.dif] = P.entreno[cfg.dif] || { n: 0, ok: 0 }; se.n += Q.length; se.ok += est.ok; }
      ganarXP(est.xp + extra); save();
      var r1 = rango(), nuevas = ganadas().filter(function (q) { return antes.indexOf(q.x) < 0; });
      function mostrar() {
        limpiar();
        var card = h('div', { class: 'panel hero-res' }, [
          h('h1', {}, [cfg.modo === 'nivel' || cfg.modo === 'jefe' ? (pasa ? '¡Nivel superado!' : 'Aún no, ' + guerrero()) : 'Ronda terminada']),
          h('div', { class: 'big-pct' }, [pct + '%']),
          (cfg.modo === 'nivel' || cfg.modo === 'jefe') ? h('div', { class: 'stars' }, [pasa ? estrellas(cfg.modo === 'jefe' ? 3 : stars) : '☆☆☆']) : null,
          h('p', {}, [est.ok + ' de ' + Q.length + ' correctas · mejor racha ' + est.mejor + ' · +' + (est.xp + extra) + ' XP']),
          (!pasa && umbral) ? h('p', { class: 'muted' }, ['Necesitas ' + umbral + '%. Repasa y vuelve a intentarlo: cada intento te enseña algo.']) : null
        ]);
        if (nuevas.length) card.appendChild(botin(nuevas));
        var row = h('div', { class: 'row center' });
        row.appendChild(h('button', { class: 'btn ghost', onclick: cfg.volver }, ['Volver']));
        row.appendChild(h('button', { class: 'btn', onclick: function () { if (cfg.modo === 'nivel') nivelJugar(cfg.idx); else if (cfg.modo === 'jefe') pruebaMaestro(); else jugarItems(cfg.otra ? cfg.otra() : items, cfg); } }, ['Otra ronda']));
        if (cfg.modo === 'nivel' && pasa && cfg.idx + 1 < GAME_ORDER.length && nivelAbierto(cfg.idx + 1)) row.appendChild(h('button', { class: 'btn', onclick: function () { nivelIntro(cfg.idx + 1); } }, ['Siguiente nivel →']));
        card.appendChild(row); app.appendChild(card);
        if (pasa) { SFX.levelUp(); FX.burst(window.innerWidth / 2, 200, 80); }
        if (nivelJugador(P.xp) > nivAntes) setTimeout(function () { toast('▲ ¡Subiste al nivel ' + nivelJugador(P.xp) + '!'); }, 400);
      }
      if (nuevoFinal) ceremoniaFinal(mostrar);
      else if (r1.cinta !== r0.cinta) ceremoniaEscudo(r1, mostrar);
      else mostrar();
    }
    pinta();
  }
  /* piezas recién ganadas: se equipan con un toque */
  function botin(nuevas) {
    var caja = h('div', { class: 'armeria' });
    function pinta() {
      caja.innerHTML = '';
      nuevas.forEach(function (q) {
        var con = {}, on = equipado(q.c) === q.x.id; con[q.c.id] = q.x.id; if (q.c.id !== 'arma') con.arma = 'ninguna';
        caja.appendChild(h('button', { class: 'pieza' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick: function () { P.avatar[q.c.id] = q.x.id; save(); SFX.click(); pinta(); } }, [
          h('span', { class: 'pz-fig', 'aria-hidden': 'true', html: avatarHTML({ con: con, aura: false }).replace(/viewBox="[^"]*"/, 'viewBox="' + q.c.vb + '"') }), h('b', {}, [q.x.n]), h('small', {}, [on ? 'Equipado' : 'Tocar para equipar'])]));
      });
    }
    pinta();
    return h('div', { class: 'botin' }, [h('b', {}, [nuevas.length > 1 ? '¡Ganaste piezas nuevas para tu Armería!' : '¡Ganaste una pieza nueva para tu Armería!']), caja]);
  }
  function toast(t) { var d = h('div', { class: 'toast' }, [t]); document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2800); }

  function overlay(cont) { var o = h('div', { class: 'overlay' }, [cont]); document.body.appendChild(o); return o; }
  /* ---------- música ---------- */
  function panelMusica() {
    var o, msg = h('p', { class: 'muted small', 'aria-live': 'polite' }), lista = h('div', { class: 'pistas', role: 'group', 'aria-label': 'Pistas' });
    function tecla(e) { if (e.key === 'Escape') cerrar(); }
    function cerrar() { document.removeEventListener('keydown', tecla); o.remove(); var b = document.querySelector('.btn-m.musica'); if (b) { b.classList.toggle('on', !!Musica.actual()); b.textContent = '♪ ' + (Musica.actual() ? 'Música' : 'Elige tu música'); b.focus(); } }
    function pinta() {
      lista.innerHTML = '';
      Musica.LISTA.concat([{ id: null, n: 'Sin música', d: 'Silencio total, para concentrarse.' }]).forEach(function (p) {
        var on = Musica.actual() === p.id;
        lista.appendChild(h('button', { class: 'pista' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick: function () {
          msg.textContent = p.id ? 'Cargando la música…' : ''; var q = Musica.elegir(p.id); pinta();
          q.then(function () { if (Musica.actual() === p.id) msg.textContent = p.id ? 'Suena: ' + p.n : 'Música apagada.'; }).catch(function () { msg.textContent = 'No se pudo tocar la música en este navegador.'; });
        } }, [h('i', { 'aria-hidden': 'true' }, [p.id ? (on ? '♫' : '▶') : '✕']), h('span', {}, [h('b', {}, [p.n]), h('small', {}, [p.d])])]));
      });
    }
    var vol = h('input', { type: 'range', min: 0, max: 100, value: Math.round(Musica.vol() * 100), 'aria-label': 'Volumen de la música', oninput: function () { Musica.volumen(vol.value / 100); } });
    pinta();
    o = overlay(h('div', { class: 'panel musica-panel', role: 'dialog', 'aria-label': 'Música' }, [
      h('h2', {}, ['Elige tu música']), lista, h('label', { class: 'vol' }, ['Volumen', vol]), msg,
      h('p', { class: 'muted small' }, ['En los talleres con nota la música se apaga sola.']),
      h('button', { class: 'btn', onclick: cerrar }, ['Listo'])
    ]));
    o.addEventListener('click', function (e) { if (e.target === o) cerrar(); }); document.addEventListener('keydown', tecla);
    var f = lista.querySelector('.on'); if (f) f.focus();
  }
  function ceremoniaEscudo(r, despues) {
    SFX.gong(); setTimeout(SFX.levelUp, 700); FX.flash(); FX.petals(80);
    var o = overlay(h('div', { class: 'cere' }, [
      h('div', { class: 'cere-emb', html: EMBLEMA(false) }), h('h1', {}, ['¡Nuevo escudo!']),
      h('div', { class: 'cere-av', html: avatarHTML() }),
      h('div', { class: 'belt-chip big', style: 'background:' + r.color + ';color:' + (['#111111', '#7a4a21', '#2f6fd0'].indexOf(r.color) >= 0 ? '#fff' : '#111') }, ['Escudo ' + r.cinta.toLowerCase()]),
      h('h2', {}, [nomRango(r)]),
      h('button', { class: 'btn', onclick: function () { o.remove(); despues(); } }, ['Continuar'])
    ]));
  }
  function ceremoniaFinal(despues) {
    SFX.gong(); setTimeout(SFX.fanfare, 600); FX.flash(); FX.petals(160);
    var nombre = Store.perfil().nombre;
    var o = overlay(h('div', { class: 'cere final' }, [
      h('div', { class: 'cere-emb', html: EMBLEMA(false) }), h('h1', {}, [nomRango(RANGO_FINAL).toUpperCase()]),
      h('div', { class: 'cere-av', html: avatarHTML({ aura: true }) }),
      h('p', { class: 'lead' }, [nombre + ' ha recorrido el camino de la pregunta, el mapa del ser humano y la vida buena.']),
      h('p', { class: 'muted' }, ['«Solo el que se asombra, pregunta; y solo el que pregunta, busca la verdad».']),
      h('div', { class: 'row center' }, [
        h('button', { class: 'btn ghost', onclick: function () { window.print(); } }, ['Imprimir diploma']),
        h('button', { class: 'btn', onclick: function () { o.remove(); despues(); } }, ['Continuar'])
      ])
    ]));
  }

  /* ---------- Avatar ---------- */
  var tabAv = 'aspecto';
  function irAvatar(primeraVez, tab) {
    tabAv = tab || tabAv;
    limpiar();
    app.appendChild(barra('Mi avatar', primeraVez ? inicio : inicio));
    var prev = h('div', { class: 'av-prev' });
    /* al elegir algo no se vuelve arriba: el avatar queda siempre a la vista */
    function otraVez() { var y = window.scrollY, k = [].indexOf.call(app.querySelectorAll('button'), document.activeElement); irAvatar(primeraVez); window.scrollTo(0, y); var b = app.querySelectorAll('button')[k]; if (b) b.focus({ preventScroll: true }); }
    function repinta() { prev.innerHTML = avatarHTML(); }
    repinta();
    var panel = h('div', { class: 'panel av-edit' });
    function fila(titulo, nodos) { panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, [titulo]), h('div', { class: 'swatches' }, nodos)])); }
    function sw(color, activo, fn, title) { var b = h('button', { class: 'sw' + (activo ? ' on' : ''), style: 'background:' + color, title: title || '', onclick: function () { fn(); SFX.click(); otraVez(); } }); return b; }
    function opcion(txt, activo, fn) { return h('button', { class: 'chip' + (activo ? ' on' : ''), 'aria-pressed': activo ? 'true' : 'false', onclick: function () { fn(); save(); SFX.click(); otraVez(); } }, [txt]); }
    panel.appendChild(h('div', { class: 'tabs' }, [['aspecto', 'Aspecto'], ['escudo', 'Escudo']].concat(ARMERIA.map(function (c) { return [c.id, c.tab]; })).map(function (q) {
      return h('button', { class: 'chip' + (tabAv === q[0] ? ' on' : ''), 'aria-pressed': tabAv === q[0] ? 'true' : 'false', onclick: function () { tabAv = q[0]; SFX.click(); otraVez(); } }, [q[1]]);
    })));
    if (tabAv === 'aspecto') {
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Personaje']), h('div', { class: 'chips' }, [
      opcion('Guerrero', !ella(), function () { ponerFigura(false); }), opcion('Guerrera', ella(), function () { ponerFigura(true); })
    ])]));
    fila('Piel', AVATAR.PIEL.map(function (c, i) { return sw(c, P.avatar.piel === i, function () { P.avatar.piel = i; save(); }); }));
    fila('Túnica', AVATAR.TUNICA.map(function (k, i) { return sw(k.c, P.avatar.tunica === i, function () { P.avatar.tunica = i; save(); }, k.n); }));
    fila('Cabello', AVATAR.PELO.map(function (k, i) { return sw(k.c, P.avatar.pelo === i, function () { P.avatar.pelo = i; save(); }, k.n); }));
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Peinado']), h('div', { class: 'chips' }, ella()
      ? AVATAR.PEINADOS_ELLA.map(function (q) { return opcion(q.n, (P.avatar.peinado || 'trenza') === q.id, function () { P.avatar.peinado = q.id; }); })
      : [['Corto', false], ['Largo', true]].map(function (q) { return opcion(q[0], !!P.avatar.largo === q[1], function () { P.avatar.largo = q[1]; }); }))]));
    } else if (tabAv === 'escudo') {
    /* escudo: colores listos, o fondo y borde por separado */
    var av = P.avatar, deRango = !av.escFondo && !av.escBorde, metal = function (c) { return 'linear-gradient(135deg,' + c[0] + ',' + c[1] + ')'; };
    function paleta(n, on, f, b, fn) { var q = opcion('', on, fn); q.classList.add('pal'); q.appendChild(h('i', { style: 'background:' + f + ';border-color:' + b, 'aria-hidden': 'true' })); q.appendChild(document.createTextNode(n)); return q; }
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Escudo']), h('div', { class: 'chips' }, [
      paleta('De mi rango', deRango, rango().color, '#aab5cb', function () { av.escFondo = av.escBorde = null; })
    ].concat(AVATAR.ESC_PALETAS.map(function (q) {
      var f = AVATAR.ESC_FONDO.filter(function (x) { return x.id === q.f; })[0], b = AVATAR.ESC_BORDE.filter(function (x) { return x.id === q.b; })[0];
      return paleta(q.n, av.escFondo === q.f && av.escBorde === q.b, f.c, b.c[0], function () { av.escFondo = q.f; av.escBorde = q.b; });
    })))]));
    fila('Fondo del escudo', AVATAR.ESC_FONDO.map(function (k) { return sw(k.c, av.escFondo === k.id, function () { av.escFondo = k.id; save(); }, k.n); }));
    fila('Borde del escudo', AVATAR.ESC_BORDE.map(function (k) { return sw(metal(k.c), av.escBorde === k.id, function () { av.escBorde = k.id; save(); }, k.n); }));
    } else {
      var cat = ARMERIA.filter(function (c) { return c.id === tabAv; })[0], eq = equipado(cat);
      panel.appendChild(h('p', { class: 'muted small' }, ['Has ganado ' + ganadas().length + ' de ' + piezas().length + ' piezas de la Armería. Cada nivel que superas te acerca a la siguiente.']));
      panel.appendChild(h('div', { class: 'armeria' }, cat.lista.map(function (x) {
        var lib = ganada(x), con = {}; con[cat.id] = x.id;
        if (cat.id !== 'arma') con.arma = 'ninguna';
        return h('button', { class: 'pieza' + (eq === x.id ? ' on' : '') + (lib ? '' : ' cerrada'), disabled: lib ? false : 'disabled', 'aria-pressed': eq === x.id ? 'true' : 'false', onclick: function () { P.avatar[cat.id] = x.id; save(); SFX.click(); otraVez(); } }, [
          h('span', { class: 'pz-fig', 'aria-hidden': 'true', html: avatarHTML({ con: con, aura: false }).replace(/viewBox="[^"]*"/, 'viewBox="' + cat.vb + '"') }),
          h('b', {}, [x.n]), h('small', {}, [lib ? (eq === x.id ? 'Equipado' : 'Disponible') : '🔒 ' + comoGanar(x)])
        ]);
      })));
      if (cat.id === 'armadura') panel.appendChild(h('p', { class: 'muted small' }, ['«De mi rango» crece con cada escudo: coraza con el amarillo, hombreras con el naranja, bordes de oro con el verde y capa con el azul.']));
    }
    panel.appendChild(h('button', { class: 'btn', onclick: inicio }, [primeraVez ? 'Entrar' : 'Listo']));
    app.appendChild(h('div', { class: 'av-layout' }, [prev, panel]));
  }

  /* ---------- Taller con nota ---------- */
  function tallerMenu() {
    limpiar();
    app.appendChild(barra('Taller con nota', inicio));
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Talleres con nota']),
      h('p', { class: 'muted' }, ['Tu profesor te dará el código de cada taller. Cada taller se rinde una sola vez y suma a tu bitácora.'])
    ]);
    Object.keys(TALLERES).forEach(function (id) {
      var t = TALLERES[id], ts = P.talleres[id];
      var caja = h('div', { class: 'taller-card' }, [h('h3', {}, [t.titulo])]);
      if (ts && ts.fin) {
        caja.appendChild(h('p', { class: 'muted' }, ['✔ Entregado. Tu profesor corregirá tus respuestas escritas.']));
        caja.appendChild(h('button', { class: 'btn ghost small', onclick: function () { tallerResumen(id); } }, ['Ver resumen']));
      } else {
        var cod = h('input', { type: 'text', placeholder: 'Código del taller', autocomplete: 'off' });
        var err = h('p', { class: 'error' });
        if (ts) caja.appendChild(h('p', { class: 'muted' }, ['Tienes un taller en curso.']));
        caja.appendChild(h('div', { class: 'row' }, [cod, h('button', { class: 'btn', onclick: function () {
          if (!ts && cod.value.trim().toUpperCase() !== String(CONFIG.CODIGOS_TALLER[id]).toUpperCase()) { err.textContent = 'Código incorrecto.'; return; }
          tallerIniciar(id);
        } }, [ts ? 'Continuar' : 'Comenzar'])]));
        caja.appendChild(err);
      }
      panel.appendChild(caja);
    });
    app.appendChild(panel);
  }
  function tallerIniciar(id) {
    var t = TALLERES[id];
    if (!P.talleres[id]) {
      var ts = { ini: new Date().toISOString(), cur: 0, fin: null, katas: {} };
      t.katas.forEach(function (kid) {
        var perm = {};
        KATAS[kid].items.forEach(function (it, i) { if (it.t === 'opt') perm[i] = ordenOpts(it); });
        ts.katas[kid] = { ans: {}, hint: {}, open: {}, ok1: {}, ok2: {}, attempt: 1, done: false, perm: perm };
      });
      P.talleres[id] = ts; save();
    }
    tallerRender(id);
  }
  function itemPts(ks, i) {
    if (ks.ok1[i]) return Math.max(0, 1 - (ks.hint[i] ? 0.25 : 0));
    if (ks.ok2[i]) return Math.max(0, 0.5 - (ks.hint[i] ? 0.25 : 0));
    return 0;
  }
  function kataAuto(kid, ks) {
    var s = 0, m = 0;
    KATAS[kid].items.forEach(function (it, i) { if (it.t === 'opt') { m++; if (ks) s += itemPts(ks, i); } });
    return { pts: s, max: m };
  }
  /* Inicio del taller: videos y pregunta sin puntaje */
  function videoCaja(v) {
    if (!v.drive) return h('p', { class: 'muted' }, ['Falta agregar el video «' + v.titulo + '».']);
    var base = 'https://drive.google.com/file/d/' + v.drive;
    return h('figure', { class: 'video-caja' + (v.vertical ? ' vertical' : '') }, [
      h('iframe', { src: base + '/preview', title: v.titulo, allow: 'autoplay; fullscreen', allowfullscreen: 'allowfullscreen' }),
      h('figcaption', { class: 'small' }, ['¿No se ve? ', h('a', { href: base + '/view', target: '_blank', rel: 'noopener' }, ['Abrir el video en otra pestaña'])])
    ]);
  }
  function faltaEntrada(t, ts) {
    return !!t.entrada && ts.cur === 0 && !(ts.entrada && ts.entrada.ok) && !ts.katas[t.katas[0]].done && ts.katas[t.katas[0]].attempt === 1;
  }
  function tallerEntrada(id) {
    var t = TALLERES[id], ts = P.talleres[id], e = t.entrada, r = ts.entrada = ts.entrada || { txt: '', ok: false };
    var ta = h('textarea', { rows: 6, id: 'resp-entrada', placeholder: 'Escribe aquí tu respuesta…' }), err = h('p', { class: 'error' });
    ta.value = r.txt;
    ta.addEventListener('input', function () { r.txt = ta.value; save(); });
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, [e.titulo]),
      h('div', { class: 'entrada-taller' }, [
        h('div', { class: 'videos' }, e.videos.map(videoCaja)),
        h('div', {}, [
          h('p', {}, [e.videos.length > 1 ? 'Mira los videos y luego responde.' : 'Mira el video y luego responde.']),
          h('label', { class: 'q', 'for': 'resp-entrada' }, [e.pregunta]), ta,
          h('p', { class: 'muted small' }, ['Esta respuesta no tiene puntaje. Tu profesor la leerá en tu reporte.']), err,
          h('div', { class: 'row' }, [h('button', { class: 'btn', onclick: function () {
            if (ta.value.trim().length < 30) { err.textContent = 'Escribe al menos una frase completa, con un ejemplo.'; ta.focus(); return; }
            r.txt = ta.value; r.ok = true; SFX.ok(); save(); tallerRender(id);
          } }, ['Ir al primer desafío →'])])
        ])
      ])
    ]));
  }
  function tallerRender(id) {
    enTaller = true; limpiar(); enTaller = false; Musica.callar(true);
    var t = TALLERES[id], ts = P.talleres[id];
    if (ts.cur >= t.katas.length) return tallerFin(id);
    app.appendChild(barra(t.titulo, tallerMenu));
    if (faltaEntrada(t, ts)) return tallerEntrada(id);
    var dots = h('div', { class: 'dots' }, t.katas.map(function (kid, i) { return h('span', { class: 'dot' + (ts.katas[kid].done ? ' done' : '') + (i === ts.cur ? ' cur' : '') }, [String(i + 1)]); }));
    app.appendChild(dots);
    var kid = t.katas[ts.cur], k = KATAS[kid], ks = ts.katas[kid];
    var card = h('div', { class: 'panel' }, [h('h2', {}, [k.titulo]), h('div', { class: 'intro', html: k.intro })]);
    var checked = ks.attempt === 2 || ks.done, err = h('p', { class: 'error' });
    k.items.forEach(function (it, i) {
      var box = h('div', { class: 'item' }, [h('p', { class: 'q' }, [(i + 1) + '. ' + it.q])]);
      if (it.t === 'opt') {
        var good = ks.ok1[i] || ks.ok2[i], wrong = checked && !good && !ks.done, locked = ks.done || (ks.attempt === 2 && ks.ok1[i]);
        var cont = h('div', { class: 'opts' });
        ks.perm[i].forEach(function (oi) {
          var sel = ks.ans[i] === oi, cls = 'opt' + (sel ? ' sel' : '');
          if (ks.done && oi === it.ok) cls += ' right';
          if (ks.done && sel && oi !== it.ok) cls += ' bad';
          cont.appendChild(h('button', { class: cls, disabled: locked ? 'disabled' : false, onclick: function () { ks.ans[i] = oi; SFX.click(); save(); tallerRender(id); } }, [it.opts[oi]]));
        });
        box.appendChild(cont);
        if (ks.done) box.appendChild(h('p', { class: 'why' }, [(good ? '✔ ' : '✘ ') + it.why + ' (' + fmt(itemPts(ks, i)) + ' pt)']));
        else if (wrong) { box.classList.add('revisar'); box.appendChild(h('p', { class: 'why warn' }, ['Esta no es correcta. Tienes un segundo intento (vale la mitad).'])); }
        if (!ks.done && !locked) {
          if (ks.hint[i]) box.appendChild(h('p', { class: 'hint' }, ['Pista: ' + it.pista + ' (−0,25)']));
          else box.appendChild(h('button', { class: 'link', onclick: function () { ks.hint[i] = true; save(); tallerRender(id); } }, ['Pedir una pista (−0,25 pt)']));
        }
      } else {
        var ta = h('textarea', { rows: 5, placeholder: 'Escribe aquí tu respuesta…', disabled: ks.done ? 'disabled' : false });
        ta.value = ks.open[i] || '';
        ta.addEventListener('input', function () { ks.open[i] = ta.value; save(); });
        box.appendChild(ta);
        box.appendChild(h('p', { class: 'muted small' }, ['La corrige tu profesor (0 a 2 puntos). Revisará: ' + it.criterios.join('; ') + '.']));
      }
      card.appendChild(box);
    });
    card.appendChild(err);
    if (ks.done) {
      var r = kataAuto(kid, ks);
      card.appendChild(h('p', { class: 'score' }, ['Desafío completado: ' + fmt(r.pts) + ' de ' + r.max + ' puntos automáticos.']));
      card.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn', onclick: function () { ts.cur++; save(); tallerRender(id); } }, [ts.cur === t.katas.length - 1 ? 'Entregar taller' : 'Siguiente desafío →'])]));
    } else {
      card.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn', onclick: function () { tallerComprobar(id, kid, k, ks, err); } }, [ks.attempt === 1 ? 'Comprobar desafío' : 'Comprobar correcciones'])]));
    }
    app.appendChild(card);
  }
  function tallerComprobar(id, kid, k, ks, err) {
    var falta = false;
    k.items.forEach(function (it, i) {
      if (it.t === 'opt') { if ((ks.attempt === 1 || !ks.ok1[i]) && ks.ans[i] == null) falta = true; }
      else if ((ks.open[i] || '').trim().length < 30) falta = true;
    });
    if (falta) { err.textContent = 'Responde todas las preguntas (las escritas, con al menos una frase completa).'; return; }
    k.items.forEach(function (it, i) {
      if (it.t !== 'opt') return;
      if (ks.attempt === 1) ks.ok1[i] = ks.ans[i] === it.ok; else if (!ks.ok1[i]) ks.ok2[i] = ks.ans[i] === it.ok;
    });
    var hayError = k.items.some(function (it, i) { return it.t === 'opt' && !ks.ok1[i] && !ks.ok2[i]; });
    if (ks.attempt === 1 && hayError) { ks.attempt = 2; k.items.forEach(function (it, i) { if (it.t === 'opt' && !ks.ok1[i]) delete ks.ans[i]; }); SFX.bad(); }
    else { ks.done = true; SFX.ok(); }
    save(); tallerRender(id);
  }
  function tallerAutoTotal(id) {
    var t = TALLERES[id], ts = P.talleres[id], s = 0, m = 0;
    t.katas.forEach(function (kid) { var r = kataAuto(kid, ts.katas[kid]); s += r.pts; m += r.max; });
    return { pts: s, max: m };
  }
  function tallerFin(id) {
    var ts = P.talleres[id];
    if (!ts.fin) { ts.fin = new Date().toISOString(); ganarXP(60); save(); SFX.levelUp(); }
    tallerResumen(id);
  }
  function tallerResumen(id) {
    limpiar();
    var t = TALLERES[id], a = tallerAutoTotal(id), mx = maximosTaller(t);
    app.appendChild(barra(t.titulo, tallerMenu));
    var card = h('div', { class: 'panel hero-res' }, [
      h('h1', {}, ['¡Taller entregado!']),
      h('p', { class: 'lead' }, [fmt(a.pts) + ' de ' + mx.auto + ' puntos en las preguntas automáticas (' + Math.round(a.pts / mx.auto * 100) + '%).']),
      h('p', { class: 'muted' }, ['Tu profesor aún debe corregir tus respuestas escritas (hasta ' + mx.open + ' puntos más) y te entregará tu nota.'])
    ]);
    var tabla = h('table', { class: 'tabla' }, [h('tr', {}, [h('th', {}, ['Desafío']), h('th', {}, ['Puntos'])])]);
    t.katas.forEach(function (kid) { var r = kataAuto(kid, P.talleres[id].katas[kid]); tabla.appendChild(h('tr', {}, [h('td', {}, [KATAS[kid].titulo]), h('td', {}, [fmt(r.pts) + ' / ' + r.max])])); });
    card.appendChild(tabla);
    card.appendChild(h('p', {}, ['Ahora entrega tu reporte: ' + (G.disponible() && Store.id().indexOf('g_') === 0 ? 'envíalo a tu profesor desde "Mi reporte".' : 'descárgalo y súbelo a Classroom, como te indique tu profesor.')]));
    card.appendChild(h('div', { class: 'row center' }, [h('button', { class: 'btn', onclick: reporte }, ['Ir a mi reporte']), h('button', { class: 'btn ghost', onclick: inicio }, ['Inicio'])]));
    app.appendChild(card);
  }

  /* ---------- Reporte ---------- */
  function construirReporte() {
    var perf = Store.perfil(), r = rango();
    var out = {
      app: 'samurais8', v: 2, tipo: 'reporte',
      usuario: { nombre: perf.nombre, curso: perf.curso || '', email: perf.email || '' },
      cursoInfo: perf.cursoInfo ? { id: perf.cursoInfo.i, nombre: perf.cursoInfo.c, profesor: perf.cursoInfo.t } : null,
      actualizado: new Date().toISOString(),
      progreso: { xp: P.xp, rango: r.nombre, cinta: r.cinta, niveles: nivelesSuperados(P), nivelesTotal: GAME_ORDER.length, final: !!(P.final && P.final.done), practica: P.practica, niv: P.niv },
      talleres: {}
    };
    Object.keys(P.talleres).forEach(function (id) {
      var t = TALLERES[id], ts = P.talleres[id];
      var obj = { titulo: t.titulo, inicio: ts.ini, fin: ts.fin, katas: [] };
      if (t.entrada && ts.entrada) obj.entrada = { q: t.entrada.pregunta, texto: ts.entrada.txt || '' };
      t.katas.forEach(function (kid) {
        var ks = ts.katas[kid], k = KATAS[kid], r = kataAuto(kid, ks);
        var o = { id: kid, titulo: k.titulo, auto: r.pts, autoMax: r.max, items: [], abiertas: [] };
        k.items.forEach(function (it, i) {
          if (it.t === 'opt') o.items.push({ q: it.q, resp: it.opts[ks.ans[i]] != null ? it.opts[ks.ans[i]] : '', ok1: !!ks.ok1[i], ok2: !!ks.ok2[i], pista: !!ks.hint[i], pts: itemPts(ks, i) });
          else o.abiertas.push({ n: i, q: it.q, criterios: it.criterios, texto: ks.open[i] || '' });
        });
        obj.katas.push(o);
      });
      out.talleres[id] = obj;
    });
    return out;
  }
  function reporte() {
    limpiar();
    app.appendChild(barra('Mi reporte', inicio));
    var rep = construirReporte(), logueado = G.disponible() && Store.id().indexOf('g_') === 0;
    var msg = h('p', { class: 'muted' });
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Mi reporte para el profesor']),
      h('p', {}, ['Incluye tu avance en el Juego y, si ya los rendiste, tus talleres con nota. Lo que practicas en casa nunca baja tu nota.']),
      h('ul', {}, [
        h('li', {}, [rep.progreso.niveles + ' de ' + rep.progreso.nivelesTotal + ' niveles superados · escudo ' + rep.progreso.cinta.toLowerCase()]),
        h('li', {}, [Object.keys(rep.talleres).filter(function (k) { return rep.talleres[k].fin; }).length + ' talleres entregados'])
      ])
    ]);
    panel.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn', onclick: function () {
        var blob = new Blob([JSON.stringify(rep, null, 1)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'guerreros-reporte-' + slug(rep.usuario.nombre) + '.json';
        document.body.appendChild(a); a.click(); a.remove();
      } }, ['⬇ Descargar mi reporte']),
      logueado ? h('button', { class: 'btn', onclick: function () {
        msg.textContent = 'Enviando…';
        var dest = rep.cursoInfo ? rep.cursoInfo.profesor : CONFIG.CORREO_PROFESOR;
        if (!dest) { msg.textContent = 'Primero ingresa el código de tu curso (más abajo).'; return; }
        G.enviarReporte(rep, P.reporteId, dest, P.compartido).then(function (r) { P.reporteId = r.id; if (r.correo) { P.compartido = (P.compartido || []).concat([r.correo]); } save(); msg.textContent = '✔ Enviado a tu profesor.'; }).catch(function (e) { msg.textContent = 'No se pudo enviar: ' + e.message; });
      } }, ['Enviar a mi profesor']) : null
    ]));
    var perfC = Store.perfil();
    var cc = campoCurso();
    var errC = h('p', { class: 'error' });
    panel.appendChild(h('h3', {}, ['Mi curso: ' + (perfC.curso || 'sin curso')]));
    panel.appendChild(cc.el);
    panel.appendChild(h('button', { class: 'btn ghost small', onclick: function () {
      var v = cc.valor(); if (v.error) { errC.textContent = v.error; return; }
      Store.actualizarPerfil(Store.id(), { curso: v.curso, cursoInfo: v.info }); reporte();
    } }, ['Guardar mi curso']));
    panel.appendChild(errC);
    if (!logueado) panel.appendChild(h('p', { class: 'muted small' }, ['Cuando se active la cuenta Google del colegio podrás enviarlo con un botón. Mientras tanto, descarga el archivo y entrégalo en Classroom.']));
    panel.appendChild(msg); app.appendChild(panel);
  }

  ["mapa", "campana", "reino"].forEach(function (n) { new Image().src = "img/" + n + ".webp"; });
  entrada();
})();
