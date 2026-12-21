/* Un lugar para lo que viene — lógica de la experiencia */
{
const D = window.CP_DATA;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PJ = Object.fromEntries(D.PROJECTS.map(p => [p.id, p]));
const pname = id => PJ[id] ? PJ[id].name : (id === 'portafolio' ? 'Portafolio completo' : id === 'alto-valor' ? 'Proyecto de alto valor' : id);
const pcolor = id => PJ[id] ? PJ[id].color : id === 'alto-valor' ? '#B8963E' : '#E10A17';
const imgFallback = `onerror="this.outerHTML='<div class=&quot;ph&quot;>Espacio para render del proyecto</div>'"`;

let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function shade(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a)));
  return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
}

/* ================= Isometría ================= */
const iso = (S, ox, oy) => (x, y, z) => [(x - y) * 0.866 * S + ox, (x + y) * 0.5 * S - z * S + oy];
const pt = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

function win(q, b) {
  const lit = b.wd != null;
  const st = lit ? ` class="lit" style="--w:${(b.wd + rnd() * 1.4).toFixed(2)}s"` : '';
  const c = b.wc2 && rnd() < .3 ? b.wc2 : (b.wc || '#FFD9A0');
  return `<polygon${st} points="${pt(q)}" fill="${c}"/>`;
}
function box(P, b) {
  const { x, y, w, d, h } = b;
  const f = b.floors || Math.max(1, Math.round(h / .3));
  const T = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)];
  const L = [P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)];
  const R = [P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h)];
  let s = `<polygon points="${pt(L)}" fill="${b.l}"/><polygon points="${pt(R)}" fill="${b.r}"/><polygon points="${pt(T)}" fill="${b.t}"/>`;
  if (b.lines) {
    let ln = '';
    for (let i = 1; i < f; i++) {
      const z = h * i / f, a = P(x, y + d, z), c = P(x + w, y + d, z), e = P(x + w, y, z);
      ln += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
    }
    if (ln) s += `<path d="${ln}" stroke="${b.lines}" stroke-width="${b.lw || .7}" fill="none"/>`;
  }
  if (b.win) {
    const sp = b.ws || .3, cl = Math.max(1, Math.round(w / sp)), cr = Math.max(1, Math.round(d / sp)), fh = h / f;
    let ws = '';
    for (let i = 0; i < f; i++) {
      const z0 = i * fh + fh * .3, z1 = z0 + fh * .45;
      for (let c = 0; c < cl; c++) {
        if (rnd() > b.win) continue;
        const u0 = x + (c + .25) * w / cl, u1 = x + (c + .75) * w / cl;
        ws += win([P(u0, y + d, z0), P(u1, y + d, z0), P(u1, y + d, z1), P(u0, y + d, z1)], b);
      }
      for (let c = 0; c < cr; c++) {
        if (rnd() > b.win) continue;
        const v0 = y + (c + .25) * d / cr, v1 = y + (c + .75) * d / cr;
        ws += win([P(x + w, v0, z0), P(x + w, v1, z0), P(x + w, v1, z1), P(x + w, v0, z1)], b);
      }
    }
    s += ws;
  }
  return s;
}
function groundGrid(P, n, step, col) {
  let d = '';
  for (let i = 0; i <= n; i += step) {
    const a = P(i, 0, 0), b = P(i, n, 0), c = P(0, i, 0), e = P(n, i, 0);
    d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  }
  return `<path d="${d}" stroke="${col}" stroke-width="1" fill="none"/>`;
}

