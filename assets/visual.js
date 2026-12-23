// Page engine: a 3D model, a 2D drawing, a moving picture and a graph, all driven by the same sliders.
import * as THREE from './three.module.min.js';
const P=window.PROJECT,Q=location.search,errors=[];
addEventListener('error',e=>errors.push(e.message));
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';
const v={};P.inputs.forEach(i=>v[i.key]=i.value);
let o=P.compute({...v});

// ---------- text ----------
for(const k of ['hero','drawing','motion','graph']){$(k+'-t').textContent=P[k].title;$(k+'-p').textContent=P[k].text}
const live=[];
P.steps.forEach((s,i)=>{const d=el('div','step');d.append(el('h3','',(i+1)+'. '+s.title),el('p','',s.text),el('div','','$$'+s.tex+'$$'));
  const q=P.outputs.find(x=>x.key===s.key),b=el('p','val');d.append(b);live.push([b,q]);$('steps').append(d)});
$('limits').textContent=P.assumptions+' '+P.limits;
P.inputs.forEach(i=>{const w=el('label','ctl'),val=el('output'),r=el('input');w.append(el('span','',i.label),val,r);
  Object.assign(r,{type:'range',min:i.min,max:i.max,step:i.step});r.value=i.value;$('inputs').append(w);
  const d=(String(i.step).split('.')[1]||'').length,show=()=>{val.textContent=fmt(v[i.key],d)+' '+i.unit};
  r.addEventListener('input',()=>{v[i.key]=+r.value;show();update()});show()});
P.outputs.forEach(q=>{const w=el('div','out'),b=el('b');w.append(el('span','',q.label),b);$('outputs').append(w);live.push([b,q])});

// ---------- 2D drawing on paper ----------
const C={ink:'#1c2733',dim:'#66727f',a:'#c25e00',b:'#1769aa',c:'#c62828',d:'#2e7d32',grid:'#dfe3e6',paper:'#fbfaf6',steel:'#b9c2ca',water:'#4aa3df',copper:'#c77b4a'};
function board(id,W,H){const c=$(id);c.width=W*2;c.height=H*2;const ctx=c.getContext('2d');ctx.scale(2,2);
  let used=[];
  const place=(s,x,y,size,align)=>{const m=ctx.getTransform();if(m.b||m.c||m.a!==2||m.d!==2)return [x,y];const ox=m.e/2,oy=m.f/2,w=ctx.measureText(s).width,off=align==='center'?w/2:align==='right'?w:0;
    let l=Math.max(8,Math.min(W-8-w,x+ox-off)),b=Math.max(size+4,Math.min(H-8,y+oy)),best=b;
    const hit=q=>used.some(r=>l<r[2]+6&&l+w>r[0]-6&&q-size*.8<r[3]&&q+size*.2>r[1]);
    for(let d=0;d<90;d+=3){if(b-d>size+2&&!hit(b-d)){best=b-d;break}if(b+d<H-6&&!hit(b+d)){best=b+d;break}}
    used.push([l,best-size*.8,l+w,best+size*.2]);return [l+off-ox,best-oy]};
  const line=(x1,y1,x2,y2,col,w)=>{ctx.strokeStyle=col||C.ink;ctx.lineWidth=w||2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
  const arrow=(x1,y1,x2,y2,col,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return;const s=Math.min(6+(w||2)*2.4,L);line(x1,y1,x2-s*.6*Math.cos(a),y2-s*.6*Math.sin(a),col,w);
    ctx.fillStyle=col||C.ink;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-s*Math.cos(a-.4),y2-s*Math.sin(a-.4));ctx.lineTo(x2-s*Math.cos(a+.4),y2-s*Math.sin(a+.4));ctx.fill()};
  const text=(s,x,y,col,size,align)=>{ctx.font='600 '+Math.max(15,size||18)+'px "Avenir Next","Segoe UI",sans-serif';ctx.textAlign=align||'left';[x,y]=place(s,x,y,Math.max(15,size||18),align);ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle=C.paper;ctx.strokeText(s,x,y);ctx.fillStyle=col||C.ink;ctx.fillText(s,x,y)};
  const box=(x,y,w,h,col,fill,r)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r||0);if(fill&&fill!=='none'){ctx.fillStyle=fill;ctx.fill()}if(col!=='none'){ctx.strokeStyle=col||C.ink;ctx.lineWidth=2;ctx.stroke()}};
  const circle=(x,y,r,col,fill)=>{ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,7);if(fill&&fill!=='none'){ctx.fillStyle=fill;ctx.fill()}if(col!=='none'){ctx.strokeStyle=col||C.ink;ctx.lineWidth=2;ctx.stroke()}};
  const path=(pts,col,w,fill)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(fill&&fill!=='none'){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}if(col&&col!=='none'){ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.lineJoin='round';ctx.stroke()}};
  const metal=(x,y,w,h,flat,r)=>{const g=flat?ctx.createLinearGradient(x,y,x+w,y):ctx.createLinearGradient(x,y,x,y+h);[[0,'#8d99a4'],[.25,'#f3f6f8'],[.55,'#bfc8d0'],[1,'#77838f']].forEach(s=>g.addColorStop(s[0],s[1]));box(x,y,w,h,C.ink,g,r)};
  const hatch=(x,y,w,h)=>{ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();for(let i=-h;i<w;i+=9)line(x+i,y+h,x+i+h,y,C.dim,1);ctx.restore();box(x,y,w,h,C.ink)};
  const dim=(x1,y1,x2,y2,s)=>{const m=[(x1+x2)/2,(y1+y2)/2];arrow(m[0],m[1],x1,y1,C.dim,1.5);arrow(m[0],m[1],x2,y2,C.dim,1.5);Math.abs(x2-x1)>=Math.abs(y2-y1)?text(s,m[0],m[1]-9,C.dim,16,'center'):text(s,m[0]+10,m[1]+6,C.dim,16)};
  const wave=(x,y,w,amp,phase,cycles,col)=>{const p=[];for(let i=0;i<=w;i+=2)p.push([x+i,y-amp*Math.sin(2*Math.PI*cycles*i/w+phase)]);path(p,col||C.a,3)};
  const clear=()=>{used=[];ctx.fillStyle=C.paper;ctx.fillRect(0,0,W,H)};
  return {c,ctx,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt,clear}}
