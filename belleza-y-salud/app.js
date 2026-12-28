{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* ---- marcas ---- */
const M={
 caracol:{n:'Caracol Radio',l:'caracol-w',f:'julio',h:'Alcance y credibilidad',t:'Amplifica la agenda de la feria, genera expectativa y lleva información útil a audiencias masivas desde 6AM W.',c:'3,5 M',s:'oyentes de radio. TGI R2 2026'},
 besame:{n:'Bésame',l:'besame-w',f:'remoto',h:'Bienestar y conexión',t:'Habla de belleza integral, salud, cuidado personal y bienestar desde una relación cercana con su audiencia.',c:'2,4 M',s:'oyentes de radio. TGI R2 2026'},
 los40:{n:'LOS40',l:'los40',f:'grupo-isa',h:'Tendencias y experiencia',t:'Activa la conversación joven alrededor de belleza, autocuidado, innovación y cultura pop.',c:'8,1 M',s:'seguidores en redes, 2026'}};
$('#acordeon').innerHTML=Object.entries(M).map(([k,m])=>`<div class="mar ${k}" data-k="${k}" role="button" tabindex="0" aria-label="${m.n}"><img class="ft" src="img/${m.f}.webp" alt=""><img class="lg" src="img/${m.l}.webp" alt="${m.n}"><div class="tx"><h3>${m.h}</h3><p>${m.t}</p><b class="ci">${m.c}</b><small>${m.s}</small></div></div>`).join('');
const abre=k=>$$('.mar').forEach(e=>{const o=e.dataset.k===k;e.classList.toggle('on',o);e.setAttribute('aria-expanded',o)});
$$('.mar').forEach(e=>{e.onclick=()=>abre(e.dataset.k);e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();abre(e.dataset.k)}}});abre('caracol');
window.irMarca=k=>{abre(k);$('#marcas').scrollIntoView()};
$$('#idea button').forEach(b=>b.onclick=()=>irMarca(b.dataset.m));

/* ---- pauta ---- */
const P=[
 {k:'caracol',l:'caracol',n:'Cuñas de 20" en 6AM W',d:'Caracol Radio, Bogotá. 1 al día durante 10 días',v:1,x:10},
 {k:'besame',l:'besame',n:'Cuñas de 20" en el Morning',d:'Bésame, Bogotá. 3 al día durante 20 días',v:3,x:20},
 {k:'los40',l:'los40',n:'Cuñas de 20" en el Morning',d:'LOS40, Bogotá. 3 al día durante 20 días',v:3,x:20},
 {k:'bm',l:'los40',n:'Branded Moments en el Morning',d:'LOS40 digital. 3 al día durante 5 días',v:3,x:5}];
