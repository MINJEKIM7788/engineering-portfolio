import {THREE,stage,board,chart,T,$,fmt,slider,hold,say,loop,report,testing,still,calm} from '../../assets/sim.js';
import * as X from './reactor.js';
document.querySelectorAll('[data-tex]').forEach(e=>katex.render(e.dataset.tex,e,{throwOnError:false}));
let s=X.start(1),mode='auto',speed=1,hist=[],task='',base=0,clock=0;const ELEC=934/2776;

// ---------- 3D plant ----------
const st=stage($('plant'),{from:[1.7,6.9,20.2],look:[1.05,2.95,0],fov:30,size:12,sky:'#c9d8e3',floor:'#a9b6c0',ratio:.56,low:236,turn:[-.75,.75],phone:1.24,fill:.35}),{k,kit}=st;
const RX=-5,RY=3.05,RR=2.55;
k.box(6.6,.3,4.2,'concrete',RX,.15,-.3);[-3.15,3.15].forEach(d=>k.box(.3,5.9,3.6,'concrete',RX+d,3.05,-.5));k.box(6.6,5.9,.3,'concrete',RX,3.05,-2.2);
k.pipe(RR+.16,RR,2.7,'steel',RX,RY,0,'z');k.cyl(RR,.1,'darkSteel',RX,RY,-1.3,'z');
const pool=new THREE.Mesh(new THREE.CylinderGeometry(RR-.02,RR-.02,2.3,64),new THREE.MeshPhysicalMaterial({color:'#2f8fd6',transparent:true,opacity:.3,roughness:.1,depthWrite:false}));pool.rotation.x=Math.PI/2;pool.position.set(RX,RY,-.1);st.root.add(pool);
const spots=[];for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){const x=i*.345,y=j*.345,r=Math.hypot(x,y);if(r<2.32)spots.push([x,y,Math.cos(r/2.75*Math.PI/2)])}
const tubes=new THREE.InstancedMesh(new THREE.CylinderGeometry(.1,.1,2.6,14).rotateX(Math.PI/2),kit.mat('steel'),spots.length),caps=new THREE.InstancedMesh(new THREE.CircleGeometry(.083,18),new THREE.MeshBasicMaterial(),spots.length),mm=new THREE.Matrix4();
spots.forEach(([x,y],i)=>{mm.setPosition(RX+x,RY+y,0);tubes.setMatrixAt(i,mm);mm.setPosition(RX+x,RY+y,1.305);caps.setMatrixAt(i,mm);caps.setColorAt(i,new THREE.Color('#333'))});tubes.castShadow=true;st.root.add(tubes,caps);
const rodsUp=k.group(RX,0,1.42),stop=k.group(RX,0,1.5);[-1.72,-.69,.35,1.38].forEach(x=>k.cyl(.055,3.4,'gold',x,0,0,'y',rodsUp));[-1.2,-.17,.86].forEach(x=>{k.cyl(.075,3.6,'black',x,0,0,'y',stop);k.cyl(.12,.16,'red',x,1.85,0,'y',stop)});
k.box(5.2,.35,1.5,'darkSteel',RX,6.15,.6);
const neutrons=k.dots(46,.055,'glow:#8fe6ff').map(m=>({m,a:Math.random()*6.28,r:Math.random()*2.2,v:.5+Math.random()*1.4,q:Math.random()*6.28}));
// steam generators, pump and pipes
const sg=[[-.55,-1.1],[1.05,-1.1]];sg.forEach(([x,z])=>{k.cyl(.52,2.7,'white',x,2.1,z);k.cone(.52,.74,.6,'white',x,3.75,z);k.cyl(.74,1.1,'white',x,4.6,z);k.bowl(.74,'white',x,5.15,z);k.sphere(.52,'white',x,.78,z)});
const curve=(pts,r,m)=>{k.tube(pts,r,m);return new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.15)};
curve([[-2.5,4.6,-1.1],[-2.05,4.7,-1.5],[-1.75,4.2,-1.8],[-1.5,2.6,-2],[-.9,1.1,-2.1],[.3,.75,-2],[1.05,.7,-1.4]],.12,'red');curve([[1.15,.5,-.8],[.9,.35,-.1],[0,.33,.5],[-1,.38,.95],[-1.5,.5,1]],.12,'blue');
const hot=curve([[-2.6,4.3,.15],[-2.15,4.42,.1],[-1.78,4.05,-.05],[-1.62,3,-.2],[-1.5,1.7,-.4],[-1.25,1,-.6],[-.62,.8,-.85]],.13,'red'),cold=curve([[-.45,.6,-.6],[-.6,.42,.7],[-1.5,.5,1],[-2.1,1.1,.7],[-2.55,1.7,.3]],.13,'blue');k.cyl(.34,.8,'green',-1.5,.62,1);k.cyl(.2,.6,'darkSteel',-1.5,1.25,1);
const steam=curve([[1.05,5.8,-1.1],[1.4,6.35,-1],[3,6.3,-.7],[3.55,5,-.4],[3.6,3.05,0]],.15,'steel');curve([[-.55,5.8,-1.1],[-.3,6.3,-1.1],[1,6.4,-1.05],[1.5,6.35,-1]],.12,'steel');
// turbine, condenser and generator
k.box(6.6,.35,2.4,'concrete',5.9,1.2,0);k.box(2.9,.95,1.8,'blue',4.5,.52,0);[[3.6,.42,.62,.8],[4.55,.92,.5,.9],[5.5,.5,.92,.9]].forEach(([x,a,b,l])=>k.cone(a,b,l,'blue',x,2.35,0,'x'));[3.15,4.05,5.03,6].forEach((x,i)=>k.cyl([.5,.72,.56,1][i],.09,'darkSteel',x,2.35,0,'x'));
const shaft=k.group(6.35,2.35,0);k.cyl(.12,1.2,'steel',0,0,0,'x',shaft);k.box(.3,.08,.3,'orange',0,.12,0,shaft);k.cyl(.82,2,'green',7.75,2.35,0,'x');[6.72,8.78].forEach(x=>k.cyl(.88,.1,'darkSteel',x,2.35,0,'x'));k.box(1.9,.5,1.3,'darkSteel',7.75,1.6,0);
const out=curve([[7.9,3.15,0],[8.2,4.4,-.3],[9.3,4.9,-1],[13,5.3,-2]],.04,'copper');[-.3,.3].forEach(d=>curve([[7.9+d,3.15,0],[8.2+d,4.4,-.3-d],[9.3,4.9,-1-d*2],[13,5.3,-2-d*3]],.04,'copper'));
const lake=curve([[2.2,.35,2.6],[3.2,.4,1.6],[3.9,.45,1]],.14,'blue'),back=curve([[5.1,.45,1],[5.8,.4,1.6],[6.8,.35,2.6]],.14,'blue');const water=new THREE.Mesh(new THREE.BoxGeometry(9,.1,3),new THREE.MeshPhysicalMaterial({color:'#2f8fd6',roughness:.15}));water.position.set(4.7,.05,4.1);st.root.add(water);
const streams=[[hot,'glow:#ff6a3c',7,.085],[cold,'glow:#58b4ff',7,.085],[steam,'glow:#ffffff',7,.09],[out,'glow:#ffc94a',8,.09],[lake,'glow:#9fd8ff',4,.08],[back,'glow:#ffb199',4,.08]].map(([c,m,n,r])=>({c,n,u:0,d:k.dots(n,r,m)}));
st.tag('Reactor',[RX-2.2,6.75,.6]);st.tag('Steam generators',[.25,6.75,-1.1]);st.tag('Turbine',[4.6,3.55,0]);const gTag=st.tag('',[7.9,3.7,0]);st.tag('Cold lake water',[4.6,.35,3.4]);const rTag=st.tag('',[RX,.95,1.8],'dark');