const drawB=board('drawing',640,420),motB=board('motion',640,420),graB=board('graph',640,420);
const paint=(b,f,t)=>{b.clear();b.ctx.save();f({...b,t,v,o});b.ctx.restore()};

function graph(){const g=graB,{ctx}=g;g.clear();const xi=P.inputs.find(i=>i.key===P.plot.x),yo=P.outputs.find(i=>i.key===P.plot.y),pts=[];let lo=Infinity,hi=-Infinity;
  for(let i=0;i<=160;i++){const x=xi.min+(xi.max-xi.min)*i/160,y=P.compute({...v,[xi.key]:x})[yo.key];if(Number.isFinite(y)){lo=Math.min(lo,y);hi=Math.max(hi,y)}pts.push([x,y])}
  if(!(hi>lo)){hi=(hi||0)+1;lo=(lo||0)-1}if(lo>0&&lo<hi*.6)lo=0;
  const nice=(a,b)=>{const r=(b-a)/4,e=10**Math.floor(Math.log10(r)),s=[1,2,2.5,5,10].map(q=>q*e).find(q=>q>=r*.8),t=[];for(let q=Math.ceil(a/s-1e-9)*s;q<=b+s*1e-6;q+=s)t.push(+q.toPrecision(8));return [t,s]};
  {const s=nice(lo,hi)[1];lo=Math.floor(lo/s+1e-9)*s;hi=Math.ceil(hi/s-1e-9)*s}
  const X=x=>86+520*(x-xi.min)/(xi.max-xi.min),Y=y=>338-280*(y-lo)/(hi-lo);
  const num=q=>q.toLocaleString('en-CA',{maximumSignificantDigits:6});
  nice(lo,hi)[0].forEach(q=>{g.line(86,Y(q),606,Y(q),C.grid,1);g.text(num(q),78,Y(q)+5,C.dim,15,'right')});nice(xi.min,xi.max)[0].forEach(q=>{g.line(X(q),58,X(q),338,C.grid,1);g.text(num(q),X(q),362,C.dim,15,'center')});
  const seg=[];pts.forEach(p=>Number.isFinite(p[1])&&seg.push([X(p[0]),Y(p[1])]));
  if(seg.length>1){ctx.globalAlpha=.12;g.path([[seg[0][0],338],...seg,[seg[seg.length-1][0],338]],'none',0,C.b);ctx.globalAlpha=1;g.path(seg,C.b,4)}
  g.line(86,338,606,338);g.line(86,58,86,338);
  g.text(yo.label+(yo.unit?' ('+yo.unit+')':''),20,34,C.ink,18);g.text(xi.label+(xi.unit?' ('+xi.unit+')':''),346,398,C.ink,18,'center');
  const y=o[yo.key];if(Number.isFinite(y)){const px=X(v[xi.key]),py=Y(y);ctx.setLineDash([5,5]);g.line(px,py,px,338,C.a,2);ctx.setLineDash([]);g.circle(px,py,8,'#fff',C.a);const s=fmt(y,yo.digits)+(yo.unit?' '+yo.unit:'');ctx.font='600 19px "Avenir Next","Segoe UI",sans-serif';const w=ctx.measureText(s).width;let best=null;
    for(const r of [22,34,48,64])for(const [ax,ay] of [[0,-1],[1,-1],[-1,-1],[1,1],[-1,1],[1,0],[-1,0],[0,1]]){if(best)break;const bx=px+ax*(r+w/2)-w/2,by=py+ay*r-10;if(bx<92||bx+w>602||by<60||by+22>334)continue;if(ay>=0&&bx<px+4&&bx+w>px-4)continue;if(!seg.some(p=>p[0]>bx-8&&p[0]<bx+w+8&&p[1]>by-8&&p[1]<by+30))best=[bx,by+17]}
    g.text(s,...(best||[Math.min(px+14,600-w),Math.max(78,py-18)]),C.a,19)}}

