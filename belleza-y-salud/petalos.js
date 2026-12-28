import * as T from 'three';
const caja=document.querySelector('#escena3d');
try{
const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.NeutralToneMapping;
const cam=new T.PerspectiveCamera(30,1,.1,60),E=new T.Scene();
/* estudio de luz: cajas suaves que se reflejan en el esmalte */
const est=new T.Scene();est.background=new T.Color(0xcdb2dc);
[[0,6,2,7,2,7],[-7,1,3,2,7,5],[7,3,-1,2,6,4],[0,-6,0,9,3,1.1]].forEach(([x,y,z,w,h,i])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);est.add(m)});
E.environment=new T.PMREMGenerator(r).fromScene(est,.03).texture;
const sol=new T.DirectionalLight(0xffffff,1.6);sol.position.set(-3,5,6);E.add(sol);
const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.24,clearcoat:1,clearcoatRoughness:.06,...o});
/* pétalo: círculo con una punta */
const f=new T.Shape();f.moveTo(-1,0);f.lineTo(-1,-1.62);f.bezierCurveTo(-.72,-1.16,-.3,-1.04,.18,-.984);f.absarc(0,0,1,-1.39,Math.PI,false);
const geo=new T.ExtrudeGeometry(f,{depth:.06,bevelEnabled:true,bevelSize:.3,bevelThickness:.34,bevelOffset:-.3,bevelSegments:14,curveSegments:48});geo.center();
const G=new T.Group();E.add(G);
const pet=(c,x,y,z,s,giro,volt,k)=>{const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.set(s*volt,s,s);m.rotation.z=giro;m.userData={x,y,z,k,g:giro,v:0};G.add(m);return m};
const P=[pet(0x6a2fc0,-.95,1.62,.1,1,0,1,'caracol'),pet(0xf2305f,-.78,-.12,.62,1,-Math.PI,-1,'besame'),pet(0xc07ddb,.95,.62,-.1,.88,Math.PI,1,'los40'),pet(0xe0128c,.98,-1.66,.35,.88,Math.PI,-1,'impresentables')];
/* objetos: labial, micrófono, esmalte, audífonos */
const oro=mat(0xf3c9a5,{metalness:1,roughness:.2}),negro=mat(0x24061d),cil=(a,b,h,m,y)=>{const c=new T.Mesh(new T.CylinderGeometry(a,b,h,48),m);c.position.y=y;return c};
const labial=new T.Group();labial.add(cil(.27,.27,.62,negro,-.5),cil(.22,.22,.36,oro,0));
{const g=new T.CylinderGeometry(.17,.17,.6,48,12);const p=g.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>.05)p.setY(i,p.getY(i)-(p.getX(i)+.17)*.95*((p.getY(i)-.05)/.25))}g.computeVertexNormals();const b=new T.Mesh(g,mat(0xd90f55));b.position.y=.42;labial.add(b)}
const mic=new T.Group();mic.add(cil(.17,.11,1.05,negro,-.5),cil(.21,.19,.14,mat(0xf2305f),.08));{const b=new T.Mesh(new T.SphereGeometry(.33,40,30),mat(0xe9e2ee,{metalness:.9,roughness:.38,clearcoat:.2}));b.position.y=.38;const a=new T.Mesh(new T.TorusGeometry(.33,.035,12,60),oro);a.rotation.x=Math.PI/2;a.position.y=.38;const w=new T.Mesh(new T.SphereGeometry(.337,20,14),new T.MeshBasicMaterial({color:0x7a6684,wireframe:true}));w.position.y=.38;mic.add(b,a,w)}
const esm=new T.Group();{const l=[[0,-.42],[.3,-.42],[.38,-.36],[.38,.02],[.3,.16],[.14,.22],[.14,.28],[0,.28]].map(p=>new T.Vector2(...p));esm.add(new T.Mesh(new T.LatheGeometry(l,60),mat(0x8a3fd0)),cil(.13,.16,.62,mat(0xffffff),.56))}
const aud=new T.Group();{const a=new T.Mesh(new T.TorusGeometry(.5,.06,18,60,Math.PI),mat(0xffffff));aud.add(a);[-1,1].forEach(s=>{const c=cil(.24,.24,.16,mat(0x6a2fc0),0);c.rotation.z=Math.PI/2;c.position.set(s*.5,-.08,0);const e=cil(.2,.2,.12,mat(0xf2305f),0);e.rotation.z=Math.PI/2;e.position.set(s*.4,-.08,0);aud.add(c,e)})}
const O=[[labial,2.25,-.05,.9,-.42,1.05],[mic,-2.35,.2,.8,.5,1.1],[esm,-1.5,-1.95,1.1,.28,1],[aud,1.55,2.1,.5,-.3,1.15]];
O.forEach(([g,x,y,z,a,s])=>{g.position.set(x,y,z);g.rotation.z=a;g.scale.setScalar(s);G.add(g)});
[[2.5,1.4,-1,.2,0xf2305f],[-2.5,2.1,-1,.26,0xe0128c],[2.45,-1.5,-.6,.24,0x6a2fc0],[-2.7,-1.15,-.8,.18,0xffffff]].forEach(([x,y,z,s,c],i)=>{const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.z=i*1.6;G.add(m);O.push([m,x,y,z,i*1.6,s])});
caja.append(r.domElement);document.body.classList.add('con3d');
const mide=()=>{const w=caja.clientWidth,h=caja.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.position.z=Math.max(12.2,12.6/Math.min(1.1,cam.aspect));cam.updateProjectionMatrix();pinta(0)};
let mx=0,my=0,cx=0,cy=0,enc=null,vis=true;const ray=new T.Raycaster(),v=new T.Vector2();
const pinta=t=>{cx+=(mx-cx)*.06;cy+=(my-cy)*.06;G.rotation.set(cy*.28,cx*.42-.12,0);
 P.forEach((m,i)=>{const u=m.userData;u.v+=((m===enc?1:0)-u.v)*.12;m.position.set(u.x,u.y+Math.sin(t*.9+i*1.4)*.05,u.z+u.v*.55);m.rotation.y=Math.sin(t*.7+i)*.1;m.rotation.z=u.g+u.v*.16});
 O.forEach(([g,x,y,,a],i)=>{g.position.y=y+Math.sin(t*1.1+i*1.9)*.1;g.rotation.y=t*.35+i;g.rotation.z=a+Math.sin(t*.8+i)*.08});r.render(E,cam)};
const busca=e=>{const b=r.domElement.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(v,cam);return ray.intersectObjects(P)[0]?.object||null};
addEventListener('pointermove',e=>{if(!vis)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;enc=busca(e);r.domElement.style.cursor=enc?'pointer':''});
r.domElement.addEventListener('click',e=>{const m=busca(e);if(!m)return;m.userData.k==='impresentables'?document.querySelector('#impresentables').scrollIntoView():irMarca(m.userData.k)});
new ResizeObserver(mide).observe(caja);new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(caja);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)r.setAnimationLoop(t=>{if(vis)pinta(t/1000)});
}catch(e){document.body.classList.remove('con3d')}
