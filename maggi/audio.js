// Audio sintetizado en el navegador: ritmos de ejemplo, efectos y melodía original.
const Audio2 = (() => {
  let ac, out, ruido, reloj = null, alPaso = null;
  function listo() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createDynamicsCompressor(); const g = ac.createGain(); g.gain.value = .8; out.connect(g).connect(ac.destination);
      ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ac.resume(); return ac;
  }
  const env = (t, v, dur) => { const g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); g.connect(out); return g; };
  function tono(t, f, dur, tipo = 'sine', v = .3, f2) { const o = ac.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); o.connect(env(t, v, dur)); o.start(t); o.stop(t + dur + .02); }
  function soplo(t, dur, f, v = .2, q = 1, tipo = 'bandpass') { const s = ac.createBufferSource(); s.buffer = ruido; s.loop = true; const b = ac.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(env(t, v, dur)); s.start(t, Math.random() * .5); s.stop(t + dur + .02); }
  function acorde(t, f, dur, v = .07) { // timbre de fuelle
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.setValueAtTime(v, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur); lp.connect(g).connect(out);
    for (const x of [1, 1.006]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * x; o.connect(lp); o.start(t); o.stop(t + dur + .02); }
  }
  const toca = { k: t => tono(t, 130, .22, 'sine', .7, 42), s: t => soplo(t, .11, 1900, .45, .7), h: t => soplo(t, .04, 8000, .16, .8, 'highpass'), g: t => soplo(t, .09, 5200, .2, 2), c: t => tono(t, 1900, .06, 'triangle', .3), n: t => tono(t, 830, .13, 'square', .07), o: t => tono(t, 300, .16, 'sine', .4, 190), l: t => tono(t, 190, .2, 'sine', .45, 120) };
  // 16 pasos por compás; bajo en grados y melodía de respuesta
  const R = {
    salsa: { bpm: 178, p: { c: 'x..x..x...x.x...', o: '..x...xx..x...xx', n: 'x...x...x...x...', g: 'x.x.x.x.x.x.x.x.' }, b: '...x..x....x..x.', v: 'x.x..x.xx.x..x.x' },
    champeta: { bpm: 132, p: { k: 'x...x...x...x...', s: '...x..x....x..x.', h: 'x.xxx.xxx.xxx.xx' }, b: 'x..x..x.x..x..x.', v: 'x.xx.xx.x.xx.xx.' },
    pico: { bpm: 126, p: { k: 'x..xx...x..xx...', s: '....x..x....x.x.', c: 'x..x..x.x..x..x.', h: '..x...x...x...x.' }, b: 'x..x..x.x..x..x.', v: '..xx..x...xx..x.' },
    porro: { bpm: 108, p: { l: 'x.......x.......', o: '..x.x.x...x.x.x.', s: '....x..x....x..x', g: 'x.xxx.xxx.xxx.xx' }, b: 'x.....x.x.....x.', v: 'x..xx..xx..xx.x.' },
    fandango: { bpm: 138, p: { l: 'x..x..x..x..x..x', o: '.xx.xx.xx.xx.xx.', h: 'x..x..x..x..x..x' }, b: 'x..x..x..x..x..x', v: 'x.xx.xx.xx.xx.xx' },
    parrandera: { bpm: 140, p: { k: 'x...x...x...x...', g: 'x.xxx.xxx.xxx.xx', c: '..x...x...x...x.', o: '...x...x...x...x' }, b: 'x...x...x...x...', v: 'xx.xxx.xxx.xxx.x' },
    carranga: { bpm: 128, p: { g: 'x.xxx.xxx.xxx.xx', c: 'x...x...x...x...', l: 'x.......x.......' }, b: 'x...x...x...x...', v: 'x.xxx.x.x.xxx.x.' },
    joropo: { bpm: 168, p: { g: 'x..x.xx..x.x.x..', c: '..x..x..x..x..x.', h: 'xxxxxxxxxxxxxxxx' }, b: '..x..x....x..x..', v: 'xxxxxx.xxxxxxx.x' },
    crossover: { bpm: 120, p: { k: 'x...x...x...x...', s: '....x.......x...', g: 'x.xxx.xxx.xxx.xx', c: 'x..x..x...x.x...' }, b: 'x..x..x.x..x..x.', v: 'x.x..x..x.x..x..' }
  };
  const GR = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], hz = (n, b = 220) => b * 2 ** (n / 12);
  function parar() { clearInterval(reloj); reloj = null; if (alPaso) { const f = alPaso; alPaso = null; f(-1); } }
  function ritmo(nom, { compases = 0, paso = null, melodia = true, mel = null } = {}) {
    parar(); listo(); const r = R[nom] || R.crossover, d = 60 / r.bpm / (r.bpm > 150 ? 2 : 4) * (r.bpm > 150 ? 1 : 1); let i = 0, t = ac.currentTime + .08; alPaso = paso;
    const tic = () => {
      while (t < ac.currentTime + .18) {
        const c = Math.floor(i / 16), s = i % 16;
        if (compases && c >= compases) { const ms = Math.max(0, (t - ac.currentTime) * 1000); clearInterval(reloj); const mio = reloj; setTimeout(() => { if (reloj === mio) parar(); }, ms); return; }
        for (const k in r.p) if (r.p[k][s] === 'x') toca[k](t);
        const g = GR[c % 4];
        if (r.b[s] === 'x') tono(t, hz(g[(s >> 2) % 3 === 1 ? 2 : 0], 55), .2, 'triangle', .5);
        if (mel) { const m = mel[i]; if (m) acorde(t, hz(m[0]), d * m[1], .12); }
        else if (melodia && r.v[s] === 'x') acorde(t, hz(g[(s * 5 + c) % 3], 440), d * 1.1, .045);
        if (paso) { const n = i, w = (t - ac.currentTime) * 1000, f = paso; setTimeout(() => alPaso === f && f(n), Math.max(0, w)); }
        t += d; i++;
      }
    };
    reloj = setInterval(tic, 40); tic(); return d;
  }
  const fx = {
    pito() { listo(); const t = ac.currentTime; for (const x of [0, .28]) { tono(t + x, 392, .2, 'square', .12); tono(t + x, 494, .2, 'square', .12); } },
    reversa() { listo(); const t = ac.currentTime; for (let i = 0; i < 4; i++) tono(t + i * .5, 1150, .28, 'square', .07); },
    olla() { listo(); const t = ac.currentTime; for (const f of [620, 1240, 1710]) tono(t, f, .9, 'sine', .16); },
    timbre() { listo(); const t = ac.currentTime; tono(t, 784, .5, 'sine', .3); tono(t + .32, 622, .8, 'sine', .3); },
    bien() { listo(); const t = ac.currentTime; [523, 659, 784].forEach((f, i) => tono(t + i * .07, f, .18, 'triangle', .25)); },
    mal() { listo(); tono(ac.currentTime, 180, .25, 'sawtooth', .16, 90); },
    pitadora() { listo(); const t = ac.currentTime; for (let i = 0; i < 9; i++) soplo(t + i * .2, .16, 3600, .4, 1.5); tono(t + 1.8, 1700, 1, 'sine', .08, 2100); soplo(t + 1.8, 1, 5000, .5, 1); },
    licuadora() { listo(); const t = ac.currentTime; tono(t, 95, 2.4, 'sawtooth', .22, 170); tono(t, 285, 2.4, 'square', .06, 510); soplo(t, 2.4, 1300, .4, .8); },
    cuchillo() { listo(); const t = ac.currentTime; for (let i = 0; i < 12; i++) { const x = t + i * .17; tono(x, 420, .05, 'triangle', .45, 210); soplo(x, .03, 3000, .35, 1); } },
    fritura() { listo(); const t = ac.currentTime; soplo(t, 2.6, 6500, .2, .6); for (let i = 0; i < 60; i++) soplo(t + Math.random() * 2.3, .015, 3000 + Math.random() * 5000, .45, 3); }
  };
  return { ritmo, parar, fx, sonando: () => !!reloj };
})();
