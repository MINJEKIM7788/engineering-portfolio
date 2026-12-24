// Shared parts of the simulators: a 3D stage you can turn, name tags, colours that follow light and dark mode, and buttons you can hold.
import * as THREE from './three.module.min.js';
import {makeKit} from './kit.js';
import {board,$,fmt,report,testing,still,calm,errors} from './lab.js';
export {THREE,board,$,fmt,report,testing,still,calm,errors};

// ---------- colours: read from the page style, so charts change with light and dark mode ----------
const probe=document.createElement('i');probe.hidden=true;document.body.append(probe);
export const T={};
// A colour from page.css as the browser shows it now, light or dark.
export const css=n=>{probe.style.color='var(--'+n+')';return getComputedStyle(probe).color};
export function theme(){for(const n of ['ink','mut','line','hot','blue','panel','good','bg','sky']){probe.style.color='var(--'+n+')';T[n]=getComputedStyle(probe).color}return T}
// Runs f when the visitor changes between light and dark, on the computer or with the button in the top bar.
export const onLook=f=>{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',f);addEventListener('look',f)};
theme();onLook(theme);

// ---------- small page helpers ----------
export function slider(home,name,min,max,step,value,show,change){const l=document.createElement('label');l.className='ctl';l.innerHTML='<span></span><output></output><input type="range">';const [a,o,i]=l.children;a.textContent=name;Object.assign(i,{min,max,step});i.value=value;const put=()=>o.textContent=show(+i.value);i.oninput=()=>{put();change(+i.value)};put();home.append(l);return {input:i,label:l,get value(){return +i.value},set(v){i.value=v;put()}}}
export function hold(b,act){let id=0;const stop=()=>{clearTimeout(id);id=0},go=wait=>{act();id=setTimeout(()=>go(70),wait)};b.addEventListener('pointerdown',e=>{if(e.button)return;stop();go(380)});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}})}
export const say=(el,text,kind)=>{if(el.textContent!==text)el.textContent=text;const c=kind||'';if(el.dataset.kind!==c){el.dataset.kind=c}};
// The next picture is ordered first, so one mistake or a reset of the graphics chip cannot stop the page.
export function loop(frame){let last=performance.now(),told=false;const go=ms=>{requestAnimationFrame(go);const dt=Math.min(.1,Math.max(0,(ms-last)/1000));last=ms;try{frame(dt)}catch(e){if(!told){told=true;setTimeout(()=>{throw e})}}};requestAnimationFrame(go)}

// A chart with a grid, axes and lines. lines: [[points],[colour],[width],[dash]]
export function chart(b,{x,y,xt,yt,xl,yl,lines=[],bands=[],marks=[],pad=[52,14,16,46]}){b.fit();const [l,t,r,bo]=pad,X=v=>l+(b.w-l-r)*(v-x[0])/(x[1]-x[0]),Y=v=>t+(b.h-t-bo)*(1-(v-y[0])/(y[1]-y[0]));
 for(const [a,c,col] of bands)b.rect(X(x[0]),Y(Math.min(c,y[1])),X(x[1])-X(x[0]),Math.max(1,Y(Math.max(a,y[0]))-Y(Math.min(c,y[1]))),col);
 for(const v of yt){b.line(l,Y(v),b.w-r,Y(v),T.line);b.text(typeof v==='number'?fmt(v,yt.some(q=>q%1)?1:0):v,l-8,Y(v)+5,T.mut,14,'right')}
 for(const v of xt)b.text(fmt(v,xt.some(q=>q%1)?1:0),X(v),b.h-bo+18,T.mut,14,'center');
 if(xl)b.text(xl,b.w-r,b.h-7,T.mut,14,'right');if(yl)b.text(yl,l+4,t+12,T.ink,15,'left',600);
 b.ctx.save();b.ctx.beginPath();b.ctx.rect(l,t-4,b.w-l-r+6,b.h-t-bo+8);b.ctx.clip();
 for(const [p,col,w,dash] of lines)if(p.length>1){b.ctx.setLineDash(dash||[]);b.path(p.map(q=>[X(q[0]),Y(q[1])]),col,w||2.5);b.ctx.setLineDash([])}
 b.ctx.restore();for(const [px,py,col,s] of marks){b.dot(X(px),Y(py),5.5,col);if(s)b.text(s,X(px)+10,Y(py)-8,T.ink,15,'left',600)}return {X,Y}}

// A round glow for sparks and lamps.
let dot=null;
export function glow(color,size){if(!dot){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.22,'rgba(255,255,255,.85)');g.addColorStop(.5,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);dot=new THREE.CanvasTexture(c)}const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color,transparent:true,opacity:0,depthWrite:false,depthTest:false}));s.renderOrder=5;s.scale.setScalar(size);return s}

