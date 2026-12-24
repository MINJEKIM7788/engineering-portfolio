import * as THREE from '../../assets/three.module.min.js';
import {makeKit} from '../../assets/kit.js';
import {board,C,$,fmt,report,testing,still,calm} from '../../assets/lab.js';
import {start,step,autopilot,score,demandAt,LIMIT,DAY,TRIP} from './sim.js';
let s=start(),running=false,auto=false,clock=0;step(s,1e-6);
// ---------- controls ----------
const KEYS=[['hydro','Hydro'],['gas','Gas'],['battery','Battery']],ui={};
KEYS.forEach(([k,n])=>{const l=document.createElement('label');l.className='ctl';l.innerHTML='<span></span><output></output><input type="range" step="1">';l.children[0].textContent=n;const i=l.children[2];i.min=LIMIT[k][0];i.max=LIMIT[k][1];i.value=s.set[k];i.oninput=()=>{if(auto)setAuto(false);s.set[k]=+i.value};ui[k]=[l.children[1],i];$('ctl').append(l)});
const setAuto=v=>{auto=v;$('auto').textContent='Autopilot: '+(v?'on':'off');$('auto').setAttribute('aria-pressed',v);s.int=v?s.set.gas+s.set.hydro-(demandAt(0)-350):s.int};
$('auto').onclick=()=>setAuto(!auto);
$('go').onclick=()=>{if(s.over){s=start();step(s,1e-6);running=true}else running=!running;$('go').textContent=running?'Pause':'Continue'};
// ---------- city ----------
const cv=$('city'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.debug.checkShaderErrors=false;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,2,.1,400),root=new THREE.Group();S.add(root);S.fog=new THREE.Fog('#0b0f15',60,130);
{const e=new THREE.Scene();e.background=new THREE.Color('#5b6a7a');const air=()=>{S.environment=new THREE.PMREMGenerator(R).fromScene(e,.04).texture};air();cv.addEventListener('webglcontextrestored',air)}
{const c=new THREE.Mesh(new THREE.CylinderGeometry(11.6,11.8,.08,72),new THREE.MeshStandardMaterial({color:'#59636e',roughness:.95}));c.position.y=.02;c.receiveShadow=true;root.add(c)}
const {k}=makeKit(root),sun=new THREE.DirectionalLight('#fff',2),sky=new THREE.HemisphereLight('#9fc3ea','#1b232c',.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:120});sun.shadow.normalBias=.06;S.add(sun,sky);
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const ground=new THREE.Mesh(new THREE.CylinderGeometry(24,24.6,.8,96),new THREE.MeshStandardMaterial({color:'#6f8f6c',roughness:1}));ground.position.y=-.41;ground.receiveShadow=true;root.add(ground);
// windows: one picture of lit windows, shared by the five districts
const win=(()=>{const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,64,128);for(let i=0;i<8;i++)for(let j=0;j<16;j++)if(rnd()<.62){x.fillStyle=rnd()<.8?'#ffd28a':'#cfe6ff';x.fillRect(i*8+2,j*8+2,4,5)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const districts=[0,1,2,3,4].map(()=>new THREE.MeshStandardMaterial({color:'#8b98a6',roughness:.7,metalness:.1,emissive:'#ffffff',emissiveMap:win,emissiveIntensity:1}));
for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const x=i*1.7,z=j*1.7,d=Math.hypot(x,z);if(d>10.4||rnd()<.14)continue;const h=.7+Math.max(.3,6.6-d*.68)*(0.3+rnd()*.95),a=Math.floor(((Math.atan2(z,x)+Math.PI)/(2*Math.PI))*5)%5,g=new THREE.BoxGeometry(1.02,h,1.02),m=new THREE.Mesh(g,districts[a]);const uv=g.attributes.uv;for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*.6+rnd()*0,uv.getY(q)*Math.min(1,h/5));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;root.add(m)}
// power plants around the city
const at=(deg,r)=>[Math.cos(deg*Math.PI/180)*r,Math.sin(deg*Math.PI/180)*r],SITES={nuclear:at(215,17),hydro:at(150,17.5),gas:at(330,17),solar:at(35,17),battery:at(90,17)};
{let [x,z]=SITES.nuclear;for(const q of [-2.3,0,2.3]){k.cyl(1,2,'white',x+q,1,z);k.bowl(1,'white',x+q,2,z)}k.box(7,1.1,1.5,'grey',x,.55,z+1.9)}
{let [x,z]=SITES.hydro;const g=k.group(x,0,z);g.rotation.y=.5;k.plate([[-4,0],[4,0],[3.6,2.6],[-3.6,2.6]],.9,'concrete',0,0,0,g);k.box(7,2,2.6,'water',0,1,-1.8,g);k.box(8,.12,3,'water',0,.06,2,g);ui.spill=[-2,0,2].map(q=>k.box(.9,2.2,.12,'water',q,1.15,.55,g))}
{let [x,z]=SITES.gas;k.box(4.4,1.5,2.4,'orange',x,.75,z);k.cyl(.35,4.2,'grey',x-1.4,2.1,z-1.6);k.cyl(.35,4.2,'grey',x,2.1,z-1.6);k.cyl(.9,1.5,'white',x+3.2,.75,z)}
{let [x,z]=SITES.solar;for(let i=0;i<4;i++)for(let j=0;j<3;j++){const p=k.box(1.7,.07,1.1,'blue',x-3+i*2,.75,z-1.6+j*1.6);p.rotation.x=.45;k.cyl(.05,.7,'steel',x-3+i*2,.35,z-1.6+j*1.6)}}
const level=[];{let [x,z]=SITES.battery;for(let i=0;i<5;i++){k.box(1.1,1.3,2.2,'white',x-2.8+i*1.4,.65,z);level.push(k.box(.7,.9,.06,'glow:#0aac23',x-2.8+i*1.4,.7,z+1.13))}}
// lines from each plant to the city, with moving dots
const lines=Object.entries(SITES).map(([n,[x,z]])=>{const e=[x*.52,z*.52],a=new THREE.Vector3(x*.86,2.5,z*.86),b=new THREE.Vector3(e[0],2.3,e[1]),m=a.clone().lerp(b,.5);m.y-=.5;const c=new THREE.QuadraticBezierCurve3(a,m,b);
  [a,b].forEach(q=>{k.cyl(.07,q.y,'steel',q.x,q.y/2,q.z);k.box(.1,.1,1.2,'steel',q.x,q.y,q.z)});root.add(new THREE.Mesh(new THREE.TubeGeometry(c,24,.035,6),new THREE.MeshStandardMaterial({color:'#9dabbb'})));return {n,c,dots:k.dots(5,.17,'glow:#ffb44a'),q:0}});
