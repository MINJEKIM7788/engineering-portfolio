// Page engine: a 3D model, a 2D drawing, a moving picture and a graph, all driven by the same sliders.
import * as THREE from './three.module.min.js';
import {makeKit} from './kit.js';
const P=window.PROJECT,Q=location.search,errors=[];
addEventListener('error',e=>errors.push(e.message));
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):P.none||'not possible';
const v={},v0={};P.inputs.forEach(i=>v[i.key]=v0[i.key]=i.value);
let o=P.compute({...v});

// ---------- text ----------
for(const k of ['hero','drawing','motion','graph']){$(k+'-t').textContent=P[k].title;$(k+'-p').textContent=P[k].text}
const live=[],set={};
P.steps.forEach((s,i)=>{const d=el('div','step');d.append(el('h3','',(i+1)+'. '+s.title),el('p','',s.text),el('div','','$$'+s.tex+'$$'));
  const q=P.outputs.find(x=>x.key===s.key),b=el('p','val');d.append(b);live.push(()=>{b.textContent=q.label+': '+unit(o[q.key],q)});$('steps').append(d)});
$('limits').textContent=P.assumptions+' '+P.limits;
const places=i=>(String(i.step).split('.')[1]||'').length;
const unit=(x,q)=>fmt(x,q.digits??places(q))+(q.unit&&Number.isFinite(x)?' '+q.unit:'');
P.inputs.forEach(i=>{const w=el('label','ctl'),val=el('output'),r=el('input');w.append(el('span','',i.label),val,r);
  Object.assign(r,{type:'range',min:i.min,max:i.max,step:i.step});$('inputs').append(w);
  set[i.key]=x=>{v[i.key]=x;r.value=x;val.textContent=i.names?i.names[x-i.min]:unit(x,i)};set[i.key](i.value);
  r.addEventListener('input',()=>{set[i.key](+r.value);mark(null);update()})});
P.outputs.forEach(q=>{const w=el('div'),b=el('b','num');w.append(b,el('span','',q.label));$('outputs').append(w);
  live.push(()=>{b.textContent=fmt(o[q.key],q.digits);if(Number.isFinite(o[q.key])&&q.unit)b.append(' ',el('small','',q.unit))})});
// Ready-made examples, and one plain sentence about the result. Both are optional and come from project.js.
const caseButtons=(P.cases||[]).map(c=>{const b=el('button','',c.name);b.onclick=()=>{for(const k in v0)set[k](c.set[k]??v0[k]);update();mark(b,c.text)};$('cases').append(b);return b});
let caseText='';
function mark(b,text){caseButtons.forEach(q=>q.setAttribute('aria-pressed',q===b));caseText=text||'';say()}
const test={'>':(a,b)=>a>b,'<':(a,b)=>a<b,'>=':(a,b)=>a>=b,'<=':(a,b)=>a<=b};
function say(){const r=(P.verdict||[]).find(r=>!r.when||test[r.when[1]](({...v,...o})[r.when[0]],({...v,...o})[r.when[2]]??r.when[2]));const m=$('msg');m.hidden=!r&&!caseText;m.className=r?.tone||'';m.textContent=[caseText,r?.text].filter(Boolean).join(' ')}
$('reset').onclick=()=>{for(const k in v0)set[k](v0[k]);mark(null);update()};
for(const k of ['real','mistakes'])if(P[k]?.length){const u=el('ul');P[k].forEach(t=>u.append(el('li','',t)));$(k).append(u);$(k).hidden=false}
if(P.sources?.length){const u=el('ul');P.sources.forEach(([t,url,why])=>{const l=el('li'),a=el('a','',t);a.href=url;l.append(a,': '+why);u.append(l)});$('sources').append(u);$('sources').hidden=false}