// ---------- 3D model ----------
const cv=$('model'),cx3=cv.getContext('2d'),R=new THREE.WebGLRenderer({antialias:true,alpha:false});cv.width=1920;cv.height=960;
R.setPixelRatio(2);R.setSize(960,480,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene();S.background=new THREE.Color('#eef1f4');
{const e=new THREE.Scene();e.background=new THREE.Color('#aab4bd');const p=(x,y,z,w,h,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 p(0,9,0,12,12,3.2);p(9,3,4,5,9,2.4);p(-9,3,3,4,9,1.6);p(0,2,10,9,4,1.4);p(0,-8,0,16,16,.35);p(-4,1,-9,3,9,.25);
 S.environment=new THREE.PMREMGenerator(R).fromScene(e,.03).texture;S.environmentIntensity=.75}
const M={steel:['#c3cad1',1,.28],darkSteel:['#5c6670',1,.4],brass:['#c9a24a',1,.3],copper:['#c9744a',1,.32],gold:['#d9b04c',1,.25],black:['#23282e',.2,.55],rubber:['#2c2f33',0,.9],white:['#f4f5f6',0,.5],grey:['#9aa4ad',.1,.6],concrete:['#b7b3ab',0,.95],wood:['#b98a5a',0,.8],
 red:['#c63a32',.15,.45],blue:['#2f78b7',.15,.45],green:['#3f8f55',.1,.5],orange:['#e08a2a',.1,.5],yellow:['#e8c23c',.1,.5],panel:['#16365e',.5,.2]};
const cache={};
const mat=n=>cache[n]||(cache[n]=n==='water'?new THREE.MeshPhysicalMaterial({color:'#3b9fe0',roughness:.1,transparent:true,opacity:.82}):n==='glass'?new THREE.MeshPhysicalMaterial({color:'#cfe4f2',roughness:.05,transparent:true,opacity:.28,side:2,depthWrite:false}):n.startsWith('glow:')?new THREE.MeshStandardMaterial({color:n.slice(5),emissive:n.slice(5),emissiveIntensity:.9,roughness:.5}):new THREE.MeshStandardMaterial({color:(M[n]||M.grey)[0],metalness:(M[n]||M.grey)[1],roughness:(M[n]||M.grey)[2],side:2}));
const root=new THREE.Group();S.add(root);const calls=[];
let dir=[1,.6,1.5];
const put=(g,m,x,y,z,p,thin)=>{const h=new THREE.Mesh(g,mat(m||'steel'));h.position.set(x||0,y||0,z||0);h.castShadow=!(thin||m==='glass'||m==='water');h.receiveShadow=true;(p||root).add(h);return h};
const turn=(h,axis)=>{if(axis==='x')h.geometry.rotateZ(-Math.PI/2);if(axis==='z')h.geometry.rotateX(Math.PI/2);return h};
const shape=(pts,depth,bev)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:!!bev,bevelSize:bev||0,bevelThickness:bev||0,bevelSegments:2,curveSegments:24});g.translate(0,0,-depth/2);return g};
const k={
 view(x,y,z){dir=[x,y,z]},
 group(x,y,z,p){const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(p||root).add(g);return g},
 box(w,h,d,m,x,y,z,p){const b=Math.min(w,h,d)*.06,a=w/2-b,c=h/2-b;return put(shape([[-a,-c],[a,-c],[a,c],[-a,c]],Math.max(.001,d-2*b),b),m,x,y,z,p)},
 cyl(r,h,m,x,y,z,axis,p){return turn(put(new THREE.CylinderGeometry(r,r,h,48),m,x,y,z,p,r<.03&&h>1),axis)},
 cone(r1,r2,h,m,x,y,z,axis,p){return turn(put(new THREE.CylinderGeometry(r2,r1,h,48),m,x,y,z,p),axis)},
 pipe(rOut,rIn,h,m,x,y,z,axis,p){return turn(put(new THREE.LatheGeometry([[rIn,-h/2],[rOut,-h/2],[rOut,h/2],[rIn,h/2],[rIn,-h/2]].map(q=>new THREE.Vector2(q[0],q[1])),64),m,x,y,z,p),axis)},
 sphere(r,m,x,y,z,p){return put(new THREE.SphereGeometry(r,32,20),m,x,y,z,p)},
 bowl(r,m,x,y,z,p){return put(new THREE.SphereGeometry(r,32,16,0,Math.PI*2,0,Math.PI/2),m,x,y,z,p)},
 ring(r,thick,m,x,y,z,axis,p){const h=put(new THREE.TorusGeometry(r,thick,16,72),m,x,y,z,p);if(axis==='x')h.geometry.rotateY(Math.PI/2);if(axis==='y')h.geometry.rotateX(Math.PI/2);return h},
 tube(pts,r,m,p){return put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)),false,'catmullrom',.15),Math.max(24,pts.length*10),r,14),m,0,0,0,p,r<.03)},
 coil(r,len,turns,wire,m,x,y,z,axis,p){const q=[];for(let i=0;i<=turns*24;i++){const a=i/24*2*Math.PI;q.push(new THREE.Vector3(r*Math.cos(a),len*(i/(turns*24)-.5),r*Math.sin(a)))}return turn(put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),turns*24,wire,10),m,x,y,z,p),axis)},
 gear(r,teeth,thick,m,x,y,z,p){const q=[];for(let i=0;i<teeth;i++)[[0,.9],[.25,.9],[.35,1.05],[.65,1.05],[.75,.9]].forEach(s=>{const a=(i+s[0])/teeth*2*Math.PI;q.push([r*s[1]*Math.cos(a),r*s[1]*Math.sin(a)])});return put(shape(q,thick,thick*.04),m,x,y,z,p)},
 plate(pts,thick,m,x,y,z,p){return put(shape(pts,thick,thick*.05),m,x,y,z,p)},
 dots(n,r,m,p){const g=new THREE.SphereGeometry(r,14,10),a=[];for(let i=0;i<n;i++)a.push(put(g,m,0,0,0,p));return a},
 arrow(r,len,m,x,y,z,axis,p){const g=k.group(x,y,z,p),i=k.group(0,0,0,g);k.cyl(r,len*.7,m,0,len*.35,0,'y',i);k.cone(r*2.6,0,len*.3,m,0,len*.85,0,'y',i);if(axis==='x')i.rotation.z=-Math.PI/2;if(axis==='z')i.rotation.x=Math.PI/2;return g},
 label(s,x,y,z,col,p){const g=k.group(x,y,z,p);const L={g,text:String(s),col:col||'#1c2733',write(q){L.text=String(q)},position:g.position};calls.push(L);return L}
};
const step3=P.model(k,v,o)||(()=>{});step3(0,v,o);
const cam=new THREE.PerspectiveCamera(28,2,.01,1e4),bb=new THREE.Box3().setFromObject(root),mid=bb.getCenter(new THREE.Vector3()),size=bb.getSize(new THREE.Vector3()).length();
const corners=[];for(const x of ['min','max'])for(const y of ['min','max'])for(const z of ['min','max'])corners.push(new THREE.Vector3(bb[x].x,bb[y].y,bb[z].z));
const base=new THREE.Vector3(...dir).normalize(),yaw0=Math.atan2(base.x,base.z),pit0=Math.asin(base.y);let yaw=0,pit=0,far=size;
function aim(){const a=yaw0+yaw,b=Math.max(.02,Math.min(1.5,pit0+pit));cam.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(far).add(mid);cam.lookAt(mid);cam.updateMatrixWorld()}
for(let i=0;i<60;i++){aim();cam.updateProjectionMatrix();const m=Math.max(...corners.map(c=>{const q=c.clone().project(cam);return Math.max(Math.abs(q.x)*1.5,Math.abs(q.y))}));if(m>1)far*=1.04;else if(m<.94)far*=.97;else break}
const sun=new THREE.DirectionalLight('#fff',2.2);sun.position.copy(mid).add(new THREE.Vector3(size*.5,size*1.1,size*.7));sun.target.position.copy(mid);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.normalBias=size*.002;Object.assign(sun.shadow.camera,{left:-size*.8,right:size*.8,top:size*.8,bottom:-size*.8,near:size*.05,far:size*3});S.add(sun,sun.target);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(size*30,size*30),new THREE.ShadowMaterial({opacity:.22}));floor.rotation.x=-Math.PI/2;floor.position.y=bb.min.y-size*.002;floor.receiveShadow=true;S.add(floor);
let held=null;cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',e=>{held=[e.clientX,e.clientY,yaw,pit];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(held){yaw=held[2]-(e.clientX-held[0])*.008;pit=held[3]+(e.clientY-held[1])*.006}});cv.addEventListener('pointerup',()=>held=null);cv.addEventListener('pointercancel',()=>held=null);
function callouts(){const c=cx3,q=new THREE.Vector3(),sides=[[],[]];c.font='600 32px "Avenir Next","Segoe UI",sans-serif';
  calls.forEach(L=>{if(!L.text)return;L.g.getWorldPosition(q).project(cam);const x=(q.x+1)*960,y=(1-q.y)*480;L.side??=x<960?0:1;L.w=c.measureText(L.text).width;sides[L.side].push({L,x,y})});
  sides.forEach((a,i)=>{a.sort((m,n)=>m.y-n.y);let last=0;a.forEach(e=>{e.ty=Math.max(60,last+62,Math.min(910,e.y-40));last=e.ty});for(let j=a.length-1,m=910;j>=0;j--){a[j].ty=Math.min(a[j].ty,m);m=a[j].ty-62}
    a.forEach(({L,x,y,ty})=>{const l=i?1884-L.w:36,e=i?l-14:l+L.w+14;c.strokeStyle='#44515e';c.lineWidth=2.5;c.beginPath();c.moveTo(e,ty-11);c.lineTo(e+(i?-26:26),ty-11);c.lineTo(x,y);c.stroke();c.fillStyle='#44515e';c.beginPath();c.arc(x,y,6,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.roundRect(l-14,ty-40,L.w+28,56,10);c.fill();c.fillStyle=L.col;c.fillText(L.text,l,ty)})})}
function show3(t){step3(t,v,o);aim();R.render(S,cam);cx3.drawImage(R.domElement,0,0,1920,960);callouts()}

function update(){o=P.compute({...v});live.forEach(([b,q])=>{b.textContent=fmt(o[q.key],q.digits)+' '+q.unit});graph()}
function frame(t){show3(t);paint(drawB,P.draw,t);paint(motB,P.move,t)}
update();
renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true}],throwOnError:false});

