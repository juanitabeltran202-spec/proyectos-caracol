{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const es = (v, d) => v.toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------- Contenido ---------- */
const TEMAS = [
  ['Abastecimiento ante El Niño', 'El Congreso abrió con un llamado a garantizar la energía durante el fenómeno.'],
  ['Entrada de nuevos proyectos', 'El gremio advirtió sobre el rezago de la generación que debía sumarse al sistema.'],
  ['Estabilidad jurídica', 'Las voces del sector la señalaron como condición para invertir a largo plazo.'],
  ['Ahorro de energía', 'ACOLGEN respaldó las medidas de ahorro mientras avanzan las demás soluciones.']
];
const FR = ['Deporte', 'Congreso', 'Ahorro'];
const VALORES = [
  ['Prevención', 'Amplificamos oportunamente la comunicación de riesgos y el llamado al ahorro.', [1, 1, 1]],
  ['Pedagogía', 'Acercamos un tema técnico a decisiones cotidianas de consumo.', [1, 0, 1]],
  ['Liderazgo', 'Abrimos espacios para visibilizar la voz y el compromiso del gremio.', [0, 1, 0]],
  ['Corresponsabilidad', 'Promovimos el papel de la ciudadanía en el uso responsable de los recursos.', [1, 0, 1]]
];
const GLOSA = {
  alcance: ['Alcance', 'Personas que, según el estudio TGI, se estima que escuchan en un mes los medios donde estuvo el mensaje. Cada punto equivale a 100.000 personas.'],
  impresiones: ['Impresiones', 'Veces que el audio se reprodujo en digital. Una misma persona puede recibir varias. Cada cuadro equivale a 100.000 impresiones.'],
  visibilidad: ['Visibilidad', 'Presencia de la voz de ACOLGEN en un espacio especializado. Es un resultado cualitativo.']
};
const puntos = (n, cu) => `<div class="pts${cu ? ' cu' : ''}" aria-hidden="true">${Array.from({ length: Math.ceil(n) }, (_, i) => `<i style="--i:${i}"${i + 1 > n ? ' class="par"' : ''}></i>`).join('')}</div>`;

$('#valores').innerHTML = VALORES.map(v => `<article><h3>${v[0]}</h3><p>${v[1]}</p><ul aria-label="Frentes donde se vio">${v[2].map((s, i) => s ? `<li class="si">${FR[i]}</li>` : `<li aria-hidden="true">${FR[i]}</li>`).join('')}</ul></article>`).join('');
$$('[data-pts]').forEach(e => e.outerHTML = puntos(+e.dataset.pts, e.dataset.cu));
/* Los temas del Congreso se leen en la pantalla del auditorio */
$('#temas').innerHTML = TEMAS.map((t, i) => `<button data-i="${i}"><b>${t[0]}</b><span><i>${t[1]}</i></span></button>`).join('');
const tema = i => { $$('#temas button').forEach((b, k) => b.setAttribute('aria-expanded', k === i)); $('#temaT').textContent = TEMAS[i][0]; $('#temaD').textContent = TEMAS[i][1]; };
$('#temas').onclick = e => { const b = e.target.closest('button'); if (b) tema(+b.dataset.i); }; tema(0);

$('#tablero').innerHTML = `
<div class="col" style="--k:#0a7d52"><div class="cabz"><h3>Deporte</h3><p class="per">Junio y julio. Mensajes de ahorro en las transmisiones del Mundial.</p></div>
  <div class="dato"><div class="m alcance"><p class="grande"><span data-v="3.3" data-d="1">3,3</span><small>millones</small></p><p class="q">de personas. Alcance mensual estimado, AM/FM y streaming</p>${puntos(33)}</div></div><p class="nec"><b>Necesidad que atendió</b>Llegar a públicos que no siguen el tema energético.</p></div>
<div class="col" style="--k:#05303f"><div class="cabz"><h3>Congreso</h3><p class="per">Septiembre. Cubrimiento del 18.º Congreso Anual de Energía.</p></div>
  <div class="dato"><div class="m visibilidad"><p class="pal">Visibilidad sectorial</p><p class="q" style="margin-top:12px">para la voz y la agenda del gremio</p></div></div><p class="nec"><b>Necesidad que atendió</b>Dar presencia a ACOLGEN en su propio sector.</p></div>
<div class="col" style="--k:#0587aa"><div class="cabz"><h3>Ahorro</h3><p class="per">Noviembre y diciembre. Refuerzo del mensaje en radio y audio digital.</p></div>
  <div class="dato"><div class="m alcance" style="flex-grow:1.25"><p class="grande"><span data-v="4.84" data-d="2">4,84</span><small>millones</small></p><p class="q">de personas. Alcance mensual estimado, radio y streaming</p>${puntos(48.4)}</div>
  <div class="m impresiones"><p class="grande"><span data-v="1.8" data-d="1">1,8</span><small>millones</small></p><p class="q">de impresiones de preroll de audio</p>${puntos(18, 1)}</div></div><p class="nec"><b>Necesidad que atendió</b>Acercar el consumo responsable a quienes deciden en casa.</p></div>`;
$('#tabs').innerHTML = Object.entries(GLOSA).map(([k, v]) => `<button role="tab" id="tab-${k}" aria-selected="false" data-k="${k}">${v[0]}</button>`).join('');
const GENERAL = 'Cada cifra viene de una medición y un periodo distintos, por eso se leen por separado. Elija una medida para ver qué significa.';
const glosa = k => { const t = $('#tablero'); k ? t.dataset.f = k : delete t.dataset.f; $$('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.k === k)); $('#glosaTxt').textContent = k ? GLOSA[k][1] : GENERAL; };
$('#tabs').onclick = e => { const k = e.target.dataset.k; if (k) glosa($('#tablero').dataset.f === k ? null : k); }; glosa(null);
$('#palabras').innerHTML = $('#palabras').textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');

/* ---------- Conteo de cifras ---------- */
const contar = el => {
  if (el._r) cancelAnimationFrame(el._r); const v = +el.dataset.v, d = +el.dataset.d; if (quieto) return;
  const t0 = performance.now(), T = 1700;
  const paso = t => { const p = lim((t - t0) / T), e = 1 - (1 - p) ** 4; el.textContent = es(p < 1 ? v * e : v, d); if (p < 1) el._r = requestAnimationFrame(paso); };
  el._r = requestAnimationFrame(paso);
};

/* ---------- Capítulos, paradas y navegación ---------- */
const caps = $$('main>section').map(s => ({ s, id: s.id, n: +s.dataset.n || 0, cap: s.dataset.cap, b: $$('.b', s), x: $$('[data-b]', s).map(e => [e, e.dataset.b.split(' ').map(Number)]), i: -1 }));
caps.forEach(c => c.n && c.s.style.setProperty('--n', c.n));
$('#lista').innerHTML = caps.map(c => `<li><a href="#${c.id}">${c.cap}</a></li>`).join('');
$('#tramos').innerHTML = caps.map(c => `<a href="#${c.id}" aria-label="${c.cap}" title="${c.cap}" style="--w:${Math.max(1, c.n * .7)}"></a>`).join('');
const enlM = $$('#lista a'), enlT = $$('#tramos a');
/* Proyecta el texto en perspectiva sobre la pantalla del auditorio */
const proyectar = () => {
  const p = $('#pantalla'), W = p.parentNode.clientWidth, H = p.parentNode.clientHeight, w = 1000, h = 400;
  const [x0, y0, x1, y1, x2, y2, x3, y3] = [.3585, .206, 1, .1315, 1, .624, .3585, .6].map((v, i) => v * (i % 2 ? H : W));
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, q = (dx1 * sy - sx * dy1) / D;
  p.style.transform = `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + q * x3) / h, (y3 - y0 + q * y3) / h, 0, q / h, 0, 0, 1, 0, x0, y0, 0, 1]})`;
};
let paradas = [], alto = innerHeight;
const medir = () => {
  alto = $('.stage').offsetHeight; paradas = [];
  $$('.capa').forEach(c => { const f = $('.foto img', c.parentNode), W = f.clientWidth, H = f.clientHeight, k = Math.max(W / 1600, H / 900); Object.assign(c.style, { width: 1600 * k + 'px', height: 900 * k + 'px', left: (W - 1600 * k) / 2 + 'px', top: (H - 900 * k) / 2 + 'px' }); });
  proyectar();
  caps.forEach(c => { const ci = $('.cinta.on', c.s); if (ci) c.s.style.setProperty('--ci', ci.offsetHeight + 22 + 'px'); });
  caps.forEach(c => {
    c.y = c.s.getBoundingClientRect().top + scrollY; c.h = c.s.offsetHeight; c.r = c.h - alto;
    if (c.id === 'proposito') paradas.push(c.y + c.r);
    else if (c.n > 1) for (let i = 0; i < c.n; i++) paradas.push(c.y + (i === 0 ? 0 : c.r * (i + (i === c.n - 1 ? 1 : .5)) / c.n));
    else { paradas.push(c.y); if (c.h > alto * 1.06) paradas.push(c.y + c.h - alto); }
  });
};
let anim = 0;
const irA = y => {
  cancelAnimationFrame(anim); const a = scrollY, d = y - a; if (quieto) return scrollTo(0, y);
  const T = lim(500 + Math.abs(d) * .35, 700, 1500), t0 = performance.now();
  const paso = t => { const p = lim((t - t0) / T), e = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; scrollTo(0, a + d * e); if (p < 1) anim = requestAnimationFrame(paso); };
  anim = requestAnimationFrame(paso);
};
for (const ev of ['wheel', 'touchstart']) addEventListener(ev, () => cancelAnimationFrame(anim), { passive: true });
const mover = k => { const y = scrollY; const t = k > 0 ? paradas.find(p => p > y + 8) : paradas.findLast(p => p < y - 8); if (t != null) irA(t); else if (k > 0) irA(document.documentElement.scrollHeight - innerHeight); };
$('#sig').onclick = () => mover(1); $('#ant').onclick = () => mover(-1);
const menu = $('#menu'), abrir = $('#abrir');
const verMenu = v => { menu.hidden = !v; abrir.setAttribute('aria-expanded', v); document.body.classList.toggle('abierto', v); if (v) (enlM.find(a => a.hasAttribute('aria-current')) || enlM[0]).focus({ preventScroll: true }); };
abrir.onclick = () => verMenu(menu.hidden);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const c = caps.find(c => '#' + c.id === a.getAttribute('href')); if (!c) return;
  e.preventDefault(); const des = !menu.hidden; verMenu(false); des ? scrollTo(0, c.y) : irA(c.y);
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!menu.hidden) { verMenu(false); abrir.focus(); } return; }
  if (!menu.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const enBoton = e.target.closest('button,summary,a');
  if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey && !enBoton)) { e.preventDefault(); mover(1); }
  else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key) || (e.key === ' ' && !enBoton)) { e.preventDefault(); mover(-1); }
  else if (e.key === 'Home') { e.preventDefault(); irA(0); } else if (e.key === 'End') { e.preventDefault(); irA(paradas.at(-1)); }
});

