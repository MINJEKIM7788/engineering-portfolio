import {THREE,stage,glow,board,chart,T,$,fmt,hold,say,loop,report,testing,still,calm} from '../../assets/sim.js';
import * as S from './sync.js';
document.querySelectorAll('[data-tex]').forEach(e=>katex.render(e.dataset.tex,e,{throwOnError:false}));
let s=S.start(),auto=false,turn=0,flash=0,note='',noteFor=0;const KV=13.8,TAU=2*Math.PI;

// ---------- 3D machine hall ----------
const st=stage($('hall'),{low:230,from:[4.4,6.4,17.6],look:[1.15,2.35,0],fov:29,size:11,sky:'#cfdce6',floor:'#aebac3',ratio:.53,turn:[-.9,.8],phone:1.32}),{k,kit}=st;
k.box(9.6,.5,3.2,'concrete',-1.6,.25,0);
[[-5.6,.72,.95,1.1],[-4.35,1.15,.72,1.15],[-3.15,.72,1.15,1.15]].forEach(([x,a,b,l])=>k.cone(a,b,l,'blue',x,1.75,0,'x'));   // turbine casings
[-6.17,-4.95,-3.75,-2.56].forEach((x,i)=>k.cyl([.86,1.05,.86,1.25][i],.12,'darkSteel',x,1.75,0,'x'));
k.tube([[-7.6,3.5,-.6],[-6.2,3.5,-.6],[-5.6,3.3,-.3],[-5.6,2.4,0]],.17,'steel');k.box(1.1,1.2,1.5,'darkSteel',-5.6,.95,0);k.box(2.2,1,1.7,'darkSteel',-3.75,.85,0);
const shaft=k.group(0,1.75,0);k.cyl(.17,3.1,'steel',-1.2,0,0,'x',shaft);const half=[k.group(-1.95,1.75,0),k.group(-1.72,1.75,0)];   // the two halves of the coupling show the twist
half.forEach(g=>{k.cyl(.5,.2,'steel',0,0,0,'x',g);k.box(.22,.17,.17,'orange',0,.44,0,g)});
// generator: the housing is cut open so the coils and the rotor can be seen
const cut=(ro,ri,len,m,x)=>{const g=new THREE.LatheGeometry([[ri,-len/2],[ro,-len/2],[ro,len/2],[ri,len/2],[ri,-len/2]].map(p=>new THREE.Vector2(...p)),60,.04*Math.PI,1.44*Math.PI);g.rotateZ(-Math.PI/2);const q=new THREE.Mesh(g,kit.mat(m));q.position.set(x,1.75,0);q.castShadow=q.receiveShadow=true;st.root.add(q);return q};
cut(1.42,1.24,3.3,'blue',.75);cut(1.23,.84,2.5,'darkSteel',.75);
const phase=['red','yellow','green'];for(let i=0;i<24;i++){const a=i/24*TAU;k.box(3,.1,.1,phase[Math.floor(i/4)%3],.75,1.75+.8*Math.sin(a),.8*Math.cos(a)).rotation.x=-a}
[-.86,2.36].forEach(x=>k.ring(.84,.1,'copper',x,1.75,0,'x'));k.box(3.2,.75,1.9,'darkSteel',.75,.6,0);
const rotor=k.group(.75,1.75,0);k.cyl(.6,2.5,'steel',0,0,0,'x',rotor);[0,Math.PI].forEach((a,i)=>{const g=k.group(0,0,0,rotor);g.rotation.x=a;k.box(2.3,.16,.42,i?'blue':'red',0,.6,0,g);k.box(2.3,.1,.1,'copper',0,.56,.32,g);k.box(2.3,.1,.1,'copper',0,.56,-.32,g)});
k.cyl(.13,1.2,'steel',2.9,1.75,0,'x');[2.75,2.95].forEach(x=>k.cyl(.2,.1,'brass',x,1.75,0,'x'));k.box(.8,1.5,.9,'blue',3.35,1.25,0);
// the angle dial: a big disc with two hands
const dial=k.group(3.6,4.75,-.6);k.cyl(1.22,.14,'white',0,0,0,'z',dial);k.ring(1.22,.07,'darkSteel',0,0,.05,'z',dial);k.cyl(.07,2.4,'darkSteel',0,-2.4,-.05,'y',dial);
for(let i=0;i<12;i++){const g=k.group(0,0,.1,dial);g.rotation.z=i/12*TAU;k.box(.05,.16,.02,'black',0,1.05,0,g)}
const hand=(m,l,z)=>{const g=k.group(0,0,z,dial);k.arrow(.05,l,m,0,0,0,'y',g);return g},grid=hand('glow:#1c78d2',1,.13),gen=hand('glow:#f06a12',.86,.19);k.sphere(.1,'black',0,0,.18,dial);
// breaker: three poles, moving contacts and lamps
const arms=[],lamps=[],spark=[];const lampMat=new THREE.MeshStandardMaterial({color:'#fff6da',emissive:'#ffb52e',emissiveIntensity:0,roughness:.4});
[-1,0,1].forEach((q,i)=>{const z=q*1.05,x=6.3;k.box(1.9,.34,.5,'darkSteel',x,.17,z);[-.62,.62].forEach(d=>{k.cyl(.11,1.5,'white',x+d,1.05,z);for(let n=0;n<5;n++)k.cyl(.19,.06,'white',x+d,.55+n*.26,z);k.sphere(.15,'steel',x+d,1.88,z)});
 const g=k.group(x-.62,1.9,z);k.box(1.3,.09,.09,'copper',.65,0,0,g);arms.push(g);const l=new THREE.Mesh(new THREE.SphereGeometry(.17,20,14),lampMat);l.position.set(x,2.75,z);st.root.add(l);k.tube([[x-.62,1.95,z],[x-.5,2.6,z],[x,2.72,z]],.02,'black');k.tube([[x+.62,1.95,z],[x+.5,2.6,z],[x,2.72,z]],.02,'black');
 const f=glow('#eaf6ff',1);f.position.set(x+.5,1.95,z+.1);st.root.add(f);spark.push(f)});
