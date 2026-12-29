/* Avatar guerrero en SVG. Por defecto el escudo, la armadura y la capa siguen al rango (opts.tier 0 a 6).
   La Armería: cada pieza se gana al avanzar. n = niveles superados, xp = puntos, fin = Prueba del Maestro. */
window.AVATAR = (function () {
  var PIEL = ['#f0c8a4', '#dca97c', '#bd8255', '#87563a', '#583826'];
  var TUNICA = [{ n: 'Azul real', c: '#234c94' }, { n: 'Carmesí', c: '#8f1d2c' }, { n: 'Verde bosque', c: '#1d5f43' }, { n: 'Púrpura', c: '#53277a' }, { n: 'Gris acero', c: '#4d5362' }];
  var PELO = [{ n: 'Negro', c: '#1b1b22' }, { n: 'Castaño', c: '#5a371e' }, { n: 'Rubio', c: '#c79c43' }, { n: 'Rojizo', c: '#9a3f1e' }, { n: 'Plata', c: '#bcc0cc' }];
  /* Peinados: los de él usan o.largo (true/false); los de ella, o.peinado */
  var PEINADOS_ELLA = [{ id: 'trenza', n: 'Trenza' }, { id: 'suelto', n: 'Suelto' }, { id: 'cola', n: 'Cola' }, { id: 'corto', n: 'Corto' }];
  var ACCS = [
    { id: 'ninguno', n: 'Sin casco' },
    { id: 'cinta', n: 'Cinta de cuero' },
    { id: 'capucha', n: 'Capucha de explorador', niv: 4, cubre: true },
    { id: 'casco', n: 'Casco de hierro', niv: 7, cubre: true },
    { id: 'yelmo', n: 'Yelmo con penacho', xp: 300, cubre: true },
    { id: 'mascara', n: 'Máscara de hierro', xp: 700 },
    { id: 'corona', n: 'Corona de laureles', xp: 1200 },
    { id: 'alado', n: 'Casco alado', niv: 13, cubre: true },
    { id: 'gran', n: 'Gran yelmo', niv: 16, cubre: true },
    { id: 'real', n: 'Corona de oro', fin: true }
  ];
  var ARMAS = [
    { id: 'ninguna', n: 'Sin arma' },
    { id: 'daga', n: 'Daga', niv: 1 },
    { id: 'lanza', n: 'Lanza', niv: 3 },
    { id: 'espada', n: 'Espada de acero', niv: 5 },
    { id: 'arco', n: 'Arco y flechas', niv: 8 },
    { id: 'hacha', n: 'Hacha de batalla', niv: 11 },
    { id: 'alabarda', n: 'Alabarda', niv: 14 },
    { id: 'mandoble', n: 'Mandoble a la espalda', niv: 17 },
    { id: 'martillo', n: 'Martillo de guerra', niv: 19 },
    { id: 'lapiz', n: 'Espada-lápiz', niv: 20 }
  ];
  var ARMADURAS = [
    { id: 'rango', n: 'De mi rango' },
    { id: 'cuero', n: 'Peto de cuero', niv: 2, m: ['#b57a46', '#4c2b15'], dib: 'cuero', pad: 0, f: '#d9b06a' },
    { id: 'malla', n: 'Cota de malla', niv: 6, m: ['#b4bccb', '#525b70'], dib: 'malla', pad: 0, f: '#8a93a8' },
    { id: 'grabada', n: 'Coraza grabada', niv: 10, m: ['#eaf0fb', '#5b6680'], dib: 'grab', pad: 1, f: '#e0ae45' },
    { id: 'placas', n: 'Armadura de caballero', niv: 15, m: ['#9db6e2', '#22335e'], dib: 'placas', pad: 2, f: '#dfe6f4' },
    { id: 'dorada', n: 'Armadura dorada', niv: 20, m: ['#ffe9a8', '#94661a'], dib: 'musc', pad: 2, f: '#fff3cc' },
    { id: 'negra', n: 'Armadura del Maestro', fin: true, m: ['#565d76', '#0d0f18'], dib: 'grab', pad: 2, f: '#f0bf48' }
  ];
  var CAPAS = [
    { id: 'rango', n: 'De mi rango' },
    { id: 'ninguna', n: 'Sin capa' },
    { id: 'viajero', n: 'Capa de viajero', niv: 9, c: ['#58743f', '#17230f'] },
    { id: 'piel', n: 'Capa con piel', niv: 12, c: ['#7c2b2b', '#1e0808'], piel: true },
    { id: 'estrellas', n: 'Capa de estrellas', niv: 18, c: ['#2c3f8c', '#080c24'], astros: true },
    { id: 'real', n: 'Capa real', fin: true, c: ['#7a3aa8', '#1d0a30'], piel: true, borde: true }
  ];
  /* Colores del escudo: o.escFondo y o.escBorde guardan el id; vacío = los de su rango */
  var ESC_FONDO = [{ id: 'rojo', n: 'Rojo', c: '#96222a' }, { id: 'azul', n: 'Azul', c: '#23509e' }, { id: 'verde', n: 'Verde', c: '#1d6b45' }, { id: 'purpura', n: 'Púrpura', c: '#5f2c8c' }, { id: 'naranja', n: 'Naranja', c: '#c8641c' }, { id: 'turquesa', n: 'Turquesa', c: '#1f8494' }, { id: 'negro', n: 'Negro', c: '#262a35' }, { id: 'blanco', n: 'Blanco', c: '#e6e9ef' }];
  var ESC_BORDE = [{ id: 'oro', n: 'Oro', c: ['#ffe08c', '#a8741a'] }, { id: 'acero', n: 'Acero', c: ['#e6ecf7', '#5c6780'] }, { id: 'bronce', n: 'Bronce', c: ['#e2a06c', '#74401d'] }, { id: 'hierro', n: 'Hierro negro', c: ['#626a7e', '#1c202b'] }];
  var ESC_PALETAS = [{ n: 'Escudo del logo', f: 'rojo', b: 'oro' }, { n: 'Azul real', f: 'azul', b: 'oro' }, { n: 'Bosque', f: 'verde', b: 'bronce' }, { n: 'Hielo', f: 'turquesa', b: 'acero' }, { n: 'Nobleza', f: 'purpura', b: 'acero' }, { n: 'Noche', f: 'negro', b: 'oro' }, { n: 'Fuego', f: 'naranja', b: 'hierro' }];
  function porId(l, id) { return l.filter(function (x) { return x.id === id; })[0]; }
  var serie = 0;
  function mix(hex, con, f) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(con.slice(1), 16), r = '#';
    [16, 8, 0].forEach(function (s) { var x = (a >> s) & 255, y = (b >> s) & 255; r += ('0' + Math.round(x + (y - x) * f).toString(16)).slice(-2); });
    return r;
  }
  function osc(c, f) { return mix(c, '#000000', f); }
  function cla(c, f) { return mix(c, '#ffffff', f); }
  function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '" ' + (extra || '') + '/>'; }
  function espejo(s) { return s + '<g transform="matrix(-1 0 0 1 240 0)">' + s + '</g>'; }

  /* ánimo: el rostro y el cuerpo cambian con la intensidad k (0 a 1).
     cejas (fuera, dentro), alto del ojo, pupila, mirada x/y, boca (ancho, curva, abertura, dientes), brazo izq., brazo der., escudo x/y, giro del cuerpo, escala, color */
  var CALMA = { ce: 69, ci: 72, oj: 5.4, pu: 4, mx: 0, my: 0, bw: 11, bc: 5, bo: 0, di: 0, a1: 0, a2: 0, ex: 0, ey: 0, gi: 0, es: 1, tono: 0 };
  var ANIMOS = {
    miedo: { ce: 73, ci: 61, oj: 9, pu: 2.1, mx: 2, my: 0, bw: 9, bc: -5, bo: 7, a1: -12, a2: -10, ex: -36, ey: -62, gi: -5, es: .88, tono: .42, col: '#a9cbe6', sudor: 1 },
    cansado: { ce: 75, ci: 67, oj: 2.6, pu: 3.4, my: 2, bw: 8, bc: -5, a1: -5, a2: -5, ey: 22, gi: -7, es: .93, tono: .2, col: '#8fa3b5' },
    rigido: { ce: 70, ci: 75, oj: 3.4, pu: 3, bw: 9, bc: -5, a1: -9, a2: -9, gi: 0, es: .95, tono: .22, col: '#9fb2c4' },
    apatia: { ce: 70, ci: 70, oj: 2.2, pu: 3.4, mx: -3, bw: 10, bc: 0, a1: -4, a2: -4, ey: 20, gi: -4, es: .94, tono: .2, col: '#9aa6b0' },
    receloso: { ce: 66, ci: 77, oj: 3, pu: 2.8, mx: 5, bw: 7, bc: -4, a1: -12, a2: -10, ex: -30, ey: -28, gi: -6, es: .93, tono: .14, col: '#a9bf9a' },
    timido: { ce: 74, ci: 66, oj: 3.8, pu: 3.6, mx: -3, my: 2.5, bw: 6, bc: -3, a1: -10, a2: -10, ex: -18, ey: -20, gi: -5, es: .9, tono: .3, col: '#e79a92', rubor: 1 },
    amargado: { ce: 65, ci: 78, oj: 2.8, pu: 3, mx: -2, bw: 11, bc: -9, a1: -7, a2: -7, gi: -2, es: .96, tono: .2, col: '#8fa58a' },
    adrenalina: { ce: 60, ci: 71, oj: 9.5, pu: 2.3, bw: 15, bc: 7, bo: 13, di: 1, a1: 122, a2: 30, ex: 26, ey: -26, gi: 8, es: 1.12, tono: .4, col: '#ff5a2e', vena: 1, lineas: 1 },
    terco: { ce: 62, ci: 79, oj: 3.6, pu: 3, bw: 10, bc: -6, a1: 12, a2: 10, gi: 6, es: 1.06, tono: .28, col: '#e0603a' },
    furia: { ce: 58, ci: 81, oj: 6, pu: 2.2, bw: 13, bc: -5, bo: 12, di: 1, a1: 118, a2: 26, ex: 22, ey: -20, gi: 9, es: 1.12, tono: .6, col: '#e0241a', vena: 1, lineas: 1 },
    euforia: { ce: 59, ci: 62, oj: 8.6, pu: 6, bw: 15, bc: 9, bo: 11, di: 1, a1: 128, a2: 34, ex: 26, ey: -28, gi: 6, es: 1.08, tono: .28, col: '#ff8f5a', rubor: 1, lineas: 1 },
    engreido: { ce: 58, ci: 69, oj: 2.8, pu: 3.2, my: 1, bw: 11, bc: 8, a1: 22, a2: 14, ex: 10, gi: -4, es: 1.1, tono: .12, col: '#ff9f6a' },
    zalamero: { ce: 60, ci: 63, oj: 5, pu: 4.8, bw: 15, bc: 11, bo: 3, di: 1, a1: 16, a2: 12, gi: 9, es: 1.02, tono: .22, col: '#ff8a8a', rubor: 1 },
    risa: { ce: 58, ci: 63, oj: 1.3, pu: 0, bw: 16, bc: 10, bo: 14, di: 1, a1: 110, a2: 24, ex: 20, ey: -14, gi: 10, es: 1.08, tono: .3, col: '#ff8f5a', rubor: 1, lineas: 1 }
  };
  function animo(q) {
    if (!q) return null; var A = ANIMOS[q.m] || {}, k = Math.max(0, Math.min(1, q.k)), e = { k: k, col: A.col || '#ffffff', sudor: A.sudor && k > .3, vena: A.vena && k > .55, rubor: A.rubor && k > .2, lineas: A.lineas && k > .6 };
    Object.keys(CALMA).forEach(function (n) { e[n] = CALMA[n] + ((A[n] == null ? CALMA[n] : A[n]) - CALMA[n]) * k; }); return e;
  }

  function svg(o, rangoColor, opts) {
    o = o || {}; opts = opts || {};
    var M = animo(opts.animo), id = 'av' + (++serie), t = opts.tier || 0, acc = M && o.acc !== 'corona' && o.acc !== 'cinta' ? 'ninguno' : o.acc || 'ninguno', yel = acc === 'yelmo', cubre = !!(porId(ACCS, acc) || {}).cubre, ella = !!o.mujer, pei = o.peinado || 'trenza';
    var piel = PIEL[o.piel || 0], tun = TUNICA[o.tunica || 0].c, pelo = PELO[o.pelo || 0].c, esc = (porId(ESC_FONDO, o.escFondo) || { c: rangoColor || '#f2f2f2' }).c, bor = (porId(ESC_BORDE, o.escBorde) || ESC_BORDE[t >= 3 ? 0 : 1]).c;
    function g(n, a, b, h) { return '<linearGradient id="' + id + n + '" x1="0" y1="0" x2="' + (h ? 1 : 0.3) + '" y2="' + (h ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
    function u(n) { return 'url(#' + id + n + ')'; }
    var arma = o.arma || 'ninguna', ar = porId(ARMADURAS, o.armadura), cap = porId(CAPAS, o.capa);
    if (!ar || !ar.m) ar = null;
    var hayCapa = cap && cap.id !== 'rango' ? !!cap.c : t >= 4, coraza = ar ? true : t >= 1, pads = ar ? ar.pad : t >= 2 ? 1 : 0;
    var filo = t >= 3 ? u('oro') : '#59627a', L = 'stroke="#070a12" stroke-width="1.6" stroke-linejoin="round"';
    var s = '<defs>' + g('tun', cla(tun, 0.14), osc(tun, 0.6)) + g('piel', cla(piel, 0.08), osc(piel, 0.42), true) + g('pelo', cla(pelo, 0.2), osc(pelo, 0.5)) +
      g('esc', cla(esc, 0.16), osc(esc, 0.3)) + g('bor', bor[0], bor[1]) + g('oro', '#ffe9a8', '#94691c') + g('ace', '#dfe6f4', '#4b556d') + g('ace2', '#aab5cb', '#2c3447') + g('cue', '#7a4d2a', '#2b180c') + g('capa', cap && cap.c ? cap.c[0] : cla(tun, 0.04), cap && cap.c ? cap.c[1] : '#05070d') + (ar ? g('arm', ar.m[0], ar.m[1]) + g('arm2', mix(ar.m[0], ar.m[1], 0.35), osc(ar.m[1], 0.35)) : '') +
      '<pattern id="' + id + 'mal" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M0 1a4 4 0 0 0 8 0M-4 4.500a4 4 0 0 0 8 0M4 4.500a4 4 0 0 0 8 0" stroke="#262d3d" stroke-width="1.300" fill="none"/></pattern>' +
      '<radialGradient id="' + id + 'au"><stop offset="0" stop-color="#ffd966" stop-opacity=".8"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>';

    if (opts.aura) s += '<circle cx="120" cy="140" r="118" fill="' + u('au') + '" class="aura"/>';
    var fA = ar ? ar.f : filo, mA = ar ? u('arm') : u('ace'), mB = ar ? u('arm2') : u('ace2');
    if (hayCapa) s += capa();
    if (arma === 'arco') s += arco();
    if (arma === 'mandoble') s += '<g transform="rotate(-34 120 170)"><rect x="112" y="62" width="16" height="230" rx="4" fill="' + u('cue') + '" ' + L + '/><rect x="94" y="52" width="52" height="9" rx="3" fill="' + u('oro') + '" ' + L + '/><rect x="114" y="14" width="12" height="38" fill="#2b180c"/><path d="M114 22h12M114 30h12M114 38h12M114 46h12" stroke="#94691c" stroke-width="2"/><circle cx="120" cy="9" r="8" fill="' + u('oro') + '" ' + L + '/></g>';
    if (ella && pei === 'suelto') s += p('M86 52 Q60 104 64 172 Q74 196 98 188 L142 188 Q166 196 176 172 Q180 104 154 52Z', u('pelo'), L);
    if (ella && pei === 'cola') s += p('M128 30 Q178 4 190 58 Q200 112 176 172 Q172 126 160 96 Q152 62 134 48Z', u('pelo'), L) + '<path d="M150 34 Q178 56 176 130 M164 32 Q188 70 180 140" stroke="' + osc(pelo, 0.55) + '" stroke-width="1.600" fill="none"/>';
    if (!ella && o.largo) s += p('M86 60 Q72 110 78 158 Q100 170 120 160 Q140 170 162 158 Q168 110 154 60Z', u('pelo'), L);

    if (ella) s += '<g transform="translate(120 0) scale(.9 1) translate(-120 0)">';
    /* piernas y faldón de cuero */
    s += p('M70 286 L170 286 L184 340 L56 340Z', '#141926', L);
    [60, 81, 102, 123, 144, 165].forEach(function (x, i) { var d = i < 3 ? -4 + i : i - 1; s += p('M' + x + ' 280 h17 l' + d + ' 42 q-8 8 -17 0Z', u('cue'), L) + '<circle cx="' + (x + 8 + d) + '" cy="316" r="2.600" fill="' + filo + '"/>'; });
    /* brazos */
    var brazo = (p('M68 148 Q42 156 36 204 L30 244 L62 248 L74 200Z', u('tun'), L) + p('M31 240 L62 244 L54 282 Q42 288 28 280Z', u('piel'), L) + p('M28 278 Q42 286 54 280 L54 298 Q40 306 28 296Z', u('piel'), L) +
      p('M28 238 L64 242 L55 278 Q42 284 27 277Z', coraza ? mB : u('cue'), L) + '<path d="M29 249 L61 253 M28 266 L57 269" stroke="' + fA + '" stroke-width="2.200"/>');
    s += M ? '<g transform="rotate(' + M.a1.toFixed(1) + ' 62 158)">' + brazo + '</g><g transform="matrix(-1 0 0 1 240 0)"><g transform="rotate(' + M.a2.toFixed(1) + ' 62 158)">' + brazo + '</g></g>' : espejo(brazo);
    /* torso */
    s += p(ella ? 'M68 150 Q92 136 104 134 L136 134 Q148 136 172 150 Q174 208 163 238 L174 290 L66 290 L77 238 Q66 208 68 150Z' : 'M66 150 Q92 134 103 134 L137 134 Q148 134 174 150 L176 290 L64 290Z', u('tun'), L);
    s += p('M102 104 L101 138 Q120 154 139 138 L138 104Z', osc(piel, 0.36)) + p('M97 134 Q120 160 143 134 L147 140 Q120 170 93 140Z', osc(tun, 0.45), L);
    if (coraza) {
      s += p(ella ? 'M76 158 Q88 150 94 144 Q120 172 146 144 Q152 150 164 158 Q172 190 166 212 Q157 234 163 262 Q120 278 77 262 Q83 234 74 212 Q68 190 76 158Z' : 'M76 158 Q88 150 94 144 Q120 172 146 144 Q152 150 164 158 L170 210 Q168 246 160 262 Q120 278 80 262 Q72 246 70 210Z', mA, L);
      if (ar && ar.dib === 'malla') s += p(ella ? 'M76 158 Q88 150 94 144 Q120 172 146 144 Q152 150 164 158 Q172 190 166 212 Q157 234 163 262 Q120 278 77 262 Q83 234 74 212 Q68 190 76 158Z' : 'M76 158 Q88 150 94 144 Q120 172 146 144 Q152 150 164 158 L170 210 Q168 246 160 262 Q120 278 80 262 Q72 246 70 210Z', u('mal'));
      s += p(ella ? 'M120 166 Q134 160 146 144 Q152 150 164 158 Q172 190 166 212 Q157 234 163 262 Q140 270 120 270Z' : 'M120 166 Q134 160 146 144 Q152 150 164 158 L170 210 Q168 246 160 262 Q140 270 120 270Z', '#000', 'opacity=".2"');
      s += dibujo() + '<path d="M94 144 Q120 172 146 144" stroke="' + fA + '" stroke-width="4" fill="none"/>';
    } else s += p('M80 146 L92 140 L156 262 L146 270Z', u('cue'), L);
    /* hombreras */
    if (pads) s += espejo((pads > 1 ? p('M30 214 Q28 192 42 186 L72 192 L66 220 Q46 224 30 214Z', mB, L) : '') + p('M34 196 Q32 176 44 170 L74 178 L68 204 Q50 208 34 196Z', mB, L) +
      p(pads > 1 ? 'M28 180 Q28 136 70 134 Q80 126 90 128 Q92 150 84 174 Q56 194 28 180Z' : 'M32 178 Q34 142 72 140 Q86 148 82 172 Q56 190 32 178Z', mA, L) + '<path d="' + (pads > 1 ? 'M29 179 Q56 193 84 173 M88 130 Q88 152 78 170' : 'M33 177 Q56 189 82 171') + '" stroke="' + fA + '" stroke-width="4" fill="none"/><circle cx="58" cy="159" r="4" fill="' + fA + '"/>');
    if (hayCapa && cap && cap.piel) s += piel_();
    /* cinturón */
    s += p('M66 262 Q120 280 174 262 L175 280 Q120 298 65 280Z', u('cue'), L) + '<rect x="107" y="266" width="26" height="24" rx="3" fill="' + filo + '" ' + L + '/><rect x="114" y="272" width="12" height="12" fill="#1a1008"/>';
    if (hayCapa) s += espejo('<circle cx="90" cy="150" r="7" fill="' + u('oro') + '" ' + L + '/>') + '<path d="M90 152 Q120 178 150 152" stroke="#e0ae45" stroke-width="2.500" fill="none"/>';

    if (ella) s += '</g>';

    /* cabeza */
    if (ella) s += cabezaElla(); else {
    s += p('M88 68 Q88 38 120 36 Q152 38 152 68 L149 94 Q141 112 120 122 Q99 112 91 94Z', u('piel'), L);
    s += p('M121 40 Q152 40 152 68 L149 94 Q141 112 120 122 Q133 100 128 84 L122 74Z', '#000', 'opacity=".15"');
    if (M) s += cara(); else s += espejo(p('M97 82 Q107 74 116 83 Q106 89 97 82Z', '#f7f2ea') + '<circle cx="108" cy="81.500" r="3.800" fill="' + (opts.aura ? '#d9960f' : '#1b1310') + '"/><path d="M96 82 Q106 73 117 83" stroke="#120d0c" stroke-width="2.200" fill="none"/>' + p('M95 71 L116 75.500 L117 71 L99 65.500Z', osc(pelo, 0.35)));
    s += '<path d="M121 83 L125 96 L117 97" stroke="' + osc(piel, 0.5) + '" stroke-width="2" fill="none" stroke-linejoin="round"/>'; if (!M) s += '<path d="M110 107 Q121 108 131 105" stroke="' + osc(piel, 0.62) + '" stroke-width="2.400" fill="none" stroke-linecap="round"/>';
    if (!cubre) {
      if (o.largo) s += p('M84 92 Q76 28 120 24 Q164 28 156 92 L150 70 Q144 48 124 42 Q112 60 91 68Z', u('pelo'), L) + espejo(p('M86 72 Q80 104 84 136 L95 124 Q90 98 92 70Z', u('pelo'), L));
      else s += p('M85 78 Q76 44 92 32 L96 36 Q104 20 116 24 L120 28 Q138 16 148 34 Q164 44 155 78 L150 64 L144 54 L138 60 L130 50 L120 60 L112 50 L104 60 L98 54 L91 66Z', u('pelo'), L);
    }
    }
    if (acc === 'cinta') s += p('M86 58 Q120 46 154 58 L153 67 Q120 55 87 67Z', u('cue'), L) + '<path d="M120 47 L127 56 L120 65 L113 56Z" fill="#e0ae45" stroke="#070a12"/>';
    if (acc === 'mascara') s += p('M89 72 Q104 66 120 74 Q136 66 151 72 L148 98 L134 104 L128 92 L120 100 L112 92 L106 104 L92 98Z', u('ace'), L) + espejo(p('M97 83 Q107 75 116 84 Q106 90 97 83Z', '#0a0d16') + '<circle cx="108" cy="82.500" r="2.600" fill="#ffe9a8"/>') + '<path d="M120 74 V98" stroke="#3a4357" stroke-width="2"/>';
    if (acc === 'corona') { var hojas = ''; [[86, 66, -12], [84, 53, 6], [88, 41, 28], [97, 31, 50], [109, 26, 72]].forEach(function (q) { hojas += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="4.500" ry="10" transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')" fill="' + u('oro') + '" stroke="#5e430f" stroke-width="1"/>'; }); s += espejo(hojas); }
    if (yel) {
      s += p('M112 24 Q104 2 130 2 Q176 4 184 62 Q186 92 176 116 Q174 64 150 36 Q136 22 128 26Z', u('tun'), L) + '<path d="M130 10 Q164 16 175 70 M124 14 Q154 20 168 60" stroke="' + osc(tun, 0.5) + '" stroke-width="2" fill="none"/>';
      s += p('M82 112 Q74 22 120 20 Q166 22 158 112 L138 122 L134 90 Q148 88 150 72 L128 70 L125 104 L115 104 L112 70 L90 72 Q92 88 106 90 L102 122Z', u('ace'), L) + p('M120 20 Q166 22 158 112 L138 122 L134 90 Q148 88 150 72 L128 70 L125 104 L120 104Z', '#000', 'opacity=".22"');
      s += '<path d="M90 71 L112 69 L115 104 L125 104 L128 69 L150 71" stroke="' + filo + '" stroke-width="3" fill="none"/><path d="M84 58 Q120 44 156 58" stroke="' + filo + '" stroke-width="4" fill="none"/>' + p('M113 22 L120 14 L127 22 L124 52 L116 52Z', filo, L);
    }
    s += cascos();
    if (ella && pei === 'trenza') s += trenza();
    /* escudo: el del logo (img/logo-guerreros-icono.svg), con espada-lápiz y colores a elección */
    s += '<g transform="translate(' + (55.6 + (M ? M.ex : 0)).toFixed(1) + ' ' + (178.7 + (M ? M.ey : 0)).toFixed(1) + ') scale(.36)" stroke="#070a12" stroke-linejoin="round">' + p('M340 48 L392 78 L480 68 L468 214 C462 292 412 342 340 382 C268 342 218 292 212 214 L200 68 L288 78Z', u('bor'), 'stroke-width="7"') +
      p('M340 70 L388 99 L458 91 L448 212 C443 278 401 320 340 357 C279 320 237 278 232 212 L222 91 L292 99Z', u('esc'), 'stroke-width="4"') + p('M340 70 L388 99 L458 91 L448 212 C443 278 401 320 340 357Z', '#000', 'opacity=".24" stroke="none"') +
      espadaLapiz() + '</g>';
    if (enMano()) s += '<g' + (ella ? ' transform="translate(120 0) scale(.9 1) translate(-120 0)"' : '') + '><g' + (M ? ' transform="rotate(' + M.a1.toFixed(1) + ' 62 158)"' : '') + '>' + enMano() + p('M26 279 Q40 287 54 281 L54 297 Q40 306 27 296Z', u('piel'), L) + '<path d="M27 285 Q40 292 54 287 M27 291 Q40 298 54 293" stroke="' + osc(piel, 0.5) + '" stroke-width="1.300" fill="none"/></g></g>';
    function cara() {
      var tez = 'M88 68 Q88 38 120 36 Q152 38 152 68 L149 94 Q141 112 120 122 Q99 112 91 94Z', c = M.tono > .02 ? p(tez, M.col, 'opacity="' + M.tono.toFixed(2) + '"') : '', y = 82, h = M.oj;
      function ojo(cx, sg) {
        var x0 = cx - 10 , x1 = cx + 10, d = 'M' + x0 + ' ' + y + ' Q' + cx + ' ' + (y - h * 1.75).toFixed(1) + ' ' + x1 + ' ' + (y + .8) + ' Q' + cx + ' ' + (y + h * 1.35).toFixed(1) + ' ' + x0 + ' ' + y + 'Z', cl = id + 'o' + sg;
        if (h < 1.8) return '<path d="M' + x0 + ' ' + (y + 2) + ' Q' + cx + ' ' + (y - 6) + ' ' + x1 + ' ' + (y + 2) + '" stroke="#120d0c" stroke-width="3" fill="none" stroke-linecap="round"/>';
        var ix = cx + M.mx, iy = y - h * .1 + M.my;
        return '<clipPath id="' + cl + '"><path d="' + d + '"/></clipPath>' + p(d, '#f9f5ee') + '<g clip-path="url(#' + cl + ')">' + (M.pu > 3.4 ? '<circle cx="' + ix.toFixed(1) + '" cy="' + iy.toFixed(1) + '" r="' + (M.pu + .8).toFixed(1) + '" fill="#3a2415"/>' : '') + '<circle cx="' + ix.toFixed(1) + '" cy="' + iy.toFixed(1) + '" r="' + M.pu.toFixed(1) + '" fill="#120b08"/><circle cx="' + (ix + 1.2).toFixed(1) + '" cy="' + (iy - 1.4).toFixed(1) + '" r="1.100" fill="#fff"/></g><path d="M' + x0 + ' ' + y + ' Q' + cx + ' ' + (y - h * 1.75).toFixed(1) + ' ' + x1 + ' ' + (y + .8) + '" stroke="#120d0c" stroke-width="' + (ella ? 2.8 : 2.2) + '" fill="none" stroke-linecap="round"/>';
      }
      c += ojo(107, 1) + ojo(133, 2);
      /* si el ojo se abre mucho, la ceja sube con él */
      var al = Math.max(0, h - 5.4) * .9, ce = M.ce - al, ci = M.ci - al;
      c += espejo(ella ? '<path d="M95 ' + ce.toFixed(1) + ' Q105 ' + (Math.min(ce, ci) - 2).toFixed(1) + ' 115.500 ' + ci.toFixed(1) + '" stroke="' + osc(pelo, 0.35) + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : p('M95 ' + (ce + 2.5).toFixed(1) + ' L116 ' + (ci + 2.5).toFixed(1) + ' L117 ' + (ci - 2.5).toFixed(1) + ' L98 ' + (ce - 2.5).toFixed(1) + 'Z', osc(pelo, 0.35)));
      var w = M.bw, by = M.bo > 2 ? 102 : 105.5, a = 120 - w, b = 120 + w, cu = by + M.bc, ab = 'M' + a.toFixed(1) + ' ' + by + ' Q120 ' + cu.toFixed(1) + ' ' + b.toFixed(1) + ' ' + by;
      if (M.bo > 1.5) { var bj = ab + ' Q120 ' + (cu + M.bo * 1.9).toFixed(1) + ' ' + a.toFixed(1) + ' ' + by + 'Z'; c += p(bj, '#3a0f10', 'stroke="' + osc(piel, .6) + '" stroke-width="1.800" stroke-linejoin="round"') + (M.di > .4 ? p(ab + ' Q120 ' + (cu + Math.min(6, M.bo * .75)).toFixed(1) + ' ' + a.toFixed(1) + ' ' + by + 'Z', '#fbf7ee') : ''); }
      else c += '<path d="' + ab + '" stroke="' + (ella ? mix(osc(piel, .3), '#a02a30', .5) : osc(piel, .62)) + '" stroke-width="' + (ella ? 3.2 : 2.6) + '" fill="none" stroke-linecap="round"/>';
      if (M.rubor) c += espejo('<ellipse cx="98" cy="96" rx="7" ry="4" fill="#e2494a" opacity=".5"/>');
      if (M.sudor) c += '<path d="M150 62q7 10 0 14q-7-4 0-14zM89 88q6 9 0 12q-6-3 0-12z" fill="#a8e2ff" stroke="#2f7fb0" stroke-width="1.200"/>';
      if (M.vena) c += '<path d="M139 48l5 5-2 5 6 4M144 53l5-3" stroke="#8e1712" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      return c;
    }
    function espadaLapiz() {
      return p('M340 8 L376 82 L364 252 H316 L304 82Z', '#e9eff6', 'stroke-width="7"') + p('M340 8 L376 82 L364 252 H340Z', '#98a6b8', 'stroke="none"') +
      p('M340 50 L355 100 V252 H325 V100Z', '#f5b82e', 'stroke-width="4"') + p('M340 102 H353 V250 H340Z', '#cf8a12', 'stroke="none"') + p('M340 50 L355 100 L350 94 L345 101 L340 94 L335 101 L330 94 L325 100Z', '#eac08a', 'stroke="none"') + p('M340 50 L345 68 L340 65 L335 68Z', '#2b2b33', 'stroke="none"') +
      p('M322 272 H358 V358 H322Z', '#3b1a1d', 'stroke-width="6"') + '<path d="M325 302 L355 290 M325 324 L355 312 M325 346 L355 334" stroke="#e2a93b" stroke-width="5" fill="none"/>' +
      p('M300 246 L380 246 L412 234 L404 262 L376 274 L304 274 L276 262 L268 234Z', '#b9c3d1', 'stroke-width="6"') + p('M300 249 L380 249 L408 239 L405 250 L378 257 L302 257 L275 250 L272 239Z', '#eef3f9', 'stroke="none"') +
      p('M340 245 L355 261 L340 278 L325 261Z', '#35d0e0', 'stroke-width="4"') + p('M316 358 H364 V374 H316Z', '#c9ced6', 'stroke-width="5"') + p('M320 374 H360 V386 Q360 404 340 404 Q320 404 320 386Z', '#f07f86', 'stroke-width="5"');
    }
    function capa() {
      var c = p(cap && cap.id === 'viajero' ? 'M66 146 Q22 216 10 322 L26 334 L38 322 L56 336 L78 326 H162 L184 336 L202 322 L214 334 L230 322 Q218 216 174 146Z' : 'M66 146 Q22 216 8 334 L232 334 Q218 216 174 146Z', u('capa'), L);
      if (!cap || !cap.c) return c;
      c += espejo('<path d="M58 170 Q34 240 28 326 M50 190 Q24 250 18 322" stroke="#000" stroke-opacity=".3" stroke-width="2.500" fill="none"/>');
      if (cap.astros) [[30, 236, 4], [18, 292, 3], [42, 304, 3.5], [26, 268, 2], [46, 200, 2.5], [208, 236, 4], [222, 288, 3], [200, 322, 3.5], [196, 200, 2.5], [214, 262, 2]].forEach(function (e) { var a = e[2]; c += '<path d="M' + e[0] + ' ' + (e[1] - a * 1.6) + 'l' + a * 0.4 + ' ' + a * 1.2 + ' ' + a * 1.2 + ' ' + a * 0.4 + ' ' + -a * 1.2 + ' ' + a * 0.4 + ' ' + -a * 0.4 + ' ' + a * 1.2 + ' ' + -a * 0.4 + ' ' + -a * 1.2 + ' ' + -a * 1.2 + ' ' + -a * 0.4 + ' ' + a * 1.2 + ' ' + -a * 0.4 + 'z" fill="#ffe9a8"/>'; });
      if (cap.borde) c += '<path d="M64 150 Q24 218 11 331 H229 Q216 218 176 150" stroke="' + u('oro') + '" stroke-width="6" fill="none"/>';
      return c;
    }
    function piel_() {
      var c = '', col = cap.borde ? ['#fbf7ef', '#cfc4b4'] : ['#c9a77c', '#6e4c2c'];
      [[36, 158], [48, 146], [62, 138], [76, 134], [90, 136]].forEach(function (q, k) { c += '<path d="M' + (q[0] - 12) + ' ' + (q[1] + 2) + 'q-2 -12 10 -15 q14 -2 16 10 q2 12 -6 17 l-3 -5 -3 7 -4 -6 -4 5z" fill="' + (k % 2 ? col[0] : mix(col[0], col[1], 0.35)) + '" stroke="' + osc(col[1], 0.45) + '" stroke-width="1.200" stroke-linejoin="round"/>'; if (cap.borde && k % 2) c += '<path d="M' + q[0] + ' ' + (q[1] - 5) + 'l2 8h-4z" fill="#1b1310"/>'; });
      return espejo(c);
    }
    function dibujo() {
      var d = ar ? ar.dib : 'musc', o2 = 'stroke="' + (ar ? osc(ar.m[1], 0.45) : '#3a4357') + '" stroke-width="2" fill="none"';
      if (d === 'malla') return p('M80 246 Q120 262 160 246 L160 262 Q120 278 80 262Z', u('cue'), L);
      if (d === 'cuero') return '<path d="M120 172 V268 M82 170 L112 186 M158 170 L128 186 M76 214 Q98 224 114 220 M164 214 Q142 224 126 220" ' + o2 + '/><path d="M112 184 L128 192 M128 184 L112 192 M112 204 L128 212 M128 204 L112 212 M112 224 L128 232 M128 224 L112 232 M112 244 L128 252 M128 244 L112 252" stroke="#e8c88e" stroke-width="2.200"/>' + espejo([[84, 178], [80, 200], [80, 224], [86, 246], [100, 180]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.600" fill="' + ar.f + '"/>'; }).join(''));
      if (d === 'placas') return '<path d="M120 170 V204" ' + o2 + '/>' + [204, 220, 236, 252].map(function (y, k) { var x = [71, 73, 76, 79][k]; return '<path d="M' + x + ' ' + (y - 6) + ' Q120 ' + (y + 14) + ' ' + (240 - x) + ' ' + (y - 6) + '" ' + o2 + '/><path d="M' + (x + 1) + ' ' + (y - 3) + ' Q120 ' + (y + 17) + ' ' + (239 - x) + ' ' + (y - 3) + '" stroke="#fff" stroke-opacity=".35" stroke-width="1.500" fill="none"/>'; }).join('') + espejo('<circle cx="82" cy="184" r="2.500" fill="' + ar.f + '"/>');
      if (d === 'grab') return espejo('<path d="M112 184 Q92 176 84 188 Q80 202 94 204 Q102 202 98 194 M112 236 Q92 228 84 240 Q84 254 96 252 M110 212 Q94 212 82 220" stroke="' + ar.f + '" stroke-width="2.300" fill="none" stroke-linecap="round"/>') + '<circle cx="120" cy="210" r="13" fill="' + mB + '" stroke="' + ar.f + '" stroke-width="2.500"/><path d="M120 199 L123 207 L131 210 L123 213 L120 221 L117 213 L109 210 L117 207Z" fill="' + ar.f + '"/>';
      return '<path d="M76 196 Q98 214 120 198 Q142 214 164 196 M120 170 V262 M92 224 Q106 232 118 226 M122 226 Q134 232 148 224 ' + (ella ? 'M90 246 Q106 252 118 247 M122 247 Q134 252 150 246' : 'M94 244 Q106 250 118 245 M122 245 Q134 250 146 244') + '" stroke="' + (ar ? osc(ar.m[1], 0.3) : '#3a4357') + '" stroke-width="2" fill="none"/>';
    }
    function arco() {
      return '<g transform="rotate(-24 120 170)"><path d="M90 0 L90 340" stroke="#e9e2cf" stroke-width="1.500"/><path d="M90 0 Q62 14 72 62 Q84 112 82 170 Q84 228 72 278 Q62 326 90 340" stroke="#070a12" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M90 0 Q62 14 72 62 Q84 112 82 170 Q84 228 72 278 Q62 326 90 340" stroke="#9a6230" stroke-width="6.500" fill="none" stroke-linecap="round"/><path d="M67 34 L76 32 M71 58 L80 55" stroke="#e0ae45" stroke-width="3"/></g>' +
        '<g transform="rotate(20 170 130)">' + [158, 168, 178].map(function (x, k) { return '<path d="M' + x + ' 130 V' + (58 + k % 2 * 8) + '" stroke="#d9c39a" stroke-width="2.500"/>' + p('M' + x + ' ' + (52 + k % 2 * 8) + ' l6 6 v16 l-6 -5 -6 5 v-16z', k === 1 ? '#f4efe4' : '#b3271c', L); }).join('') + p('M150 92 H186 L182 190 H154Z', u('cue'), L) + '<path d="M150 98 H186 M152 112 H185" stroke="#e0ae45" stroke-width="3"/></g>';
    }
    function enMano() {
      var ma = '<rect x="35" y="', palo = function (y) { return ma + y + '" width="7" height="' + (338 - y) + '" rx="2" fill="' + u('cue') + '" ' + L + '/>'; }, vira = '<path d="M34 262 h9 M34 268 h9 M34 312 h9 M34 318 h9" stroke="#e0ae45" stroke-width="2.200"/>';
      function puno(w) { return '<rect x="34" y="270" width="9" height="32" rx="2" fill="' + u('cue') + '" ' + L + '/>' + p('M' + (38.5 - w) + ' 262 Q38 268 ' + (38.5 + w) + ' 262 L' + (38.5 + w - 2) + ' 272 Q38 276 ' + (38.5 - w + 2) + ' 272Z', u('oro'), L) + '<circle cx="38.500" cy="307" r="6" fill="' + u('oro') + '" ' + L + '/>'; }
      if (arma === 'daga') return p('M38.500 196 L46 214 L44.500 266 H32.500 L31 214Z', u('ace'), L) + p('M38.500 196 L46 214 L44.500 266 H38.500Z', '#000', 'opacity=".22"') + puno(15);
      if (arma === 'espada') return p('M38.500 92 L47 112 L46 266 H31 L30 112Z', u('ace'), L) + p('M38.500 92 L47 112 L46 266 H38.500Z', '#000', 'opacity=".22"') + '<path d="M38.500 116 V256" stroke="#fff" stroke-opacity=".55" stroke-width="1.800"/>' + puno(24);
      if (arma === 'lanza') return palo(44) + p('M38.500 3 L50 36 L43 54 H34 L27 36Z', u('ace'), L) + p('M38.500 3 L50 36 L43 54 H38.500Z', '#000', 'opacity=".25"') + '<path d="M33 58 h11 M33 64 h11" stroke="#e0ae45" stroke-width="3"/>' + p('M43 68 q16 4 20 20 q-10 -4 -14 2 q-2 -10 -6 -12z', u('tun'), L) + vira;
      if (arma === 'hacha') return palo(74) + p('M42 88 Q58 84 70 70 Q80 104 70 138 Q58 124 42 120Z', u('ace'), L) + p('M35 88 Q20 84 8 70 Q-1 104 8 138 Q20 124 35 120Z', u('ace'), L) + '<path d="M67 76 Q75 104 67 132 M11 76 Q4 104 11 132" stroke="#fff" stroke-opacity=".75" stroke-width="2.500" fill="none"/>' + p('M32 84 H45 V124 H32Z', u('oro'), L) + p('M38.500 58 L44 76 H33Z', u('ace'), L) + vira;
      if (arma === 'alabarda') return palo(56) + p('M38.500 2 L46 58 H31Z', u('ace'), L) + p('M35 66 Q20 64 6 48 Q-1 82 10 114 Q20 98 35 96Z', u('ace'), L) + '<path d="M9 55 Q4 82 12 106" stroke="#fff" stroke-opacity=".75" stroke-width="2.500" fill="none"/>' + p('M42 66 Q58 66 70 84 Q56 80 42 92Z', u('ace'), L) + p('M32 60 H45 V100 H32Z', u('oro'), L) + vira;
      if (arma === 'martillo') return palo(84) + p('M12 78 L20 72 H57 L65 78 V112 L57 118 H20 L12 112Z', u('ace'), L) + p('M4 74 H15 V116 H4Z', u('ace2'), L) + p('M62 74 H73 V116 H62Z', u('ace2'), L) + p('M29 70 H48 V120 H29Z', u('oro'), L) + p('M38.500 82 L45 95 L38.500 108 L32 95Z', '#35d0e0', L) + p('M38.500 52 L45 70 H32Z', u('ace'), L) + vira;
      if (arma === 'lapiz') return '<ellipse cx="38" cy="190" rx="30" ry="92" fill="' + u('au') + '" opacity=".75"/><g transform="translate(-131.500 130.500) scale(.5)" stroke="#070a12" stroke-linejoin="round">' + espadaLapiz() + '</g>';
      return '';
    }
    function cascos() {
      var c = '', cupula = 'M83 80 Q76 22 120 17 Q164 22 157 80 L147 78 V66 H93 V78Z';
      if (acc === 'capucha') return p('M74 128 Q62 32 120 13 Q178 32 166 128 Q158 156 134 148 Q154 104 149 68 Q140 42 120 40 Q100 42 91 68 Q86 104 106 148 Q82 156 74 128Z', u('tun'), L) + '<path d="M82 118 Q74 48 116 24 M158 118 Q166 48 124 24" stroke="' + osc(tun, 0.55) + '" stroke-width="2.200" fill="none"/>' + p('M91 68 Q100 42 120 40 Q140 42 149 68 Q138 52 120 51 Q102 52 91 68Z', '#000', 'opacity=".4"');
      if (acc === 'casco' || acc === 'alado') {
        c = espejo(p('M83 78 H95 L98 108 L88 100Z', u('ace2'), L)) + p(cupula, u('ace'), L) + p('M120 17 Q164 22 157 80 L147 78 V66 H120Z', '#000', 'opacity=".2"') + p('M115 58 H125 L124.500 95 Q120 99 115.500 95Z', u('ace'), L) + '<path d="M84 66 Q120 58 156 66" stroke="' + (acc === 'alado' ? u('oro') : '#59627a') + '" stroke-width="7" fill="none"/>' + p('M117 18 Q120 15 123 18 L124 62 H116Z', acc === 'alado' ? u('oro') : u('ace2'), L);
        if (acc === 'casco') [90, 103, 137, 150].forEach(function (x) { c += '<circle cx="' + x + '" cy="' + (x === 90 || x === 150 ? 65 : 63) + '" r="1.900" fill="#dfe6f4"/>'; });
        else c += espejo(p('M88 66 Q58 54 44 4 Q56 18 64 22 Q56 8 56 0 Q70 18 78 26 Q74 14 76 8 Q90 30 96 56Z', '#f7f4ec', L) + '<path d="M86 60 Q64 46 54 18 M90 56 Q74 38 64 14" stroke="#b9b3a4" stroke-width="1.800" fill="none"/><circle cx="90" cy="62" r="5.500" fill="' + u('oro') + '" ' + L + '/>');
        return c;
      }
      if (acc === 'gran') return p('M83 52 Q84 20 120 14 Q156 20 157 52 L154 110 Q140 126 120 130 Q100 126 86 110Z', u('ace'), L) + p('M120 14 Q156 20 157 52 L154 110 Q140 126 120 130Z', '#000', 'opacity=".22"') + espejo('<path d="M89 74 H114 V81 H90Z" fill="#05070c"/>' + [[96, 94], [104, 94], [112, 94], [98, 102], [106, 102], [102, 110], [110, 110]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="1.900" fill="#05070c"/>'; }).join('')) + p('M116 16 H124 V127 L120 130 L116 127Z', u('oro'), L) + p('M84 62 Q120 56 156 62 V70 Q120 64 84 70Z', u('oro'), L);
      if (acc === 'real') return p('M85 60 L79 26 L98 43 L107 16 L120 38 L133 16 L142 43 L161 26 L155 60 Q120 47 85 60Z', u('oro'), L) + '<path d="M86 54 Q120 41 154 54" stroke="#fff3cc" stroke-width="2" fill="none"/>' + [[120, 45, '#c22a36'], [101, 48.5, '#2f6fd0'], [139, 48.5, '#2f6fd0']].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.800" fill="' + q[2] + '" stroke="#5e430f"/>'; }).join('') + [[79, 25], [107, 15], [133, 15], [161, 25]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.400" fill="#ffe9a8" stroke="#5e430f"/>'; }).join('');
      return '';
    }
    function cabezaElla() {
      var c = p('M89.500 66 Q90 38 120 36 Q150 38 150.500 66 L148 88 Q142 108 120 121 Q98 108 92 88Z', u('piel'), L);
      c += p('M121 40 Q150 40 150.500 66 L148 88 Q142 108 120 121 Q134 100 129 84 L123 74Z', '#000', 'opacity=".12"');
      if (M) c += cara(); else c += espejo(p('M97 82 Q107 71.500 116.500 83.500 Q106 90 97 82Z', '#f9f5ee') + '<circle cx="107.800" cy="81.200" r="4.500" fill="' + (opts.aura ? '#d9960f' : '#3a2415') + '"/><circle cx="107.800" cy="81.200" r="2.100" fill="#0c0806"/><circle cx="109.400" cy="79.400" r="1.200" fill="#fff"/><path d="M93 79.500 L97 81.500 Q106.500 70.500 117 83" stroke="#120d0c" stroke-width="2.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + '<path d="M95.500 71 Q104 64.500 115.500 70.500" stroke="' + osc(pelo, 0.35) + '" stroke-width="2.800" fill="none" stroke-linecap="round"/>');
      c += '<path d="M121 86 L123.500 95.500 L118 96.500" stroke="' + osc(piel, 0.42) + '" stroke-width="1.700" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'; if (!M) c += p('M111 105.500 Q116 102.500 120 104.300 Q124 102.500 129 105.500 Q121 112.500 111 105.500Z', mix(osc(piel, 0.22), '#a02a30', 0.45)) + '<path d="M111 105.500 Q120 107.500 129 105.500" stroke="' + osc(piel, 0.65) + '" stroke-width="1.300" fill="none"/>';
      if (cubre) return c;
      if (pei === 'suelto') c += espejo(p('M92 58 Q74 92 78 150 Q84 164 95 156 Q88 116 97 74Z', u('pelo'), L));
      if (pei === 'corto') c += espejo(p('M92 54 Q76 82 84 118 Q92 124 101 117 Q91 96 97 70Z', u('pelo'), L));
      if (pei === 'cola' || pei === 'trenza') c += espejo(p('M91 58 Q84 78 89 100 Q92 88 96 72Z', u('pelo'), L));
      c += p('M87 82 Q76 26 120 22 Q164 26 153 82 Q152 62 137 47 Q122 64 95 64 Q90 72 87 82Z', u('pelo'), L) + '<path d="M137 47 Q132 34 120 24 M128 52 Q112 60 94 60 M144 52 Q142 38 130 28" stroke="' + osc(pelo, 0.55) + '" stroke-width="1.600" fill="none"/>';
      if (pei === 'cola') c += p('M124 24 Q134 14 146 26 L140 38 Q132 30 124 24Z', filo, L);
      return c;
    }
    function trenza() {
      var c = '', q = [[92, 116, 9.500, 24], [87, 131, 10.500, -22], [84, 146, 11, 24], [82, 161, 11, -22], [81, 176, 10.500, 24], [81, 190, 9.500, -22], [82, 203, 8.500, 22]];
      c += p('M82 208 Q74 226 83 238 Q92 226 88 208Z', u('pelo'), L);
      q.forEach(function (e) { c += '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="9.500" transform="rotate(' + e[3] + ' ' + e[0] + ' ' + e[1] + ')" fill="' + u('pelo') + '" ' + L + '/>'; });
      return c + '<rect x="77" y="207" width="13" height="6" rx="2" fill="' + filo + '" ' + L + '/>';
    }
    if (M) s = (M.lineas ? '<path d="M-34 96l30 14M-46 150h32M274 96l-30 14M286 150h-32M-20 40l24 22M260 40l-24 22" stroke="#ffd27a" stroke-width="6" stroke-linecap="round" opacity=".85"/>' : '') + '<g transform="rotate(' + M.gi.toFixed(1) + ' 120 330) translate(120 330) scale(' + M.es.toFixed(3) + ') translate(-120 -330)">' + s + '</g>';
    return '<svg viewBox="0 0 240 340" class="avatar-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar ' + (ella ? 'guerrera' : 'guerrero') + '">' + s + '</svg>';
  }
  return { PIEL: PIEL, TUNICA: TUNICA, PELO: PELO, PEINADOS_ELLA: PEINADOS_ELLA, ACCS: ACCS, ARMAS: ARMAS, ARMADURAS: ARMADURAS, CAPAS: CAPAS, ESC_FONDO: ESC_FONDO, ESC_BORDE: ESC_BORDE, ESC_PALETAS: ESC_PALETAS, svg: svg };
})();