// ---------- quick quiz: the page works out the right answers itself ----------
{const qs=[],base=P.compute({...v0}),used={};
 for(const pass of [0,1,2])for(const q of P.outputs)for(const i of P.inputs){if(qs.length>2||(pass<2&&used[i.key])||(!pass&&used[q.key])||qs.some(z=>z.i===i&&z.q===q)||i.names)continue;
  let to=Math.min(i.max,i.value+(i.max-i.min)*.2);to=+(i.min+Math.round((to-i.min)/i.step)*i.step).toPrecision(10);if(to<=i.value)continue;
  const y=P.compute({...v0,[i.key]:to})[q.key],a=base[q.key];if(!Number.isFinite(y)||!Number.isFinite(a))continue;
  const same=fmt(y,q.digits)===fmt(a,q.digits);if(!same&&Math.abs(y-a)<Math.abs(a)*.02)continue;if(same&&(qs.some(z=>z.right==='It stays the same')||!qs.length))continue;
  used[i.key]=used[q.key]=1;qs.push({i,q,to,a,y,right:same?'It stays the same':y>a?'It goes up':'It goes down'})}
 qs.forEach(z=>{const d=el('div'),ans=el('p','ans'),r=el('div','row');d.append(el('p','','“'+z.i.label+'” goes from '+unit(z.i.value,z.i)+' to '+unit(z.to,z.i)+'. What happens to “'+z.q.label+'”?'),r,ans);ans.setAttribute('role','status');
  ['It goes up','It goes down','It stays the same'].forEach(s=>{const b=el('button','',s);b.onclick=()=>{[...r.children].forEach(c=>c.setAttribute('aria-pressed',c===b));ans.textContent=(s===z.right?'Correct. ':'Not quite. '+z.right+'. ')+(z.right==='It stays the same'?'The value is '+unit(z.a,z.q)+' both times.':'It changes from '+unit(z.a,z.q)+' to '+unit(z.y,z.q)+'.')};r.append(b)});$('qs').append(d)});
 if(!qs.length){$('quiz').hidden=true;document.querySelector('nav a[href="#quiz"]').hidden=true}}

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