/* Ciudad genérica (apertura y cierre) */
function makeCity(el, opt) {
  seed = opt.seed;
  const N = opt.n, pitch = 1.25, S = 40, maxH = 6.5, ext = N * pitch;
  const W = 2 * ext * .866 * S, oy = maxH * S + 20, H = ext * S + oy + 10;
  const P = iso(S, ext * .866 * S, oy);
  const items = [];
  const marks = opt.marks || [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (rnd() < .08) continue;
    const c = (N - 1) / 2, dist = Math.hypot(i - c, j - c);
    const w = .55 + rnd() * .45, d = .55 + rnd() * .45;
    let h = .35 + rnd() * 1.1 + Math.max(0, 3.4 - dist * .5) * (.4 + rnd() * .8);
    const mk = marks.find(m => m.i === i && m.j === j);
    if (mk) h = Math.max(h, mk.h || 3.4);
    const red = mk || rnd() < opt.redP;
    const base = red ? (mk ? '#E10A17' : '#7d0a12') : opt.base;
    const delay = .15 + (i + j) * .045 + rnd() * .3;
    items.push({ k: i + j, mk, delay, b: { x: i * pitch, y: j * pitch, w, d, h, floors: Math.max(2, Math.round(h / .28)), t: shade(base, .18), l: base, r: shade(base, -.35), win: opt.win, ws: .25, wc: red ? '#FFE3E5' : '#FFC979', wc2: '#FFF4E0', wd: delay + .9, lines: red ? 'rgba(255,255,255,.12)' : null } });
  }
  items.sort((a, b) => a.k - b.k);
  let s = groundGrid(P, ext, pitch, opt.grid);
  let labels = '';
  for (const it of items) {
    s += `<g class="bld" style="--d:${it.delay.toFixed(2)}s">${box(P, it.b)}</g>`;
    if (it.mk) {
      const tp = P(it.b.x + it.b.w / 2, it.b.y + it.b.d / 2, it.b.h);
      const ly = tp[1] - 50, tw = it.mk.label.length * 14 + 36;
      labels += `<g class="lit" style="--w:${(it.delay + 1.6).toFixed(2)}s"><line x1="${tp[0]}" y1="${tp[1]}" x2="${tp[0]}" y2="${ly + 20}" stroke="#fff" stroke-width="2"/><rect x="${tp[0] - tw / 2}" y="${ly - 20}" width="${tw}" height="40" rx="20" fill="#E10A17"/><text class="plabel" x="${tp[0]}" y="${ly + 8}" text-anchor="middle">${esc(it.mk.label)}</text></g>`;
    }
  }
  if (opt.words) opt.words.forEach((w, i) => {
    labels += `<text class="tlabel lit" style="--w:${(2.4 + i * .3).toFixed(1)}s" x="${(W * w.x).toFixed(0)}" y="${(H * w.y).toFixed(0)}" text-anchor="middle">${esc(w.t)}</text>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" preserveAspectRatio="${opt.par || 'xMidYMax slice'}" aria-hidden="true">${s}${labels}</svg>`;
}

makeCity($('#heroCity'), { seed: 21, n: 13, base: '#2a2324', redP: .07, win: .3, grid: 'rgba(225,10,23,.18)' });
makeCity($('#endCity'), {
  seed: 5, n: 13, base: '#3a2a2c', redP: .04, win: .62, grid: 'rgba(255,255,255,.08)', par: 'xMidYMax meet',
  marks: [
    { i: 3, j: 2, h: 3.6, label: 'Serraclara' }, { i: 9, j: 2, h: 3.2, label: 'Robledales Reservado' },
    { i: 6, j: 6, h: 5.2, label: 'Universo Boaterra' }, { i: 2, j: 9, h: 4, label: 'Pinar 24' }, { i: 10, j: 9, h: 3, label: 'Alsacia Arboré' }, { i: 7, j: 11, h: 4.6, label: 'CEMSA' }
  ],
  words: [{ t: 'Descubrir', x: .14, y: .22 }, { t: 'Experimentar', x: .86, y: .2 }, { t: 'Encontrarnos', x: .1, y: .5 }, { t: 'Decidir', x: .9, y: .48 }]
});

/* ================= Concepto: una razón, un lugar ================= */
const asset = u => (window.__a ? window.__a(u) : u); /* resuelve rutas en la versión de un solo archivo */
const pimg = (p, k) => (p.galleryExtra && p.galleryExtra[k]) || asset(`assets/p/${p.id}-${k}.jpg`);
{
  const M = D.MOTIVES.map(m => m[0]), n = M.length;
  /* imagen real asociada a cada motivación (mismo orden que MOTIVES) */
  const MI = D.MOTIVES.map(m => [m[1], m[2]]);
  $('#tower').innerHTML = `<div class="frame">${MI.map(([id, k], i) => `<img data-i="${i}" src="${pimg(PJ[id], k)}" alt="" ${imgFallback}>`).join('')}
    <svg class="plan" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H100V125H0Z M8 8H92 M8 8V117 M92 8V117 M8 117H92" fill="none" stroke="#fff" stroke-width=".3"/></svg>
    <div class="fcap"><b id="fcapN"></b><span id="fcapT"></span><button class="btn" id="fcapGo">Ver el proyecto <span class="arr">→</span></button></div></div>`;
  const mb = $('#motBtns');
  mb.innerHTML = M.map((m, i) => `<button data-i="${i}">${esc(m)}</button>`).join('');
  let cur = 0, auto = true;
  const set = i => {
    cur = i;
    const p = PJ[MI[i][0]];
    $$('#tower .frame img').forEach(im => im.classList.toggle('on', +im.dataset.i === i));
    $$('#motBtns button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    $('#fcapN').textContent = p.name; $('#fcapT').textContent = p.tagline;
    const sp = $('#motive'); sp.style.opacity = 0;
    setTimeout(() => { sp.textContent = M[i]; sp.style.opacity = 1; }, 160);
  };
  mb.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; auto = false; set(+b.dataset.i); });
  $('#fcapGo').onclick = e => { auto = false; openSheet(MI[cur][0], e.currentTarget); };
  set(0);
  const timer = setInterval(() => { if (!auto) return clearInterval(timer); set((cur + 1) % n); }, 3200);
}

/* ================= Data TGI: audiencias y medio correcto ================= */
const T = D.TGI, TB = Object.fromEntries(T.brands.map(b => [b.id, b]));
const blogo = (id, w) => asset(`assets/brands/${id}${w ? '-w' : ''}.png`);
const unum = u => parseFloat(String(u).replace(/\./g, '').replace(',', '.'));
const small = m => m < 50 ? '*' : '';
const BNAME = id => TB[id] ? TB[id].name : (id === 'estereo' ? 'Caracol Estéreo' : id);
const blogoHtml = (id, w, cls = '') => id === 'estereo' ? `<span class="btext ${cls}">Caracol Estéreo</span>` : `<img class="${cls}" src="${blogo(id, w)}" alt="${esc(BNAME(id))}">`;
const segName = s => s === 'VIS' ? 'Vivienda VIS' : s === 'NoVIS' ? 'Vivienda No VIS' : 'Empresarial';
function fitRows(pid, light) {
  const f = D.FIT[pid], seg = f.seg;
  return f.brands.map(([id, why, fmt], i) => { const d = TB[id] && TB[id][seg]; return `<div class="frow ${i ? 'alt' : 'lead'}">${blogoHtml(id, !light)}
    <div class="rl"><small>${i ? 'Complementa' : 'Marca líder para este proyecto'}</small><p>${esc(why)}</p><em>Formato: ${esc(fmt)}</em></div>
    ${d ? `<div class="af"><div><b>${esc(d.u)}<small> mil</small></b><span>alcance potencial</span></div><div><b class="aa">${d.a}${small(d.m)}</b><span>afinidad</span></div></div>` : `<div class="af"><div><b class="pendb">Por medir</b><span>${id === 'estereo' ? 'oferta y data por confirmar' : 'sin cruce TGI para público empresarial'}</span></div></div>`}</div>`; }).join('');
}
/* alcance potencial: personas del segmento en la audiencia de cada marca.
   Las audiencias se cruzan: el alcance conjunto es AL MENOS el de la marca más grande. */
const reachMin = (seg, ids) => ids.reduce((m, id) => unum(TB[id][seg].u) > unum(TB[m][seg].u) ? id : m, ids[0]);
{
  const segHtml = (k) => {
    const dk = true;
    const S = T.seg[k], lead = TB[S.lead][k];
    const rows = [...T.brands].sort((x, y) => y[k].a - x[k].a);
    const umax = Math.max(...T.brands.map(b => unum(b[k].u)));
    const alts = D.FIT[S.projects[0]].brands.map(b => b[0]);
    const big = reachMin(k, T.brands.map(b => b.id));
    return `<div class="seg ${k === 'VIS' ? '' : 'nv'}">
      <div class="sh"><h3>${esc(S.name)}</h3><div class="pj">${S.projects.map(p => `<span>${esc(PJ[p].name)}</span>`).join('')}</div></div>
      <div class="uni2"><b>${esc(S.u)} mil</b><span>personas interesadas en comprar ${k === 'VIS' ? 'vivienda VIS' : 'vivienda No VIS'}</span></div>
      <div class="hero2"><span class="big">${lead.a}</span><img src="${blogo(S.lead, true)}" alt="${esc(TB[S.lead].name)}">
        <p>${k === 'VIS' ? 'La afinidad más alta del segmento: 11 puntos sobre el promedio del target.' : 'Afinidad 123: 23 puntos sobre el promedio del target, con una audiencia amplia del segmento.'}</p></div>
      <div class="bhead"><span></span><span>Afinidad</span><span>Alcance potencial</span></div>
      <div class="bars">${rows.map(b => { const d = b[k], cls = b.id === S.lead ? 'lead' : (alts.includes(b.id) ? 'alt' : '');
        return `<div class="bar ${cls}"><img src="${blogo(b.id, true)}" alt="${esc(b.name)}">
          <span class="tr"><i style="width:${(d.a / 130 * 100).toFixed(1)}%"></i><em style="left:${(100 / 130 * 100).toFixed(1)}%"></em></span><span class="v">${d.a}${small(d.m)}</span>
          <span class="tr ru"><i style="width:${(unum(d.u) / umax * 100).toFixed(1)}%"></i></span><span class="v vu">${esc(d.u)}<small> mil</small></span></div>`; }).join('')}</div>
      <div class="reachbox"><small>Alcance potencial de nuestro ecosistema en este segmento</small>
        <b>Al menos ${esc(TB[big][k].u)} mil personas</b>
        <span>Solo ${esc(TB[big].name)} ya tiene ${esc(TB[big][k].u)} mil personas interesadas en ${k === 'VIS' ? 'vivienda VIS' : 'vivienda No VIS'} en su audiencia. Con las cinco marcas el alcance es mayor; el total sin duplicar se calcula con TGI al cerrar el plan.</span></div>
      <p class="refl">Afinidad: la línea marca el promedio del target (100). Alcance potencial: personas del segmento que hacen parte de la audiencia de cada marca.</p></div>`;
  };
  $('#segs').innerHTML = segHtml('VIS') + segHtml('NoVIS');
  $('#dnote').textContent = `Fuente: ${T.source}. Target total: ${T.total.u} mil personas (muestra ${T.total.m.toLocaleString('es-CO')}). Afinidad: índice frente al promedio del target (100); un valor mayor indica mayor concentración relativa del perfil en la audiencia de la marca, no intención efectiva de compra. Alcance potencial: universo proyectado (000) de personas del segmento en la audiencia de cada marca; las audiencias se cruzan, por eso no se suman. * Muestra menor a 50 casos: leer con cautela.`;

  /* alcance potencial por proyecto */
  const umaxAll = Math.max(...T.brands.map(b => Math.max(unum(b.VIS.u), unum(b.NoVIS.u))));
  $('#reach').innerHTML = D.PROJECTS.filter(p => T.seg[D.FIT[p.id].seg]).map(p => { const f = D.FIT[p.id], ids = f.brands.map(b => b[0]), top = reachMin(f.seg, ids);
    return `<div class="rrow"><div class="rp"><img src="${esc(p.render)}" alt=""><div><b>${esc(p.name)}</b><small>${segName(f.seg)}</small></div></div>
      <div class="rb">${ids.map((id, i) => { const d = TB[id][f.seg]; return `<div class="${i ? '' : 'lead'}"><img src="${blogo(id, true)}" alt="${esc(TB[id].name)}"><span class="tr"><i style="width:${(unum(d.u) / umaxAll * 100).toFixed(1)}%"></i></span><b>${esc(d.u)} mil</b></div>`; }).join('')}</div>
      <div class="rt"><small>Alcance potencial: al menos</small><b>${esc(TB[top][f.seg].u)} mil</b><span>personas del segmento</span></div></div>`; }).join('');
  $('#pvl').innerHTML = D.VALUE.map(([t, x]) => `<div><b>${esc(t)}</b><p>${esc(x)}</p></div>`).join('');
}

/* ================= Proyectos: ciudad digital (universos) ================= */
const HIGH = D.HIGH;
{
  seed = 3;
  const N = 18, S = 30;
  const W = 2 * N * .866 * S, oy = 150, H = N * S + oy + 10;
  const P = iso(S, N * .866 * S, oy);
  /* regiones [x, y, ancho, fondo] en la cuadrícula */
  const regions = {
    serraclara: [.8, .8, 4.6, 4.6], robledales: [6.4, .6, 5.6, 4.8], 'alto-valor': [13.2, .8, 3.8, 3.8],
    pinar24: [.8, 6.6, 4.6, 3.6], alsacia: [.8, 12.6, 4.4, 3],
    boaterra: [6.4, 6.4, 4.4, 4], rocca: [11.2, 6.6, 3.4, 3.8],
    oficinas: [6.6, 12.4, 3.4, 3.4], cemsa: [10.6, 12.2, 7, 5]
  };
  const AVE = [5.6, 10.8, 12.4, 1.2]; /* Calle 26 */
  const inReg = (x, y) => [...Object.values(regions), AVE].some(([rx, ry, rw, rh]) => x + 1 > rx - .3 && x < rx + rw + .3 && y + 1 > ry - .3 && y < ry + rh + .3);
  const ctx = { l: '#2b2b2e', r: '#232325', t: '#38383c', lines: 'rgba(255,255,255,.05)' };
  const items = [];
  for (let i = 0; i < N; i += 1.4) for (let j = 0; j < N; j += 1.4) {
    if (inReg(i, j) || rnd() < .3) continue;
    const w = .6 + rnd() * .5, d = .6 + rnd() * .5;
    items.push({ k: i + j + 1, html: box(P, { x: i, y: j, w, d, h: .3 + rnd() * 1.1, ...ctx }) });
  }
  const tree = (x, y, r = .22) => { const c = P(x, y, 0); return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${r * S * .9}" ry="${r * S * .5}" fill="#1c3a2a"/><circle cx="${c[0]}" cy="${c[1] - r * S * .9}" r="${r * S * .75}" fill="#4f7a3a"/><circle cx="${c[0] - 3}" cy="${c[1] - r * S * 1.05}" r="${r * S * .35}" fill="#6d9a4e"/>`; };
  const glass = c => ({ l: c, r: shade(c, -.4), t: shade(c, .45), lines: 'rgba(255,255,255,.22)', wc: '#D8F1FF', wc2: '#ffffff' });
  const build = (id, c) => {
    const base = { l: c, r: shade(c, -.38), t: shade(c, .35), lines: 'rgba(255,255,255,.16)', wc: '#FFE1AE' };
    const B = []; let deco = '';
    if (id === 'serraclara') [[1, 1], [3, 1], [1, 3], [3, 3]].forEach(([x, y]) => B.push({ x, y, w: 1.25, d: 1.25, h: 3.3, floors: 11, win: .55, ws: .28, ...base }));
    if (id === 'robledales') {
      [[6.6, .8], [7.8, .8], [9, .8], [10.2, .8], [6.6, 2], [6.6, 3.2], [6.6, 4.4]].forEach(([x, y]) => B.push({ x, y, w: .75, d: .75, h: 3.4, floors: 14, win: .5, ws: .3, ...base }));
      let k = 0;
      for (let r = 0; r < 4 && k < 23; r++) for (let q = 0; q < 6 && k < 23; q++, k++) B.push({ x: 7.8 + q * .58, y: 2.1 + r * .78, w: .36, d: .4, h: .32, floors: 1, ...base, t: '#EDE4D5', lines: null });
      deco = [[11.4, 2.6], [11.4, 4.2], [7.6, 5.2], [9.6, 5.2]].map(([x, y]) => tree(x, y)).join('');
    }
    if (id === 'alto-valor') {
      B.push({ x: 13.6, y: 1.4, w: 2.8, d: 2.6, h: .5, floors: 1, l: '#3a3020', r: '#2a2318', t: '#5a4a2c', lines: null });
      B.push({ x: 14.4, y: 2, w: 1.2, d: 1.2, h: 6.2, floors: 24, win: .35, ws: .3, l: '#B8963E', r: '#7a6224', t: '#E6C66A', lines: 'rgba(255,255,255,.18)', wc: '#FFF1C9', z0: .5 });
      deco = [[13.6, 4.2], [16.6, 4.2], [16.6, 1.2]].map(([x, y]) => tree(x, y, .2)).join('');
    }
    if (id === 'pinar24') { [[1, 6.9], [2.5, 6.9], [4, 6.9], [1, 8.6], [2.5, 8.6], [4, 8.6]].forEach(([x, y]) => B.push({ x, y, w: 1.1, d: .9, h: 3.25, floors: 13, win: .7, ws: .22, ...base })); deco = [[5.4, 7.6], [5.4, 9.4]].map(([x, y]) => tree(x, y)).join(''); }
    if (id === 'alsacia') { [[1, 12.9], [2.4, 12.9], [3.8, 12.9]].forEach(([x, y]) => B.push({ x, y, w: 1.05, d: .95, h: 3, floors: 12, win: .6, ws: .3, ...base })); B.push({ x: 1, y: 14.3, w: 1.8, d: .9, h: .6, floors: 2, ...base, t: shade(c, .2), win: .5, ws: .4 }); deco = [[3.6, 15.2], [4.6, 14.8]].map(([x, y]) => tree(x, y)).join(''); }
    if (id === 'boaterra') {
      B.push({ x: 6.5, y: 6.6, w: 4.2, d: 3.7, h: .45, floors: 1, ...base, t: shade(c, .2), lines: null, win: .8, ws: .5 });
      [[6.8, 6.9, 5.5, 22], [9.1, 6.9, 5.5, 22], [6.8, 8.9, 3.3, 13]].forEach(([x, y, h, f]) => B.push({ x, y, w: 1.3, d: 1.1, h, floors: f, win: .5, ws: .3, ...base, z0: .45 }));
    }
    if (id === 'rocca') {
      B.push({ x: 11.3, y: 6.8, w: 3.2, d: 3.4, h: .5, floors: 1, ...base, t: shade(c, .2), lines: null, win: .8, ws: .5 });
      [[11.6, 7.1], [13.1, 8.4]].forEach(([x, y]) => B.push({ x, y, w: 1.2, d: 1.2, h: 5.5, floors: 22, win: .5, ws: .3, ...base, z0: .5 }));
    }
    if (id === 'oficinas') { const g = glass(c); B.push({ x: 6.8, y: 12.6, w: 2.6, d: 2.2, h: 2.8, floors: 10, win: .85, ws: .22, ...g }); deco = [[9.8, 15.4], [6.8, 15.4]].map(([x, y]) => tree(x, y, .2)).join(''); }
    if (id === 'cemsa') {
      const g = glass(c);
      [[10.8, 12.4, 1.6, 1.4, 3.2], [12.8, 12.4, 1.6, 1.4, 4.4], [14.8, 12.4, 1.6, 1.4, 3.6], [10.8, 14.6, 1.6, 1.4, 2.8], [12.8, 14.6, 1.8, 1.6, 4.8], [15, 14.6, 1.6, 1.4, 3]].forEach(([x, y, w, d, h], i) =>
        B.push({ x, y, w, d, h, floors: Math.round(h / .3), win: .8, ws: .22, ...(i === 4 ? { ...g, l: '#E10A17', r: '#8f0610', t: '#ff5a63', wc: '#FFE1E3' } : g) }));
      deco = [[17.2, 13.2], [17.2, 16.4], [10.6, 16.8]].map(([x, y]) => tree(x, y, .2)).join('');
    }
    return { B: B.sort((a, b) => (a.x + a.y) - (b.x + b.y)), deco };
  };
  const make = (id, name, c, uni) => {
    const { B, deco } = build(id, c);
    const [rx, ry, rw, rh] = regions[id];
    const halo = [P(rx, ry, 0), P(rx + rw, ry, 0), P(rx + rw, ry + rh, 0), P(rx, ry + rh, 0)];
    let top = Infinity, cx = 0;
    const stackHtml = B.map(b => {
      const lift = b.z0 || 0, PP = lift ? (x, y, z) => P(x, y, z + lift) : P;
      const tp = PP(b.x + b.w / 2, b.y + b.d / 2, b.h);
      if (tp[1] < top) { top = tp[1]; cx = tp[0]; }
      return box(PP, b);
    }).join('');
    return { k: rx + ry + rw / 2 + rh / 2, html: `<g class="pb" tabindex="0" role="button" data-id="${id}" data-u="${uni}" data-ax="${cx.toFixed(0)}" data-ay="${(top - 14).toFixed(0)}" aria-label="Abrir ${esc(name)}">
      <polygon class="halo" points="${pt(halo)}" fill="${c}" opacity=".35"/>
      <polygon points="${pt(halo)}" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="4 5"/>
      <g class="stack">${stackHtml}${deco}</g>${id === 'alto-valor' ? `<text x="${cx}" y="${top - 18}" text-anchor="middle" class="hvq">?</text>` : ''}</g>` };
  };
  D.PROJECTS.forEach(p => items.push(make(p.id, p.name, p.color, p.universe)));
  items.push(make(HIGH.id, HIGH.name, '#B8963E', 'premium'));
  items.sort((a, b) => a.k - b.k);
  /* avenida Calle 26 */
  const [ax, ay, aw, ah] = AVE;
  const road = [P(ax, ay, 0), P(ax + aw, ay, 0), P(ax + aw, ay + ah, 0), P(ax, ay + ah, 0)];
  const m1 = P(ax, ay + ah / 2, 0), m2 = P(ax + aw, ay + ah / 2, 0), lp = P(ax + aw * .35, ay + ah + .1, 0);
  const ang = Math.atan2(m2[1] - m1[1], m2[0] - m1[0]) * 180 / Math.PI;
  const roadSvg = `<polygon points="${pt(road)}" fill="#141416" stroke="rgba(225,10,23,.45)" stroke-width="1.2"/>
    <line x1="${m1[0]}" y1="${m1[1]}" x2="${m2[0]}" y2="${m2[1]}" stroke="#E10A17" stroke-width="1.4" stroke-dasharray="10 8" opacity=".8"/>
    <text transform="translate(${lp[0]},${lp[1] + 18}) rotate(${ang.toFixed(1)})" class="avl">CALLE 26 · AV. EL DORADO</text>`;
  const zl = (x, y, t) => { const q = P(x, y, 0); return `<text x="${q[0]}" y="${q[1]}" class="zl" text-anchor="middle">${t}</text>`; };
  const labels = zl(14.2, 18.4, 'Ciudad Empresarial') + zl(16.4, 9.6, 'Universo Boaterra');
  $('#pcity').innerHTML = `<svg viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" role="group" aria-label="Ciudad con los universos de Construcciones Planificadas">${groundGrid(P, N, 1, 'rgba(239,228,213,.07)')}${roadSvg}${items.map(i => i.html).join('')}${labels}</svg>`;
  var UL = { residencial: 'Residencial', premium: 'Premium', empresarial: 'Empresarial' };
  $('#plist').innerHTML = D.PROJECTS.map(p => `<button data-id="${p.id}" data-u="${p.universe}" style="--c:${p.color}"><i></i>${esc(p.name)}</button>`).join('') + `<button data-id="${HIGH.id}" data-u="premium" style="--c:#B8963E" class="hvb"><i></i>${esc(HIGH.name)} <small>por confirmar</small></button>`;
  $('#pcity').insertAdjacentHTML('beforeend', '<div class="pv" id="pv" aria-hidden="true"></div>');
  const svg = $('#pcity svg'), pv = $('#pv');
  const hot = (id, on) => {
    $$(`.pb[data-id="${id}"], #plist button[data-id="${id}"]`).forEach(e => e.classList.toggle('hot', on));
    if (!on) { pv.classList.remove('on'); return; }
    const g = $(`.pb[data-id="${id}"]`), r = svg.getBoundingClientRect(), k = r.width / W, base = $('#pcity').getBoundingClientRect();
    if (id === HIGH.id) pv.innerHTML = `<div class="hvpv">?</div><div><b>${esc(HIGH.name)}</b><span>${esc(HIGH.note)}</span><em>Estrategia propia · Caracol Radio como eje</em></div>`;
    else { const p = PJ[id], f = D.FIT[id], lb = f.brands[0][0];
      pv.innerHTML = `<img src="${esc(p.render)}" alt=""><div><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span><em>${esc(UL[p.universe])} · ${esc(p.zone)}</em><em style="color:var(--mute);font-weight:500">${segName(f.seg)} · medio líder: ${esc(BNAME(lb))}${TB[lb] && TB[lb][f.seg] ? ` (${TB[lb][f.seg].a})` : ''}</em></div>`; }
    pv.style.setProperty('--c', id === HIGH.id ? '#B8963E' : PJ[id].color);
    pv.style.left = (r.left - base.left + g.dataset.ax * k) + 'px';
    pv.style.top = (r.top - base.top + g.dataset.ay * k) + 'px';
    pv.classList.add('on');
  };
  const open = (id, from) => id === HIGH.id ? openHigh(from) : openSheet(id, from);
  $('#ufilter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const u = b.dataset.u;
    $$('#ufilter button').forEach(x => x.classList.toggle('on', x === b));
    $$('.pb, #plist button').forEach(x => x.classList.toggle('dim', u !== 'all' && x.dataset.u !== u));
  });
  $('#uni').innerHTML = D.PROJECTS.map((p, i) => `<article class="u" style="--c:${p.color}"><img src="${esc(p.render)}" alt="${esc(p.name)}" loading="lazy" ${imgFallback}>
    <div class="ut"><small>${String(i + 1).padStart(2, '0')} · ${esc(p.name)} · ${esc(UL[p.universe])}</small><h3>${esc(p.read.terr)}</h3><p>${esc(p.read.terrLine)}</p>
    <div class="uread"><span><small>Público</small>${esc(p.read.pub)}</span><span><small>Motivación</small>${esc(p.read.motive)}</span></div>
    <button class="btn" data-open="${p.id}">Ver nuestra lectura <span class="arr">→</span></button></div></article>`).join('') +
    `<article class="u uhv" style="--c:#B8963E"><div class="hvbig">?</div><div class="ut"><small>09 · Proyecto de alto valor · por confirmar</small><h3>Una narrativa propia</h3><p>${esc(HIGH.lead)}</p><button class="btn" data-high="1">Ver la estrategia <span class="arr">→</span></button></div></article>`;
  $('#uni').addEventListener('click', e => { const h = e.target.closest('[data-high]'); if (h) return openHigh(h); const b = e.target.closest('[data-open]'); if (b) openSheet(b.dataset.open, b); });
  const uniStep = d => { const u = $('#uni'); u.scrollBy({ left: d * (u.querySelector('.u').offsetWidth + 16), behavior: 'smooth' }); };
  $('#uniPrev').onclick = () => uniStep(-1); $('#uniNext').onclick = () => uniStep(1);
  $$('#plist button').forEach(b => {
    b.addEventListener('mouseenter', () => hot(b.dataset.id, true));
    b.addEventListener('mouseleave', () => hot(b.dataset.id, false));
    b.addEventListener('click', () => open(b.dataset.id, b));
  });
  $$('.pb').forEach(g => {
    g.addEventListener('mouseenter', () => hot(g.dataset.id, true));
    g.addEventListener('mouseleave', () => hot(g.dataset.id, false));
    g.addEventListener('click', () => open(g.dataset.id, g));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(g.dataset.id, g); } });
    g.addEventListener('focus', () => hot(g.dataset.id, true));
    g.addEventListener('blur', () => hot(g.dataset.id, false));
  });
}