$('#campo').innerHTML=P.map((p,i)=>`<i class="c-${p.k}" data-i="${i}" title="${p.n.replace(/"/g,'&quot;')}"></i>`.repeat(p.v*p.x)).join('');
$('#lista').innerHTML=P.map((p,i)=>`<div data-i="${i}"><img src="img/${p.l}.webp" alt=""><span><strong>${p.n}</strong><small>${p.d}</small></span><b>${p.v*p.x}</b></div>`).join('');
const F=[['Todo',[0,1,2,3],'Cuñas de radio en las mañanas de las tres marcas y Branded Moments en el show de LOS40.'],['Caracol Radio',[0],'Información y agenda de la feria en la mañana de noticias.'],['Bésame',[1],'Compañía diaria que habla de bienestar, salud y cuidado personal.'],['LOS40',[2,3],'Frecuencia en radio y presencia de marca en la pantalla del show en vivo.']];
$('#fil').innerHTML=F.map((f,i)=>`<button data-i="${i}">${f[0]}</button>`).join('');
let anim;const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const filtra=i=>{const f=F[i];$$('#fil button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $$('#campo i,#lista div').forEach(e=>e.classList.toggle('off',!f[1].includes(+e.dataset.i)));$('#numtxt').textContent=f[2];
 const n=$('#num'),a=+n.textContent,z=f[1].reduce((s,j)=>s+P[j].v*P[j].x,0),t0=performance.now();cancelAnimationFrame(anim);
 if(quieto){n.textContent=z;return}const paso=t=>{const q=Math.min(1,(t-t0)/500);n.textContent=Math.round(a+(z-a)*q);if(q<1)anim=requestAnimationFrame(paso)};anim=requestAnimationFrame(paso)};
$$('#fil button').forEach((b,i)=>b.onclick=()=>filtra(i));filtra(0);

/* ---- impresentables ---- */
const ico=`<div class="ico">${['M12 21S3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 13-9 13z','M4 4h16v12H10l-6 5z','M3 11 21 3l-7 18-3-7z'].map(d=>`<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="${d}"/></svg>`).join('')}</div>`;
const ondas=`<div class="ond">${Array.from({length:22},(_,i)=>`<i style="--h:${30+Math.abs(Math.sin(i*1.7))*70}%;--d:${-(i%7)*.17}s"></i>`).join('')}</div>`;
const S=[
 {n:'Sección en radio',h:'Un especial al aire en LOS40',t:'La historia empieza en el show, con la mesa contando el reto y un experto invitado.',g:['El reto: volver presentables a los Impresentables','Un experto de la feria hace su diagnóstico al aire','Invitación a vivir el cambio en Corferias'],
  p:`<span class="on">Al aire en LOS40</span><div class="big">El reto, al aire</div>${ondas}<img class="gr" style="height:285px;z-index:1" src="img/grupo-isa.webp" alt="">`,b:'#743dbd'},
 {n:'Cápsula de video',h:'La transformación completa, en cámara',t:'Producción propia con principio, proceso y resultado. Es la pieza madre de donde salen las publicaciones.',g:['Llegada a la feria y elección del experto','El proceso: piel, barba, peinado y muchas risas','El espejo: reacción sin filtro'],
  p:`<span class="on">Cápsula de video</span><div class="big">¿Presentables por un día?</div><img class="gr" style="height:430px" src="img/imp1.webp" alt=""><div class="vel"></div><div class="pie" style="right:16px;bottom:34px"><b>Impresentables en Belleza y Salud</b>Llegada, proceso y espejo</div><div class="barra"></div>`,b:'#f24270'},
 {n:'Reel en Instagram',h:'El antes y el después, para guardar y compartir',t:'Una versión corta y cuidada para la comunidad de LOS40 en Instagram.',g:['Arranque con el antes en los primeros segundos','Tres pasos que cualquiera puede repetir','Cierre con la fecha y el lugar de la feria'],
  p:`<span class="on">Reel en Instagram</span><div class="big">El antes y el después</div><img class="gr" style="height:405px" src="img/imp2.webp" alt=""><div class="vel"></div>${ico}<div class="pie"><b>LOS40 Colombia</b>Nos dejamos en manos de los expertos de @feriabellezaysalud. ¿Lo lograron?</div>`,b:'#e11e94'},
 {n:'Video en TikTok',h:'El reto que la audiencia repite',t:'Ritmo rápido, humor y una pregunta abierta para que la gente opine en los comentarios.',g:['Un reto de belleza contra el reloj','Los Impresentables se califican entre ellos','La comunidad vota quién quedó mejor'],
  p:`<span class="on">Video en TikTok</span><div class="big">Un minuto para quedar presentable</div><img class="gr" style="height:310px" src="img/grupo-isa.webp" alt=""><div class="vel"></div>${ico}<div class="pie"><b>LOS40 Colombia</b>¿Quién quedó mejor? Los leemos.</div><div class="barra"></div>`,b:'#5f2da6'}];
$('#piezas').innerHTML=S.map((s,i)=>`<button role="tab" data-i="${i}">${s.n}</button>`).join('');
const pieza=i=>{const s=S[i];$$('#piezas button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));$('#pan').style.background=s.b;$('#pan').innerHTML=s.p;
 $('#pieza').innerHTML=`<h3>${s.h}</h3><p style="margin-top:10px">${s.t}</p><ol>${s.g.map(x=>`<li>${x}</li>`).join('')}</ol><p class="note" style="margin-top:16px">Idea y textos de ejemplo. El guion final se aprueba con Corferias.</p>`};
$$('#piezas button').forEach((b,i)=>b.onclick=()=>pieza(i));pieza(1);

/* ---- remoto ---- */
const per=(x,y,c,p,h,e=1,x2='')=>`<g transform="translate(${x} ${y}) scale(${e})"><path fill="${c}" d="M-34 0v-92c0-26 14-42 34-42s34 16 34 42V0z"/><rect x="-9" y="-150" width="18" height="24" fill="${p}"/><circle cy="-168" r="25" fill="${p}"/>${h}${x2}</g>`;
const pelo=c=>`<path fill="${c}" d="M-29-164c-4-26 12-40 30-40s33 12 28 42c-6-10-12-16-22-19-12 8-24 10-36 17z"/>`,melena=c=>`<path fill="${c}" d="M-30-110c-8-30-6-94 31-94s38 60 30 94l-12 4 4-56c-10-4-14-12-16-18-8 8-16 14-28 18l3 56z"/>`;
const esp=(x,y,c,h,e,l)=>`<g transform="translate(${x} ${y}) scale(${e})"><path fill="${c}" d="M-38 0v-90c0-28 14-44 38-44s38 16 38 44V0z"/><rect x="-9" y="-150" width="18" height="24" fill="#c98a63"/><path fill="${h}" d="${l?'M-29-84c-6-30-4-116 29-116s35 86 29 116c-18 8-40 8-58 0z':'M-27-172a27 28 0 0 1 54 0c0 20-10 32-27 32s-27-12-27-32z'}"/></g>`;
$('#dib').innerHTML=`<svg viewBox="0 0 1000 560" role="img" aria-label="Stand ilustrado de LOS40 en la feria Belleza y Salud"><rect width="1000" height="560" fill="#e6c8f2"/>
<path fill="#d9b0ea" d="M0 0h1000v120H0z"/><g fill="#c88bdb">${[0,1,2,3,4,5,6].map(i=>`<path d="M${i*160-20} 0h12v430h-12z"/>`).join('')}<path d="M0 112h1000v10H0z"/></g><path fill="#743dbd" d="M0 430h1000v130H0z"/><path fill="#5f2da6" d="M90 446h820l60 86H30z"/>
<path fill="#4a0a3a" d="M120 446V150c0-60 40-100 100-100h560c60 0 100 40 100 100v296z"/><path fill="#fff" d="M144 446V160c0-54 32-84 84-84h544c52 0 84 30 84 84v286z"/>
<path fill="#f24270" d="M144 446V160c0-54 32-84 84-84h140v370z"/><path fill="#e11e94" d="M650 446V76h122c52 0 84 30 84 84v286z"/>
<g transform="translate(236 118)"><circle cx="40" cy="40" r="40" fill="#743dbd"/><path fill="#743dbd" d="M0 40v72c14-22 30-30 52-34z"/></g>
<circle cx="509" cy="150" r="58" fill="#f7e6fb"/><image href="img/los40.webp" x="462" y="98" width="94" height="104"/>
<g><rect x="690" y="130" width="130" height="190" rx="65" fill="#fff"/><rect x="702" y="142" width="106" height="166" rx="53" fill="#e6d3f5"/><path d="M718 270 770 160M742 288l46-98" stroke="#fff" stroke-width="8"/>${[[690,160],[690,195],[690,230],[690,265],[820,160],[820,195],[820,230],[820,265]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff6d8"/>`).join('')}</g>
<rect x="668" y="344" width="176" height="14" rx="7" fill="#fff"/><rect x="682" y="358" width="10" height="88" fill="#fff"/><rect x="820" y="358" width="10" height="88" fill="#fff"/>
<g><rect x="782" y="312" width="16" height="32" rx="3" fill="#4a0a3a"/><path fill="#f24270" d="M785 312v-18l10-8v26z"/><rect x="804" y="318" width="24" height="26" rx="5" fill="#c88bdb"/><rect x="811" y="308" width="10" height="10" fill="#4a0a3a"/></g>
${per(460,446,'#743dbd','#c98a63',pelo('#2b1420'),1,'<path d="M-28-168a28 28 0 0 1 56 0" fill="none" stroke="#120010" stroke-width="7"/><rect x="-34" y="-178" width="13" height="24" rx="6" fill="#120010"/><rect x="21" y="-178" width="13" height="24" rx="6" fill="#120010"/>')}
${per(566,446,'#f24270','#8a5638',melena('#1d0d16'),1)}
<path fill="#4a0a3a" d="M392 356h240v110H392z"/><path fill="#c88bdb" d="M380 340h264v20H380z"/><image href="img/los40-w.webp" x="478" y="370" width="70" height="80"/>
<g stroke="#120010" stroke-width="6" stroke-linecap="round"><path d="M502 340v-46l14-12M524 340v-46"/></g><rect x="508" y="262" width="20" height="32" rx="10" fill="#120010" transform="rotate(38 518 278)"/>
<g>${per(716,456,'#c88bdb','#e0a77e',melena('#7a3b1e'),.92)}<path fill="#120010" d="M668 408h96v16h-96zM710 424h12v40h-12zM688 462h56v8h-56z"/>${per(792,470,'#fff','#c98a63',pelo('#120010'),1,'<path d="M-30-86l-44-34" stroke="#c98a63" stroke-width="14" stroke-linecap="round"/><path d="M-74-120l-14-20" stroke="#4a0a3a" stroke-width="7" stroke-linecap="round"/>')}</g>
<g transform="translate(250 0)"><path d="M20 330-22 500M20 330 62 500M20 330v170" stroke="#120010" stroke-width="8" stroke-linecap="round"/><rect x="-22" y="276" width="78" height="54" rx="9" fill="#120010"/><rect x="54" y="288" width="26" height="30" rx="4" fill="#4a0a3a"/><circle cx="-6" cy="291" r="5" fill="#f24270"/></g>${per(196,500,'#5f2da6','#e0a77e',pelo('#5b2a14'),1.05)}
<g>${esp(60,590,'#f24270','#1d0d16',1.1,1)}${esp(300,604,'#c88bdb','#3a1712',1.05,1)}${esp(420,616,'#fff','#2b1420',1.1)}${esp(640,612,'#e11e94','#120010',1.1,1)}${esp(930,596,'#f7e6fb','#7a3b1e',1.1)}</g></svg>`;
const H=[
 {x:40.5,y:22,n:'Cabina de LOS40 al aire',t:'Dos horas de transmisión en vivo desde la feria, con música, invitados y expositores que cuentan sus tendencias al micrófono.',f:'remoto-cabina',c:'Referencia real: Impresentables al aire desde el punto de un cliente.'},
 {x:34,y:47,n:'Producción de video',t:'Un equipo graba lo que pasa en el stand. Ese material alimenta la cápsula y las publicaciones en Instagram y TikTok.',f:'remoto-set',c:'Referencia real: cámaras y luces de un remoto de Impresentables.'},
 {x:75.5,y:34,n:'La silla de transformación',t:'Los expertos de la feria trabajan en vivo sobre talento y público. Es el lugar donde la belleza se descubre y se comparte.',f:'remoto-vivo',c:'Referencia real: un invitado en vivo con Impresentables.'},
 {x:52.5,y:90,n:'El público, parte del show',t:'Quien visita la feria participa, pregunta y comparte su experiencia. La audiencia que escucha en casa recibe la invitación a llegar.',f:'remoto-los40',c:'Referencia real: Impresentables de LOS40 en el punto de un cliente.'}];
$('#dib').insertAdjacentHTML('beforeend',H.map(h=>`<button style="left:${h.x}%;top:${h.y}%" aria-label="${h.n}"></button>`).join(''));
const punto=i=>{$$('#dib button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#ficha').innerHTML=`<div><h3>${H[i].n}</h3><p>${H[i].t}</p></div><figure><img src="img/${H[i].f}.webp" alt=""><figcaption>${H[i].c}</figcaption></figure>`};
$$('#dib button').forEach((b,i)=>b.onclick=()=>punto(i));punto(0);

/* ---- calendario ---- */
const C=['4 semanas antes','3 semanas antes','2 semanas antes','1 semana antes','Semana de feria','Después'];
const G=[['Cuñas en Bésame','besame',0,4,'20 días, 3 al día'],['Cuñas en LOS40','los40',0,4,'20 días, 3 al día'],['Cuñas en 6AM W','caracol',2,2,'10 días, 1 al día'],['Promociones de 30"','mix',1,4,'Caracol Radio y Bésame'],['Preroll y nota editorial','caracol',2,3,'Caracol Radio digital'],['Branded Moments','bm',4,1,'5 días'],['Remoto y especial','los40',4,1,'En vivo'],['Reel y TikTok','bm',4,2,'La historia sigue en redes']];
$('#gantt').innerHTML='<div></div>'+C.map((c,i)=>`<div class="h" data-c="${i}">${c}</div>`).join('')+G.map((g,i)=>`<div class="n" style="grid-row:${i+2};grid-column:1">${g[0]}</div><div class="b c-${g[1]}" data-a="${g[2]}" data-z="${g[2]+g[3]-1}" style="grid-row:${i+2};grid-column:${g[2]+2}/span ${g[3]}">${g[4]}</div>`).join('');
const fa=[['Todo el plan',0,5,'Tres momentos que se conectan: crear expectativa, vivir la feria y mantener la historia en redes.'],['Antes',0,3,'La radio crea hábito y expectativa. La gente se entera, se programa y pone la feria en su agenda.'],['Durante',4,4,'LOS40 transmite desde Corferias, los Branded Moments llegan a la pantalla y los Impresentables pasan por las manos de los expertos.'],['Después',5,5,'El reel y el TikTok mantienen viva la conversación y muestran lo que se vivió.']];
$('#fases').innerHTML=fa.map(f=>`<button>${f[0]}</button>`).join('');
const fase=i=>{const[,a,z,t]=fa[i];$$('#fases button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#fasetxt').textContent=t;$$('#gantt .h').forEach(h=>h.classList.toggle('on',i>0&&+h.dataset.c>=a&&+h.dataset.c<=z));$$('#gantt .b').forEach(b=>b.classList.toggle('off',+b.dataset.z<a||+b.dataset.a>z))};
$$('#fases button').forEach((b,i)=>b.onclick=()=>fase(i));fase(0);

/* ---- resumen ---- */
const R=[
 ['caracol','Cuñas de 20" en 6AM W','1 al día durante 10 días en Bogotá','Agenda de la feria e invitación a asistir.'],
 ['caracol','Promociones de 30"','Noticiero del Mediodía, Dos Puntos y A Vivir','Expectativa en los programas de información y fin de semana.'],
 ['caracol','Apoyo digital','Preroll de video, formatos tradicionales y nota editorial','Información útil para quien busca la feria en la web.',1],
 ['besame','Cuñas de 20" en el Morning','3 al día durante 20 días en Bogotá','Bienestar, belleza consciente, salud y cuidado personal.'],
 ['besame','Promociones de 30"','30 impactos en Morning y Musical','Invitación cercana, en la voz de la emisora.'],
 ['los40','Cuñas de 20" en el Morning','3 al día durante 20 días en Bogotá','Tendencias, autocuidado y cultura pop.'],
 ['los40','Branded Moments en el Morning','3 al día durante 5 días, 15 en total','La feria en la pantalla del show en vivo.',0],
 ['los40','Sección especial de Impresentables','1 sección en radio','El reto se cuenta al aire.'],
 ['los40','Cápsula de video','1 producción','La transformación completa, en cámara.'],
 ['los40','Reel en Instagram','1 publicación','El antes y el después.'],
 ['los40','Video en TikTok','1 publicación','El reto que la audiencia repite.'],
 ['los40','Remoto en la feria','2 horas con producción de video y publicaciones sociales','LOS40 en vivo desde Corferias.']];
const O=[['Todo',''],['Caracol Radio','caracol'],['Bésame','besame'],['LOS40','los40']];
$('#filr').innerHTML=O.map(o=>`<button>${o[0]}</button>`).join('');
const res=i=>{$$('#filr button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#tabla').innerHTML=R.filter(r=>!O[i][1]||r[0]===O[i][1]).map(r=>`<article><img src="img/${r[0]}.webp" alt="${M[r[0]].n}"><div><h3>${r[1]}</h3><p><b>${r[2]}.</b> ${r[3]}${r[4]!==undefined?` <a href="#ejemplos" data-ej="${r[4]}">Ver ejemplo</a>`:''}</p></div></article>`).join('')};
$$('#filr button').forEach((b,i)=>b.onclick=()=>res(i));res(0);

/* ---- ejemplos ---- */
const EJ=[
 {n:'Branded Moments',h:'La marca entra al show de LOS40',t:'Cuando el programa va a la pausa, los personajes de Impresentables aparecen en pantalla con la feria en sus manos. La transmisión sigue y la marca queda integrada.',g:['Personajes animados del show','Nombre, fecha y lugar de la feria','Elementos propios del evento'],c:'Caso real: Feria del Hogar en Corferias, 2026.'},
 {n:'Pre-roll',h:'El mensaje, justo antes del video',t:'Un video corto que aparece antes del contenido que la persona eligió ver en Caracol Radio.',g:['Idea clara desde el primer segundo','Fecha y lugar en el cierre','Funciona con y sin sonido'],c:'Ejemplo ilustrativo. La pieza final se produce con la imagen de la feria.'},
 {n:'Nota editorial',h:'Información útil que invita a ir',t:'Un artículo en el sitio de Caracol Radio que responde lo que la gente busca: cuándo es, dónde queda y qué va a encontrar.',g:['Titular pensado para buscadores','Datos prácticos en pocos párrafos','Enlace a la web de la feria'],c:'Ejemplo ilustrativo. Desliza dentro de la nota para leerla. El texto final se define con Corferias.'}];
$('#ejt').innerHTML=EJ.map(e=>`<button role="tab">${e.n}</button>`).join('');
const bm=$('#bm');let ejA=0,tp=[];
const limpia=()=>{tp.forEach(clearTimeout);tp=[]};
const preroll=()=>{limpia();const sp=$('#spot'),fs=$$('#spot .f'),sa=$('#salta'),pr=$('#prog i');sp.hidden=false;$('#nota-vid').hidden=true;$('#anu').hidden=sa.hidden=false;$('#prog').hidden=false;
 const cuadro=i=>{fs.forEach((f,j)=>f.classList.toggle('ver',j===i));sp.dataset.c=i};
 pr.style.animation='none';void pr.offsetWidth;pr.style.animation='';
 if(quieto){cuadro(3);sa.disabled=false;sa.textContent='Saltar anuncio';return}
 [0,2600,5200,7800].forEach((t,i)=>tp.push(setTimeout(()=>cuadro(i),t)));
 sa.disabled=true;[5,4,3,2,1].forEach((n,i)=>tp.push(setTimeout(()=>sa.textContent='Saltar en '+n,i*1000)));
 tp.push(setTimeout(()=>{sa.disabled=false;sa.textContent='Saltar anuncio'},5000),setTimeout(finPre,13000))};
const finPre=()=>{limpia();$('#spot').hidden=true;$('#nota-vid').hidden=false;$('#anu').hidden=$('#salta').hidden=$('#prog').hidden=true};
$('#salta').onclick=finPre;$('#rep').onclick=preroll;
const ejemplo=i=>{ejA=i;const e=EJ[i];$$('#ejt button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));$$('.ej').forEach((d,j)=>d.hidden=j!==i);if(i!==0)bm.pause();limpia();if(i===1)preroll();
 $('#ejtx').innerHTML=`<h3>${e.h}</h3><p>${e.t}</p><ol>${e.g.map(x=>`<li>${x}</li>`).join('')}</ol><p class="note">${e.c}</p>`};
$$('#ejt button').forEach((b,i)=>b.onclick=()=>ejemplo(i));ejemplo(0);
$('#tabla').addEventListener('click',e=>{const a=e.target.closest('[data-ej]');if(a)ejemplo(+a.dataset.ej)});
new IntersectionObserver(e=>{if(!e[0].isIntersecting){bm.pause();limpia()}else if(ejA===1)preroll()},{threshold:.15}).observe($('#marco'));

/* ---- navegación ---- */
const sec=$$('section');let act=0;const menu=$('#menu'),tit=$('#tit');
menu.innerHTML=sec.map(s=>`<a href="#${s.id}">${s.dataset.t}</a>`).join('');
const cierra=()=>{menu.hidden=true;tit.setAttribute('aria-expanded',false)};
tit.onclick=()=>{menu.hidden=!menu.hidden;tit.setAttribute('aria-expanded',!menu.hidden)};menu.onclick=cierra;
document.addEventListener('click',e=>{if(!e.target.closest('#menu,#dock'))cierra()});
const ve=i=>sec[Math.max(0,Math.min(sec.length-1,i))].scrollIntoView();
$('#ant').onclick=()=>ve(act-1);$('#sig').onclick=()=>ve(act+1);
document.addEventListener('keydown',e=>{if(e.key==='Escape')cierra();if(e.target.closest('button,.mar,.scroll,video,#nota'))return;if(e.key==='PageDown'||e.key==='ArrowRight'){e.preventDefault();ve(act+1)}if(e.key==='PageUp'||e.key==='ArrowLeft'){e.preventDefault();ve(act-1)}});
const vigia=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){act=sec.indexOf(e.target);tit.textContent=e.target.dataset.t;[...menu.children].forEach((a,i)=>i===act?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}}),{rootMargin:'-50% 0px -49% 0px'});sec.forEach(s=>vigia.observe(s));
}