const plot={...P.plot};let kept=null,hover=null,seen=[];
function graph(){const g=graB,{ctx}=g;g.clear();const xi=P.inputs.find(i=>i.key===plot.x),yo=P.outputs.find(i=>i.key===plot.y),pts=[];let lo=Infinity,hi=-Infinity;
  if(kept)kept.forEach(p=>{if(Number.isFinite(p[1])){lo=Math.min(lo,p[1]);hi=Math.max(hi,p[1])}});
  for(let i=0;i<=160;i++){const x=xi.min+(xi.max-xi.min)*i/160,y=P.compute({...v,[xi.key]:x})[yo.key];if(Number.isFinite(y)){lo=Math.min(lo,y);hi=Math.max(hi,y)}pts.push([x,y])}
  if(!(hi>lo)){hi=(hi||0)+1;lo=(lo||0)-1}if(lo>0&&lo<hi*.6)lo=0;
  const nice=(a,b)=>{const r=(b-a)/4,e=10**Math.floor(Math.log10(r)),s=[1,2,2.5,5,10].map(q=>q*e).find(q=>q>=r*.8),t=[];for(let q=Math.ceil(a/s-1e-9)*s;q<=b+s*1e-6;q+=s)t.push(+q.toPrecision(8));return [t,s]};
  {const s=nice(lo,hi)[1];lo=Math.floor(lo/s+1e-9)*s;hi=Math.ceil(hi/s-1e-9)*s}
  const X=x=>86+520*(x-xi.min)/(xi.max-xi.min),Y=y=>338-280*(y-lo)/(hi-lo);
  const num=q=>q.toLocaleString('en-CA',{maximumSignificantDigits:6});
  nice(lo,hi)[0].forEach(q=>{g.line(86,Y(q),606,Y(q),C.grid,1);g.text(num(q),78,Y(q)+5,C.dim,15,'right')});nice(xi.min,xi.max)[0].forEach(q=>{g.line(X(q),58,X(q),338,C.grid,1);g.text(num(q),X(q),362,C.dim,15,'center')});
  seen=pts;if(kept){const s=kept.filter(p=>Number.isFinite(p[1])).map(p=>[X(p[0]),Y(p[1])]);ctx.setLineDash([9,7]);if(s.length>1)g.path(s,C.dim,3);ctx.setLineDash([])}
  const seg=[];pts.forEach(p=>Number.isFinite(p[1])&&seg.push([X(p[0]),Y(p[1])]));
  if(seg.length>1){ctx.globalAlpha=.12;g.path([[seg[0][0],338],...seg,[seg[seg.length-1][0],338]],'none',0,C.b);ctx.globalAlpha=1;g.path(seg,C.b,4)}
  g.line(86,338,606,338);g.line(86,58,86,338);
  g.text(yo.label+(yo.unit?' ('+yo.unit+')':''),20,34,C.ink,18);g.text(xi.label+(xi.unit?' ('+xi.unit+')':''),346,398,C.ink,18,'center');
  const y=o[yo.key];if(Number.isFinite(y)){const px=X(v[xi.key]),py=Y(y);ctx.setLineDash([5,5]);g.line(px,py,px,338,C.a,2);ctx.setLineDash([]);g.circle(px,py,8,'#fff',C.a);const s=fmt(y,yo.digits)+(yo.unit?' '+yo.unit:'');ctx.font='600 19px "Avenir Next","Segoe UI",sans-serif';const w=ctx.measureText(s).width;let best=null;
    for(const r of [22,34,48,64])for(const [ax,ay] of [[0,-1],[1,-1],[-1,-1],[1,1],[-1,1],[1,0],[-1,0],[0,1]]){if(best)break;const bx=px+ax*(r+w/2)-w/2,by=py+ay*r-10;if(bx<92||bx+w>602||by<60||by+22>334)continue;if(ay>=0&&bx<px+4&&bx+w>px-4)continue;if(!seg.some(p=>p[0]>bx-8&&p[0]<bx+w+8&&p[1]>by-8&&p[1]<by+30))best=[bx,by+17]}
    g.text(s,...(best||[Math.min(px+14,600-w),Math.max(78,py-18)]),C.a,19)}
  if(hover!=null){const p=pts[Math.max(0,Math.min(160,Math.round((hover-86)/520*160)))];if(p&&Number.isFinite(p[1])){g.line(X(p[0]),58,X(p[0]),338,C.dim,1);g.circle(X(p[0]),Y(p[1]),6,C.b,C.b);$('tip').textContent=xi.label+' '+fmt(p[0],places(xi))+(xi.unit?' '+xi.unit:'')+': '+yo.label.toLowerCase()+' '+unit(p[1],yo)+'.'}}}
{const opt=(s,list,k)=>{list.forEach(q=>{const e=el('option','',q.label);e.value=q.key;s.append(e)});s.value=plot[k];s.onchange=()=>{plot[k]=s.value;kept=null;keepText();const own=plot.x===P.plot.x&&plot.y===P.plot.y;$('graph-t').textContent=own?P.graph.title:'Your own chart';$('graph-p').textContent=own?P.graph.text:'Every other slider stays where you set it.';update()}};
 const keepText=()=>{$('keep').textContent=kept?'Remove the grey line':'Keep this line'};
 opt($('gx'),P.inputs.filter(i=>!i.names),'x');opt($('gy'),P.outputs,'y');$('keep').onclick=()=>{kept=kept?null:seen.map(p=>[...p]);keepText();graph()};
 const c=$('graph');c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();hover=(e.clientX-r.left)/r.width*640;graph()});c.addEventListener('pointerleave',()=>{hover=null;graph()})}