// ---------- the 3D stage ----------
export function stage(canvas,{from=[9,6,13],look=[0,1,0],fov=32,sky='#dfe8ef',floor='#cdd6dd',size=16,ratio=.58,low=300,high=600,turn=[-1.2,1.2],tilt=[.06,1.2],sun=[7,13,9],light=2.1,fill=.55,phone=1.45,inside=false,near=.1}={}){
 const R=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:testing||still});R.debug.checkShaderErrors=testing;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(fov,2,near,600),root=new THREE.Group();S.add(root);S.background=new THREE.Color(sky);
 // Soft boxes around the scene give metal something to reflect.
 const e=new THREE.Scene(),cube=new THREE.BoxGeometry(),glow=(c,i,p,s)=>{const m=new THREE.Mesh(cube,new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(...p);m.scale.set(...s);e.add(m)};
 glow('#9fb0be',.62,[0,0,0],[40,24,40]);glow('#ffffff',5,[0,11,0],[16,.4,16]);glow('#ffffff',3.2,[-18,4,6],[.4,9,14]);glow('#cfe4ff',2.4,[18,3,-4],[.4,8,16]);glow('#7d8a94',.35,[0,-11,0],[38,.4,38]);
 const air=()=>{S.environment=new THREE.PMREMGenerator(R).fromScene(e,.03).texture};air();S.environmentIntensity=.72;canvas.addEventListener('webglcontextrestored',air);     // the light is made again after a reset
 const lamp=new THREE.DirectionalLight('#fff',light),soft=new THREE.HemisphereLight('#eaf3ff','#8a8f93',fill);lamp.position.set(...sun).normalize().multiplyScalar(size*2.4);lamp.castShadow=true;lamp.shadow.mapSize.set(2048,2048);Object.assign(lamp.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:1,far:size*6});lamp.shadow.normalBias=.05;S.add(lamp,soft);
 if(floor){const g=new THREE.Mesh(new THREE.CircleGeometry(size*4,72),new THREE.MeshStandardMaterial({color:floor,roughness:.95}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;g.position.y=-.002;root.add(g);S.fog=new THREE.Fog(sky,size*2.6,size*5.2)}
 const kit=makeKit(root),wrap=canvas.parentElement;wrap.classList.add('stage3','wait3');
 // The cover picture stays until the first real picture, and comes back if the phone takes the graphics chip away.
 canvas.addEventListener('webglcontextlost',()=>wrap.classList.add('wait3'));
 const L=new THREE.Vector3(...look),off=new THREE.Vector3(...from).sub(L),r0=off.length(),a0=Math.atan2(off.x,off.z),e0=Math.asin(off.y/r0);
 const st={R,S,cam,root,kit,k:kit.k,lamp,soft,a:0,e:0,zoom:1,look:L,shake:0,w:0,h:0,tags:[]};let held=null;const way=inside?-.6:1;                  // inside: the camera turns on the spot, like a head
 canvas.style.touchAction='pan-y';canvas.style.cursor='grab';canvas.tabIndex=0;
 canvas.addEventListener('pointerdown',v=>{held=[v.clientX,v.clientY,st.a,st.e,0];canvas.setPointerCapture(v.pointerId);canvas.style.cursor='grabbing'});
 canvas.addEventListener('pointermove',v=>{if(!held)return;const dx=v.clientX-held[0],dy=v.clientY-held[1];held[4]=Math.max(held[4],Math.abs(dx)+Math.abs(dy));st.a=Math.max(turn[0],Math.min(turn[1],held[2]-dx*way*.006));if(v.pointerType==='mouse')st.e=Math.max(tilt[0]-e0,Math.min(tilt[1]-e0,held[3]+dy*way*.005))});
 const drop=v=>{if(held&&held[4]<6&&st.onpick&&v.type==='pointerup'){const q=canvas.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((v.clientX-q.left)/q.width*2-1,1-(v.clientY-q.top)/q.height*2),cam);st.onpick(ray,v)}held=null;canvas.style.cursor='grab'};
 canvas.addEventListener('pointerup',drop);canvas.addEventListener('pointercancel',drop);
 canvas.addEventListener('keydown',v=>{const m={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[v.key];if(!m)return;v.preventDefault();st.a=Math.max(turn[0],Math.min(turn[1],st.a+m[0]*Math.sign(way)));st.e=Math.max(tilt[0]-e0,Math.min(tilt[1]-e0,st.e+m[1]*Math.sign(way)))});
 st.tag=(text,p,cls,click)=>{const d=document.createElement(click?'button':'span');d.className='tag3 '+(cls||'');d.textContent=text;if(click)d.onclick=click;wrap.append(d);const t={d,p:new THREE.Vector3(...p),show:true,write(s){if(d.textContent!==s)d.textContent=s}};st.tags.push(t);return t};
 const v3=new THREE.Vector3();
 st.fit=()=>{const w=canvas.clientWidth||900,h=Math.round(Math.max(low,Math.min(high,w*ratio)));if(w!==st.w||h!==st.h){st.w=w;st.h=h;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h,false);canvas.style.height=h+'px';cam.aspect=w/h;cam.updateProjectionMatrix()}};
 st.render=()=>{st.fit();if(R.getContext().isContextLost())return;const far=r0*st.zoom*(st.w<620?phone:1),a=a0+st.a,q=e0+st.e;cam.position.set(L.x+far*Math.cos(q)*Math.sin(a),L.y+far*Math.sin(q),L.z+far*Math.cos(q)*Math.cos(a));if(st.shake>0&&!calm){cam.position.x+=(Math.random()-.5)*st.shake;cam.position.y+=(Math.random()-.5)*st.shake}cam.lookAt(L);cam.updateMatrixWorld();R.render(S,cam);if(wrap.classList.contains('wait3'))wrap.classList.remove('wait3');
  for(const t of st.tags){v3.copy(t.p);if(t.on)t.on.localToWorld(v3);v3.project(cam);const x=(v3.x+1)/2*st.w,y=(1-v3.y)/2*st.h,seen=t.show&&v3.z<1&&x>6&&x<st.w-6&&y>4&&y<st.h-4;t.d.style.visibility=seen?'visible':'hidden';if(seen){const hw=t.d.offsetWidth/2+4;t.d.style.transform='translate('+Math.max(hw,Math.min(st.w-hw,x)).toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-100%)'}}};
 // How many different colours the picture has: an empty scene has very few.
 st.colours=()=>{const c=document.createElement('canvas');c.width=90;c.height=50;const x=c.getContext('2d');x.drawImage(canvas,0,0,90,50);const d=x.getImageData(0,0,90,50).data,s=new Set();for(let i=0;i<d.length;i+=4)s.add(d[i]<<16|d[i+1]<<8|d[i+2]);return s.size};
 return st}