if(Q.includes('test')){ // used by the daily checker
  try{const look=c=>{const t=document.createElement('canvas');t.width=240;t.height=140;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,240,140);const d=x.getImageData(0,0,240,140).data;let h=0,n=0;for(let i=0;i<d.length;i+=4){h=(h*31+d[i]+d[i+1]*3+d[i+2]*7)%1000000007;if(Math.abs(d[i]-d[0])+Math.abs(d[i+1]-d[1])+Math.abs(d[i+2]-d[2])>40)n++}return [n,h]};
    const a=[.4,1.7,3.1].map(t=>{frame(t);return [look(cv),look(drawB.c),look(motB.c)]});
    ['3D model','drawing','motion'].forEach((n,i)=>{if(a[0][i][0]<500)errors.push(n+' is almost empty')});
    [0,2].forEach(i=>{if(a[0][i][1]===a[1][i][1]&&a[1][i][1]===a[2][i][1])errors.push((i?'motion picture':'3D model')+' does not move')});
    for(const end of ['min','max']){P.inputs.forEach(i=>v[i.key]=i[end]);update();frame(1)}
  }catch(e){errors.push(String(e))}
  const bad=document.querySelector('.katex-error');if(bad)errors.push('bad formula: '+bad.title);
  document.body.setAttribute('data-test',errors.length?'FAIL '+errors.join(' | '):'PASS');
}else{
  const still=Q.includes('shot');if(Q.includes('hero'))document.body.classList.add('only-hero');
  let playing=!still&&!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=1.7,last=0;
  const btn=$('play');btn.textContent=playing?'Pause':'Play';btn.onclick=()=>{playing=!playing;btn.textContent=playing?'Pause':'Play'};
  const loop=ms=>{const dt=Math.min(.05,(ms-last)/1000);last=ms;if(playing)clock+=dt;frame(clock);if(!still)requestAnimationFrame(loop)};
  if(still)frame(clock);else requestAnimationFrame(loop);
}