// Move each slider by a tenth of its range, up and down, and see how far the chosen result moves.
function most(){const q=P.outputs.find(i=>i.key===plot.y),y0=o[q.key],box=$('most');box.replaceChildren();
  $('most-p').textContent='Each slider moves by a tenth of its range. The bars show how far “'+q.label+'” can move.';
  const a=P.inputs.filter(i=>!i.names).map(i=>{const d=(i.max-i.min)/10,s=[-d,d].map(e=>Math.abs(P.compute({...v,[i.key]:Math.max(i.min,Math.min(i.max,v[i.key]+e))})[q.key]-y0)).filter(Number.isFinite);return [i.label,s.length?Math.max(...s):0]}).sort((m,n)=>n[1]-m[1]);
  const top=a[0]?.[1]||1,none=a.filter(e=>!(e[1]>1e-9)).map(e=>e[0][0].toLowerCase()+e[0].slice(1));if(none.length)$('most-p').textContent+=' No effect: '+none.join(', ')+'.';a.filter(e=>e[1]>1e-9).forEach(([t,d])=>{const w=el('div','bar'),b=el('i');b.style.width=100*d/top+'%';const cell=el('div');cell.append(b);w.append(el('span','',t),cell,el('b','',unit(d,{...q,digits:q.digits+(d<10**-q.digits*2?1:0)})));box.append(w)})}