/* ---------- Turbina: 12 cuadros equivalen al paso de un álabe ---------- */
const tur = $('#turbina'), tx = tur.getContext('2d'), N = 12; let cuadros = [], giro = 0, metaG = 0, ultG = -1;
const cargarTurbina = () => { if (cuadros.length) return; cuadros = Array.from({ length: N }, (_, i) => { const m = new Image; m.src = `img/t${String(i).padStart(2, '0')}.jpg`; m.onload = () => ultG = -1; return m; }); };
const cubrir = (x, m, W, H, a) => { if (!m.naturalWidth) return; const k = Math.max(W / m.naturalWidth, H / m.naturalHeight), w = m.naturalWidth * k, h = m.naturalHeight * k; x.globalAlpha = a; x.drawImage(m, (W - w) / 2, (H - h) / 2, w, h); };
const pintarT = () => {
  if (Math.abs(giro - ultG) < .004) return; const W = tur.clientWidth, H = tur.clientHeight; if (!W) return;
  const q = Math.min(devicePixelRatio, 1.5); if (tur.width !== Math.round(W * q)) { tur.width = Math.round(W * q); tur.height = Math.round(H * q); }
  if (tur.height !== Math.round(H * q)) tur.height = Math.round(H * q);
  const f = ((giro % N) + N) % N, i = Math.floor(f); cubrir(tx, cuadros[i], tur.width, tur.height, 1); cubrir(tx, cuadros[(i + 1) % N], tur.width, tur.height, f - i); ultG = giro;
};