// wires: generator to breaker, breaker to tower
const tower=k.group(9.7,0,-.4);[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([a,b])=>{k.tube([[a,0,b],[a*.3,4.6,b*.3]],.05,'grey',tower)});[1,2.1,3.1].forEach(y=>{const w=.5-.35*y/4.6;[[-w,-w,w,-w],[w,-w,w,w],[w,w,-w,w],[-w,w,-w,-w]].forEach(p=>k.tube([[p[0],y,p[1]],[p[2],y+.55,p[3]]],.025,'grey',tower))});k.box(.12,.12,3.3,'grey',0,4.55,0,tower);
const runs=[-1,0,1].map(q=>{const z=q*1.05,a=[[1.1+q*.35,3.1,-.3+q*.18],[2.3,3.35,-.9+q*.35],[4.4,3,z],[5.68,1.95,z]],b=[[6.92,1.95,z],[8.1,3.1,z],[9.7,4.45,-.4+q*1.4]];k.cyl(.09,.5,'white',a[0][0],2.95,a[0][2]);k.tube(a,.035,'copper');k.tube(b,.03,'steel');k.tube([b[2],[15,4.1,-1.4+q*1.4]],.03,'steel');const c=new THREE.CatmullRomCurve3([...a,...b].map(p=>new THREE.Vector3(...p)),false,'catmullrom',.15);return {c,dots:k.dots(9,.085,'glow:#ffb52e'),u:Math.random()}});
st.tag('Turbine',[-4.4,3.1,0]);st.tag('Generator',[.6,3.75,0]);const brTag=st.tag('Breaker: open',[6.3,3.2,0]);st.tag('Grid',[9.4,5.2,-.4]);const angTag=st.tag('',[3.6,6.15,-.6],'dark');

