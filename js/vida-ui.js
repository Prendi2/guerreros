/* Estudio · La vida buena: la virtud como cumbre entre dos extremos. Recibe el mismo contexto que humano-ui.js */
window.VidaBuena = (function () {
  var C, V = VIDA, sub = 'dial', vid = 'valentia', esc = 0, caso = 0;
  var COL = ['#6fb7e8', '#a9c6d8', '#ffd447', '#f0a878', '#ff7a5c'];
  function vir(id) { return V.virtudes.filter(function (v) { return v.id === id; })[0]; }
  function zona(t) { return t <= 17 ? 0 : t < 40 ? 1 : t <= 60 ? 2 : t < 83 ? 3 : 4; }
  function X(t) { return 70 + 7.6 * t; }
  function Y(t) { var d = (X(t) - 450) / 165; return 372 - 236 * Math.exp(-d * d); }
  function tabs(l, val, fn, et) {
    return C.h('div', { class: 'tabs', role: 'group', 'aria-label': et }, l.map(function (q) {
      return C.h('button', { class: 'chip' + (val === q[0] ? ' on' : ''), 'aria-pressed': val === q[0] ? 'true' : 'false', onclick: function () { C.SFX.click(); fn(q[0]); } }, [q[1]]);
    }));
  }
  /* ---------- la montaña ---------- */
  function monte(v) {
    var c = '', i; function az(n) { var q = Math.sin(n * 127.1 + 31.7) * 43758.5; return q - Math.floor(q); }
    for (i = -10; i <= 110; i += 2) c += (i > -10 ? 'L' : 'M') + (X(i) + (i % 10 ? (az(i) - .5) * 7 : 0)).toFixed(1) + ' ' + (Y(i) + (i > 44 && i < 56 ? 0 : (az(i + 200) - .35) * 13)).toFixed(1);
    var cuerpo = c + 'V460H0Z', gri = '';
    /* caras de roca: triángulos claros y oscuros bajo el filo, y nieve arriba */
    var caras = ''; for (i = 6; i < 94; i += 4) { var y0 = Y(i), h = (400 - y0) * (.35 + az(i) * .5), op = (az(i + 50) * .22 + .05).toFixed(2); caras += '<path d="M' + X(i).toFixed(0) + ' ' + (y0 + 3).toFixed(0) + 'L' + (X(i + 4.6)).toFixed(0) + ' ' + (Y(i + 4.6) + 3).toFixed(0) + 'L' + (X(i) + (i < 50 ? -1 : 1) * (14 + az(i + 9) * 34)).toFixed(0) + ' ' + (y0 + h).toFixed(0) + 'Z" fill="' + (i < 50 ? '#e8eefc' : '#0a0508') + '" opacity="' + op + '"/>'; }
    var nieve = 'M' + X(37) + ' ' + Y(37).toFixed(0); for (i = 38; i <= 63; i++) nieve += 'L' + X(i).toFixed(0) + ' ' + Y(i).toFixed(0); for (i = 62; i >= 38; i -= 2) nieve += 'L' + X(i).toFixed(0) + ' ' + (Y(i) + (i / 2 % 2 ? 12 : 34) + az(i) * 16).toFixed(0); nieve += 'Z';
    [[430, 170, -46, 90], [440, 240, -90, 80], [470, 190, 40, 90], [480, 260, 84, 76], [450, 220, 8, 130], [390, 300, -60, 60], [520, 310, 66, 54]].forEach(function (g) { gri += 'M' + g[0] + ' ' + g[1] + 'l' + g[2] * .4 + ' ' + g[3] * .5 + 'l' + g[2] * .2 + ' ' + g[3] * .1 + 'l' + g[2] * .4 + ' ' + g[3] * .4; });
    var rayos = ''; for (i = 0; i < 9; i++) { var a = Math.PI * (1.08 + i * .105); rayos += 'M450 128L' + (450 + Math.cos(a) * 420).toFixed(0) + ' ' + (128 + Math.sin(a) * 420).toFixed(0) + 'l26 10Z'; }
    var llamas = [[770, 34], [806, 52], [842, 40], [876, 58]].map(function (f, n) { return '<path class="lla" style="animation-delay:-' + n * .37 + 's" d="M' + f[0] + ' 440c-22-14-16-34-4-' + f[1] + ' 2 12 8 12 10 4 12 16 18 ' + (f[1] - 14) + ' -6 ' + f[1] + 'z"/>'; }).join('');
    return '<svg viewBox="0 -80 900 540" class="vb-m" role="img" aria-label="Una montaña: ' + v.def[0] + ' a la izquierda, ' + v.n + ' en la cumbre y ' + v.exc[0] + ' a la derecha">' +
      '<defs><linearGradient id="vb-c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#16324c"/><stop offset=".5" stop-color="#3a3350"/><stop offset="1" stop-color="#4d1a1c"/></linearGradient>' +
      '<radialGradient id="vb-s" cx=".5" cy=".28" r=".5"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".3" stop-color="#e6b84f" stop-opacity=".55"/><stop offset="1" stop-color="#e6b84f" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="vb-r" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="0"><stop offset="0" stop-color="#1d3a52"/><stop offset=".36" stop-color="#51617a"/><stop offset=".5" stop-color="#cdb98a"/><stop offset=".53" stop-color="#6d5a50"/><stop offset=".75" stop-color="#4a2b2c"/><stop offset="1" stop-color="#5d1a14"/></linearGradient>' +
      '<linearGradient id="vb-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070f" stop-opacity="0"/><stop offset="1" stop-color="#05070f" stop-opacity=".8"/></linearGradient><filter id="vb-b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>' +
      '<rect y="-80" width="900" height="540" fill="url(#vb-c)"/><g class="vb-luz"><path d="' + rayos + '" fill="#ffe39a" opacity=".13"/><rect y="-80" width="900" height="540" fill="url(#vb-s)"/></g>' +
      '<path d="M0 330L70 250 120 300 190 215 260 310 330 240 420 330 520 250 590 320 680 220 750 300 820 240 900 320V460H0Z" fill="#0d1424" opacity=".55"/>' +
      '<path d="' + cuerpo + '" fill="url(#vb-r)"/>' + caras + '<path d="' + gri + '" class="gri"/><path d="' + nieve + '" fill="#f6f1e4" opacity=".85"/><path d="' + cuerpo + '" fill="url(#vb-n)"/><path d="' + c + '" class="filo"/>' +
      '<g filter="url(#vb-b)" fill="#9fd0ee" opacity=".42"><ellipse class="nie" cx="90" cy="404" rx="170" ry="20"/><ellipse class="nie b" cx="200" cy="436" rx="190" ry="20"/></g><g>' + llamas + '</g>' +
      '<g class="vb-ban" transform="translate(66 32)"><path d="M450 137V58" stroke="#e9dcc0" stroke-width="5" stroke-linecap="round"/><path d="M452 60c22-10 34 8 60-2v34c-26 10-38-8-60 2z" fill="#c9992e" stroke="#ffe39a" stroke-width="2"/></g>' +
      '<g class="vb-et"><text x="16" y="-44" style="fill:#a8dcff">' + v.def[0] + '</text><text x="884" y="-44" text-anchor="end" style="fill:#ffb09a">' + v.exc[0] + '</text><text x="16" y="-18" class="s">le falta</text><text x="884" y="-18" text-anchor="end" class="s">se pasa</text></g></svg>';
  }
  function dial(z) {
    var v = vir(vid), av = C.av(), t = 8, zo = -1, anim = 0; av.vb = av.vb || {};
    var vistos = av.vb[vid] = av.vb[vid] || {};
    z.appendChild(C.h('p', { class: 'hu-guia' }, ['Elige una virtud y mueve a tu guerrero por la montaña. En la cumbre está la virtud; a cada lado, un vicio.']));
    var ch = tabs(V.virtudes.map(function (q) { var s = av.vb[q.id] || {}; return [q.id, q.n]; }), vid, function (i) { vid = i; esc = 0; pinta(); }, 'Virtud'); ch.classList.add('vb-virs');
    function puntos(i) { var q = V.virtudes[i], s = av.vb[q.id] || {}, b = ch.children[i], n = [0, 2, 4].filter(function (k) { return s[k]; }).length; if (b.children[0]) b.removeChild(b.children[0]); b.title = n === 3 ? 'Ya viste los tres pasos' : 'Has visto ' + n + ' de 3: los dos vicios y la virtud'; b.appendChild(C.h('span', { class: 'vb-p', 'aria-hidden': 'true' }, [0, 2, 4].map(function (k) { return C.h('i', { style: '--c:' + COL[k], class: s[k] ? 'on' : '' }); }))); }
    V.virtudes.forEach(function (q, i) { puntos(i); });
    var cab = C.h('div', { class: 'vb-cab' }, [C.h('p', {}, [C.h('b', {}, [v.n + ': ']), v.d]), C.h('p', { class: 'muted small' }, ['Ordena ' + v.ord + '.'])]);
    var yo = C.h('div', { class: 'vb-yo', 'aria-hidden': 'true', html: '' }), cara0 = '', caja = C.h('div', { class: 'vb-caja', html: monte(v) }); caja.appendChild(yo);
    var ran = C.h('input', { type: 'range', min: '0', max: '100', step: '1', value: '8', class: 'vb-ran', 'aria-label': 'Dial de ' + v.def[0] + ' a ' + v.exc[0] });
    var pie = C.h('div', { class: 'vb-pie' }, [[0, v.def[0], 0], [50, v.n, 2], [100, v.exc[0], 4]].map(function (q) { return C.h('button', { class: 'vb-ir', style: '--c:' + COL[q[2]], onclick: function () { C.SFX.click(); ir(q[0]); } }, [q[1]]); }));
    var sit = C.h('p', { class: 'hu-sit' }), det = C.h('div', { class: 'vb-det', 'aria-live': 'polite' });
    z.appendChild(C.h('div', { class: 'vb-2' }, [ch, C.h('div', {}, [caja, ran, pie]), C.h('div', { class: 'vb-esc' }, [cab, C.h('div', { class: 'vb-sit' }, [sit, C.h('button', { class: 'btn ghost', onclick: function () { C.SFX.click(); esc = 1 - esc; zo = -1; pon(t); } }, ['Otra situación'])]), det])]));
    function pon(n) {
      t = Math.max(0, Math.min(100, n)); ran.value = Math.round(t); yo.style.left = X(t) / 9 + '%'; yo.style.top = (Y(t) + 86) / 5.4 + '%';
      /* rostro y cuerpo: en la cumbre, sereno; hacia los lados, cada vez más intenso */
      var q = Math.round(Math.min(1, Math.max(0, Math.abs(t - 50) - 8) / 36) * 10) / 10, lado = t < 50 ? 0 : 1, cl = lado + ':' + q;
      if (cl !== cara0) { cara0 = cl; yo.innerHTML = C.avatar({ m: v.ani[lado], k: q }); yo.className = 'vb-yo' + (q > .55 ? ' m-' + v.ani[lado] : ''); }
      var k = zona(t); if (k === zo) return;
      var antes = zo; zo = k; var E = v.e[esc], ex = k < 2 ? v.def : v.exc;
      caja.style.setProperty('--c', COL[k]); caja.className = 'vb-caja z' + k; ran.style.setProperty('--c', COL[k]); ran.setAttribute('aria-valuetext', k === 2 ? v.n : V.zonas[k] + ': ' + ex[0]);
      sit.textContent = E[0]; det.innerHTML = ''; det.style.setProperty('--c', COL[k]);
      det.appendChild(C.h('div', { class: 'vb-t' }, [
        C.h('small', {}, [V.zonas[k]]), C.h('h3', {}, [k === 2 ? v.n : k === 0 || k === 4 ? ex[0] : 'Hacia ' + (/^De/.test(ex[0]) ? 'el ' : 'la ') + ex[0].toLowerCase()]),
        C.h('p', { class: 'vb-acto' }, [E[1][k]]),
        C.h('p', { class: 'muted' }, [k === 2 ? E[2] : k === 0 || k === 4 ? ex[1] + ' Una vez es una caída; repetido, se vuelve vicio.' : 'Todavía no es un vicio, pero si lo repito me va llevando hacia allá.'])]));
      if (antes >= 0 && k === 2) C.SFX.ok();
      if (!vistos[k]) { vistos[k] = 1; C.save(); puntos(V.virtudes.indexOf(v)); }
    }
    function ir(n) {
      cancelAnimationFrame(anim); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return pon(n);
      var a = t, t0 = performance.now(), d = 250 + Math.abs(n - a) * 7;
      (function paso(m) { var p = Math.max(0, Math.min(1, (m - t0) / d)); pon(a + (n - a) * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)); if (p < 1 && caja.isConnected) anim = requestAnimationFrame(paso); })(t0);
    }
    ran.addEventListener('input', function () { cancelAnimationFrame(anim); pon(+ran.value); });
    function desde(e) { var r = caja.getBoundingClientRect(); pon(((e.clientX - r.left) / r.width * 900 - 70) / 7.6); }
    caja.addEventListener('pointerdown', function (e) { cancelAnimationFrame(anim); caja.setPointerCapture(e.pointerId); desde(e); });
    caja.addEventListener('pointermove', function (e) { if (caja.hasPointerCapture(e.pointerId)) desde(e); });
    pon(8);
  }
  /* ---------- el medio depende de la persona y la situación ---------- */
  function medio(z) {
    var M = V.medio[caso], hechos = {}, quien = 0;
    z.appendChild(C.h('p', { class: 'hu-guia' }, ['El punto medio no es la mitad exacta ni es igual para todos. Busca el de cada persona.']));
    z.appendChild(tabs(V.medio.map(function (m, i) { return [i, m.t]; }), caso, function (i) { caso = i; pinta(); }, 'Caso'));
    z.appendChild(C.h('p', { class: 'hu-sit' }, [M.q])); var c = C.h('div'), fin = C.h('div'); z.appendChild(c); z.appendChild(fin);
    (function una() {
      c.innerHTML = ''; var P = M.c[quien], fb = C.h('div', { 'aria-live': 'polite' }), fila = C.h('div', { class: 'vb-pasos', role: 'group', 'aria-label': M.q });
      c.appendChild(tabs(M.c.map(function (q, i) { return [i, q[0] + (hechos[i] ? ' · listo' : '')]; }), quien, function (i) { quien = i; una(); }, 'Quién'));
      M.p.forEach(function (p, i) { fila.appendChild(C.h('button', { class: 'vb-paso' + (hechos[quien] && P[1].indexOf(i) >= 0 ? ' si' : ''), onclick: function () {
        var bien = P[1].indexOf(i) >= 0; [].forEach.call(fila.children, function (b, j) { b.classList.toggle('mal', !bien && j === i); if (bien) b.classList.toggle('si', P[1].indexOf(j) >= 0); });
        fb.innerHTML = '';
        if (!bien) { C.SFX.bad(); fb.appendChild(C.h('p', { class: 'hu-fb no' }, [i < P[1][0] ? 'En su caso, aquí todavía falta. Prueba más a la derecha.' : 'En su caso, esto ya se pasa. Prueba más a la izquierda.'])); return; }
        C.SFX.ok(); hechos[quien] = 1; razon(); chipsOk(); cierre();
      } }, [p])); });
      c.appendChild(fila); c.appendChild(fb); if (hechos[quien]) razon();
      function razon() { fb.innerHTML = ''; fb.appendChild(C.h('p', { class: 'hu-fb' }, [P[2]])); }
      function chipsOk() { c.firstChild.children[quien].textContent = P[0] + ' · listo'; }
    })();
    function cierre() {
      if (fin.firstChild || !M.c.every(function (q, i) { return hechos[i]; })) return;
      fin.appendChild(C.h('div', { class: 'un-fin' }, [C.h('h3', {}, ['Una pregunta, distintos medios']), C.h('p', {}, ['No da lo mismo cualquier respuesta. En cada caso hay una que la razón reconoce como buena, según la persona y la situación. Verlo es tarea de la prudencia.']),
        caso < V.medio.length - 1 ? C.h('button', { class: 'btn', onclick: function () { C.SFX.click(); caso++; pinta(); } }, ['Siguiente caso →']) : null]));
    }
  }
  function irMedio() { return C.h('button', { class: 'chip', onclick: function () { C.SFX.click(); sub = 'medio'; pinta(); } }, ['Buscar el punto medio']); }
  function cardinales(z) {
    z.appendChild(C.h('p', { class: 'hu-guia' }, ['Cuatro virtudes sostienen a las demás. Cada una perfecciona una facultad de tu mapa del ser humano.']));
    z.appendChild(C.h('div', { class: 'vb-car' }, V.cardinales.map(function (k) {
      return C.h('div', { class: 'vb-k', style: '--c:' + k[3] }, [C.h('small', {}, ['Perfecciona ' + k[2]]), C.h('h3', {}, [k[1]]), C.h('p', {}, [k[4]]), C.h('p', { class: 'muted' }, [k[5]]),
        C.h('div', { class: 'vb-fam' }, V.virtudes.filter(function (v) { return v.car === k[0]; }).map(function (v) { return C.h('button', { class: 'chip', onclick: function () { C.SFX.click(); vid = v.id; esc = 0; sub = 'dial'; pinta(); } }, [v.n]); }).concat(k[0] === 'prudencia' ? [irMedio()] : []))]);
    })));
    z.appendChild(C.h('h3', {}, ['¿Todo tiene punto medio?'])); z.appendChild(C.h('p', {}, ['No. Aristóteles advierte que hay actos malos en sí mismos. Ahí no se busca «la medida justa»: no se hacen.']));
    z.appendChild(C.h('ul', { class: 'vb-no' }, V.sinMedio.map(function (s) { return C.h('li', {}, [C.h('b', {}, [s[0] + '. ']), s[1]]); })));
  }
  function practica(z) {
    z.appendChild(C.h('p', { class: 'hu-guia' }, ['¿Le falta, está en su punto o se pasa?'])); var c = C.h('div', { class: 'vb-tres' }); z.appendChild(c);
    SerHumano.ronda(C, c, { clave: 'virtud', items: function () { var l = []; ['def', 'vir', 'exc'].forEach(function (k) { l = l.concat(C.shuffle(V.practica.filter(function (q) { return q[1] === k; })).slice(0, 4)); }); return C.shuffle(l); },
      op: [['def', 'Le falta', 'Por defecto'], ['vir', 'En su punto', 'Lo propio de la virtud'], ['exc', 'Se pasa', 'Por exceso']], nombre: { def: 'Le falta', vir: 'En su punto', exc: 'Se pasa' } });
  }
  var cont, PASOS = [['dial', '1. La montaña'], ['medio', '2. El medio de cada uno'], ['prac', '3. Practica'], ['card', 'Para saber más: cardinales']];
  function pinta() {
    cont.innerHTML = '';
    var cz = C.h('div', { class: 'vb-top' }); cont.appendChild(cz); cz.appendChild(C.h('h2', {}, ['La vida buena'])); cont.appendChild(C.h('p', { class: 'vb-lema' }, ['La virtud está en el punto medio entre dos vicios: uno por falta y otro por exceso. No es quedarse a medias. Es dar justo en el blanco.']));
    cz.appendChild(tabs(PASOS, sub, function (v) { sub = v; pinta(); }, 'Pasos')); var c = C.h('div'); cont.appendChild(c);
    ({ dial: dial, medio: medio, card: cardinales, prac: practica })[sub](c);
  }
  return { panel: function (app, ctx) { C = ctx; cont = C.h('div', { class: 'panel hu vb' }); app.appendChild(cont); pinta(); } };
})();