/* ---------- Agua de la portada: hilos que caen por el vertedero ---------- */
const ag = $('#agua'), ax = ag.getContext('2d'), VT = { a: [.433, .446], b: [.577, .446], c: [.595, .725], d: [.436, .72] };
const gotas = Array.from({ length: 150 }, () => ({ u: Math.random(), t: Math.random(), v: .16 + Math.random() * .14, l: .03 + Math.random() * .07 }));
const pintarA = dt => {
  const W = ag.clientWidth, H = ag.clientHeight; if (ag.width !== W || ag.height !== H) { ag.width = W; ag.height = H; }
  const k = Math.max(W / 1600, H / 900), ox = (W - 1600 * k) / 2, oy = (H - 900 * k) / 2;
  const P = (u, t) => { const e = t ** 1.5, x0 = VT.a[0] + (VT.b[0] - VT.a[0]) * u, x1 = VT.d[0] + (VT.c[0] - VT.d[0]) * u, y0 = VT.a[1] + (VT.b[1] - VT.a[1]) * u, y1 = VT.d[1] + (VT.c[1] - VT.d[1]) * u; return [ox + (x0 + (x1 - x0) * e) * 1600 * k, oy + (y0 + (y1 - y0) * e) * 900 * k]; };
  ax.clearRect(0, 0, W, H); ax.lineCap = 'round';
  for (const g of gotas) { g.t += g.v * dt; if (g.t > 1) { g.t = 0; g.u = Math.random(); } const [x, y] = P(g.u, g.t), [x2, y2] = P(g.u, Math.min(1, g.t + g.l)); ax.strokeStyle = `rgba(255,255,255,${.5 * Math.sin(Math.PI * g.t)})`; ax.lineWidth = (1 + g.l * 14) * k; ax.beginPath(); ax.moveTo(x, y); ax.lineTo(x2, y2); ax.stroke(); }
};