/* Ficha del proyecto de alto valor (por confirmar) */
function openHigh(from) {
  if (from) sheetFrom = from;
  sheetId = null;
  sheet.style.setProperty('--c', '#B8963E');
  sheet.innerHTML = `<button class="ic x" id="sx" aria-label="Cerrar (Esc)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="media hvmedia"><div class="hvbig">?</div><p>Espacio reservado para los renders del proyecto</p></div>
    <div class="info"><div><small style="color:var(--mute)">Universo premium · ${esc(HIGH.note)}</small><h2>${esc(HIGH.name)}</h2></div>
      <p class="diff">${esc(HIGH.lead)}</p>
      <dl>${HIGH.rows.map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
      <div class="cmp"><div><small>Campaña para primeros compradores</small><ul><li>Frecuencia y alcance</li><li>Emisoras musicales</li><li>Precio y facilidades</li><li>Registro masivo</li></ul></div><div class="on"><small>Estrategia para alto valor</small><ul><li>Contenido editorial</li><li>Caracol Radio y voces de autoridad</li><li>Arquitectura, ubicación y exclusividad</li><li>Invitación privada y citas calificadas</li></ul></div></div>
      <p class="src">Por validar con la ejecutiva: nombre comercial, diferencial y material del proyecto.</p></div>`;
  sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  $('#sx').onclick = closeSheet; $('#sx').focus();
}