// ---------- 3D model ----------
const cv=$('model'),cx3=cv.getContext('2d'),R=new THREE.WebGLRenderer({antialias:true,alpha:false});R.debug.checkShaderErrors=Q.includes('test');const small=innerWidth<=640&&!Q.includes('hero')&&!Q.includes('test'),CH=small?1440:960;cv.width=1920;cv.height=CH;
R.setPixelRatio(2);R.setSize(960,CH/2,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene();S.background=new THREE.Color('#eef1f4');
{const e=new THREE.Scene();e.background=new THREE.Color('#aab4bd');const p=(x,y,z,w,h,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 p(0,9,0,12,12,3.2);p(9,3,4,5,9,2.4);p(-9,3,3,4,9,1.6);p(0,2,10,9,4,1.4);p(0,-8,0,16,16,.35);p(-4,1,-9,3,9,.25);
 const air=()=>{S.environment=new THREE.PMREMGenerator(R).fromScene(e,.03).texture};air();S.environmentIntensity=.75;R.domElement.addEventListener('webglcontextrestored',air)}
const root=new THREE.Group();S.add(root);const kit=makeKit(root),{k,calls}=kit;
const step3=P.model(k,v,o)||(()=>{});step3(0,v,o);
const cam=new THREE.PerspectiveCamera(28,1920/CH,.01,1e4),bb=new THREE.Box3().setFromObject(root),mid=bb.getCenter(new THREE.Vector3()),size=bb.getSize(new THREE.Vector3()).length();
const corners=[];for(const x of ['min','max'])for(const y of ['min','max'])for(const z of ['min','max'])corners.push(new THREE.Vector3(bb[x].x,bb[y].y,bb[z].z));
const base=new THREE.Vector3(...kit.dir).normalize(),yaw0=Math.atan2(base.x,base.z),pit0=Math.asin(base.y);let yaw=0,pit=0,far=size,pull=0;
function aim(){const a=yaw0+yaw,b=Math.max(.02,Math.min(1.5,pit0+pit));cam.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(far*(1+pull*.55)).add(mid);cam.position.y+=pull*size*.1;cam.lookAt(mid);cam.updateMatrixWorld()}
for(let i=0;i<60;i++){aim();cam.updateProjectionMatrix();const m=Math.max(...corners.map(c=>{const q=c.clone().project(cam);return Math.max(Math.abs(q.x)*(small?1.04:1.5),Math.abs(q.y))}));if(m>1)far*=1.04;else if(m<.94)far*=.97;else break}
// Pull apart: every part moves straight away from the middle, so the model opens like an exploded drawing.
const parts=root.children.filter(c=>!calls.some(L=>L.g===c)).map(c=>{const b=new THREE.Box3().setFromObject(c),m=b.getCenter(new THREE.Vector3()),flow=c.geometry?.type==='SphereGeometry'&&c.material?.emissive?.getHex()>0;
  return {c,b,flow,d:new THREE.Vector3((m.x-mid.x)*.75,Math.max(0,m.y-bb.min.y)*.75,(m.z-mid.z)*1.1)}});
calls.forEach(L=>{if(L.g.parent!==root)return;const p=L.g.position;let best=Infinity;parts.forEach(q=>{if(q.flow||q.b.isEmpty())return;const e=q.b.distanceToPoint(p)+q.b.getSize(new THREE.Vector3()).length()*.02;if(e<best){best=e;L.part=q}})});
function spread(sign){if(!pull)return;parts.forEach(q=>{q.c.position.addScaledVector(q.d,sign*pull);if(q.flow){if(sign>0){q.was=q.c.visible;q.c.visible=false}else q.c.visible=q.was}});calls.forEach(L=>L.part&&L.g.position.addScaledVector(L.part.d,sign*pull))}
const sun=new THREE.DirectionalLight('#fff',2.2);sun.position.copy(mid).add(new THREE.Vector3(size*.5,size*1.1,size*.7));sun.target.position.copy(mid);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.normalBias=size*.002;Object.assign(sun.shadow.camera,{left:-size*.8,right:size*.8,top:size*.8,bottom:-size*.8,near:size*.05,far:size*3});S.add(sun,sun.target);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(size*30,size*30),new THREE.ShadowMaterial({opacity:.22}));floor.rotation.x=-Math.PI/2;floor.position.y=bb.min.y-size*.002;floor.receiveShadow=true;S.add(floor);
let held=null;cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',e=>{held=[e.clientX,e.clientY,yaw,pit];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(held){yaw=held[2]-(e.clientX-held[0])*.008;pit=held[3]+(e.clientY-held[1])*.006}});cv.addEventListener('pointerup',()=>held=null);cv.addEventListener('pointercancel',()=>held=null);
{const hint=$('hint'),off=()=>hint?.classList.add('off');cv.addEventListener('pointerdown',off,{once:true});setTimeout(off,8000);
 cv.addEventListener('keydown',e=>{const d={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(!d)return;e.preventDefault();yaw+=d[0];pit+=d[1];off()})}
const keys=[];
function badges(){const c=cx3,q=new THREE.Vector3();let n=0;c.textAlign='center';c.font='700 62px Barlow,sans-serif';calls.forEach(L=>{if(!L.text)return;L.g.getWorldPosition(q).project(cam);const x=(q.x+1)*960,y=(1-q.y)*CH/2;n++;c.fillStyle='#1c2733';c.beginPath();c.arc(x,y,48,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=6;c.stroke();c.fillStyle='#fff';c.fillText(n,x,y+22);
  if(!keys[n-1])$('keys').append(keys[n-1]=el('li'));if(keys[n-1].textContent!==L.text)keys[n-1].textContent=L.text});c.textAlign='left'}
function callouts(){if(small)return badges();const c=cx3,q=new THREE.Vector3(),sides=[[],[]];const z=Q.includes('hero')?1:1.28;c.font='600 '+32*z+'px "Avenir Next","Segoe UI",sans-serif';
  calls.forEach(L=>{if(!L.text)return;L.g.getWorldPosition(q).project(cam);const x=(q.x+1)*960,y=(1-q.y)*480;L.side??=x<960?0:1;L.w=c.measureText(L.text).width;sides[L.side].push({L,x,y})});
  sides.forEach((a,i)=>{a.sort((m,n)=>m.y-n.y);let last=0;a.forEach(e=>{e.ty=Math.max(60,last+62*z,Math.min(910,e.y-40));last=e.ty});for(let j=a.length-1,m=910;j>=0;j--){a[j].ty=Math.min(a[j].ty,m);m=a[j].ty-62*z}
    a.forEach(({L,x,y,ty})=>{const l=i?1884-L.w:36,e=i?l-14:l+L.w+14;c.strokeStyle='#44515e';c.lineWidth=2.5;c.beginPath();c.moveTo(e,ty-11*z);c.lineTo(e+(i?-26:26),ty-11*z);c.lineTo(x,y);c.stroke();c.fillStyle='#44515e';c.beginPath();c.arc(x,y,6,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.roundRect(l-14,ty-40*z,L.w+28,56*z,10);c.fill();c.fillStyle=L.col;c.fillText(L.text,l,ty)})})}
function show3(t){if(R.getContext().isContextLost())return;step3(t,v,o);spread(1);aim();R.render(S,cam);cx3.drawImage(R.domElement,0,0,1920,CH);callouts();spread(-1)}
$('pull').oninput=e=>{pull=+e.target.value};$('home').onclick=()=>{yaw=pit=pull=0;$('pull').value=0};

function update(){o=P.compute({...v});live.forEach(f=>f());say();graph();most()}
// Only draw what is on the screen, so the page stays smooth.
const out=new Set();function frame(t){if(!out.has(cv))show3(t);if(!out.has(drawB.c))paint(drawB,P.draw,t);if(!out.has(motB.c))paint(motB,P.move,t)}
update();
renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true}],throwOnError:false});
// A long formula gets smaller until it fits its box. KaTeX uses 1.21em; below 65% of that the box scrolls.
const fitMath=()=>document.querySelectorAll('.step .katex-display').forEach(d=>{const k=d.firstElementChild;k.style.fontSize='';const r=d.clientWidth/d.scrollWidth;if(r<1)k.style.fontSize=Math.max(.65,r*.98)*1.21+'em'});
fitMath();document.fonts.ready.then(fitMath);addEventListener('resize',fitMath);