/* ---------- Escenas guiadas por el scroll ---------- */
const niv = $$('#nivel img'), casa0 = $$('#luces img')[1], gestos = $$('#gestos button'), via = $$('#viaje figure'), pal = $$('#palabras span');
const marcar = v => gestos.forEach(b => b.setAttribute('aria-pressed', v)), apagar = () => { casa0.style.transition = quieto ? '' : 'opacity 1.1s'; casa0.style.opacity = gestos.filter(b => b.getAttribute('aria-pressed') === 'true').length / gestos.length; };
gestos.forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); apagar(); });
let antA = -1;
const suave = (p, a, b) => { const t = lim((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const escena = {
  inicio: p => $('#heroBox').style.setProperty('--z', 1 + p * .08),
  contexto: p => { niv[1].style.opacity = suave(p, .2, .36); niv[2].style.opacity = suave(p, .46, .62); },
  proposito: p => { const q = lim(p / .62); pal.forEach((w, i) => w.classList.toggle('on', q * pal.length >= i * .92)); $('#propTxt').classList.toggle('on', p > .55); via.forEach((f, i) => f.classList.toggle('on', p > .12 + i * .17)); },
  estrategia: p => { metaG = p * N * 5; },
  ahorro: (p, i) => { if (i === antA) return; if (i < 1) marcar(false); if (i > 1) marcar(true); antA = i; apagar(); },
  sigue: p => $('#sigue .foto').style.setProperty('--z', 1.1 - p * .1)
};
let act = null;
const pintar = () => {
  const y = scrollY, m = y + alto * .5;
  let c = caps[0]; for (const k of caps) if (m >= k.y) c = k;
  caps.forEach((k, j) => {
    const cerca = y + alto * 1.6 > k.y && y < k.y + k.h + alto * .6, p = k.n > 1 ? lim((y - k.y) / k.r) : lim((y - k.y) / k.h), dentro = y + alto * .6 > k.y;
    enlT[j].style.setProperty('--p', k.r > 1 && k.n > 1 ? lim((y + alto * .5 - k.y) / (k.h)) : lim((m - k.y) / k.h));
    if (!cerca) return; if (k.id === 'estrategia') cargarTurbina();
    let i = -1;
    if (k.n && k.b.length) {
      i = dentro ? Math.min(k.n - 1, Math.floor(p * k.n)) : -1;
      if (i !== k.i) { k.b.forEach((b, q) => { b.classList.toggle('on', q === i); b.classList.toggle('fue', q < i); }); k.x.forEach(([e, l]) => e.classList.toggle('on', l.includes(i))); $$('.pasos>*', k.s).forEach(e => e.classList.toggle('act', +e.dataset.k === i)); const ci = $('.cinta.on', k.s); k.s.style.setProperty('--ci', ci ? ci.offsetHeight + 22 + 'px' : '0px'); k.i = i; if (k.b[i]) $$('.num', k.b[i]).forEach(contar); }
    }
    if (!k.n && dentro && !k.s.classList.contains('vista') && y + alto * .5 > k.y) { k.s.classList.add('vista'); $$('[data-v]', k.s).forEach(contar); }
    escena[k.id]?.(p, i);
  });
  if (c !== act) {
    act = c; $('#ahora').textContent = c.cap; enlM.forEach((a, j) => caps[j] === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  const arriba = caps.findLast(k => y + 44 >= k.y) || caps[0], abajo = m + alto * .45 >= caps.at(-1).y + caps.at(-1).h ? { s: { dataset: { tono: 'claro' } } } : caps.findLast(k => y + alto - 40 >= k.y);
  $('.btn-menu').style.color = document.body.classList.contains('abierto') ? '#fff' : arriba.s.dataset.tono ? '#05303f' : '#fff';
  document.body.classList.toggle('sobre-claro', !!arriba.s.dataset.tono);
  $('.mando').style.color = abajo.s.dataset.tono ? '#05303f' : '#fff';
  document.body.classList.toggle('al-pie', y + innerHeight > caps.at(-1).y + caps.at(-1).h + 60);
  $('#ant').disabled = y < 8; $('#sig').disabled = y > document.documentElement.scrollHeight - innerHeight - 8;
};
let prev = performance.now();
const ciclo = t => {
  const dt = Math.min(.05, (t - prev) / 1000); prev = t; const y = scrollY;
  if (act?.id === 'estrategia' || Math.abs(metaG - giro) > .02) { giro += (metaG - giro) * (quieto ? 1 : 1 - Math.exp(-dt * 7)); if (cuadros.length) pintarT(); }
  if (!quieto && y < alto) pintarA(dt);
  requestAnimationFrame(ciclo);
};
addEventListener('scroll', pintar, { passive: true });
addEventListener('resize', () => { medir(); ultG = -1; pintar(); });
document.fonts?.ready.then(() => { medir(); pintar(); });
addEventListener('load', () => { medir(); pintar(); });
medir();
const h = caps.find(c => '#' + c.id === location.hash); if (h) scrollTo(0, h.y);
pintar(); requestAnimationFrame(ciclo);
}