// ---------- controls ----------
const press=(home,key,v)=>$(home).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===String(v)));
const want=slider($('autos'),'Power you want',0,100,1,100,v=>v+'%',v=>{s.want=v/100;task=''});
const setMode=m=>{mode=m;press('mode','m',m);$('autos').hidden=m!=='auto';$('byhand').hidden=m==='auto';if(m==='hand'){setSpeed(1);base=X.balance(s)}else if(!s.tripped){s.want=Math.min(1,Math.round(s.n*100)/100);want.set(Math.round(s.want*100))}};
const setSpeed=v=>{speed=v;press('spd','s',v);$('spd').querySelectorAll('button').forEach(b=>b.disabled=mode==='hand'&&+b.dataset.s>60);hist=hist.length>1?hist.slice(-2):hist};
$('mode').querySelectorAll('button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));$('spd').querySelectorAll('button').forEach(b=>b.onclick=()=>setSpeed(+b.dataset.s));
hold($('r-out'),()=>{if(!s.tripped)s.rods=Math.min(-X.TEMP+X.RESERVE,s.rods+.02)});hold($('r-in'),()=>{s.rods=Math.max(-60,s.rods-.02)});
const fresh=p=>{s=X.start(p);hist=[];want.set(Math.round(p*100))};
$('reset').onclick=()=>{task='';fresh(1);setMode('auto');setSpeed(1)};
$('trip').onclick=()=>{if(!s.tripped){X.trip(s);want.set(0)}else if(X.restart(s)){task='';setMode('auto');s.want=1;want.set(100);if(speed>60)setSpeed(60)}};
$('t1').onclick=()=>{fresh(.5);setMode('hand');task='hand'};$('t2').onclick=()=>{fresh(1);setMode('auto');X.trip(s);want.set(0);setSpeed(3600);task='wait'};$('t3').onclick=()=>{fresh(1);setMode('auto');X.trip(s);X.wait(s,20*60);want.set(0);setSpeed(60);task='quick'};

// ---------- text and charts ----------
const long=h=>h<1?fmt(h*60)+' minutes':h<48?fmt(h)+' hours':fmt(h/24,1)+' days';
function words(){const r=X.reserve(s),h=s.tripped?(s.t-s.tripAt)/3600:0;
 if(s.tripped){const mw=fmt(s.power*X.FULL),why=s.why.startsWith('You')||h>.05?'':s.why+' The safety system dropped the rods. ';
  if(r>0&&h<1){const q={n:0,xe:s.xe,io:s.io};let left=0;while(q.xe-s.ref<X.RESERVE&&left<60){X.poison(q,30);left+=.5}return [why+'Fission has stopped, but the reactor still makes '+mw+' MW of heat. You have about '+fmt(left)+' minutes to start it again.','']}
  if(r<=0)return ['Too much xenon. The reactor cannot start for about '+long(X.hoursToStart(s))+'. It still makes '+mw+' MW of decay heat.','bad'];
  return ['Most of the xenon is gone, '+long(h)+' after the shutdown. The reactor can start again.','ok']}
 if(mode==='hand'){const T1=Math.abs(s.rate)>2e-4?1/Math.abs(s.rate):0;
  if(Math.abs(s.rate)<.0006)return [task==='hand'&&Math.abs(X.balance(s)-base)<.01&&s.n<.505?'Press + a few times to pull the rods out a little. Then wait and watch.':'Steady at '+fmt(s.n*100)+'%. The fuel temperature balances the rods.',s.n>.505?'ok':''];
  return [s.rate>0?'The power is rising. '+(s.rate>.05?'Careful: above 10% per second the safety system acts.':'At this speed it would double in '+fmt(T1*.693)+' seconds.'):'The power is falling.',s.rate>.05?'bad':'']}
 if(Math.abs(s.n-s.want)>.015)return [s.n<s.want?'The automatic control pulls the rods out. The power is rising to '+fmt(s.want*100)+'%.':'The automatic control moves the rods in. The power is falling to '+fmt(s.want*100)+'%.',''];
 if(r<4)return ['Xenon is using almost all of the reserve. '+fmt(r,1)+' mk is left.','bad'];
 return ['Steady at '+fmt(s.n*100)+'%. '+(s.n>.98?'About 87 billion billion atoms split every second.':'The automatic control holds the power.'),'ok']}
function text(){const [t,c]=words();say($('say'),t,c);const mw=s.power>.08&&!s.tripped?s.power*X.FULL*ELEC:0,since=s.t<120?fmt(s.t)+' s':s.t<7200?fmt(s.t/60)+' min':fmt(s.t/3600,1)+' h';
 const o=[[fmt(s.power*X.FULL)+' <small>MW</small>','Heat from the reactor'],[fmt(mw)+' <small>MW</small>','Electric power'],[(Math.abs(s.rho)<.005?'0.00':(s.rho>0?'+':'')+fmt(s.rho,2))+' <small>mk</small>','Reactivity'],[since,'Time in the model']].map(([a,b])=>'<div><b class="num">'+a+'</b><span>'+b+'</span></div>').join('');if($('out').innerHTML!==o)$('out').innerHTML=o;
 const b=$('trip'),r=X.reserve(s),q=!s.tripped?'Shut down now':r>0?'Start again':'Wait '+long(X.hoursToStart(s));if(b.textContent!==q){b.textContent=q;b.disabled=s.tripped&&r<=0}
 $('rodv').textContent=(X.balance(s)-base>=0?'':'')+fmt(s.rods+X.TEMP*.5,2)+' mk';gTag.write((st.w<620?'':'Generator: ')+fmt(mw)+' MW');rTag.write(s.tripped?'Shut down':'Fission: '+fmt(s.n*100)+'%')}
const c1=board('c1',w=>Math.max(230,w*.52)),c2=board('c2',w=>Math.max(230,w*.52));
function charts(){const win=speed===1?120:speed===60?7200:72*3600,u=speed===1?1:speed===60?60:3600,name=speed===1?'seconds':speed===60?'minutes':'hours',x1=Math.max(win,s.t),x0=x1-win,h=hist.filter(q=>q[0]>=x0-win/300),xt=[0,.25,.5,.75,1].map(q=>Math.round((x0+win*q)/u)),opt={x:[x0/u,x1/u],xt,xl:name};
 chart(c1,{...opt,y:[0,120],yt:[0,40,80,120],yl:'Power, % of full power',lines:[[h.map(q=>[q[0]/u,q[1]*100]),T.blue],[h.map(q=>[q[0]/u,q[2]*100]),T.hot]]});
 const lim=s.ref+X.RESERVE;chart(c2,{...opt,y:[0,150],yt:[0,50,100,150],yl:'Xenon, mk',bands:[[lim,150,'rgba(196,58,0,.10)']],lines:[[[[x0/u,lim],[x1/u,lim]],T.mut,2,[6,5]],[h.map(q=>[q[0]/u,q[3]]),T.good,3]]})}

// ---------- every frame ----------
const dark=new THREE.Color('#2a2522'),warm=new THREE.Color('#ff6a14'),light=new THREE.Color('#fff0b8'),col=new THREE.Color();let shown=-1;
function draw3(dt){const n=Math.max(0,s.n);if(Math.abs(n-shown)>.002){shown=n;spots.forEach(([,,f],i)=>{const v=Math.pow(Math.max(.015,n*f),.6);col.copy(dark).lerp(warm,Math.min(1,v*1.7)).lerp(light,Math.max(0,v-.62)*1.5);caps.setColorAt(i,col)});caps.instanceColor.needsUpdate=true}
 rodsUp.position.y=RY+1.9+Math.max(-1.5,Math.min(1.5,(s.rods-3)*.1))+1.2;const y=s.tripped?RY+.45:RY+3.35;stop.position.y+=(y-stop.position.y)*Math.min(1,dt*5);
 const count=Math.round(46*Math.pow(Math.min(1,n),.45));neutrons.forEach((q,i)=>{q.m.visible=i<count&&n>1e-4;q.a+=dt*q.v*.9*(i%2?1:-1);q.r+=dt*Math.cos(q.q+=dt*3)*.7;q.r=Math.max(.1,Math.min(2.3,q.r));q.m.position.set(RX+q.r*Math.cos(q.a),RY+q.r*Math.sin(q.a),1.45+.08*Math.sin(q.q))});
 const mw=s.power>.08&&!s.tripped?s.power:0;shaft.rotation.x+=dt*(.4+mw*9)*(mw>0||s.t-(s.tripAt||0)<20?1:0);
 streams.forEach((q,i)=>{const v=i<2?.24:i===2||i===3?mw*.42:.12+mw*.2;q.u=(q.u+dt*v)%1;q.d.forEach((d,j)=>{d.visible=i<2||i>3||mw>0;d.position.copy(q.c.getPoint((q.u+j/q.n)%1))})});st.render()}
function advance(dt){const sim=dt*speed;if(s.tripped&&speed>1)X.wait(s,sim);else{const h=speed===1?.02:.25;for(let left=sim;left>1e-9;left-=h){const d=Math.min(h,left);if(mode==='auto')X.regulate(s,d);X.step(s,d);if(s.tripped&&speed>1){X.wait(s,left);break}}}
 const gap=(speed===1?120:speed===60?7200:72*3600)/400;if(!hist.length||s.t-hist[hist.length-1][0]>=gap)hist.push([s.t,s.n,s.power,s.xe]);if(hist.length>1600)hist.splice(0,400)}
function frame(dt){advance(dt);draw3(dt);text();charts()}
base=X.balance(s);
if(testing||still){if(still)for(let i=0;i<30;i++)frame(.05);else frame(.05);
 report([['the 3D plant is empty',()=>st.colours()>80],['full power should stay steady',()=>{const q=X.start(1);for(let i=0;i<4000;i++){X.regulate(q,.25);X.step(q,.25)}return Math.abs(q.n-1)<.002&&!q.tripped}],['xenon should peak near 136 mk',()=>{const q=X.start(1);X.trip(q);X.wait(q,20*3600);return Math.abs(q.peak-136.4)<1}],['decay heat after one hour should be about 1.1%',()=>{const q=X.start(1);X.trip(q);X.wait(q,3600);return Math.abs(q.power-.0107)<.0006}],['a quick restart should work and a late one should not',()=>{const a=X.start(1);X.trip(a);X.wait(a,1200);const b=X.start(1);X.trip(b);X.wait(b,7200);return X.restart(a)&&!X.restart(b)}]]);
}else loop(frame);