/* Ficha individual */
const sheet = $('#sheet');
let sheetFrom = null, sheetId = null;
const pinSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const nf = v => Number(v).toLocaleString('es-CO', { maximumFractionDigits: 2 });
const TABS = [['estrategia', 'Nuestra lectura'], ['marcas', 'Medios afines'], ['proyecto', 'Ficha'], ['tipologias', 'Tipologías']];
let sh = { img: 0, tab: 'estrategia', plan: null };
function openSheet(id, from) {
  const p = PJ[id]; if (!p) return;
  if (sheetId !== id || !sheet.classList.contains('open')) sh = { img: 0, tab: 'estrategia', plan: null };
  sheetId = id; if (from) sheetFrom = from;
  const i = D.PROJECTS.indexOf(p);
  sheet.style.setProperty('--c', p.color);
  sheet.innerHTML = `
    <button class="ic x" id="sx" aria-label="Cerrar (Esc)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="media"><div class="mview" id="mview"></div>
      <div class="thumbs">${p.gallery.map(([k, c], j) => `<button data-j="${j}" aria-label="${esc(c)}"><img src="${pimg(p, k)}" alt="" loading="lazy"></button>`).join('')}</div></div>
    <div class="info">
      <div class="ihead">${p.logo ? `<img class="logo" src="${esc(p.logo)}" alt="${esc(p.name)}">` : `<span class="logot" style="background:${p.color}">${esc(p.name.split(' ')[0])}</span>`}<div><small>${esc(p.kind)} · ${esc(p.stage)}</small><h2>${esc(p.name)}</h2><p class="tagl">“${esc(p.tagline)}”</p></div></div>
      <div class="stabs" role="tablist">${TABS.map(([k, l]) => `<button role="tab" data-tab="${k}">${l}</button>`).join('')}</div>
      <div class="spane" id="spane"></div>
      <div class="row"><button class="btn ink" id="sTour">Verlo en el showroom <span class="arr">→</span></button>
        <div class="navp"><button class="ic" id="sPrev" aria-label="Proyecto anterior">←</button><button class="ic" id="sNext" aria-label="Proyecto siguiente">→</button></div></div>
      <p class="src">Fuente: construccionesplanificadas.com y pieza Vive Expo. Renders ilustrativos del cliente; sin precios ni disponibilidad.</p>
    </div>`;
  renderMedia(); renderPane();
  sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#sx').onclick = closeSheet;
  const NP = D.PROJECTS.length;
  $('#sPrev').onclick = () => openSheet(D.PROJECTS[(i + NP - 1) % NP].id);
  $('#sNext').onclick = () => openSheet(D.PROJECTS[(i + 1) % NP].id);
  $('#sTour').onclick = () => { closeSheet(); showDemo('demo-tour'); tourSet(id, 0); go('showroom'); };
  $('#sx').focus();
}
function renderMedia() {
  const p = PJ[sheetId], G = p.gallery;
  if (sh.plan != null) {
    const t = p.types[sh.plan];
    $('#mview').innerHTML = `<div class="planv"><img src="${esc(t.plan)}" alt="Planta ${esc(t.n)}"></div><span class="cap">Planta ${esc(t.n)} · ${nf(t.a)} m² · ilustrativa</span>
      <button class="ic mback" id="mBack" aria-label="Volver a la galería">↺</button>`;
  } else {
    const [k, c] = G[sh.img];
    $('#mview').innerHTML = `<img class="r" src="${pimg(p, k)}" alt="${esc(c)}" ${imgFallback}><span class="cap">${esc(c)} · ${sh.img + 1}/${G.length}</span>
      <button class="ic mprev" id="mPrev" aria-label="Imagen anterior">←</button><button class="ic mnext" id="mNext" aria-label="Imagen siguiente">→</button>`;
  }
  $$('#sheet .thumbs button').forEach(b => b.classList.toggle('on', sh.plan == null && +b.dataset.j === sh.img));
  const on = $('#sheet .thumbs button.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
const sheetImg = d => { const n = PJ[sheetId].gallery.length; sh.plan = null; sh.img = (sh.img + d + n) % n; renderMedia(); };
function renderPane() {
  const p = PJ[sheetId];
  $$('#sheet .stabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === sh.tab));
  let h = '';
  if (sh.tab === 'proyecto') h = `<p class="loc">${pinSvg}<span>${esc(p.location)}</span></p>
    <div class="figs">${p.figures.map(f => `<div><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div>
    <p class="diff">${esc(p.different)}</p>
    <dl>${p.facts.map(f => `<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join('')}</dl>
    <div class="links">${p.links.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}</div>`;
  if (sh.tab === 'estrategia') {
    const r = p.read;
    const rows = [['Universo y atributos diferenciales', `<b>${esc(UL[p.universe])}.</b> ${esc(r.attr)}`], ['Público con el que podría conectar', esc(r.pub)], ['Motivación que podemos trabajar', esc(r.motive)], ['Territorio narrativo que proponemos', `<b class="tnar">${esc(r.terr)}</b>${esc(r.terrLine)}`], ['Oportunidad que vemos desde Prisa Media', esc(r.opp)]];
    h = `${p.check ? `<p class="chk">${esc(p.check)}</p>` : ''}<ol class="read">${rows.map(([k, v], j) => `<li><span>${j + 1}</span><div><small>${k}</small><p>${v}</p></div></li>`).join('')}</ol>
      <p class="note">Lectura estratégica para construir juntos: públicos y medios por validar con la información comercial.</p>`;
  }
  if (sh.tab === 'marcas') { const f = D.FIT[p.id], S = T.seg[f.seg] || { name: 'Público empresarial', u: '' }; h = `<p class="diff">${S.u ? `${esc(S.name)}: ${esc(S.u)} mil personas interesadas en Bogotá-Cundinamarca. Estas son las marcas de Prisa Media con las que más conecta.` : 'Para proyectos empresariales y públicos de alto nivel, Caracol Radio es más pertinente que las emisoras musicales.'}</p><div class="mrows sheetfit">${fitRows(p.id, true)}</div><p class="src">${esc(T.source)}. Afinidad 100 = promedio del target; no equivale a alcance. * Muestra menor a 50 casos.</p>`; }
  if (sh.tab === 'tipologias') {
    if (!p.types.length) h = `<p class="diff">${esc(p.facts[0][1])}</p><p class="note">${esc(p.typesNote)}</p>`;
    else {
      const mx = Math.max(...p.types.map(t => t.a));
      h = `<p style="color:var(--mute);font-size:15px">Área construida de cada tipología. ${p.types.some(t => t.plan) ? 'Seleccione una para ver su planta.' : ''}</p>
      <div class="types">${p.types.map((t, j) => `<button data-type="${j}" class="${sh.plan === j ? 'on' : ''}"><span class="tn">${esc(t.n)}</span><span class="tb"><i style="width:${(t.a / mx * 100).toFixed(1)}%"></i></span><span class="ta">${nf(t.a)} m²</span><small>${esc(t.r)} · ${nf(t.p)} m² privados${t.plan ? '' : ' · planta por cargar'}</small></button>`).join('')}</div>`;
    }
  }
  if (sh.tab === 'zonas') h = `<p style="color:var(--mute);font-size:15px">${p.amenities.length} zonas comunes. Las marcadas con imagen abren su render.</p>
    <div class="amen">${p.amenities.map(([n, k]) => k ? `<button data-amen="${k}">${esc(n)} <span aria-hidden="true">◉</span></button>` : `<span>${esc(n)}</span>`).join('')}</div>`;
  if (sh.tab === 'entorno') h = `<p class="loc">${pinSvg}<span>${esc(p.location)}</span></p>
    <h5 class="sh5">Alrededor del proyecto</h5><div class="amen">${p.near.map(n => `<span>${esc(n)}</span>`).join('')}</div>
    ${p.sustainStats ? `<h5 class="sh5">Sostenibilidad declarada en la ficha</h5><div class="sbars">${p.sustainStats.map(([v, l]) => `<div><b>${v}%</b><span class="tb"><i style="width:${v}%"></i></span><small>${esc(l)}</small></div>`).join('')}</div>` : ''}
    <h5 class="sh5">Sostenibilidad</h5><ul class="sl">${p.sustain.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (sh.tab === 'idea') h = `<p class="diff">Un lugar para lo que viene: ${esc(p.motive.charAt(0).toLowerCase() + p.motive.slice(1))}</p>
    <div class="story"><small>Oportunidad narrativa · idea propuesta</small><h4>${esc(p.story.title)}</h4><p style="opacity:.8">${esc(p.story.text)}</p></div>
    <p style="color:var(--mute);font-size:15px">Material disponible para producir: ${p.gallery.length} renders, ${p.types.filter(t => t.plan).length} plantas, video y enlaces oficiales del proyecto.</p>`;
  $('#spane').innerHTML = h;
}
sheet.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t || !sheetId) return;
  const p = PJ[sheetId];
  if (t.dataset.j) { sh.plan = null; sh.img = +t.dataset.j; renderMedia(); }
  else if (t.dataset.tab) { sh.tab = t.dataset.tab; renderPane(); }
  else if (t.dataset.type) { const j = +t.dataset.type; if (p.types[j].plan) { sh.plan = j; renderMedia(); renderPane(); } }
  else if (t.dataset.amen) { const j = p.gallery.findIndex(g => g[0] === t.dataset.amen); if (j >= 0) { sh.plan = null; sh.img = j; renderMedia(); } }
  else if (t.id === 'mPrev') sheetImg(-1);
  else if (t.id === 'mNext') sheetImg(1);
  else if (t.id === 'mBack') { sh.plan = null; renderMedia(); renderPane(); }
});
function closeSheet() {
  sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (sheetFrom) sheetFrom.focus({ preventScroll: true });
}

/* ================= Capítulo 1: lo que construimos juntos ================= */
{
  const R = D.RECAP;
  $('#rescope').innerHTML = R.scope.map(x => `<div class="rsc"><b>${esc(x.value)}</b><span>${esc(x.label)}</span><small>Fuente: ${esc(x.source)}</small></div>`).join('') +
    `<div class="rsc st"><div class="stl">${R.stations.map(id => `<img src="${blogo(id, true)}" alt="${esc(BNAME(id))}">`).join('')}</div><span>Emisoras que participaron</span><small>${esc(R.stationsNote)}</small></div>`;
  $('#reformats').innerHTML = '<small>Lo que hicimos</small>' + R.formats.map(f => `<span>${esc(f)}</span>`).join('');
  $('#fams').innerHTML = R.families.map((f, i) => `<div class="fam"><small>${String(i + 1).padStart(2, '0')}</small><h4>${esc(f.name)}</h4>
    ${f.items.length ? f.items.map(x => `<div class="fv"><b>${esc(x.value)}</b><span>${esc(x.label)}</span><em>${esc(x.period)} · Fuente: ${esc(x.source)}</em></div>`).join('') : `<div class="fv nov"><b>—</b><span>${esc(f.hint)}</span><em>Dato por cargar con su fuente</em></div>`}</div>`).join('');
  $('#retl').innerHTML = R.hitos.map((x, i) => `<article class="hito ${x.vertical ? 'v' : ''}">
      <button class="hm" data-h="${i}" aria-label="Ver ${esc(x.title)}">${x.media === 'video' ? `<img src="${asset(x.poster)}" alt=""><span class="play">▶</span>` : `<img src="${asset(x.src)}" alt="">`}</button>
      <div class="ht"><div class="hb">${x.brand ? blogoHtml(x.brand, true) : ''}<span>${esc(x.type)}</span></div><b>${esc(x.title)}</b><p>${esc(x.text)}</p><small>${esc(x.date)}</small></div></article>`).join('');
  const lb = document.createElement('div'); lb.className = 'lb'; lb.id = 'lb'; lb.setAttribute('aria-hidden', 'true'); document.body.appendChild(lb);
  const openLb = i => {
    const x = R.hitos[i];
    lb.innerHTML = `<button class="ic lbx" aria-label="Cerrar">✕</button><div class="lbc">${x.media === 'video' ? `<video src="${asset(x.src)}" poster="${asset(x.poster)}" controls autoplay playsinline></video>` : `<img src="${asset(x.src)}" alt="${esc(x.title)}">`}
      ${(x.extra || []).map(e => `<img src="${asset(e)}" alt="">`).join('')}</div><p><b>${esc(x.title)}</b> · ${esc(x.date)}</p>`;
    lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); lb.querySelector('.lbx').focus();
  };
  window.closeLb = () => { lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); lb.innerHTML = ''; };
  $('#retl').addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (b) openLb(+b.dataset.h); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lbx')) closeLb(); });
}

/* ================= Acto 2: no todos buscan lo mismo ================= */
{
  const V = [['Quiero mi propio espacio.', 'Alguien que quiere independizarse', 'pinar24', 'habitacion'], ['Queremos nuestra primera casa.', 'Una pareja que va a comprar vivienda', 'alsacia', 'verde'], ['Busco una buena oportunidad.', 'Un inversionista que evalúa', 'rocca', 'aerea26'], ['Quiero algo a la altura de lo que he construido.', 'Quien busca una propiedad premium', 'robledales', 'r3'], ['Mi empresa necesita crecer.', 'Un empresario que busca instalaciones', 'oficinas', 'juntas'], ['Tenemos que decidir nuestra próxima sede.', 'Un gerente en una decisión corporativa', 'cemsa', 't6interior']];
  $('#voices').innerHTML = V.map(([q, w, id, k], i) => `<figure class="vc" style="--i:${i}"><img src="${pimg(PJ[id], k)}" alt="" loading="lazy"><figcaption><q>${esc(q)}</q><span>${esc(w)}</span></figcaption></figure>`).join('');
  let vi = 0; const vs = () => $$('#voices .vc').forEach((f, i) => f.classList.toggle('on', i === vi));
  vs(); setInterval(() => { vi = (vi + 1) % V.length; vs(); }, 2600);
  $('#voices').addEventListener('mouseover', e => { const f = e.target.closest('.vc'); if (f) { vi = +f.style.getPropertyValue('--i'); vs(); } });
}
makeCity($('#premCity'), { seed: 9, n: 13, base: '#262022', redP: .1, win: .45, grid: 'rgba(255,255,255,.06)' });

/* ================= Acto 4: mapa de públicos sobre la ciudad ================= */
{
  const P = D.PUBLICS;
  const pname2 = id => id === 'alto-valor' ? 'Proyecto de alto valor' : (PJ[id] ? PJ[id].name : id);
  $('#pubs').innerHTML = P.map((u, i) => `<button data-i="${i}"><img src="${pimg(PJ[u.img[0]], u.img[1])}" alt=""><span>${esc(u.name)}</span></button>`).join('');
  let cur = -1;
  const set = i => {
    cur = cur === i ? -1 : i;
    $$('#pubs button').forEach(b => b.classList.toggle('on', +b.dataset.i === cur));
    $$('#ufilter button').forEach(x => x.classList.toggle('on', x.dataset.u === 'all' && cur < 0));
    if (cur < 0) { $$('.pb, #plist button').forEach(x => x.classList.remove('dim')); $('#publine').innerHTML = '<p class="ph">Seleccione un público para ver en la ciudad los proyectos con los que podría conectar.</p>'; return; }
    const u = P[cur];
    $$('.pb, #plist button').forEach(x => x.classList.toggle('dim', !u.projects.includes(x.dataset.id)));
    $('#publine').innerHTML = `<div><small>Qué busca</small><p class="big">${esc(u.need)}</p></div>
      <div><small>Qué valora</small><div class="amen">${u.values.map(v => `<span>${esc(v)}</span>`).join('')}</div></div>
      <div><small>Proyectos con posible afinidad · por validar</small><div class="pjl">${u.projects.map(p => `<button data-pj="${p}">${esc(pname2(p))} →</button>`).join('')}</div></div>`;
  };
  $('#pubs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  $('#publine').addEventListener('click', e => { const b = e.target.closest('[data-pj]'); if (b) { const id = b.dataset.pj; id === 'alto-valor' ? openHigh(b) : openSheet(id, b); } });
  $('#ufilter').addEventListener('click', () => { cur = -1; $$('#pubs button').forEach(b => b.classList.remove('on')); });
  set(-1); cur = -1;
}

/* ================= Criterio de medios: público → motivación → proyecto → medio → formato ================= */
{
  const P = D.PUBLICS;
  const pname2 = id => id === 'alto-valor' ? 'Proyecto de alto valor' : (PJ[id] ? PJ[id].name : id);
  const aff = (id, u) => { const seg = u.projects.map(p => D.FIT[p] && D.FIT[p].seg).find(x => x === 'VIS' || x === 'NoVIS'); const d = TB[id] && seg && TB[id][seg]; return d ? `<em>Afinidad ${seg === 'VIS' ? 'VIS' : 'No VIS'} ${d.a}${small(d.m)}</em>` : `<em>Criterio editorial</em>`; };
  $('#conv').innerHTML = `<div class="cvp" id="cvp">${P.map((u, i) => `<button data-i="${i}">${esc(u.name)}</button>`).join('')}</div><div class="cvf" id="cvf"></div>`;
  const set = i => { const u = P[i];
    $$('#cvp button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    $('#cvf').innerHTML = [['Público', `<b>${esc(u.name)}</b>`], ['Motivación', esc(u.need)], ['Proyecto o universo', u.projects.map(p => `<span class="cpj" style="--c:${pcolor(p)}">${esc(pname2(p))}</span>`).join('')], ['Medio con afinidad potencial', u.media.map(m => `<span class="cmd">${blogoHtml(m, true)}${aff(m, u)}</span>`).join('')], ['Formato recomendado', esc(u.formats)]]
      .map(([k, v], j) => `<div class="cvs" style="--j:${j}"><small>${j + 1} · ${k}</small><div>${v}</div></div>`).join('<i class="cva">→</i>');
  };
  $('#cvp').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  set(0);
}

/* ================= Capítulo 4: criterios y matriz editable de medios ================= */
{
  $('#crit').innerHTML = D.CRITERIA.map(([t, x]) => `<div><b>${esc(t)}</b><span>${esc(x)}</span></div>`).join('');
  const COLS = ['caracol', 'besame', 'tropicana', 'los40', 'radioacktiva'];
  const ROWS = [...D.PROJECTS.map(p => [p.id, p.name, p.universe]), ['alto-valor', 'Proyecto de alto valor', 'premium']];
  const base = () => { const m = {}; ROWS.forEach(([id]) => { m[id] = {}; const f = D.FIT[id]; COLS.forEach(c => { m[id][c] = 0; });
    if (f) f.brands.forEach(([b], i) => { m[id][b] = i ? 1 : 2; });
    else { m[id].caracol = 2; m[id].besame = 3; } }); return m; };
  const KEY = 'cpx-matriz-v2';
  let M = base();
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.pinar24) M = s; } catch (e) {}
  const LBL = ['—', 'Complementa', 'Líder', 'Por confirmar'];
  const render = () => {
    $('#mxt').innerHTML = `<thead><tr><th>Proyecto</th>${COLS.map(c => `<th>${blogoHtml(c, true)}</th>`).join('')}</tr></thead><tbody>${ROWS.map(([id, n, u]) => `<tr><td><b>${esc(n)}</b><small>${esc(u)}</small></td>${COLS.map(c => `<td><button class="mc c${M[id][c]}" data-r="${id}" data-c="${c}" aria-label="${esc(n)} · ${esc(BNAME(c))}: ${LBL[M[id][c]]}">${LBL[M[id][c]]}</button></td>`).join('')}</tr>`).join('')}</tbody>`;
  };
  $('#mxt').addEventListener('click', e => { const b = e.target.closest('.mc'); if (!b) return; const r = b.dataset.r, c = b.dataset.c; M[r][c] = (M[r][c] + 1) % 4; try { localStorage.setItem(KEY, JSON.stringify(M)); } catch (x) {} render(); });
  $('#mxReset').onclick = () => { M = base(); try { localStorage.removeItem(KEY); } catch (x) {} render(); };
  render();
}

/* ================= Capítulo 5: así lo vamos a hacer ================= */
{
  const av = $('#avenue');
  av.insertAdjacentHTML('beforeend', D.TERRITORIES.map((t, i) => `<button data-i="${i}" data-go="${t.id}"><b><small>Línea ${i + 1}</small> ${esc(t.name)}</b><span>${esc(t.verb)}</span></button>`).join(''));
  av.addEventListener('mouseover', e => { const b = e.target.closest('button'); if (!b) return; $$('#avenue button').forEach(x => x.classList.toggle('on', x === b)); $('#runner').style.width = `calc(${b.dataset.i * 25}% + 8px)`; });
  /* talentos */
  const TT = D.TALENTS;
  $('#ttabs').innerHTML = TT.map((t, i) => `<button role="tab" data-i="${i}">${['caracol', 'tropicana', 'los40', 'radioacktiva', 'besame'].includes(t.id) ? `<img src="${blogo(t.id, true)}" alt="${esc(t.name)}">` : `<span>${esc(t.name)}</span>`}</button>`).join('');
  const setT = i => {
    const t = TT[i];
    $$('#ttabs button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    $('#tpanel').innerHTML = `<div class="th">${t.header ? `<img src="${asset(t.header)}" alt="${esc(t.name)}">` : ''}<div><h3>${esc(t.name)}</h3><p>${esc(t.note)}</p></div></div>
      <div class="tgrid">${t.people.map(x => `<article class="tc">${x.img ? `<img src="${asset(x.img)}" alt="${esc(x.n)}">` : `<div class="tph">Foto por cargar</div>`}
        <div><b>${esc(x.n)}</b><small>${esc(x.p)}</small><p><em>Idea para CP</em>${esc(x.idea)}</p></div></article>`).join('')}</div>`;
  };
  $('#ttabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setT(+b.dataset.i); });
  setT(0);
  /* ideas de contenido */
  $('#ideas').innerHTML = D.IDEAS.map(x => { const p = PJ[x.project];
    return `<article class="icard"><div class="iv" style="background-image:url(${pimg(PJ[x.bg[0]], x.bg[1])})"><img class="it" src="${asset(x.talent)}" alt=""><span class="ilive">${esc(x.who)}</span>
      <div class="icap"><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></div><span class="ipj">${esc(p.name)}</span></div>
      <div class="ib"><p><small>Rol del talento</small>${esc(x.role)}</p><p><small>Plataforma</small>${esc(x.platform)}</p>${x.demo ? `<button class="btn" data-demo-go="${x.demo}" style="color:#fff">Jugar la demo →</button>` : ''}</div></article>`; }).join('');
  $('#ideas').addEventListener('click', e => { const b = e.target.closest('[data-demo-go]'); if (b) { showDemo(b.dataset.demoGo); go('showroom'); } });
  /* experiencias */
  const pn = id => id === 'alto-valor' ? 'Proyecto de alto valor' : PJ[id].name;
  const vis = x => x.kind === 'intimo'
    ? `<div class="ei mont intimo"><img src="${asset(x.img)}" alt=""><div class="glow"></div>
        <svg class="mstage" viewBox="0 0 400 260" aria-hidden="true"><ellipse cx="200" cy="238" rx="150" ry="16" fill="rgba(255,210,150,.18)"/><g fill="#141313"><circle cx="200" cy="112" r="15"/><path d="M178 130q22-10 44 0l8 72h-60z"/><rect x="226" y="96" width="3" height="110"/><circle cx="227.5" cy="94" r="5"/>${[60, 110, 160, 240, 290, 340].map((x, j) => `<circle cx="${x}" cy="${222 - (j % 2) * 4}" r="${12 - (j % 3)}"/><path d="M${x - 18} ${262}q18-34 36 0z"/>`).join('')}</g></svg>
        <div class="mtag"><img src="${blogo('besame', true)}" alt="Bésame"><span>Íntimo en sala de ventas · artista por confirmar</span></div><span class="eref">${esc(x.ref)}</span></div>`
    : x.kind === 'foro'
    ? `<div class="ei mont foro"><img src="${asset(x.img)}" alt=""><div class="fshade"></div>
        <svg class="mstage" viewBox="0 0 400 260" aria-hidden="true"><g fill="rgba(10,14,22,.92)">${[130, 200, 270].map(x => `<circle cx="${x}" cy="150" r="12"/><path d="M${x - 18} 196q18-40 36 0z"/><rect x="${x - 22}" y="196" width="44" height="6" rx="2"/>`).join('')}</g><rect x="96" y="204" width="208" height="3" fill="#C9A45C"/></svg>
        <div class="lower"><img src="${blogo('caracol', true)}" alt="Caracol Radio"><div><b>Foro Ciudad Empresarial</b><span>El futuro de las sedes corporativas · propuesta</span></div></div><span class="eref">${esc(x.ref)}</span></div>`
    : `<div class="ei"><img src="${asset(x.img)}" alt=""><span>${esc(x.ref)}</span></div>`;
  $('#exps').innerHTML = D.EXPERIENCES.map(x => `<article class="exp ${x.kind ? 'feat ' + x.kind : ''}">${vis(x)}
    <div class="eb"><h3>${esc(x.title)}</h3>
    <dl><dt>Qué sucede</dt><dd>${esc(x.what)}</dd><dt>Para quién</dt><dd>${esc(x.who)}</dd><dt>Proyectos afines</dt><dd>${x.projects.map(pn).map(esc).join(' · ')}</dd><dt>Cómo participa Prisa Media</dt><dd>${esc(x.brands)}</dd><dt>Qué buscamos</dt><dd>${esc(x.goal)}</dd></dl></div></article>`).join('');
}

/* ================= Showroom ================= */
function showDemo(id) {
  $$('#demoTabs button').forEach(b => b.classList.toggle('on', b.dataset.demo === id));
  $$('.demo').forEach(d => d.classList.toggle('on', d.id === id));
}
$('#demoTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) showDemo(b.dataset.demo); });

/* E1 Recorrido */
let tour = { id: 'serraclara', h: 0, s: 0 };
function tourSet(id, h, s) {
  const p = PJ[id], hs = p.hotspots, main = p.gallery.findIndex(g => g[0] === p.tourImg);
  if (s == null) s = main;
  tour = { id, h, s };
  const [k, cap] = p.gallery[s], isMain = s === main, cur = hs[h];
  $$('#tourSel button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
  $('#stage').innerHTML = `<img src="${pimg(p, k)}" alt="${esc(cap)}" ${imgFallback}>
    <span class="tl">${pinSvg}${esc(p.zone)} · ${esc(p.name)}</span>
    ${isMain ? hs.map((x, i) => `<button class="hs${i === h ? ' on' : ''}" data-h="${i}" style="left:${x.x}%;top:${x.y}%" aria-label="${esc(x.t)}"><span>${esc(x.t)}</span></button>`).join('') : ''}
    <div class="scenes">${p.gallery.map(([gk, gc], j) => `<button data-s="${j}" class="${j === s ? 'on' : ''}" aria-label="${esc(gc)}"><img src="${pimg(p, gk)}" alt="" loading="lazy"></button>`).join('')}</div>`;
  $('#tourPanel').innerHTML = (isMain
    ? `<span class="count">Vista general · atributo ${h + 1} de ${hs.length}</span><h4>${esc(cur.t)}</h4><p style="opacity:.75">${esc(cur.d)}</p>
       <div class="pnav"><button class="ic" id="tPrev" aria-label="Atributo anterior">←</button><button class="ic" id="tNext" aria-label="Atributo siguiente">→</button></div>`
    : `<span class="count">Escena ${s + 1} de ${p.gallery.length}</span><h4>${esc(cap)}</h4><p style="opacity:.75">En la versión final, cada escena conecta con el recorrido 360°, el plano y el registro de interesados.</p>
       <div class="pnav"><button class="ic" id="sPrevS" aria-label="Escena anterior">←</button><button class="ic" id="sNextS" aria-label="Escena siguiente">→</button><button class="btn" id="sMain" style="color:var(--warm)">Vista general</button></div>`) +
    `<form id="tForm"><label for="tName" style="font-size:13px;opacity:.7">Solicitar información (demostración)</label>
      <input id="tName" placeholder="Nombre" autocomplete="off"><input id="tPhone" placeholder="Celular" inputmode="tel" autocomplete="off">
      <button class="btn solid" type="submit">Quiero conocer ${esc(p.name)}</button><p class="ok" id="tOk" aria-live="polite"></p></form>`;
  const n = p.gallery.length;
  if (isMain) { $('#tPrev').onclick = () => tourSet(id, (h + hs.length - 1) % hs.length, s); $('#tNext').onclick = () => tourSet(id, (h + 1) % hs.length, s); }
  else { $('#sPrevS').onclick = () => tourSet(id, 0, (s + n - 1) % n); $('#sNextS').onclick = () => tourSet(id, 0, (s + 1) % n); $('#sMain').onclick = () => tourSet(id, 0); }
  $('#tForm').onsubmit = e => { e.preventDefault(); $('#tOk').textContent = 'Solicitud de demostración registrada. En la versión final llegaría al CRM del equipo comercial.'; };
}
$('#tourSel').innerHTML = D.PROJECTS.map(p => `<button data-id="${p.id}">${esc(p.name)}</button>`).join('');
$('#tourSel').addEventListener('click', e => { const b = e.target.closest('button'); if (b) tourSet(b.dataset.id, 0); });
$('#stage').addEventListener('click', e => { const b = e.target.closest('.hs'); if (b) return tourSet(tour.id, +b.dataset.h, tour.s); const c = e.target.closest('[data-s]'); if (c) tourSet(tour.id, 0, +c.dataset.s); });
tourSet('serraclara', 0);

/* E2 Mapa */
{
  const city = 'M30 8 L62 4 L78 10 L80 30 L72 52 L66 78 L52 94 L30 92 L22 74 L14 56 L16 30 Z';
  $('#map').innerHTML = `<svg viewBox="0 0 100 100" aria-label="Esquema de ubicaciones, no a escala">
    <defs><pattern id="mg" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" fill="none" stroke="rgba(255,255,255,.05)" stroke-width=".3"/></pattern></defs>
    <rect width="100" height="100" fill="url(#mg)"/>
    <path d="${city}" fill="rgba(239,228,213,.05)" stroke="rgba(239,228,213,.25)" stroke-width=".4" stroke-dasharray="1.5 1.5"/>
    <text x="92" y="10" text-anchor="middle" style="font:600 4px var(--body);fill:#EDE4D5;opacity:.6">N</text><path d="M92 12v6" stroke="#EDE4D5" stroke-width=".5" opacity=".6"/>
    <text x="50" y="98" text-anchor="middle" style="font:500 2.6px var(--body);fill:#EDE4D5;opacity:.45">Bogotá · esquema no a escala</text>
    ${D.PROJECTS.map(p => `<g class="pin" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <circle cx="${p.map.x}" cy="${p.map.y}" r="5" fill="${p.color}" opacity=".25"/>
      <circle class="c" cx="${p.map.x}" cy="${p.map.y}" r="2.2" fill="${p.color}" stroke="#fff" stroke-width=".6"/>
      <text x="${p.map.x + ((p.map.la || (p.map.x > 60 ? 'end' : 'start')) === 'end' ? -4 : 4)}" y="${p.map.y + 1.2}" text-anchor="${p.map.la || (p.map.x > 60 ? 'end' : 'start')}" style="font:600 3.2px var(--body);fill:#F8F4EE">${esc(p.name)}</text></g>`).join('')}
  </svg>`;
  const setM = id => {
    const p = PJ[id];
    $$('#map .pin').forEach(g => g.classList.toggle('on', g.dataset.id === id));
    const li = (arr, slot) => arr.map(a => `<li>${esc(a)}</li>`).join('') + `<li class="slot">${esc(slot)}</li>`;
    $('#layers').innerHTML = `
      <div class="layer" style="border-left:4px solid ${p.color}"><h5>Ubicación<span>Dato de la ficha</span></h5><p style="font:500 20px var(--disp)">${esc(p.name)}</p><p style="opacity:.75">${esc(p.location)}</p></div>
      <div class="layer view"><img src="${pimg(p, p.map.view)}" alt="${esc(p.map.viewCap)}" ${imgFallback}><span>${esc(p.map.viewCap)}</span></div>
      <div class="layer"><h5>Alrededor del proyecto<span>Dato de la ficha</span></h5><ul>${li(p.near, '+ lugar verificado')}</ul></div>
      <div class="layer"><h5>Movilidad<span>Ficha + por cargar</span></h5><ul>${p.facts.filter(f => /Movilidad|Bicicletas|Parqueaderos/.test(f[0])).map(f => `<li>${esc(f[1])}</li>`).join('')}<li class="slot">Tiempos de desplazamiento</li><li class="slot">Rutas de transporte</li></ul></div>
      <p class="note" style="color:var(--warm)">Los tiempos y distancias se incorporan solo con datos reales suministrados.</p>`;
  };
  $('#map').addEventListener('click', e => { const g = e.target.closest('.pin'); if (g) setM(g.dataset.id); });
  $('#map').addEventListener('keydown', e => { const g = e.target.closest('.pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setM(g.dataset.id); } });
  setM('serraclara');
}

/* E3 Juego */
{
  const Q = [
    ['¿Cuántos apartamentos tiene Serraclara?', ['640', '431', '23'], 0],
    ['¿Qué proyecto tiene 431 cupos para bicicletas?', ['Pinar 24', 'Boaterra Zelva', 'Robledales Reservado'], 1],
    ['¿Cuántas casas tiene Robledales Reservado?', ['7', '15', '23'], 2],
    ['¿De cuántos m² son los apartaestudios VIS de Pinar 24?', ['28 m²', '44 m²', '56,75 m²'], 0],
    ['¿Qué incluye Alsacia Arboré?', ['Teatrino', 'Balcón y parqueadero', 'Car Lobby'], 1],
    ['¿Cuántos club house tiene Robledales Reservado?', ['1', '3', '7'], 1],
    ['¿Qué zona común tiene Serraclara?', ['Teatrino', 'Sauna y turco', 'Fitness Center'], 0],
    ['¿Sobre qué avenida está Boaterra Zelva?', ['Avenida Esperanza', 'Carrera 7', 'Avenida El Dorado'], 2],
    ['¿Qué tiene Pinar 24 para trabajar desde casa?', ['Salas Premium', 'Zona de coworking', 'Car Lobby'], 1],
    ['¿Cuántos locales comerciales tiene Boaterra Zelva?', ['15', '7', '23'], 0]
  ];
  const GOAL = 5;
  let st;
  const tower = (n, col) => {
    let s = `<rect x="20" y="186" width="160" height="4" fill="#EDE4D5" opacity=".4"/>`;
    for (let i = 0; i < GOAL; i++) {
      const y = 156 - i * 30;
      if (i < n) s += `<g class="tfl"><rect x="50" y="${y}" width="100" height="30" fill="${col}"/><rect x="58" y="${y + 9}" width="20" height="13" fill="#FFE1AE"/><rect x="90" y="${y + 9}" width="20" height="13" fill="#FFE1AE"/><rect x="122" y="${y + 9}" width="20" height="13" fill="#FFE1AE"/><rect x="50" y="${y + 28}" width="100" height="2" fill="rgba(0,0,0,.25)"/></g>`;
      else s += `<rect x="50" y="${y}" width="100" height="30" fill="none" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 4"/>`;
    }
    if (n >= GOAL) s += `<path d="M100 6v-0M100 26V6l22 6-22 6" stroke="#fff" fill="#E10A17" stroke-width="1.5"/>`;
    return `<svg viewBox="0 0 200 192">${s}</svg>`;
  };
  const render = () => {
    const q = Q[st.q % Q.length], done = st.s.some(v => v >= GOAL);
    const team = (i, name, col) => `<div class="team${st.t === i && !done ? ' turn' : ''}"><h4>${name}</h4><small>${st.s[i]} de ${GOAL} pisos</small>${tower(st.s[i], col)}</div>`;
    $('#game').innerHTML = team(0, 'Cabina A', '#E10A17') + `<div class="qbox">${done
      ? `<span class="who">Fin del reto</span><h4>${st.s[0] >= GOAL ? 'Cabina A' : 'Cabina B'} completó su edificio.</h4><p class="msg">Así termina la cápsula: el proyecto quedó contado sin una sola cuña tradicional.</p><button class="btn ink" id="gAgain">Jugar de nuevo</button>`
      : `<span class="who">Turno de ${st.t ? 'Cabina B' : 'Cabina A'}</span><h4>${esc(q[0])}</h4><div class="opts">${q[1].map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div><p class="msg" aria-live="polite">${esc(st.msg)}</p>`}</div>` + team(1, 'Cabina B', '#B8862A');
    const again = $('#gAgain'); if (again) again.onclick = reset;
  };
  const reset = () => { st = { q: 0, t: 0, s: [0, 0], msg: 'Cada respuesta correcta suma un piso.', lock: false }; render(); };
  $('#game').addEventListener('click', e => {
    const b = e.target.closest('[data-o]'); if (!b || st.lock) return;
    const q = Q[st.q % Q.length], ok = +b.dataset.o === q[2];
    st.lock = true;
    b.classList.add(ok ? 'ok' : 'no');
    if (!ok) $$('#game [data-o]')[q[2]].classList.add('ok');
    setTimeout(() => {
      if (ok) st.s[st.t]++;
      st.msg = ok ? `¡Correcto! ${st.t ? 'Cabina B' : 'Cabina A'} suma un piso.` : `Era “${q[1][q[2]]}”. Pasa el turno.`;
      st.t = 1 - st.t; st.q++; st.lock = false; render();
    }, 900);
  });
  reset();
}

/* E4 Medios */
$('#mtabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#mtabs button').forEach(x => x.classList.toggle('on', x === b));
  $$('.mock').forEach(m => m.classList.toggle('on', m.id === b.dataset.m));
});

/* E0 Juego: La torre de lo que viene */
{
  const st = $('#gstage'), cv = $('#gcv'), cx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, G = null, raf = 0, last = 0, proj = PJ.serraclara, best = 0;
  try { best = +localStorage.getItem('cpx-torre-best') || 0; } catch (e) {}
  $('#gBest').textContent = best;
  const unlocks = p => p.amenities.filter(a => a[1]).map(a => [a[0], a[1]]);
  const resize = () => { const r = st.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!G || G.state !== 'play') draw(); };
  const roGame = new ResizeObserver(resize); roGame.observe(st);
  const FH = () => Math.max(26, H / 15);
  function newGame() {
    const bw = W * .44;
    G = { state: 'play', blocks: [{ x: (W - bw) / 2, w: bw }], cur: null, speed: W * .42, dir: 1, cam: 0, falls: [], score: 0, streak: 0, got: [], flash: 0 };
    spawn(); $('#gScore').textContent = 0; $('#gList').innerHTML = '<p class="gempty">Cada dos pisos se desbloquea un espacio del proyecto.</p>';
    $('#gOv').classList.remove('on'); st.focus({ preventScroll: true });
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function spawn() { const top = G.blocks[G.blocks.length - 1]; G.dir = G.blocks.length % 2 ? 1 : -1; G.cur = { x: G.dir > 0 ? -top.w * .2 : W - top.w * .8, w: top.w }; }
  function drop() {
    if (!G || G.state !== 'play') return;
    const c = G.cur, top = G.blocks[G.blocks.length - 1], fh = FH(), y = G.blocks.length;
    const l = Math.max(c.x, top.x), r = Math.min(c.x + c.w, top.x + top.w), ov = r - l;
    if (ov <= 2) { G.falls.push({ x: c.x, w: c.w, y, vy: 0, rot: 0, vr: c.x < top.x ? -.04 : .04 }); return end(); }
    if (Math.abs(c.x - top.x) < Math.max(4, W * .008)) { G.blocks.push({ x: top.x, w: top.w, perfect: true }); G.streak++; G.flash = 1; }
    else {
      G.streak = 0;
      const cutX = c.x < top.x ? c.x : r, cutW = c.w - ov;
      G.falls.push({ x: cutX, w: cutW, y, vy: 0, rot: 0, vr: c.x < top.x ? -.03 : .03 });
      G.blocks.push({ x: l, w: ov });
    }
    G.score++; $('#gScore').textContent = G.score;
    $('#gCombo').textContent = G.streak > 1 ? `¡Perfecto ×${G.streak}!` : '¡Perfecto!';
    $('#gCombo').classList.toggle('on', G.streak > 0);
    G.speed *= 1.035;
    if (G.score % 2 === 0) unlock();
    spawn();
  }
  let ut;
  function unlock() {
    const U = unlocks(proj), k = G.got.length;
    if (k >= U.length) return;
    const [n, key] = U[k]; G.got.push(U[k]);
    const src = pimg(proj, key);
    $('#gUnlock').innerHTML = `<img src="${src}" alt=""><div><small>Desbloqueaste</small><b>${esc(n)}</b></div>`;
    $('#gUnlock').classList.add('on'); clearTimeout(ut); ut = setTimeout(() => $('#gUnlock').classList.remove('on'), 1800);
    renderList();
  }
  function renderList() {
    const U = unlocks(proj);
    $('#gList').innerHTML = U.map((u, i) => i < G.got.length ? `<div class="gi"><img src="${pimg(proj, u[1])}" alt=""><span>${esc(u[0])}</span></div>` : '<div class="gl" aria-hidden="true">?</div>').join('');
  }
  function end() {
    G.state = 'over';
    if (G.score > best) { best = G.score; try { localStorage.setItem('cpx-torre-best', best); } catch (e) {} $('#gBest').textContent = best; }
    setTimeout(() => {
      const U = unlocks(proj);
      const rank = [['Laura M.', 18], ['Andrés P.', 14], ['Camila R.', 11], ['Julián T.', 7]];
      rank.push(['Tú', G.score]); rank.sort((a, b) => b[1] - a[1]);
      $('#gOv').innerHTML = `<div class="gcard"><small style="color:var(--mute)">${esc(proj.name)} · “${esc(proj.tagline)}”</small>
        <div class="gres"><span class="gbig">${G.score}</span><h3>${G.score === 1 ? 'piso construido' : 'pisos construidos'}</h3></div>
        <p>Desbloqueaste ${G.got.length} de ${U.length} espacios del proyecto.</p>
        <ol class="grank">${rank.map(([n, s], i) => `<li class="${n === 'Tú' ? 'me' : ''}"><span>${i + 1}. ${esc(n)}</span><b>${s}</b></li>`).join('')}</ol>
        <p style="font-size:12px;margin-top:-6px">Tabla de ejemplo para la demostración.</p>
        <form id="gForm"><input id="gName" placeholder="Nombre" autocomplete="off"><input id="gCel" placeholder="Celular" inputmode="tel" autocomplete="off"><button class="btn solid" type="submit">Registrar mi puntaje y conocer ${esc(proj.name)}</button><p class="ok" id="gOk" aria-live="polite"></p></form>
        <div class="grow"><button class="btn ink" id="gAgain">Jugar de nuevo</button><button class="btn" id="gOther">Cambiar de proyecto</button><button class="btn" id="gSee">Ver el proyecto</button></div></div>`;
      $('#gOv').classList.add('on');
      $('#gForm').onsubmit = e => { e.preventDefault(); $('#gOk').textContent = 'Puntaje registrado (demostración). En campaña, este registro llega al CRM con el proyecto y el puntaje.'; };
      $('#gAgain').onclick = newGame; $('#gOther').onclick = startScreen; $('#gSee').onclick = e => openSheet(proj.id, e.currentTarget);
    }, 700);
  }
  function startScreen() {
    cancelAnimationFrame(raf); G = null; draw();
    $('#gOv').innerHTML = `<div class="gcard"><h3>Construye lo que viene</h3>
      <p>Toca la pantalla o presiona espacio para soltar cada piso. Si lo alineas perfecto, no se recorta. Cada dos pisos desbloqueas un espacio real del proyecto.</p>
      <small style="color:var(--mute)">Elige tu proyecto</small>
      <div class="gpick">${D.PROJECTS.map(p => `<button data-p="${p.id}" style="--c:${p.color}" class="${p.id === proj.id ? 'on' : ''}"><i></i>${esc(p.name)}</button>`).join('')}</div>
      <button class="btn solid" id="gGo" style="justify-content:center">Empezar a construir <span class="arr">→</span></button></div>`;
    $('#gOv').classList.add('on');
    $$('#gOv .gpick button').forEach(b => b.onclick = e => { e.stopPropagation(); proj = PJ[b.dataset.p]; $$('#gOv .gpick button').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    $('#gGo').onclick = e => { e.stopPropagation(); newGame(); };
  }
  function loop(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (G.state === 'play') { const c = G.cur; c.x += G.dir * G.speed * dt; if (c.x + c.w > W + c.w * .2) { c.x = W + c.w * .2 - c.w; G.dir = -1; } if (c.x < -c.w * .2) { c.x = -c.w * .2; G.dir = 1; } }
    const fh = FH(), target = Math.max(0, (G.blocks.length - 7) * fh);
    G.cam += (target - G.cam) * Math.min(1, dt * 5);
    G.falls.forEach(f => { f.vy += 1400 * dt; f.dy = (f.dy || 0) + f.vy * dt; f.rot += f.vr; });
    G.falls = G.falls.filter(f => f.dy < H + 400);
    G.flash = Math.max(0, G.flash - dt * 2.5);
    draw();
    if (G.state === 'play' || G.falls.length) raf = requestAnimationFrame(loop);
  }
  /* dibujo */
  let sky = null;
  function floor(x, y, w, fh, col, perfect, alpha) {
    const d = Math.min(12, fh * .4);
    cx.globalAlpha = alpha == null ? 1 : alpha;
    cx.fillStyle = shade(col, -.4); cx.beginPath(); cx.moveTo(x + w, y); cx.lineTo(x + w + d, y - d); cx.lineTo(x + w + d, y + fh - d); cx.lineTo(x + w, y + fh); cx.fill();
    cx.fillStyle = shade(col, .3); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + d, y - d); cx.lineTo(x + w + d, y - d); cx.lineTo(x + w, y); cx.fill();
    cx.fillStyle = col; cx.fillRect(x, y, w, fh);
    cx.fillStyle = 'rgba(0,0,0,.25)'; cx.fillRect(x, y + fh - 2, w, 2);
    const n = Math.floor(w / 18);
    for (let i = 0; i < n; i++) { cx.fillStyle = (i * 7 + Math.round(y)) % 5 === 0 ? 'rgba(255,255,255,.25)' : '#FFE1AE'; cx.fillRect(x + 6 + i * (w - 12) / n, y + fh * .28, Math.max(4, (w - 12) / n - 7), fh * .44); }
    if (perfect) { cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 1.5; cx.strokeRect(x + .5, y + .5, w - 1, fh - 1); }
    cx.globalAlpha = 1;
  }
  function draw() {
    if (!W) return;
    const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120a0b'); g.addColorStop(.65, '#3a0a10'); g.addColorStop(1, '#7a0b12');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    const cam = G ? G.cam : 0, fh = FH(), ground = H - 46 + cam;
    if (!sky || sky.W !== W) { seed = 9; sky = { W, b: Array.from({ length: 26 }, (_, i) => ({ x: i * W / 24 - 10, w: W / 30 + rnd() * W / 26, h: 40 + rnd() * H * .28 })) }; }
    cx.fillStyle = 'rgba(255,255,255,.05)';
    sky.b.forEach(b => cx.fillRect(b.x, H - 46 + cam * .3 - b.h, b.w, b.h + 200));
    cx.fillStyle = '#0e0909'; cx.fillRect(0, ground, W, 400);
    cx.strokeStyle = 'rgba(225,10,23,.5)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(0, ground); cx.lineTo(W, ground); cx.stroke();
    const col = proj.color;
    if (!G) {
      const bw = W * .44; floor((W - bw) / 2, ground - fh, bw, fh, col);
      cx.fillStyle = 'rgba(255,255,255,.75)'; cx.font = '600 14px Inter, system-ui, sans-serif'; cx.textAlign = 'center'; cx.fillText(proj.name, W / 2, ground + 28);
      return;
    }
    G.blocks.forEach((b, i) => floor(b.x, ground - (i + 1) * fh, b.w, fh, i === 0 ? shade(col, -.2) : col, b.perfect));
    G.falls.forEach(f => { cx.save(); const y = ground - (f.y + 1) * fh + f.dy; cx.translate(f.x + f.w / 2, y + fh / 2); cx.rotate(f.rot); floor(-f.w / 2, -fh / 2, f.w, fh, col, false, .85); cx.restore(); });
    if (G.state === 'play') { const y = ground - (G.blocks.length + 1) * fh; floor(G.cur.x, y, G.cur.w, fh, shade(col, .12)); cx.fillStyle = 'rgba(255,255,255,.15)'; cx.fillRect(G.cur.x, y + fh, G.cur.w, 2); }
    if (G.flash > 0) { cx.fillStyle = `rgba(255,255,255,${G.flash * .18})`; cx.fillRect(0, 0, W, H); }
    cx.fillStyle = 'rgba(255,255,255,.55)'; cx.font = '500 13px Inter, system-ui, sans-serif'; cx.textAlign = 'left';
    cx.fillText(`${proj.name} · toque o espacio para soltar`, 14, H - 16);
  }
  st.addEventListener('pointerdown', e => { if (e.target.closest('.gcard')) return; if (G && G.state === 'play') { e.preventDefault(); drop(); } });
  st.addEventListener('keydown', e => { if (e.target !== st) return; if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); if (G && G.state === 'play') drop(); else if (!G) newGame(); } });
  resize(); startScreen();
}

/* ================= 12 meses ================= */
const KEY = 'cpx-meses-v3';
let MONTHS = D.MONTHS.map(m => ({ ...m }));
try { const s = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(s) && s.length === 12) MONTHS = s; } catch (e) {}
const TH = { Contenido: 40, Digital: 54, Experiencia: 70, Evento: 86 };
let curM = 0;
function renderTrack() {
  $('#track').innerHTML = MONTHS.map((m, i) => `<button class="mo${i === curM ? ' on' : ''}" data-i="${i}" style="--c:${pcolor(m.project)}">
    <span class="bar" style="height:${TH[m.territory] || 46}px"></span><span class="dot"></span><b>${esc(m.m.slice(0, 3))}</b><small>${esc(pname(m.project))}</small></button>`).join('');
}
const BRANDS = [['Caracol Radio', 'caracol'], ['Tropicana', 'tropicana'], ['Los40', 'los40'], ['Radioacktiva', 'radioacktiva'], ['Bésame', 'besame']];
const chLogos = t => { const l = /todo el ecosistema/i.test(t) ? BRANDS : BRANDS.filter(([n]) => new RegExp('(^|[^\\wÁÉÍÓÚáéíóú])' + n + '($|[^\\wÁÉÍÓÚáéíóú])').test(t)); return l.length ? `<div class="chl">${l.map(([n, f]) => `<img src="${asset(`assets/brands/${f}.png`)}" alt="${n}" title="${n}">`).join('')}</div>` : ''; };
function renderMonth() {
  const m = MONTHS[curM], p = PJ[m.project];
  $('#month').style.setProperty('--c', pcolor(m.project));
  $('#month').innerHTML = `<div class="side">${p ? `<img class="mbg" src="${esc(p.render)}" alt="">` : ''}
      <span class="val">Sugerencia para conversar</span>
      <div class="mn">${esc(m.m)}</div><div class="pj">${esc(pname(m.project))}</div>
      <p class="tt">Tipo de acción: <b>${esc(m.territory)}</b></p></div>
    <div class="body">
      <div class="idea"><h5>Idea o formato propuesto</h5><p>${esc(m.idea)}</p><p class="fmt">${esc(m.format)}</p></div>
      <div><h5>Público</h5><p>${esc(m.audience || '')}</p></div>
      <div><h5>Medio o talento potencial</h5><p>${esc(m.channel)}</p>${chLogos(m.channel)}</div>
      <div><h5>Objetivo de comunicación</h5><p>${esc(m.objective)}</p></div>
      <div><h5>Experiencia recomendada</h5><p>${esc(m.activation)}</p></div>
    </div>`;
}
const setMonth = i => { curM = i; renderTrack(); renderMonth(); };
$('#track').addEventListener('click', e => { const b = e.target.closest('.mo'); if (b) setMonth(+b.dataset.i); });
$('#track').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); setMonth((curM + (e.key === 'ArrowRight' ? 1 : 11)) % 12); $(`.mo[data-i="${curM}"]`).focus(); }
});
setMonth(0);