// ---------- synchroscope ----------
const dialB=board('scope',w=>w);
function drawScope(){const b=dialB.fit(),c=b.ctx,w=b.w,r=w*.44,x=w/2,y=w/2,a=S.wrap(s.d);b.dot(x,y,r,T.panel,T.ink);
 c.lineCap='butt';c.strokeStyle=T.good;c.lineWidth=r*.12;c.beginPath();c.arc(x,y,r*.86,-Math.PI/2-10*Math.PI/180,-Math.PI/2+10*Math.PI/180);c.stroke();
 for(let i=0;i<36;i++){const q=i/36*TAU,l=i%3?.93:.86;b.line(x+Math.sin(q)*r*l,y-Math.cos(q)*r*l,x+Math.sin(q)*r*.985,y-Math.cos(q)*r*.985,T.ink,i%3?1:2)}
 b.text('SLOW',x-r*.31,y-r*.2,T.mut,w*.05,'center',600);b.text('FAST',x+r*.31,y-r*.2,T.mut,w*.05,'center',600);
 const v=(s,q)=>{c.beginPath();c.arc(x,y,r*.62,-Math.PI/2+s*.32,-Math.PI/2+s*1.05,s<0);c.strokeStyle=T.mut;c.lineWidth=2;c.stroke();const e=-Math.PI/2+s*1.05,p=[x+Math.cos(e)*r*.62,y+Math.sin(e)*r*.62],n=e+s*Math.PI/2;b.path([[p[0]+Math.cos(n)*9,p[1]+Math.sin(n)*9],[p[0]+Math.cos(e)*5,p[1]+Math.sin(e)*5],[p[0]-Math.cos(e)*5,p[1]-Math.sin(e)*5]],null,0,T.mut)};v(1);v(-1);
 const h=[Math.sin(a),-Math.cos(a)],n=[-h[1],h[0]];b.path([[x+h[0]*r*.8,y+h[1]*r*.8],[x+n[0]*r*.05,y+n[1]*r*.05],[x-h[0]*r*.22,y-h[1]*r*.22],[x-n[0]*r*.05,y-n[1]*r*.05]],null,0,T.hot);b.dot(x,y,r*.075,T.ink);
 b.text(fmt(S.deg(a))+'°',x,y+r*.52,T.ink,w*.12,'center',700)}

// ---------- waves ----------
const waves=board('waves',w=>Math.max(180,w*.27));
function drawWaves(){const b=waves.fit(),n=240,m=b.h/2,A=b.h*.35,X=i=>b.w*i/n;b.line(0,m,b.w,m,T.line,1);const g=[],o=[],d=[];for(let i=0;i<=n;i++){const a=i/n*TAU*3,p=Math.sin(a),q=s.v*Math.sin(a+s.d);g.push([X(i),m-A*p]);o.push([X(i),m-A*q]);d.push([X(i),m-A*(q-p)/2])}b.path(d,T.mut,1.5);b.path(g,T.blue,3);b.path(o,T.hot,3);
 b.text('Three cycles, 50 milliseconds',12,b.h-9,T.mut,14)}
const c1=board('c1',w=>Math.max(230,w*.5)),c2=board('c2',w=>Math.max(230,w*.5));
function drawAfter(){const h=s.hist,has=h.length>2,top=Math.max(20,...h.map(q=>Math.abs(q[1]))),up=[30,60,90,120,180].find(v=>v>=top)||180,im=Math.max(1,...h.map(q=>q[2])),iu=im>4?6:im>2?4:im>1?2:1;
 chart(c1,{x:[0,4],y:[-up,up],xt:[0,1,2,3,4],yt:[-up,-up/2,0,up/2,up],xl:'seconds',yl:'Rotor angle, degrees',bands:[[-10,10,'rgba(47,158,78,.18)']],lines:has?[[h.map(q=>[q[0],q[1]]),T.hot]]:[]});
 chart(c2,{x:[0,4],y:[0,iu],xt:[0,1,2,3,4],yt:[0,iu/2,iu],xl:'seconds',yl:'Current, times the rated current',lines:has?[[h.map(q=>[q[0],q[2]]),T.blue]]:[],bands:iu>1?[[0,1,'rgba(47,158,78,.14)']]:[]});
 if(!has)[c1,c2].forEach(b=>b.text('Close the breaker to see this chart',b.w/2,b.h/2,T.mut,16,'center',600));
 const x=s.hit,o=[['Angle at closing',x?fmt(x.angle)+'°':'none'],['Speed difference',x?fmt(x.slip,2)+' Hz':'none'],['Highest current',x?fmt(x.current,1)+' × rated':'none'],['Highest torque',x?fmt(x.power,1)+' × rated':'none']].map(([a,b])=>'<div><b class="num">'+b+'</b><span>'+a+'</span></div>').join('');if($('out').innerHTML!==o)$('out').innerHTML=o}

