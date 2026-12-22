(async()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg',svgEl=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const escenas=$$('#stage section'),raiz=document.documentElement;
let actual=0,mob=false,k=1,X=0,Y=0,ex=0,ey=0,H=844;

/* ---------- Textos: textos.json manda sobre el HTML; ?editar activa la edición ---------- */
const campos=Object.fromEntries($$('#stage [k]').map(e=>[e.getAttribute('k'),e])),EDITAR=new URLSearchParams(location.search).has('editar');
const cifra=v=>{const m=/^\s*([\d.]*\d(?:,(\d+))?)(.*)$/.exec(v);return m&&{n:+m[1].replace(/\./g,'').replace(',','.'),d:(m[2]||'').length,s:m[3]}};
const poner=(k,v)=>{const e=campos[k];if(!e||typeof v!=='string')return;if('n' in e.dataset){const c=cifra(v);if(c){e.dataset.n=c.n;e.dataset.d=c.d;e.dataset.s=c.s}if(EDITAR)e.textContent=v}else e.textContent=v};
const publicado={};
const carga=fetch('textos.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(t=>{for(const k in t)if(campos[k]&&typeof t[k]==='string'){publicado[k]=t[k];poner(k,t[k])}}).catch(()=>{});
await(EDITAR?carga:Promise.race([carga,new Promise(f=>setTimeout(f,1500))]));
if(EDITAR){const CL='zentria-borrador',est=$('#edEstado');let bor={};try{bor=JSON.parse(localStorage.getItem(CL))||{}}catch{}
 for(const k in campos)publicado[k]??=campos[k].textContent;
 const guardar=()=>{for(const k in bor)if(!campos[k]||bor[k]===publicado[k])delete bor[k];const n=Object.keys(bor).length;est.textContent=n?`${n} ${n>1?'cambios':'cambio'} sin publicar`:'Haz clic en un texto para editarlo';$('#edDescartar').disabled=$('#edPublicar').disabled=!n;try{localStorage.setItem(CL,JSON.stringify(bor))}catch{}};
 $('#edicion').hidden=false;raiz.dataset.editar='';
 for(const k in campos){const e=campos[k];if(k in bor)poner(k,bor[k]);e.contentEditable='true';e.spellcheck=true;
  e.addEventListener('input',()=>{bor[k]=e.textContent.replace(/\s+/g,' ').trim();guardar()});
  e.addEventListener('blur',()=>{const v=e.textContent.replace(/\s+/g,' ').trim(),malo=!v||('n' in e.dataset&&!cifra(v));if(malo){delete bor[k];poner(k,publicado[k]);guardar()}else poner(k,v)});
  e.addEventListener('paste',x=>{x.preventDefault();document.execCommand('insertText',false,x.clipboardData.getData('text/plain').replace(/\s+/g,' '))});
  e.addEventListener('keydown',x=>{x.stopPropagation();if(x.key==='Enter'){x.preventDefault();e.blur()}else if(x.key===' '&&e.closest('button')){x.preventDefault();document.execCommand('insertText',false,' ')}});
  e.addEventListener('keyup',x=>{if(x.key===' ')x.preventDefault()})}
 guardar();
 $('#edDescartar').onclick=()=>{for(const k in bor)poner(k,publicado[k]);bor={};guardar()};
 const panel=$('#edPanel'),tx=$('#edTexto'),cop=$('#edCopiar');
 $('#edPublicar').onclick=()=>{tx.value=JSON.stringify({...publicado,...bor},null,1);cop.textContent='Copiar textos';panel.hidden=false;cop.focus()};
 cop.onclick=()=>{const ok=()=>cop.textContent='Copiado';(navigator.clipboard?.writeText(tx.value)||Promise.reject()).then(ok).catch(()=>{tx.focus();tx.select();document.execCommand('copy')&&ok()})};
 $('#edCerrar').onclick=()=>panel.hidden=true}

/* ---------- Cintas: cada escena tiene su pose (dos curvas cúbicas por cinta) ---------- */
const kc=.5523,cx=1140,cy=440,R=270;
const DESK={
 portada:()=>({w:92,o:[660,900+ey, 755,520, 830,75, 1165,75, 1500,75, 1575,520, 1670,900+ey],p:[660,-10-ey, 755,370, 830,815, 1165,815, 1500,815, 1575,370, 1670,-10-ey]}),
 'balance-2026':()=>({w:11,o:[72,625, 200,625, 330,585, 525,585, 720,585, 850,625, 985,625],p:[72,585, 200,585, 330,625, 525,625, 720,625, 850,585, 985,585]}),
 marcas:()=>({w:100,o:[-ex-120,1000+ey, -20,930, 40,860, 90,790, 120,748, 152,705, 185,660],p:[1400,-ey-120, 1390,60, 1430,200, 1500,290, 1570,370, 1640,420, 1800+ex,470]}),
 objetivos:()=>({w:96,o:[1010,120, 1030,100, 1300,-60, 1400,60, 1480,170, 1560,330, 1760+ex,640],p:[110,420, 150,560, 190,700, 240,800, 270,880, 300,960, 340,1080+ey]}),
 audiencias:()=>({w:86,o:[-ex-120,860, 60,560, 170,480, 300,480, 430,480, 500,700, 560,1020+ey],p:[-ex-120,520, 60,760, 170,790, 300,790, 430,790, 480,600, 565,410]}),
 conversaciones:()=>({w:58,o:[980,180, 1130,20, 1190,260, 1090,330, 1000,390, 980,440, 980,700],p:[480,420, 660,360, 620,690, 980,690, 1330,690, 1230,340, 1400,370]}),
 'todo-el-ano':()=>({w:64,o:[-ex-140,760, 60,70, 570,70, 800,430, 1030,790, 1540,790, 1740+ex,110],p:[-ex-140,110, 60,790, 570,790, 800,430, 1030,70, 1540,70, 1740+ex,760]}),
 eventos:()=>({w:84,o:[830,370, 900,440, 1010,450, 1210,430, 1430,400, 1560,250, 1740+ex,20],p:[730,-ey-90, 800,200, 960,400, 1180,400, 1400,400, 1560,220, 1640,-ey-90]}),
 besame:()=>({w:90,o:[-ex-120,1040+ey, -30,980, 20,930, 60,880, 90,845, 118,815, 145,785],p:[1490,-ey-120, 1480,20, 1520,140, 1580,220, 1640,300, 1700,350, 1850+ex,400]}),
 'ecosistema-360':()=>({w:9,o:[cx,cy-R, cx+R*kc,cy-R, cx+R,cy-R*kc, cx+R,cy, cx+R,cy+R*kc, cx+R*kc,cy+R, cx,cy+R],p:[cx,cy-R, cx-R*kc,cy-R, cx-R,cy-R*kc, cx-R,cy, cx-R,cy+R*kc, cx-R*kc,cy+R, cx,cy+R]}),
 'un-proposito':()=>({w:100,o:[1560+ex,1040+ey, 1330+ex,900, 1190+ex,790, 1190+ex,650, 1190+ex,490, 1400+ex,250, 1760+ex,250],p:[230-ex,-ey-130, 430-ex,40, 460-ex,120, 400-ex,300, 340-ex,470, 200-ex,740, -130-ex,790]}),
 'el-bienestar':()=>({w:104,o:[790,1040+ey, 960,880, 1080,700, 1110,490, 1230,480, 1400,380, 1740+ex,120],p:[640,-ey-70, 690,120, 740,240, 840,340, 930,430, 1010,470, 1110,490]})
};
const esq=(a,b)=>()=>({w:24,o:[210+a,84, 250+a,84, 265+a,26, 300+a,26, 335+a,26, 350+a,84, 440+a,84+b],p:[210+a,24, 250+a,24, 265+a,82, 300+a,82, 335+a,82, 350+a,24, 440+a,24-b]});
const MOB={
 portada:()=>({w:34,o:[-20,H-50, 60,H-190, 90,H-440, 195,H-440, 300,H-440, 330,H-190, 410,H-50],p:[-20,H-440, 60,H-300, 90,H-60, 195,H-60, 300,H-60, 330,H-300, 410,H-440]}),
 eventos:()=>({w:26,o:[40,190, 90,240, 140,240, 215,222, 300,205, 350,120, 430,40],p:[-10,-30, 30,120, 110,205, 200,205, 290,205, 360,120, 400,-30]}),
 'un-proposito':()=>({w:32,o:[-20,H-90, 60,H-190, 90,H-420, 195,H-420, 300,H-420, 330,H-190, 410,H-90],p:[-20,H-420, 60,H-310, 90,H-100, 195,H-100, 300,H-100, 330,H-310, 410,H-420]})
};
const poseDe=i=>{const id=escenas[i].id;return mob?(MOB[id]||esq((i%3)*14,(i%2)*10))():DESK[id]()};

/* Fotos recortadas en vivo por las cintas. lados: qué parte de cada cinta conserva */
const FOTOS=[
 {e:'portada',src:'portada',d:()=>[715,0,910,919],m:()=>[8,H-470,390,394],o:'abajo',p:'arriba'},
 {e:'todo-el-ano',src:'radio',d:()=>[-40,130,850,560],o:'abajo',p:'arriba'},
 {e:'todo-el-ano',src:'pantallas',d:()=>[780,110,870,650],o:'arriba',p:'abajo'},
 {e:'eventos',src:'eventos',d:()=>[745,-ey-20,900,488+ey],m:()=>[-15,-8,420,240],p:'arriba'},
 {e:'un-proposito',src:'cierre1',d:()=>[-ex-20,-ey-30,560,888],m:()=>[-1000,0,10,10],p:'izq'},
 {e:'un-proposito',src:'cierre2',ms:'regiones',d:()=>[1120+ex,170,580,800+2*ey],m:()=>[-25,H-465,430,410],o:'der',mp:'arriba',mo:'abajo'}
];
const defs=$('#cintas defs'),gF=$('#fotos');
FOTOS.forEach((f,i)=>{const mk=c=>{const cp=svgEl('clipPath',{id:'k'+c+i},defs);return svgEl('path',{},cp)};f.co=mk('o');f.cp=mk('p');
 f.g=svgEl('g',{'clip-path':`url(#ko${i})`,opacity:0},gF);const g=svgEl('g',{'clip-path':`url(#kp${i})`},f.g);f.im=svgEl('image',{href:`img/${f.src}.webp`,preserveAspectRatio:'xMidYMid slice'},g);f.op=0});
const cierre=(d,a,l)=>{const F=4000,[x0,y0]=[a[0],a[1]],[x1,y1]=[a[12],a[13]];
 return l==='arriba'?`${d}L${x1},${-F}L${x0},${-F}Z`:l==='abajo'?`${d}L${x1},${F}L${x0},${F}Z`:l==='izq'?`${d}L${-F},${y1}L${-F},${y0}Z`:l==='der'?`${d}L${F},${y1}L${F},${y0}Z`:`M${-F},${-F}H${F}V${F}H${-F}Z`};
const dDe=a=>`M${a[0]},${a[1]}C${a.slice(2,8).join()}C${a.slice(8,14).join()}`;
let desde=null,hacia=null,t0=0,vista=null;const DUR=1150;
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const mezcla=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t);
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const pO=$('#cintaO'),pP=$('#cintaP');
function pintar(t){
 const u=QUIETO?1:Math.min(1,(t-t0)/DUR),q=ease(u);
 vista={o:mezcla(desde.o,hacia.o,q),p:mezcla(desde.p,hacia.p,q),w:desde.w+(hacia.w-desde.w)*q};
 sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
 const amp=QUIETO?0:Math.min(1,vista.w/60)*(mob?2.5:7),par=mob||QUIETO?0:Math.min(1,vista.w/60)*14;
 const fijo=['conversaciones','el-bienestar'].includes(escenas[actual].id)?.25:1;
 const onda=(a,s)=>a.map((v,i)=>i<2||i>11?v:v+fijo*(Math.sin(t/1500+(i>>1)*.8+s)*amp+(i%2?sy:sx)*par*(s?1:-1)));
 const o=onda(vista.o,0).map(v=>+v.toFixed(1)),p=onda(vista.p,2).map(v=>+v.toFixed(1)),dO=dDe(o),dP=dDe(p);
 pO.setAttribute('d',dO);pP.setAttribute('d',dP);pO.style.strokeWidth=pP.style.strokeWidth=vista.w;
 for(const f of FOTOS){const id=escenas[actual].id,ver=f.e===id&&(!mob||f.m)&&u>.35;f.op+=((ver?1:0)-f.op)*(QUIETO?1:ver?.07:.25);
  f.g.setAttribute('opacity',f.op.toFixed(3));f.g.style.display=f.op<.01?'none':'';if(f.op<.01)continue;
  f.co.setAttribute('d',cierre(dO,o,mob&&f.mo||f.o));f.cp.setAttribute('d',cierre(dP,p,mob&&f.mp||(mob&&f.mo?0:f.p)))}
 pulsar(t);
}
/* Pulsos que viajan por las cintas al elegir un punto de contacto */
const pulsos=[];function lanzar(path,a,b){for(let i=0;i<4;i++)pulsos.push({path,a,b,i,t:performance.now()+i*130,el:svgEl('circle',{r:mob?0:11-i*1.6,opacity:0},$('#pulsos'))})}
function pulsar(t){for(let i=pulsos.length;i--;){const s=pulsos[i],u=(t-s.t)/900;if(u<0)continue;if(u>=1){s.el.remove();pulsos.splice(i,1);continue}
 const L=s.path.getTotalLength(),q=s.path.getPointAtLength(L*(s.a+(s.b-s.a)*ease(u)));s.el.setAttribute('cx',q.x);s.el.setAttribute('cy',q.y);s.el.setAttribute('opacity',Math.sin(u*Math.PI))}}

/* ---------- Redes arrastrables ---------- */
const redes=[];
function red(sel,centro,nodos){const el=$(sel),sv=svgEl('svg',{},el),c=document.createElement('div');c.className='centro';c.innerHTML=`<img src="img/${centro}.webp" alt="">`;
 const ci=$('img',c),r={el,sv,c,nodos:nodos.map((n,i)=>{const b=document.createElement('button');b.className='nodo';b.setAttribute('aria-label',n.t);b.style.setProperty('--c',n.c);b.innerHTML=`<img src="img/${n.i}.webp" alt="">`;
  const li=svgEl('path',{fill:'none',stroke:n.c,'stroke-width':5,'stroke-linecap':'round'},sv),pt=svgEl('circle',{r:9,fill:n.c},sv);
  const o={...n,b,li,pt,x:0,y:0,vx:0,vy:0,k:i,dr:null};el.append(b);
  b.onpointerdown=e=>{e.stopPropagation();b.setPointerCapture(e.pointerId);o.dr={px:e.clientX,py:e.clientY,x:o.x,y:o.y,m:0}};
  b.onpointermove=e=>{if(!o.dr)return;const s=mob?1:k,dx=(e.clientX-o.dr.px)/s,dy=(e.clientY-o.dr.py)/s;o.dr.m=Math.max(o.dr.m,Math.hypot(dx,dy));o.x=o.dr.x+dx;o.y=o.dr.y+dy;o.vx=o.vy=0};
  b.onpointerup=b.onpointercancel=()=>{o.fue=o.dr&&o.dr.m>8;o.dr=null};
  b.onclick=()=>{if(o.fue){o.fue=0;return}const on=!b.classList.contains('on');r.nodos.forEach(z=>z.b.classList.toggle('on',z===o&&on));o.vx+=(o.x-r.hx)*.05;o.vy+=(o.y-r.hy)*.05;
   if(sel==='#redMarcas'){ci.style.opacity=0;setTimeout(()=>{ci.src=`img/${on?n.i:centro}.webp`;ci.style.filter=on?'brightness(0) invert(1)':'';ci.style.opacity=1},230)}};
  return o})};el.append(c);redes.push(r);return r}
const P='#780265',O='#ff5b3e';
red('#redMarcas','l-prisa-b',[
 {t:'Caracol Radio',i:'l-caracol',c:P,d:[250,130],m:[60,60]},{t:'Tropicana',i:'l-tropicana',c:O,d:[130,320],m:[50,190]},{t:'Caracol Pódcast',i:'l-podcast',c:P,d:[130,530],m:[50,330]},{t:'Radioacktiva',i:'l-radioacktiva',c:O,d:[250,715],m:[60,460]},
 {t:'AS',i:'l-as',c:O,d:[800,130],m:[286,60]},{t:'El País América',i:'l-elpais',c:P,d:[920,320],m:[296,190]},{t:'LOS40',i:'l-los40',c:O,d:[920,530],m:[296,330]},{t:'Bésame',i:'l-besame',c:P,d:[800,715],m:[286,460]}]);
red('#redBesame','l-besame-c',[
 {t:'Mujer sonriendo',i:'b1',c:O,d:[190,170],m:[70,80]},{t:'Médico',i:'b2',c:P,d:[690,170],m:[276,80]},{t:'Madre e hija',i:'b3',c:O,d:[170,610],m:[64,390]},{t:'Mujer de perfil',i:'b4',c:O,d:[790,440],m:[284,300]},{t:'Hombre sonriendo',i:'b5',c:P,d:[590,710],m:[190,456]}]);
function mover(r,t){const A=r.el.id==='redMarcas',D=mob?(A?88:100):(A?172:230),C=mob?(A?120:120):(A?300:290),[W,Hh]=mob?[346,520]:(A?[1050,840]:[920,840]),f=mob?r.el.clientWidth/W:1;
 r.hx=W*f/2;r.hy=Hh/2;if(!A&&!mob){r.hx=460;r.hy=420}r.c.style.cssText=`width:${C}px;height:${C}px;transform:translate(${r.hx-C/2}px,${r.hy-C/2}px)`;
 for(const n of r.nodos){let [x,y]=mob?n.m:n.d;x*=f;if(!QUIETO){x+=Math.sin(t/1300+n.k*1.7)*(mob?3:8);y+=Math.cos(t/1500+n.k*2.1)*(mob?3:8)}
  if(!n.ini){n.x=r.hx;n.y=r.hy;n.ini=1}
  if(!n.dr){if(QUIETO){n.x=x;n.y=y}else{n.vx=(n.vx+(x-n.x)*.035)*.86;n.vy=(n.vy+(y-n.y)*.035)*.86;n.x+=n.vx;n.y+=n.vy}}
  n.b.style.width=n.b.style.height=D+'px';n.b.style.transform=`translate(${n.x-D/2}px,${n.y-D/2}px)`;
  const a=Math.atan2(n.y-r.hy,n.x-r.hx),x0=r.hx+Math.cos(a)*(C/2+16),y0=r.hy+Math.sin(a)*(C/2+16);
  n.li.setAttribute('d',`M${x0},${y0}Q${(x0+n.x)/2},${n.y} ${n.x},${n.y}`);n.pt.setAttribute('cx',x0);n.pt.setAttribute('cy',y0);n.pt.setAttribute('r',mob?5:10)}}

/* ---------- Rueda 360 ---------- */
const rueda=$('.rueda'),gajos=$$('.rueda button'),tabs=$$('.tabs button');let ang=Math.PI,meta=Math.PI,rd=null;
const marcar=i=>tabs.forEach((b,j)=>b.classList.toggle('on',j===i));
function irA(i){let m=Math.PI-i*Math.PI/2;while(m-ang>Math.PI)m-=2*Math.PI;while(m-ang<-Math.PI)m+=2*Math.PI;meta=m;marcar(i)}
tabs.forEach((b,i)=>b.onclick=()=>irA(i));gajos.forEach((b,i)=>b.onclick=()=>{if(!rd?.m)irA(i)});
const aRaton=e=>{const r=rueda.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
rueda.onpointerdown=e=>{e.stopPropagation();rd={a:aRaton(e),s:0,m:0,on:1}};
addEventListener('pointermove',e=>{if(!rd?.on)return;let a=aRaton(e),d=a-rd.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;rd.a=a;rd.s+=Math.abs(d);if(rd.s>.06)rd.m=1;meta+=d;ang=meta});
addEventListener('pointerup',()=>{if(!rd?.on)return;rd.on=0;if(rd.m){const i=((Math.round((Math.PI-meta)/(Math.PI/2))%4)+4)%4;irA(i)}setTimeout(()=>rd=null,0)});
function girar(){ang+=QUIETO?meta-ang:(meta-ang)*.09;const S=mob?340:760,r=mob?115:R,c=S/2;
 gajos.forEach((b,i)=>{const a=ang+i*Math.PI/2,f=(1-Math.cos(a))/2,D=(mob?92:170)+(mob?18:70)*f*f*f;b.style.width=b.style.height=D+'px';b.style.transform=`translate(${c+Math.cos(a)*r-D/2}px,${c+Math.sin(a)*r-D/2}px)`})}

/* ---------- Mapa ---------- */
const REG={andina:['ant','san','nsa','boy','cun','dc','cal','ris','qui','tol','hui'],pacifica:['cho','vac','cau','nar'],costa:['lag','mag','atl','ces','bol','suc','cor']};
const mapa=$('.mapa'),ms=$('.mapa svg'),mo=$('.mapa output'),NOMBRE={andina:'Región Andina',pacifica:'Región Pacífica',costa:'Región Costa',nacional:'Cobertura nacional'};let foco=null;
const deptos=MAPA.map(([id,n,d])=>{const r=Object.keys(REG).find(q=>REG[q].includes(id))||'nacional',p=svgEl('path',{d,class:r},ms);p.dataset.r=r;
 p.onpointerenter=p.onpointermove=e=>{const b=mapa.getBoundingClientRect(),s=mob?1:k;mo.textContent=n;mo.style.opacity=1;mo.style.left=(e.clientX-b.left)/s+'px';mo.style.top=(e.clientY-b.top)/s+'px'};p.onpointerleave=()=>mo.style.opacity=0;
 p.onclick=()=>enfocar(foco===r?null:r);p.dataset.id=id;return p});
function enfocar(r){foco=r;mapa.classList.toggle('foco',!!r&&r!=='nacional');deptos.forEach(p=>p.classList.toggle('on',p.dataset.r===r));$$('.leyenda button').forEach(b=>{const on=b.dataset.r===r;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
$$('.leyenda button').forEach(b=>b.onclick=()=>enfocar(foco===b.dataset.r?null:b.dataset.r));
[['Barranquilla','atl',.45,.2,-95,-12],['Medellín','ant',.62,.62,-120,-14],['Bogotá','dc',.5,.25,105,4],['Cali','vac',.62,.72,-105,14]].forEach(([n,id,fx,fy,dx,dy])=>{
 const b=deptos.find(p=>p.dataset.id===id).getBBox(),x=b.x+b.width*fx,y=b.y+b.height*fy,g=svgEl('g',{},ms),w=mob?150:n.length*10+36;
 svgEl('line',{x1:x,y1:y,x2:x+dx,y2:y+dy,stroke:P,'stroke-width':2},g);svgEl('rect',{x:x+dx-w/2,y:y+dy-16,width:w,height:32,rx:16},g);svgEl('text',{x:x+dx,y:y+dy+6},g).textContent=n;svgEl('circle',{cx:x,cy:y,r:7},g)});
function contar(){$$('#balance-2026 [data-n]').forEach(e=>{const n=+e.dataset.n,d=+(e.dataset.d||0),f=v=>v.toLocaleString('es-CO',{minimumFractionDigits:d,maximumFractionDigits:d})+(e.dataset.s||'');if(EDITAR)return;if(QUIETO){e.textContent=f(n);return}
 const t=performance.now()+400,c=++e.v||(e.v=1);(function p(){if(e.v!==c)return;const u=Math.max(0,Math.min(1,(performance.now()-t)/1500));e.textContent=f(n*(1-(1-u)**4));u<1&&requestAnimationFrame(p)})()})}

/* ---------- Selecciones simples ---------- */
const elegir=(sel,fn,ev='onclick')=>{const L=$$(sel);L.forEach((b,i)=>b[ev]=()=>{L.forEach(z=>z.classList.toggle('on',z===b));fn&&fn(i)})};
elegir('.objs button');elegir('.caps button');elegir('.agenda article');elegir('.agenda article',0,'onfocusin');
$$('.agenda article').forEach(a=>a.addEventListener('focusin',()=>a.click()));
elegir('.exp button',i=>mob||(i===1?lanzar(pO,1,0):lanzar(pP,.5,i?1:0)));
const mk=$$('mark');elegir('.tri button',i=>mk.forEach((m,j)=>m.classList.toggle('on',i===j)));

/* ---------- Navegación ---------- */
const pts=$('#puntos'),lista=$('#menu ol'),menu=$('#menu'),bM=$('#bMenu');
escenas.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',s.dataset.t);b.title=s.dataset.t;b.onclick=()=>ir(i);pts.append(b);
 const l=document.createElement('li'),q=document.createElement('button');q.textContent=s.dataset.t;q.onclick=()=>ir(i);l.append(q);lista.append(l)});
function abrir(v){menu.hidden=!v;bM.setAttribute('aria-expanded',v);bM.textContent=v?'Cerrar':'Contenido'}bM.onclick=()=>abrir(menu.hidden);
function ir(i,ya){i=Math.max(0,Math.min(escenas.length-1,i));abrir(false);if(i===actual&&!ya)return;actual=i;
 escenas.forEach((s,j)=>{s.classList.toggle('ver',j===i);s.inert=j!==i});escenas[i].scrollTop=0;
 [...pts.children].forEach((b,j)=>{b.className=j===i?'on':j<i?'ya':'';b.toggleAttribute('aria-current',j===i)});$$('button',lista).forEach((b,j)=>b.classList.toggle('on',j===i));
 $('#bAtras').disabled=!i;$('#bSig').disabled=i===escenas.length-1;
 hacia=poseDe(i);desde=ya||!vista?hacia:vista;t0=performance.now();
 const id=escenas[i].id;if(id==='balance-2026')contar();if(id==='marcas'||id==='besame')redes[id==='marcas'?0:1].nodos.forEach(n=>{n.ini=0;n.vx=n.vy=0});
 try{history.replaceState(null,'','#'+id)}catch{}}
$$('[data-ir]').forEach(b=>b.onclick=()=>ir(+b.dataset.ir));$('#bAtras').onclick=()=>ir(actual-1);$('#bSig').onclick=()=>ir(actual+1);
$('#bFull').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():raiz.requestFullscreen?.();p?.catch?.(()=>{})};
addEventListener('keydown',e=>{if(e.target.isContentEditable||e.target.matches('input,textarea')||!$('#edPanel').hidden)return;if(['ArrowRight','PageDown'].includes(e.key))ir(actual+1);else if(['ArrowLeft','PageUp'].includes(e.key))ir(actual-1);else if(e.key==='Home')ir(0);else if(e.key==='End')ir(99);else if(e.key==='Escape')abrir(false);else if(e.key===' '&&!e.target.closest('button,article')){e.preventDefault();ir(actual+1)}});
let rueda0=0;addEventListener('wheel',e=>{if(mob||!menu.hidden||!$('#edPanel').hidden||e.ctrlKey)return;const n=performance.now(),d=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(d)<18||n-rueda0<1100)return;rueda0=n;ir(actual+Math.sign(d))},{passive:true});
let tx=null;addEventListener('touchstart',e=>{tx=e.target.closest('.nodo,.rueda,input,#menu')?null:[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
addEventListener('touchend',e=>{if(!tx)return;const dx=e.changedTouches[0].clientX-tx[0],dy=e.changedTouches[0].clientY-tx[1];if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy))ir(actual-Math.sign(dx))},{passive:true});
addEventListener('hashchange',()=>{const i=escenas.findIndex(s=>'#'+s.id===location.hash);if(i>=0)ir(i)});

/* ---------- Encuadre ---------- */
function medir(){const w=innerWidth,h=innerHeight;mob=w<820||w/h<.95;raiz.className=mob?'mob':'desk';
 if(mob){k=Math.min(w/390,h/740);X=(w-390*k)/2;Y=0;H=h/k;raiz.style.setProperty('--k',k);$('#stage').style.transform=''}else{const util=h-58;k=Math.min(w/1600,util/900);X=(w-1600*k)/2;Y=(util-900*k)/2;ex=X/k;ey=Math.max(Y,0)/k;$('#stage').style.transform=`translate(${X}px,${Y}px) scale(${k})`}
 $('#mundo').setAttribute('transform',`translate(${X} ${Y}) scale(${k})`);
 FOTOS.forEach(f=>{const r=(mob?f.m:f.d)?.();f.im.setAttribute('href',`img/${mob&&f.ms||f.src}.webp`);if(r)['x','y','width','height'].forEach((a,i)=>f.im.setAttribute(a,r[i]))});
 if(vista){hacia=desde=poseDe(actual);const ag=$('.agenda');ag&&fija()}}
function fija(){if(mob)return;const a=$$('.agenda article')[2];$('.agenda').style.setProperty('--fija',a.offsetLeft+a.offsetWidth+20+'px')}
addEventListener('resize',medir);medir();
const ini=escenas.findIndex(s=>'#'+s.id===location.hash);ir(ini<0?0:ini,true);
(function cuadro(t){pintar(t);const id=escenas[actual].id;if(id==='marcas')mover(redes[0],t);if(id==='besame')mover(redes[1],t);if(id==='ecosistema-360')girar();if(id==='eventos')fija();requestAnimationFrame(cuadro)})(performance.now());
})();
