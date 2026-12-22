// Planeta: cada continente es una marca (data/marcas.json) y Colombia es el país central.
const Planeta=(()=>{
const POS={CRC:[-46,30],L40:[4,53],RAD:[49,27],BES:[47,-25],TRO:[-4,-53],AS:[-49,-24]},EXAG=3,CEN=[-73.2,4.3];
let cv,cx,W=0,H=0,K=1,rot=[0,0],zoom=1,meta=[0,0],libre=0,drag=null,hov=null,tierras=[],onGo=()=>{},t0=0,anim=null,vis=true,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,((s^s>>>13)>>>0)/4294967296);
const dest=([lo,la],d,b)=>{const r=Math.PI/180,A=la*r,D=d*r,B=b*r,y=Math.asin(Math.sin(A)*Math.cos(D)+Math.cos(A)*Math.sin(D)*Math.cos(B));return[lo+Math.atan2(Math.sin(B)*Math.sin(D)*Math.cos(A),Math.cos(D)-Math.sin(A)*Math.sin(y))/r,y/r]};
const isla=(c,R,seed,n=96)=>{const q=rnd(seed),w=[2,3,4,5,7,9,13].map(k=>[k,q()*6.28,(.34-.018*k)/Math.sqrt(k)*(.7+q()*.6)]);const p=[];for(let i=0;i<n;i++){const a=i/n*360;p.push(dest(c,R*(1+w.reduce((s,[k,f,m])=>s+m*Math.sin(k*a*Math.PI/180+f),0)),a))}p.push(p[0]);return p};
const poli=r=>{const g={type:'Polygon',coordinates:[r]};if(d3.geoArea(g)>2*Math.PI)g.coordinates[0].reverse();return g};
const mez=(h,k)=>{const n=parseInt(h.slice(1),16);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k)).join()+')'};
const forma=(id)=>isla(POS[id]||[0,0],17.5,id.charCodeAt(0)*977+id.charCodeAt(1)*31);
function preparar(marcas,m){tierras=marcas.map(x=>{const c=POS[x.id],s=x.id.charCodeAt(0)*977+x.id.charCodeAt(1)*31;return{id:x.id,n:x.nombre,c,color:x.color,tinta:x.tinta,ac:x.acento,g:poli(isla(c,17.5,s)),in1:poli(isla(c,12.5,s)),in2:poli(isla(c,7,s)),is:[poli(isla(dest(c,23,s%360),2.2,s+3,30)),poli(isla(dest(c,24,(s*7)%360),1.4,s+9,24))]}});
const pr=([a,b])=>[(a-CEN[0])*EXAG,(b-CEN[1])*EXAG];tierras.push({id:'COL',n:'Colombia',c:[0,-1],color:'#7DB928',tinta:'#fff',g:poli(m.colombia.map(pr)),is:[],ciudades:Object.values(m.ciudades).map(pr)});
const q=rnd(77);for(let i=0;i<26;i++){const l=[80+q()*200,-60+q()*120];tierras.unshift({deco:1,c:l,g:poli(isla(l,2+q()*6,i*91+5,40)),color:'#2f93a6',is:[]})}}
const P=()=>d3.geoOrthographic().translate([W/2,H/2]).rotate([-rot[0],-rot[1]]).clipAngle(90).precision(.6);
const estrellas=(()=>{const q=rnd(5);return Array.from({length:120},()=>[q(),q(),q()])})();
function pinta(t){const R=Math.min(W,H)*.405*zoom,p=P().scale(R),ph=d3.geoPath(p,cx);cx.setTransform(K,0,0,K,0,0);cx.clearRect(0,0,W,H);
cx.fillStyle='#fff';for(const[a,b,c]of estrellas){cx.globalAlpha=.2+c*.5;cx.fillRect(a*W,b*H,c>.85?2:1.2,c>.85?2:1.2)}cx.globalAlpha=1;
const X=W/2,Y=H/2;let g=cx.createRadialGradient(X,Y,R*.96,X,Y,R*1.2);g.addColorStop(0,'rgba(120,214,232,.55)');g.addColorStop(.35,'rgba(90,180,205,.18)');g.addColorStop(1,'rgba(90,180,205,0)');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,R*1.2,0,7);cx.fill();
g=cx.createRadialGradient(X-R*.35,Y-R*.42,R*.08,X,Y,R);g.addColorStop(0,'#38a9c0');g.addColorStop(.55,'#137089');g.addColorStop(1,'#07394a');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,R,0,7);cx.fill();
cx.strokeStyle='rgba(255,255,255,.10)';cx.lineWidth=1;cx.beginPath();ph(d3.geoGraticule().step([20,20])());cx.stroke();
for(const e of tierras){if(d3.geoDistance(e.c,rot)>2)continue;const on=hov===e.id,al=e.deco?.012:on?.05:.03,N=e.deco?2:6;
cx.fillStyle='rgba(2,28,38,.34)';p.scale(R).translate([X+R*.022,Y+R*.034]);cx.beginPath();ph(e.g);e.is.forEach(ph);cx.fill();p.translate([X,Y]);
cx.fillStyle=mez(e.color,-.42);for(let i=0;i<N;i++){p.scale(R*(1+al*i/N));cx.beginPath();ph(e.g);e.is.forEach(ph);cx.fill()}
p.scale(R*(1+al));cx.fillStyle=e.color;cx.beginPath();ph(e.g);e.is.forEach(ph);cx.fill();
if(e.deco)continue;cx.lineWidth=on?3:1.6;cx.strokeStyle=e.id=='L40'?'#F08A24':on?'#fff':mez(e.color,.45);cx.stroke();
if(e.in1){cx.fillStyle=mez(e.color,e.id=='AS'?-.05:.09);cx.beginPath();ph(e.in1);cx.fill();cx.fillStyle=mez(e.color,e.id=='AS'?-.1:.18);cx.beginPath();ph(e.in2);cx.fill()}
if(e.ciudades)e.ciudades.forEach((c,i)=>{if(d3.geoDistance(c,rot)>1.5)return;const[x,y]=p(c),pu=quieto?0:(Math.sin(t/600+i*1.7)+1)/2;cx.fillStyle='rgba(255,255,255,'+(.28*pu)+')';cx.beginPath();cx.arc(x,y,R*.02,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,Math.max(1.8,R*.0075),0,7);cx.fill()});}
g=cx.createRadialGradient(X-R*.4,Y-R*.48,R*.3,X,Y,R*1.03);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(.78,'rgba(2,20,28,.12)');g.addColorStop(1,'rgba(2,20,28,.55)');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,R*1.03,0,7);cx.fill();
p.scale(R*1.03);cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';
for(const e of tierras){if(e.deco)continue;const d=d3.geoDistance(e.c,rot);if(d>1.25)continue;const[x,y]=p(e.id=='COL'?[1,3]:e.c),f=Math.max(13,R*(e.id=='COL'?.098:.072)*(.55+.45*Math.cos(d)));cx.font='900 '+f+'px "Red Hat Display",sans-serif';const li=e.n.length>10&&e.n.includes(' ')?e.n.split(' '):[e.n];li.forEach((s,i)=>{const yy=y+(i-(li.length-1)/2)*f*.98;cx.strokeStyle=e.tinta=='#fff'?mez(e.color,-.5):e.color;cx.lineWidth=f*.2;cx.strokeText(s,x,yy);cx.fillStyle=e.tinta;cx.fillText(s,x,yy)})}}
function cuadro(t){if(!vis){anim=null;return}const dt=Math.min(50,t-t0);t0=t;if(!drag&&!vuelo){if(libre>0)libre-=dt;else{const o=quieto?[0,0]:[Math.sin(t/5200)*7,Math.sin(t/7300)*3];rot[0]+=(o[0]-rot[0])*dt*.0016;rot[1]+=(o[1]-rot[1])*dt*.0016}}if(vuelo)vuelo(t);pinta(t);anim=requestAnimationFrame(cuadro)}
let vuelo=null;const arranca=()=>{if(!anim&&vis)anim=requestAnimationFrame(t=>{t0=t;cuadro(t)})};
const toca=(x,y)=>{const R=Math.min(W,H)*.405*zoom,ll=P().scale(R*1.03).invert([x,y]);if(!ll||isNaN(ll[0])||Math.hypot(x-W/2,y-H/2)>R*1.03)return null;for(let i=tierras.length;i--;){const e=tierras[i];if(!e.deco&&d3.geoContains(e.g,ll))return e.id}return null};
function irA(id){const e=tierras.find(x=>x.id==id);if(quieto||!e)return onGo(id);const a=[...rot],b=e.c;let s=null;vuelo=t=>{s??=t;const k=Math.min(1,(t-s)/620),q=k*k*(3-2*k);rot=[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];zoom=1+q*1.1;if(k==1){vuelo=null;onGo(id)}}}
function monta(el,marcas,m,go){cv=el;cx=cv.getContext('2d');onGo=go;preparar(marcas,m);
const ro=new ResizeObserver(()=>{W=cv.clientWidth;H=cv.clientHeight;K=Math.min(2,devicePixelRatio||1);cv.width=W*K;cv.height=H*K;if(W)pinta(performance.now())});ro.observe(cv);
const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;arranca()});io.observe(cv);
cv.onpointerdown=e=>{drag={x:e.offsetX,y:e.offsetY,r:[...rot],m:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag){const dx=e.offsetX-drag.x,dy=e.offsetY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));if(drag.m>6){const s=90/(Math.min(W,H)*.405);rot=[drag.r[0]-dx*s*.75,Math.max(-70,Math.min(70,drag.r[1]+dy*s*.75))]}}else{hov=toca(e.offsetX,e.offsetY);cv.style.cursor=hov?'pointer':'grab'}};
cv.onpointerup=e=>{const d=drag;drag=null;libre=3500;if(d&&d.m<=6){const id=toca(e.offsetX,e.offsetY);if(id)irA(id)}};cv.onpointercancel=()=>{drag=null};cv.onpointerleave=()=>{hov=null};
document.fonts?.ready.then(()=>W&&pinta(0));arranca()}
return{monta,reinicia(){zoom=1;rot=[0,0];vuelo=null},silueta(id){const r=forma(id),c=POS[id];const o=d3.geoAzimuthalEqualArea().rotate([-c[0],-c[1]]).scale(180).translate([75,75]);return'<svg viewBox="0 0 150 150" aria-hidden="true"><path fill="currentColor" d="'+d3.geoPath(o)(poli(r))+'"/></svg>'}}})();