const tags=Object.entries({nuclear:'Nuclear',hydro:'Hydro',gas:'Gas',solar:'Solar',battery:'Battery'}).map(([n,t])=>{const d=document.createElement('span');d.className='pin';d.innerHTML='<i></i><b></b>';d.children[0].textContent=t;cv.parentElement.append(d);return {n,d,p:new THREE.Vector3(SITES[n][0],4.4,SITES[n][1])}});
let turn=0,held=null,W=0;cv.style.touchAction='pan-y';cv.onpointerdown=e=>{held=[e.clientX,turn];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(held)turn=held[1]-(e.clientX-held[0])*.006};cv.onpointerup=cv.onpointercancel=()=>held=null;
const night=new THREE.Color('#0b0f15'),day=new THREE.Color('#7fa6c9'),dusk=new THREE.Color('#c07a4e'),bg=new THREE.Color();
const power=n=>n==='nuclear'?s.nuclear:n==='solar'?s.solar:s.out[n];
function draw3(dt){const w=cv.clientWidth,h=Math.max(300,Math.min(560,w*.5));if(w!==W){W=w;R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(w,h,false);cv.style.height=h+'px';cam.aspect=w/h;cam.fov=w<620?44:30;cam.updateProjectionMatrix()}
  const a=.6+turn+Math.sin(clock*.05)*.12;cam.position.set(Math.sin(a)*43,21,Math.cos(a)*43);cam.lookAt(0,.2,0);cam.updateMatrixWorld();
  const up=Math.sin(Math.PI*(s.h-5.5)/15.5),lit=Math.max(0,Math.min(1,up*2.2+.1)),edge=Math.max(0,1-Math.abs(up-.05)*5);
  bg.copy(night).lerp(day,lit*.75).lerp(dusk,edge*.45);S.background=bg;S.fog.color.copy(bg);sun.intensity=.12+2.4*lit;sun.color.set(edge>.3?'#ffc48a':'#ffffff');sky.intensity=.22+.6*lit;S.environmentIntensity=.2+.55*lit;
  const q=Math.PI*(s.h-5.5)/15.5;sun.position.set(-Math.cos(q)*30,Math.max(9,Math.sin(q)*36),16);
  districts.forEach((m,i)=>{const dark=s.over==='blackout'||i<s.shed;m.emissiveIntensity=dark?0:(1.5-1.25*lit);m.color.set(dark?'#3c444d':['#a9b4bf','#b9ab98','#93a7b8','#b0a3a0','#9db0a6'][i])});
  level.forEach((b,i)=>b.visible=s.charge/300>(i+.3)/5);ui.spill.forEach(b=>b.scale.set(.2+.8*s.out.hydro/250,1,1));
  lines.forEach(l=>{const p=power(l.n);l.q=(l.q+dt*Math.sign(p)*(.08+Math.abs(p)/700)*(Math.abs(p)>3)+1)%1;l.dots.forEach((d,i)=>{d.visible=Math.abs(p)>3;d.position.copy(l.c.getPoint((l.q+i/5)%1))})});
  if(!R.getContext().isContextLost())R.render(S,cam);tags.forEach(({n,d,p})=>{const v=p.clone().project(cam);d.style.left=Math.max(44,Math.min(w-44,(v.x+1)/2*w))+'px';d.style.top=Math.max(w<620?116:40,(1-v.y)/2*h)+'px';const t=fmt(power(n))+' MW';if(d.children[1].textContent!==t)d.children[1].textContent=t})}