// ---------- controls ----------
const tell=(t,sec)=>{note=t;noteFor=sec||4};
const limit=(v,a,b)=>Math.max(a,Math.min(b,v)),hand0=()=>{if(auto){auto=false;$('auto').setAttribute('aria-pressed',false)}};
hold($('s-up'),()=>{hand0();s.fset=s.closed?limit(s.fset+.15,60,63):limit(s.fset+.01,58.8,61.2)});hold($('s-down'),()=>{hand0();s.fset=s.closed?limit(s.fset-.15,60,63):limit(s.fset-.01,58.8,61.2)});
hold($('v-up'),()=>{hand0();s.vset=limit(s.vset+.005,.8,1.2)});hold($('v-down'),()=>{hand0();s.vset=limit(s.vset-.005,.8,1.2)});
const hit=()=>{const c=s.hit.first;flash=c>.8?Math.min(1,c/4):0;st.shake=c>.8?Math.min(.5,c*.09):0;note=''};
$('go').onclick=()=>{if(s.closed){S.open(s);tell('The breaker is open. The generator runs alone again.',3);return}if(s.wait>0)return;const ok=S.inside(s);if($('relay').checked&&!(ok.angle&&ok.slip&&ok.volt)){tell('Blocked by the safety relay: '+why(ok)+'.',3.5);return}s.wait=S.BREAKER};
const why=ok=>[!ok.volt&&'the voltage is outside the limits',!ok.slip&&'the speed is too different',!ok.angle&&'the angle is '+fmt(Math.abs(S.deg(S.wrap(s.d))))+'°'].filter(Boolean).join(' and ');
$('auto').onclick=()=>{if(s.closed)s=S.start({d:s.d,f:60.045,fset:60.045,v:.97,vset:1.015});auto=!auto;$('auto').setAttribute('aria-pressed',auto);if(auto)tell('The automatic synchronizer sets the speed and voltage, then waits for the angle.',6)};
$('bad').onclick=()=>{hand0();s=S.start({d:2.05,f:60.1,fset:60.1,v:1,vset:1});s.wait=S.BREAKER};
$('reset').onclick=()=>{hand0();s=S.start();note='';st.shake=flash=0};

function words(){const a=S.deg(S.wrap(s.d)),ok=S.inside(s),h=s.hit;
 if(noteFor>0&&note)return [note,note.startsWith('Blocked')?'bad':''];
 if(s.closed){if(s.since>7)return ['The generator gives '+fmt(s.p*100)+'% of its power. The speed buttons now change the power, and the voltage buttons change the reactive power.','ok'];
  if(h.ok)return ['Smooth. All three limits were met, and the first current was only '+fmt(h.first,1)+' times the rated current.','ok'];
  const bad=[(h.dv<0||h.dv>.0501)&&'voltage',Math.abs(h.slip)>.067&&'speed',Math.abs(h.angle)>10&&'angle ('+fmt(Math.abs(h.angle))+'°)'].filter(Boolean).join(' and ');
  return h.first<1?['Connected, but outside the limits: '+bad+'. The current was '+fmt(h.first,1)+' times rated.','bad']:['A hard hit. Outside the limits: '+bad+'. The current reached '+fmt(h.current,1)+' times rated. A real machine could be damaged.','bad']}
 if(!ok.volt)return [s.v<1?'The generator voltage is low. Raise it.':'The generator voltage is too high. Lower it.',''];
 if(!ok.slip)return [s.f<60?'The generator is slow, so the needle turns left. Raise the speed.':'The generator is fast, so the needle turns right. Lower the speed.',''];
 if(s.f<60.005)return ['Almost the same speed. Go a little faster, so the needle turns slowly to the right.',''];
 return ok.angle?['Now. Close the breaker.','ok']:['Good. Wait until the needle is in the green part at the top.','']}
