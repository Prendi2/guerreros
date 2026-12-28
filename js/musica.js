/* Música original de la app (sin derechos de terceros), grabada en musica/*.aac.
   Cada archivo trae un poco de margen a ambos lados: MARGEN y el largo exacto hacen que el bucle no se note.
   El alumno elige la pista; queda guardada en este computador. */
window.Musica = (function () {
  var LISTA = [
    { id: 'marcha', n: 'Marcha de los guerreros', d: 'Tambores, cornos y coro para avanzar con paso firme.', bpm: 96, compases: 16 },
    { id: 'asalto', n: 'Asalto al castillo', d: 'Rápida e intensa: cuerdas y tambores de batalla.', bpm: 138, compases: 24 },
    { id: 'vispera', n: 'La víspera de la batalla', d: 'Tranquila y misteriosa. La mejor para estudiar.', bpm: 66, compases: 12 },
    { id: 'escudero', n: 'El escudero beatboxer', d: 'El escudero no tenía tambor… así que usó la boca.', bpm: 92, compases: 16 },
    { id: 'duelo', n: 'Duelo de beatbox', d: 'La orquesta ataca y el beatbox contraataca.', bpm: 104, compases: 16 }
  ];
  /* ---------- reproductor ---------- */
  var MARGEN = .3;
  function info(id) { return LISTA.filter(function (x) { return x.id === id; })[0]; }
  function largo(p) { return p.compases * 4 * 60 / p.bpm; }
  function cargar(id) {
    return fetch('musica/' + id + '.aac').then(function (r) { if (!r.ok) throw new Error('No se encontró la pista.'); return r.arrayBuffer(); })
      .then(function (b) { return new Promise(function (ok, mal) { ctx.decodeAudioData(b, ok, mal); }); });
  }
  var ctx = null, gan = null, fuente = null, guardada = {}, turno = 0, callada = false, sonando = null, est = { id: null, vol: .5 };
  try { est = Object.assign(est, JSON.parse(localStorage.getItem('samurais8_musica')) || {}); } catch (e) {}
  if (est.id && !info(est.id)) est.id = null;
  function guardar() { try { localStorage.setItem('samurais8_musica', JSON.stringify(est)); } catch (e) {} }
  function nivel() { if (gan) gan.gain.setTargetAtTime(callada || document.hidden ? 0 : est.vol * est.vol, ctx.currentTime, .12); }
  function parar() { if (fuente) { var f = fuente, g = f._g; g.gain.setTargetAtTime(0, ctx.currentTime, .12); try { f.stop(ctx.currentTime + .8); } catch (e) {} fuente = null; } sonando = null; }
  function sonar() {
    var id = est.id, yo = ++turno; if (!id) { parar(); return Promise.resolve(); }
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return Promise.reject(new Error('Este navegador no puede tocar música.')); ctx = new C(); gan = ctx.createGain(); gan.gain.value = 0; gan.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    if (sonando === id) { nivel(); return Promise.resolve(); }
    parar();
    return (guardada.id === id ? Promise.resolve(guardada.b) : cargar(id)).then(function (b) {
      guardada = { id: id, b: b }; if (yo !== turno) return;
      var g = ctx.createGain(); g.connect(gan); fuente = ctx.createBufferSource(); fuente.buffer = b; fuente.loop = true; fuente.loopStart = MARGEN; fuente.loopEnd = MARGEN + largo(info(id)); fuente._g = g; fuente.connect(g); fuente.start(0, MARGEN); sonando = id; nivel();
    });
  }
  document.addEventListener('visibilitychange', nivel);
  document.addEventListener('click', function () { if (est.id && !sonando) sonar().catch(function () {}); }, { once: true });
  return {
    LISTA: LISTA,
    actual: function () { return est.id; }, vol: function () { return est.vol; },
    elegir: function (id) { est.id = id || null; guardar(); return sonar(); },
    volumen: function (v) { est.vol = Math.max(0, Math.min(1, v)); guardar(); nivel(); },
    callar: function (si) { if (callada !== !!si) { callada = !!si; nivel(); } },
    estado: function () { return { sonando: sonando, callada: callada, ctx: ctx && ctx.state }; }
  };
})();