if(Q.includes('test')){ // used by the daily checker
  try{const look=c=>{const t=document.createElement('canvas');t.width=240;t.height=140;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,240,140);const d=x.getImageData(0,0,240,140).data;let h=0,n=0;for(let i=0;i<d.length;i+=4){h=(h*31+d[i]+d[i+1]*3+d[i+2]*7)%1000000007;if(Math.abs(d[i]-d[0])+Math.abs(d[i+1]-d[1])+Math.abs(d[i+2]-d[2])>40)n++}return [n,h]};
    const a=[.4,1.7,3.1].map(t=>{frame(t);return [look(cv),look(drawB.c),look(motB.c)]});
    ['3D model','drawing','motion'].forEach((n,i)=>{if(a[0][i][0]<500)errors.push(n+' is almost empty')});
    [0,2].forEach(i=>{if(a[0][i][1]===a[1][i][1]&&a[1][i][1]===a[2][i][1])errors.push((i?'motion picture':'3D model')+' does not move')});
    pull=1;frame(1);pull=0;
    (P.cases||[]).forEach((c,n)=>{for(const k in c.set)if(!(k in v0))errors.push('unknown input in an example: '+k);caseButtons[n].click();if(P.outputs.every(q=>!Number.isFinite(o[q.key])))errors.push('an example gives no result')});
    (P.verdict||[]).forEach(r=>{if(r.when&&(!(r.when[1] in test)||!(r.when[0] in {...v,...o})))errors.push('bad verdict rule')});
    for(const end of ['min','max']){P.inputs.forEach(i=>set[i.key](i[end]));update();frame(1)}
  }catch(e){errors.push(String(e))}
  const bad=document.querySelector('.katex-error');if(bad)errors.push('bad formula: '+bad.title);
  document.body.setAttribute('data-test',errors.length?'FAIL '+errors.join(' | '):'PASS');
}else{
  const still=Q.includes('shot');if(Q.includes('hero'))queueMicrotask(()=>{document.body.replaceChildren(cv);cv.style.borderRadius=0});if(Q.includes('review'))document.body.classList.add('review');
  if(!still)new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?out.delete(e.target):out.add(e.target)),{rootMargin:'80px'}).observe(cv),[drawB.c,motB.c].forEach(c=>new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?out.delete(c):out.add(c)),{rootMargin:'80px'}).observe(c));
  let playing=!still&&!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=1.7,last=0;
  const btn=$('play');btn.textContent=playing?'Pause':'Play';btn.onclick=()=>{playing=!playing;btn.textContent=playing?'Pause':'Play'};
  let told=false;const loop=ms=>{if(!still)requestAnimationFrame(loop);const dt=Math.min(.05,(ms-last)/1000);last=ms;if(playing)clock+=dt;try{frame(clock)}catch(e){if(!told){told=true;setTimeout(()=>{throw e})}}};
  if(still)frame(clock);else requestAnimationFrame(loop);
}
