// Buscador: indexa el contenido de todos los JSON, no solo títulos.
const Busca=(()=>{
const VAC=new Set('a al con cual cuales cuanto cuanta cuestan cuesta cuestas de del donde el ella en encuentro es esta este hay la las lo los me mi nuestra nuestras nuestros o para por puedo que quiere quiero se si sobre son su sus tenemos tiene tienen un una unos vale y llegar marca marcas necesito busco oportunidades proximamente proximos disponibles precio tarifa tarifas'.split(' '));
const SIN={cuna:['cuña'],spot:['cuña'],cunas:['cuña'],argumentario:['argumentarios'],evento:['eventos'],joven:['jovenes','genz','universidades','colegios'],futbol:['deporte','deportes','as'],mama:['madre','madres'],papa:['padres','padre'],podcast:['audio'],rock:['radioacktiva'],patrocinio:['cupo','patrocinador'],mediakit:['media','kit'],mujer:['mujeres','femenino'],navidad:['navideno','aguinaldos','diciembre']};
const nor=s=>String(s??'').normalize('NFD').replace(/ñ/g,'n').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/los\s+40/g,'los40').replace(/radio\s?activa/g,'radioacktiva').replace(/[^a-z0-9+"]+/g,' ').trim();
const raiz=w=>w.length>4?w.replace(/(es|s)$/,''):w;const tok=s=>nor(s).split(' ').filter(Boolean).map(raiz);
let docs=[],MA=[],CI=[],T=[];
function indexa(d){MA=d.marcas.map(m=>[m.id,m.id=='CRC'?['caracol']:m.id=='AS'?['as']:[raiz(nor(m.nombre))]]);T=d.tarifas.filas;CI=[...new Set(T.map(t=>t.ciudad).concat(Object.keys(d.meta.ciudades)))].filter(c=>c!='Digital');
const n=id=>d.marcas.find(m=>m.id==id)?.nombre||'Prisa Media',ad=(tipo,ti,marca,desc,txt,ir,x={})=>docs.push({tipo,ti,marca,desc,ir,a:' '+tok(ti+' '+n(marca)+' '+tipo+' '+(x.ciudad||'')).join(' ')+' ',b:' '+tok(desc+' '+txt).join(' ')+' ',...x});
d.marcas.forEach(m=>{ad('Marca',m.nombre,m.id,m.lema,[m.que,m.publico,...m.argumentos,...m.afin.map(a=>a[0]),'argumentario audiencia programas secciones'].join(' '),'#marca-'+m.slug);m.programas.forEach(p=>ad('Programa',p.nombre,m.id,p.horario+(p.descripcion?'. '+p.descripcion:''),'programa seccion contenido '+(p.radio?'oyentes audiencia':''),'#marca-'+m.slug))});
d.eventos.forEach(e=>ad('Evento',e.nombre,e.marca,e.descripcion,[e.tipo,e.oportunidad,'evento patrocinio',e.marcas?.map(n).join(' ')].join(' '),'#eventos',{ciudad:e.ciudad,ev:e}));
d.formatos.forEach(f=>ad('Formato',f.nombre,f.marcas.length==1?f.marcas[0]:'PRISA',f.que,[f.como,f.categoria,'formato solucion',f.marcas.map(n).join(' ')].join(' '),'#formatos'));
d.recursos.archivos.forEach(r=>ad(r.categoria,r.nombre,r.marca,r.descripcion,[r.tipo,'documento',/pptx/i.test(r.tipo)?'presentacion comercial':'',r.categoria].join(' '),r.url,{ciudad:r.ciudad,fecha:r.fecha,ext:1}));
Object.keys(d.meta.ciudades).forEach(c=>ad('Ciudad',c,'PRISA','Marcas, diales, audiencia y tarifas en '+c,'ciudad emisoras cobertura','#colombia',{ciudad:c}))}
function entidades(q){const s=' '+tok(q).join(' ')+' ',m=MA.filter(([,k])=>k.some(x=>s.includes(' '+x+' '))).map(x=>x[0]),c=CI.filter(c=>c.split(/, | y /).some(p=>s.includes(' '+tok(p).join(' ')+' ')));return{m,c,s}}
function busca(q,tipo){const{m,c,s}=entidades(q);let w=tok(q).filter(x=>!VAC.has(x)&&x.length>1);const raw=nor(q),precio=/cuest|precio|tarif|vale|valor|cuan/.test(raw),esE=/event|proxim/.test(raw);
if(!w.length)w=tok(q);const nomb=new Set(MA.filter(x=>m.includes(x[0])).flatMap(x=>x[1]).concat(['radio','colombia'],c.flatMap(tok)));const libres=w.filter(x=>!nomb.has(x));
const out=[];for(const d of docs){if(tipo&&d.tipo!=tipo)continue;let p=0,hit=0;if(m.length){if(m.includes(d.marca))p+=5;else if(d.marca=='PRISA')p-=1;else continue}if(c.length){if(c.includes(d.ciudad))p+=6;else if(d.ciudad)continue}
for(const x of libres){const al=[x,...(SIN[x]||[]).map(raiz)];let v=0;for(const y of al){const k=y==x?1:.55;if(d.a.includes(' '+y+' '))v=Math.max(v,8*k);else if(d.a.includes(' '+y))v=Math.max(v,5*k);else if(d.b.includes(' '+y))v=Math.max(v,3*k)}if(v)hit++;p+=v}
if(libres.length&&!hit)continue;if(!libres.length&&!m.length&&!c.length)continue;p*=libres.length?(.4+.6*hit/libres.length):1;if(d.tipo=='Marca'&&m.includes(d.marca))p+=4;if(esE&&d.ev)p+=5+(d.ev.orden||0);if(d.fecha>'2026-06')p+=.6;out.push([p,d])}
out.sort((a,b)=>b[0]-a[0]);
let tar=null;const FO=[[/cuna|spot/,/Cuña|Spot/],[/seccion/,/ección/],[/remoto/,/emoto/],[/patrocin/,/atrocinio/],[/individual/,/Individual/],[/brand|toma/,/Brand Day/],[/directo/,/Directo/],[/video/,/Video|Video sección/],[/senal/,/Señales/],[/display|banner/,/isplay/]].find(f=>f[0].test(raw));
if(!tipo&&(precio||FO&&m.length&&!/^(que|cual|donde)/.test(raw))){tar=T.filter(t=>(!m.length||m.includes(t.marca))&&(!c.length||c.includes(t.ciudad))&&(!FO||FO[1].test(t.formato)));if(!m.length&&!c.length&&!FO)tar=null;if(tar)tar={filas:tar,m:m[0],c:c[0],pf:FO}}
return{res:out.slice(0,40).map(x=>x[1]),tar,m,c}}
const sug=q=>{const n=nor(q);if(n.length<2)return[];return[...new Set(docs.filter(d=>d.tipo!='Argumentario'&&nor(d.ti).split(' ').some(w=>w.startsWith(n.split(' ').pop()))).map(d=>d.ti))].slice(0,5)};
return{indexa,busca,sug,nor}})();