// ---------- charts ----------
const strip=board('strip',300);
function draw2(){strip.fit();const x0=44,x1=strip.w-10,X=t=>x0+(x1-x0)*t/DAY,Y=m=>14+150*(1000-m)/500,Z=f=>200+76*(61-Math.max(59,Math.min(61,f)))/2,b=strip;
  for(const m of [600,800,1000]){b.line(x0,Y(m),x1,Y(m),C.line);b.text(fmt(m),x0-6,Y(m)+4,C.dim,12,'right')}for(const f of [59,60,61]){b.line(x0,Z(f),x1,Z(f),C.line);b.text(String(f),x0-6,Z(f)+4,C.dim,12,'right')}
  b.rect(x0,Z(60.1),x1-x0,Z(59.9)-Z(60.1),'rgba(10,172,35,.28)');for(const h of [0,6,12,18,24])b.text(h+':00',X(h*5),294,C.dim,12,h===24?'right':h?'center':'left');
  const ahead=[];for(let h=0;h<=24;h+=.5)ahead.push([X(h*5),Y(demandAt(h))]);b.path(ahead,'#6d7b8a',1.5);
  if(s.hist.length>1){b.path(s.hist.map(q=>[X(q[0]),Y(q[1])]),C.orange,2);b.path(s.hist.map(q=>[X(q[0]),Z(q[2])]),C.blue,2)}
  b.line(X(s.t),14,X(s.t),276,C.accent,1);
  b.dot(x0+10,22,4,C.orange);b.text('Supply',x0+20,26,C.ink,12);b.dot(x0+76,22,4,'#6d7b8a');b.text('Demand (forecast), MW',x0+86,26,C.ink,12);b.text('Frequency, Hz (green: normal)',x0+6,192,C.ink,12)}
function text(){const h=Math.floor(s.h)%24,m=Math.floor(s.h%1*60);$('time').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');const e=Math.abs(s.f-60);$('hz').textContent=(e<=.1?'● ':e<=.5?'▲ ':'■ ')+fmt(s.f,2)+' Hz';$('hz').style.color=e<=.1?'#53c556':e<=.5?C.warn:'#ff8080';$('pts').textContent=score(s);
  KEYS.forEach(([k])=>{ui[k][0].textContent=fmt(s.out[k])+' MW'+(k==='battery'?', '+Math.round(s.charge/3)+'% full':'');if(auto)ui[k][1].value=s.set[k]});
  const say=s.over==='blackout'?'Blackout. The frequency went too far. Press Start to try again.':s.over?'Day finished. Score '+score(s)+' of 100. '+(s.unserved>1?fmt(s.unserved)+' MWh was not delivered.':'Nobody lost power.'):!running&&s.t<.1?'Press Start the day.':s.shed?s.shed+(s.shed>1?' districts are':' district is')+' dark. Raise the supply.':s.h>TRIP&&s.h<TRIP+1?'A nuclear unit stopped: 120 MW lost.':s.f<59.85?'Frequency is low. Raise the supply.':s.f>60.15?'Frequency is high. Lower the supply.':'Balanced.';if($('msg').textContent!==say)$('msg').textContent=say;
  if(s.over&&running){running=false;$('go').textContent='Start a new day'}}
let rec=0;function advance(dt){if(!running||s.over)return;for(let left=dt;left>1e-6;left-=1/60){const d=Math.min(left,1/60);if(auto)autopilot(s,d);step(s,d);if(s.over)break}if(s.t<rec||s.t-rec>.25){rec=s.t;s.hist.push([s.t,s.made,s.f])}}
function frame(dt){clock+=dt;advance(dt);draw3(dt);draw2();text()}
if(testing||still){auto=true;running=true;for(let i=0;i<(still?1930:900);i++)advance(1/20);frame(0);
  const px=()=>{const c=document.createElement('canvas');c.width=80;c.height=40;const x=c.getContext('2d');x.drawImage(cv,0,0,80,40);return new Set(x.getImageData(0,0,80,40).data).size};
  report([['3D city is empty',()=>px()>40],['autopilot does not hold 60 Hz',()=>{const q=start();while(!q.over){autopilot(q,1/60);step(q,1/60)}return q.over==='done'&&score(q)>90}],['doing nothing should score low',()=>{const q=start();while(!q.over)step(q,1/60);return score(q)<40}]]);
}else{let last=performance.now();const loop=ms=>{requestAnimationFrame(loop);const dt=Math.min(.1,Math.max(0,(ms-last)/1000));last=ms;frame(calm&&!running?0:dt)};requestAnimationFrame(loop)}