function text(){const ok=S.inside(s),[t,c]=words();say($('say'),t,c);
 [['volt',fmt(s.v*KV,2)+' kV',ok.volt],['slip',fmt(s.f,2)+' Hz',ok.slip],['angle',fmt(S.deg(S.wrap(s.d)))+'°',ok.angle]].forEach(([n,v,g])=>{const l=$('c-'+n);l.classList.toggle('on',g);const b=l.querySelector('b');if(b.textContent!==v)b.textContent=v});
 const w=(e,v)=>{if($(e).textContent!==v)$(e).textContent=v};w('go',s.closed?'Open the breaker':'Close the breaker');w('n-speed',s.closed?'Power: '+fmt(s.p*100)+'%':'Speed');w('n-volt',s.closed?'Reactive: '+fmt(s.q*100)+'%':'Voltage');
 brTag.write(s.closed?'Breaker: closed':'Breaker: open');brTag.d.className='tag3 '+(s.closed?'ok':'');angTag.write('Angle '+fmt(S.deg(S.wrap(s.d)))+'°')}

function draw3(dt){turn+=dt*1.5;const a=turn+s.d;rotor.rotation.x=a;shaft.rotation.x=a;half[1].rotation.x=a;half[0].rotation.x=a+Math.max(-.6,Math.min(.6,s.p*.2));
 grid.rotation.z=0;gen.rotation.z=-s.d;const to=s.closed?0:.95;arms.forEach(g=>g.rotation.z+=(to-g.rotation.z)*Math.min(1,dt*18));
 lampMat.emissiveIntensity=s.closed?0:Math.min(2,S.current(s.v,s.d)*S.XT)*1.25;
 flash=Math.max(0,flash-dt*1.6);spark.forEach(f=>{f.material.opacity=flash;f.scale.setScalar(1+flash*4.5)});st.shake=Math.max(0,st.shake-dt*.55);
 runs.forEach(r=>{r.u=(r.u+dt*s.p*.35+1)%1;r.dots.forEach((d,i)=>{d.visible=s.closed&&Math.abs(s.p)>.012;d.position.copy(r.c.getPoint((r.u+i/9)%1))})});st.render()}
function run(dt){noteFor-=dt;for(let left=dt;left>1e-6;left-=1/240){const d=Math.min(left,1/240);if(auto&&S.auto(s))tell('Closing now, 0.08 seconds early, because the breaker needs that time.',2.5);const was=s.closed;S.step(s,d);if(!was&&s.closed){hit();if(auto)hand0()}}}
function frame(dt){run(dt);draw3(dt);drawScope();drawWaves();drawAfter();text()}

if(testing||still){if(still){s=S.start({d:.75,f:60.05,fset:60.05,v:1.015,vset:1.015});frame(1/30);frame(1/30)}else frame(1/30);
 report([['the 3D hall is empty',()=>st.colours()>60],['a good closing should be smooth',()=>{const q=S.start({d:.05,f:60.04,fset:60.04,v:1.01,vset:1.01});S.close(q);for(let i=0;i<600;i++)S.step(q,1/240);return q.hit.ok&&q.hit.current<.6}],['a bad closing should be hard',()=>S.current(1,Math.PI)>5.6&&S.current(1,Math.PI)<5.8],['the automatic synchronizer should meet the limits',()=>{const q=S.start();for(let i=0;i<120*90&&!q.closed;i++){S.auto(q);S.step(q,1/120)}return q.closed&&q.hit.ok}]]);
}else loop(frame);