/* Editor */
const FIELDS = [['audience', 'Público'], ['idea', 'Idea'], ['format', 'Formato propuesto'], ['channel', 'Medio o talento potencial'], ['objective', 'Objetivo de comunicación'], ['activation', 'Posible experiencia']];
const ed = $('#ed');
function openEd() {
  const m = MONTHS[curM];
  $('#edTitle').textContent = 'Editar ' + m.m;
  const known = ['portafolio', ...D.PROJECTS.map(p => p.id), 'alto-valor'];
  $('#edForm').innerHTML = `
    <label for="fProj">Proyecto o universo sugerido<select id="fProj">${known.map(id => `<option value="${id}"${id === m.project ? ' selected' : ''}>${esc(pname(id))}</option>`).join('')}<option value="__otro"${known.includes(m.project) ? '' : ' selected'}>Otro (escribir nombre)</option></select></label>
    <label for="fOther">Nombre si es otro proyecto<input id="fOther" value="${known.includes(m.project) ? '' : esc(m.project)}"></label>
    <label for="fTerr">Tipo de acción<select id="fTerr">${Object.keys(TH).map(t => `<option${t === m.territory ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    ${FIELDS.map(([k, l]) => `<label for="f_${k}">${l}<textarea id="f_${k}">${esc(m[k])}</textarea></label>`).join('')}`;
  $('#edMsg').textContent = '';
  ed.classList.add('open'); ed.setAttribute('aria-hidden', 'false');
  $('#fProj').focus();
}
const closeEd = () => { ed.classList.remove('open'); ed.setAttribute('aria-hidden', 'true'); $('#editBtn').focus({ preventScroll: true }); };
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(MONTHS)); } catch (e) {} };
$('#editBtn').onclick = openEd;
$('#edClose').onclick = closeEd;
$('#edForm').onsubmit = e => e.preventDefault();
$('#edSave').onclick = () => {
  const m = MONTHS[curM], pv = $('#fProj').value, ov = $('#fOther').value.trim();
  m.project = pv === '__otro' ? (ov || 'Proyecto por definir') : pv;
  m.territory = $('#fTerr').value;
  FIELDS.forEach(([k]) => { m[k] = $('#f_' + k).value.trim(); });
  persist(); renderTrack(); renderMonth();
  $('#edMsg').textContent = 'Guardado en este navegador.';
};
$('#edReset').onclick = () => {
  MONTHS = D.MONTHS.map(m => ({ ...m }));
  try { localStorage.removeItem(KEY); } catch (e) {}
  renderTrack(); renderMonth(); openEd();
  $('#edMsg').textContent = 'Se restableció la propuesta original.';
};
$('#copyCfg').onclick = async () => {
  try { await navigator.clipboard.writeText('MONTHS: ' + JSON.stringify(MONTHS, null, 2)); toast('Configuración copiada. Péguela en js/data.js para dejarla fija.'); }
  catch (e) { toast('No se pudo copiar desde este navegador.'); }
};

/* ================= Ecosistema ================= */
{
  const E = D.ECOSYSTEM, n = E.length;
  $('#orbit').innerHTML = `<div class="ring" style="inset:7%"></div><div class="ring" style="inset:22%"></div>
    <div class="core"><img src="${asset('assets/brands/prisa-stack.png')}" alt="Prisa Media"></div>` +
    E.map((e, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return `<button class="node${e.group === 'Capacidad' ? ' cap' : ''}${e.logo ? ' lg' : ''}" data-id="${e.id}" aria-label="${esc(e.name)}" style="left:${(50 + 44 * Math.cos(a)).toFixed(1)}%;top:${(50 + 44 * Math.sin(a)).toFixed(1)}%">${e.logo ? `<img src="${asset(`assets/brands/${e.logo}.png`)}" alt="">` : esc(e.name)}</button>`; }).join('');
  const set = id => {
    const e = E.find(x => x.id === id);
    $$('#orbit .node').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    $('#ecard').innerHTML = `<small>${e.group === 'Marca' ? 'Marca Prisa Media' : 'Capacidad del ecosistema'}</small>${e.logo ? `<img class="elogo" src="${asset(`assets/brands/${e.logo}-w.png`)}" alt="${esc(e.name)}">` : ''}${e.id === 'talentos' ? `<img class="etal" src="${asset('assets/talentos.webp')}" alt="Talentos de Prisa Media">` : ''}<h3>${esc(e.name)}</h3>${TB[e.id] ? `<div class="eaff"><span>Afinidad VIS <b>${TB[e.id].VIS.a}</b></span><span>Afinidad No VIS <b>${TB[e.id].NoVIS.a}${TB[e.id].NoVIS.m < 50 ? '*' : ''}</b></span></div>` : ''}<p class="role">${esc(e.role)}</p><p style="opacity:.8">${esc(e.text)}</p>
      ${e.fit.length ? `<div><small>Donde encaja mejor (propuesta)</small><div class="fits" style="margin-top:8px">${e.fit.map(f => `<span>${esc(pname(f))}</span>`).join('')}</div></div>` : ''}
      <p class="lg">Rol propuesto dentro de la estrategia.</p>`;
  };
  $('#orbit').addEventListener('click', e => { const b = e.target.closest('.node'); if (b) set(b.dataset.id); });
  set('caracol');
}

/* ================= Embudo ================= */
{
  const F = D.FUNNEL;
  $('#funnel').innerHTML = F.map((f, i) => `<button data-i="${i}" style="width:${100 - i * 9}%"><span>${esc(f.name)}</span><small>${esc(f.tools[0])}</small></button>`).join('');
  const set = i => {
    const f = F[i];
    $$('#funnel button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    $('#fcard').innerHTML = `<small style="color:var(--mute)">Papel de Prisa Media</small><h3>${esc(f.name)}</h3><p class="r">${esc(f.role)}</p>
      <ul>${f.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="ms"><b>Cómo lo leeríamos</b>${esc(f.measure)}</p>`;
  };
  $('#funnel').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  set(0);
}

/* ================= Navegación ================= */
const secs = $$('main > section');
secs.forEach(s => { const k = s.querySelector('.kicker b'); if (k && s.dataset.cap) k.textContent = s.dataset.cap; });
let curS = 0;
$('#dots').innerHTML = secs.map((s, i) => `<button data-i="${i}" aria-label="${esc(s.dataset.name)}"><span>${esc(s.dataset.name)}</span></button>`).join('');
const CAPS = ['', 'Lo que construimos juntos', 'Lo que aprendimos', 'La gran revelación', 'Cada proyecto, una historia diferente', 'Nuestra propuesta 2027', 'Nuestra propuesta para los 12 meses', 'Un ecosistema para construir juntos'];
$('#menuNav').innerHTML = secs.map((s, i) => { const c = +s.dataset.cap, first = i === 0 || secs[i - 1].dataset.cap !== s.dataset.cap;
  return `${first && c ? `<p class="mcap"><small>Acto ${c}</small>${esc(CAPS[c])}</p>` : ''}<button data-i="${i}" class="${c ? 'sub' : ''}"><small>${c || ''}</small>${esc(s.dataset.name)}</button>`; }).join('');
function go(id) {
  const el = typeof id === 'number' ? secs[Math.max(0, Math.min(secs.length - 1, id))] : document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
$('#dots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
$('#menuNav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { closeMenu(); go(+b.dataset.i); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });

const menu = $('#menu');
const openMenu = () => { menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false'); $('#menuClose').focus(); };
const closeMenu = () => { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); };
$('#menuBtn').onclick = openMenu;
$('#menuClose').onclick = closeMenu;

const toggleFs = async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch (e) { toast('Use F11 (Windows) o Ctrl+Cmd+F (Mac) para pantalla completa.'); }
};
$('#fsBtn').onclick = toggleFs;

let tt;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 3200); }

$('#buildBtn').onclick = () => {
  const c = $('#endCity'); c.classList.remove('go'); void c.offsetWidth;
  c.querySelectorAll('.bld,.lit').forEach(n => { n.style.animation = 'none'; void n.getBoundingClientRect(); n.style.animation = ''; });
  c.classList.add('go');
  toast('Gracias. Elijamos juntos las iniciativas de la estrategia definitiva 2027.');
};

const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#prog').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const mid = innerHeight * .45;
  let idx = 0;
  secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) idx = i; });
  if (idx !== curS || !$('#dots .on')) {
    curS = idx;
    $$('#dots button').forEach((b, i) => b.classList.toggle('on', i === idx));
    const dark = !['aprendimos', 'experiencias', 'meses', 'ecosistema'].includes(secs[idx].id);
    $('#dots').style.color = dark ? '#F8F4EE' : '#141313';
    document.querySelector('.top').style.setProperty('--tc', dark ? '#fff' : '#141313');
  }
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('go'); }), { threshold: .2 });
$$('.city:not(.go), #premisa, #concepto').forEach(c => io.observe(c));

document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (e.key === 'Escape') {
    if (document.getElementById('lb') && document.getElementById('lb').classList.contains('on')) return closeLb();
    if (sheet.classList.contains('open')) return closeSheet();
    if (ed.classList.contains('open')) return closeEd();
    if (menu.classList.contains('open')) return closeMenu();
  }
  if (['input', 'textarea', 'select'].includes(tag) || e.metaKey || e.ctrlKey || e.altKey) return;
  if (sheet.classList.contains('open')) {
    if (!sheetId) return;
    if (e.key === 'ArrowRight') sheetImg(1);
    if (e.key === 'ArrowLeft') sheetImg(-1);
    return;
  }
  if (ed.classList.contains('open')) return;
  const k = e.key.toLowerCase();
  if (k === 'm') { menu.classList.contains('open') ? closeMenu() : openMenu(); return; }
  if (k === 'f') { toggleFs(); return; }
  if (menu.classList.contains('open')) return;
  if (['arrowdown', 'arrowright', 'pagedown'].includes(k) || (k === ' ' && tag !== 'button')) { e.preventDefault(); go(curS + 1); }
  else if (['arrowup', 'arrowleft', 'pageup'].includes(k)) { e.preventDefault(); go(curS - 1); }
  else if (k === 'home') { e.preventDefault(); go(0); }
  else if (k === 'end') { e.preventDefault(); go(secs.length - 1); }
});
}
