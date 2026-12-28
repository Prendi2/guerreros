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
    KATAS[kid].items.forEach(function (it, i) {
      it.id = kid + ':' + i;
      if (it.t === 'opt') { var key = it.opts.join('|'); FREQ[key] = (FREQ[key] || 0) + 1; }
    });
  });
  function mezclable(it) { return it.opts.length > 2 && FREQ[it.opts.join('|')] === 1; }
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
  function accDesbloqueado(a) { return P.xp >= a.xp; }
  function avatarHTML(opts) {
    var r = rango(), fin = P.final && P.final.done;
    var o = Object.assign({}, P.avatar);
    var tier = fin ? 6 : Math.max(0, RANGOS.indexOf(r));
    return AVATAR.svg(o, r.color, { tier: tier, aura: fin || (opts && opts.aura), espada: P.avatar.espada && nivelesSuperados(P) >= 17 || fin });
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
  function pedirCurso() {
    limpiar();
    var cc = campoCurso(), err = h('p', { class: 'error' });
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, ['¡Hola, ' + Store.perfil().nombre.split(' ')[0] + '!']),
      cc.el, err,
      h('button', { class: 'btn', onclick: function () {
        var v = cc.valor(); if (v.error) { err.textContent = v.error; return; }
        Store.actualizarPerfil(Store.id(), { curso: v.curso, cursoInfo: v.info }); irAvatar(true);
      } }, ['Continuar'])
    ]));
  }

  function nuevoPerfil() {
    limpiar();
    var nombre = h('input', { type: 'text', placeholder: 'Nombre y apellido', autocomplete: 'off' });
    var cc = campoCurso();
    var err = h('p', { class: 'error' });
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, ['Nuevo perfil']),
      h('label', {}, ['Nombre ', nombre]), cc.el, err,
      h('div', { class: 'row' }, [
        h('button', { class: 'btn ghost', onclick: entrada }, ['Volver']),
        h('button', { class: 'btn', onclick: function () {
          var v = cc.valor();
          if (nombre.value.trim().length < 3) { err.textContent = 'Escribe tu nombre y apellido.'; return; }
          if (v.error) { err.textContent = v.error; return; }
          var id = 'l_' + Date.now().toString(36);
          Store.crear({ id: id, nombre: nombre.value.trim(), curso: v.curso, cursoInfo: v.info, creado: Date.now() });
          Store.entrar(id, false); P = Store.prog(); Store.guardar(); irAvatar(true);
        } }, ['Crear mi avatar'])
      ])
    ]));
  }

  /* ---------- inicio: mapa del reino ----------
     Los modos son lugares del mapa y el avatar avanza por la ruta de los 20 niveles.
     Coordenadas en % del mapa: [x, y]; hay un trazado ancho y otro para celular. */
  var MAPA_ANCHO = {
    ruta: [[6, 87], [17, 90], [28, 82], [34, 64], [45, 53], [57, 58], [67, 68], [76, 64], [80, 56], [82, 47.5]],
    lugares: { estudio: [15, 62], entrenar: [40, 27], taller: [60, 27], juego: [84, 27], avatar: [90, 70], reporte: [51, 83] }
  };
  var MAPA_MOVIL = {
    ruta: [[12, 95], [38, 97], [50, 88], [50, 74], [50, 60], [44, 50], [55, 45], [50, 39.5]],
    lugares: { juego: [50, 27], estudio: [23, 46], entrenar: [77, 49], taller: [23, 64], avatar: [77, 67], reporte: [23, 82] }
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
    svg.innerHTML = '<path d="' + trazo(rt.curva) + '"/><path class="ganado" d="' + trazo(rt.curva.slice(0, hasta)) + '"/>';
    reino.appendChild(svg);
    rt.pts.forEach(function (p, n) {
      var e = GAME_ORDER[n], ab = nivelAbierto(n), hecho = superado(e.k);
      reino.appendChild(h('button', { class: 'hito' + (hecho ? ' hecho' : '') + (n === actual ? ' actual' : '') + (ab ? '' : ' bloq'), style: 'left:' + p.x + '%;top:' + p.y + '%;--c:' + TERRITORIO[e.u.id][1], disabled: ab ? false : 'disabled', title: 'Nivel ' + (n + 1) + ': ' + corto(e.k) + (ab ? '' : ' (cerrado)'), 'aria-label': 'Nivel ' + (n + 1) + ': ' + corto(e.k), onclick: function () { SFX.click(); nivelIntro(n); } }, [String(n + 1)]));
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
  function estudio() {
    limpiar();
    app.appendChild(barra('Modo Estudio', inicio));
    UNIDADES.forEach(function (u) {
      var panel = h('div', { class: 'panel unidad', style: 'border-color:' + u.color }, [h('h3', {}, [u.titulo]), h('p', { class: 'muted' }, [u.lema])]);
      if (!unidadAbierta(u)) { panel.appendChild(h('p', { class: 'aviso' }, ['Esta unidad se abrirá cuando la veamos en clase.'])); app.appendChild(panel); return; }
      var grid = h('div', { class: 'chips' });
      u.katas.forEach(function (k) {
        grid.appendChild(h('button', { class: 'chip', onclick: function () { SFX.click(); estudiarKata(k, u); } }, [KATAS[k].titulo]));
      });
      panel.appendChild(grid); app.appendChild(panel);
    });
  }
  function estudiarKata(kid, u) {
    limpiar();
    var k = KATAS[kid];
    app.appendChild(barra('Estudio', estudio));
    var card = h('div', { class: 'panel' }, [h('h2', {}, [k.titulo]), h('div', { class: 'intro', html: k.intro })]);
    card.appendChild(h('p', { class: 'muted small' }, ['Toca una tarjeta para ver la respuesta y la explicación.']));
    k.items.forEach(function (it) {
      if (it.t !== 'opt') return;
      var rsp = it.opts[it.ok];
      var cuerpo = h('div', { class: 'flip-back hidden' }, [h('p', { class: 'flip-ans' }, ['✔ ' + rsp]), h('p', { class: 'muted' }, [it.why])]);
      var t = h('div', { class: 'flip', onclick: function () { cuerpo.classList.toggle('hidden'); SFX.click(); } }, [h('p', { class: 'flip-q' }, [it.q]), cuerpo]);
      card.appendChild(t);
    });
    card.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn', onclick: function () { jugarItems(k.items.filter(function (i) { return i.t === 'opt'; }), { titulo: k.titulo, modo: 'practica', volver: function () { estudiarKata(kid, u); } }); } }, ['Practicar este desafío'])
    ]));
    app.appendChild(card);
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
  function entrenar() {
    limpiar();
    app.appendChild(barra('Modo Entrenamiento', inicio));
    var seleccion = {}; UNIDADES.forEach(function (u) { seleccion[u.id] = unidadAbierta(u); });
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Práctica libre']),
      h('p', { class: 'muted' }, ['Preguntas al azar. Las que más fallas aparecen más seguido. No cuenta para nota.'])
    ]);
    var checks = h('div', { class: 'chips' });
    UNIDADES.forEach(function (u) {
      var ab = unidadAbierta(u);
      var b = h('button', { class: 'chip' + (seleccion[u.id] ? ' on' : ''), disabled: ab ? false : 'disabled', onclick: function () { seleccion[u.id] = !seleccion[u.id]; b.classList.toggle('on'); } }, [(ab ? '' : 'Cerrada · ') + u.corto + ' · ' + u.titulo.split('·')[1].trim()]);
      checks.appendChild(b);
    });
    panel.appendChild(checks);
    var nSel = h('select', {}, [5, 10, 15, 20].map(function (n) { return h('option', { value: n, selected: n === 10 ? 'selected' : false }, [n + ' preguntas']); }));
    panel.appendChild(h('label', {}, ['Cantidad ', nSel]));
    var err = h('p', { class: 'error' });
    panel.appendChild(err);
    panel.appendChild(h('button', { class: 'btn big', onclick: function () {
      var ids = Object.keys(seleccion).filter(function (k) { return seleccion[k]; });
      var pool = poolUnidades(ids);
      if (!pool.length) { err.textContent = 'Elige al menos una unidad.'; return; }
      var n = +nSel.value; jugarItems(elegirPonderado(pool, n), { titulo: 'Entrenamiento', modo: 'entrena', volver: entrenar, otra: function () { return elegirPonderado(pool, n); } });
    } }, ['¡A entrenar!']));
    // resumen de dominio
    var vistos = 0, dom = 0;
    Object.keys(P.items).forEach(function (id) { vistos++; if (P.items[id].b >= 3) dom++; });
    var pr = P.practica;
    panel.appendChild(h('p', { class: 'muted small' }, ['Has respondido ' + pr.preguntas + ' preguntas (' + (pr.preguntas ? Math.round(pr.aciertos / pr.preguntas * 100) : 0) + '% de aciertos). Dominas ' + dom + ' de ' + vistos + ' vistas · mejor racha: ' + pr.mejorRacha + '.']));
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
  /* Mapa de campaña: un territorio por unidad y una fortaleza por nivel */
  var TERRITORIO = { u1: ['Territorio I', '#c58a12'], u2: ['Territorio II', '#2c7a48'], u3: ['Territorio III', '#a32a20'] };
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
      card.appendChild(cont); card.appendChild(pistaBtn); card.appendChild(fb);
      app.appendChild(top); app.appendChild(card);
    }
    function fin() {
      var pct = Math.round(est.ok / Q.length * 100);
      var r0 = rango(), nivAntes = nivelJugador(P.xp);
      var umbral = cfg.umbral, pasa = umbral ? pct >= umbral : true;
      var stars = pct === 100 ? 3 : pct >= 85 ? 2 : pct >= 70 ? 1 : 0;
      var extra = 0, nuevoFinal = false;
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
      } else if (cfg.modo === 'entrena' || cfg.modo === 'practica') { extra = Math.round(est.ok * 2); }
      ganarXP(est.xp + extra); save();
      var r1 = rango();
      function mostrar() {
        limpiar();
        var card = h('div', { class: 'panel hero-res' }, [
          h('h1', {}, [cfg.modo === 'nivel' || cfg.modo === 'jefe' ? (pasa ? '¡Nivel superado!' : 'Aún no, ' + guerrero()) : 'Ronda terminada']),
          h('div', { class: 'big-pct' }, [pct + '%']),
          (cfg.modo === 'nivel' || cfg.modo === 'jefe') ? h('div', { class: 'stars' }, [pasa ? estrellas(cfg.modo === 'jefe' ? 3 : stars) : '☆☆☆']) : null,
          h('p', {}, [est.ok + ' de ' + Q.length + ' correctas · mejor racha ' + est.mejor + ' · +' + (est.xp + extra) + ' XP']),
          (!pasa && umbral) ? h('p', { class: 'muted' }, ['Necesitas ' + umbral + '%. Repasa y vuelve a intentarlo: cada intento te enseña algo.']) : null
        ]);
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
  function irAvatar(primeraVez) {
    limpiar();
    app.appendChild(barra('Mi avatar', primeraVez ? inicio : inicio));
    var prev = h('div', { class: 'av-prev' });
    function repinta() { prev.innerHTML = avatarHTML(); }
    repinta();
    var panel = h('div', { class: 'panel av-edit' });
    function fila(titulo, nodos) { panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, [titulo]), h('div', { class: 'swatches' }, nodos)])); }
    function sw(color, activo, fn, title) { var b = h('button', { class: 'sw' + (activo ? ' on' : ''), style: 'background:' + color, title: title || '', onclick: function () { fn(); SFX.click(); irAvatar(primeraVez); } }); return b; }
    function opcion(txt, activo, fn) { return h('button', { class: 'chip' + (activo ? ' on' : ''), 'aria-pressed': activo ? 'true' : 'false', onclick: function () { fn(); save(); SFX.click(); irAvatar(primeraVez); } }, [txt]); }
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Personaje']), h('div', { class: 'chips' }, [
      opcion('Guerrero', !ella(), function () { P.avatar.mujer = false; }), opcion('Guerrera', ella(), function () { P.avatar.mujer = true; })
    ])]));
    fila('Piel', AVATAR.PIEL.map(function (c, i) { return sw(c, P.avatar.piel === i, function () { P.avatar.piel = i; save(); }); }));
    fila('Túnica', AVATAR.TUNICA.map(function (k, i) { return sw(k.c, P.avatar.tunica === i, function () { P.avatar.tunica = i; save(); }, k.n); }));
    fila('Cabello', AVATAR.PELO.map(function (k, i) { return sw(k.c, P.avatar.pelo === i, function () { P.avatar.pelo = i; save(); }, k.n); }));
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Peinado']), h('div', { class: 'chips' }, ella()
      ? AVATAR.PEINADOS_ELLA.map(function (q) { return opcion(q.n, (P.avatar.peinado || 'trenza') === q.id, function () { P.avatar.peinado = q.id; }); })
      : [['Corto', false], ['Largo', true]].map(function (q) { return opcion(q[0], !!P.avatar.largo === q[1], function () { P.avatar.largo = q[1]; }); }))]));
    var accs = AVATAR.ACCS.map(function (a) {
      var lib = accDesbloqueado(a);
      return h('button', { class: 'chip' + (P.avatar.acc === a.id ? ' on' : ''), disabled: lib ? false : 'disabled', onclick: function () { P.avatar.acc = a.id; save(); SFX.click(); irAvatar(primeraVez); } }, ['' + a.n + (lib ? '' : ' (' + a.xp + ' XP)')]);
    });
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Accesorio']), h('div', { class: 'chips' }, accs)]));
    var espLib = nivelesSuperados(P) >= 17;
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Espada']), h('div', { class: 'chips' }, [
      h('button', { class: 'chip' + (P.avatar.espada ? ' on' : ''), disabled: espLib ? false : 'disabled', onclick: function () { P.avatar.espada = !P.avatar.espada; save(); irAvatar(primeraVez); } }, ['' + (P.avatar.espada ? 'Guardar espada' : 'Llevar espada') + (espLib ? '' : ' (supera 17 niveles)')])
    ])]));
    panel.appendChild(h('p', { class: 'muted small' }, ['Tu armadura crece con cada escudo: coraza con el amarillo, hombreras con el naranja, bordes de oro con el verde y capa con el azul. El aura dorada es solo para los Guerreros del Pensamiento.']));
    panel.appendChild(h('button', { class: 'btn', onclick: inicio }, [primeraVez ? 'Entrar' : 'Listo']));
    app.appendChild(h('div', { class: 'av-layout' }, [prev, panel]));
  }

  /* ---------- Taller con nota ---------- */
  function tallerMenu() {
    limpiar();
    app.appendChild(barra('Taller con nota', inicio));
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Talleres con nota']),
      h('p', { class: 'muted' }, ['Se hacen en la sala de computación. Tu profesor te dará el código del taller. Cada taller se rinde una sola vez y suma a tu bitácora.'])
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
  function tallerRender(id) {
    enTaller = true; limpiar(); enTaller = false; Musica.callar(true);
    var t = TALLERES[id], ts = P.talleres[id];
    if (ts.cur >= t.katas.length) return tallerFin(id);
    app.appendChild(barra(t.titulo, tallerMenu));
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
