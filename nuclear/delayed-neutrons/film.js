// Film: why a reactor can be controlled. Numbers from the page: a push of 1 mk, neutron lifetime 0.9 ms, delayed share 0.65 percent.
// Without the late neutrons the power grows by e in 0.9 s (three times in one second). With them the period is 71 s (three times in 67 s).
window.FILM={title:'The late neutrons',music:'wonder',mood:'deep',accent:'#ffb45a',small:'A simple study model, not a real plant.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE,pop}=u,TAU=2*PI,s={},BL='#8fd4ff',OR='#ffa03c';
 const shell=(n,R)=>Array.from({length:n},(_,i)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996;return [R*r*Math.cos(a),R*y,R*r*Math.sin(a)]});
 // ---------- 1. one atom that splits ----------
 k.set('atom',()=>{const A=[...shell(54,1.2),...shell(24,.72),...shell(4,.24)],n=A.length,Y=2.6,half=[...shell(31,.86),...shell(10,.4)],r=seeded(5);const L=[],R=[];[...A.keys()].sort((a,b)=>A[a][0]-A[b][0]).forEach((i,q)=>(q<n/2?L:R).push(i));const B=[];const pair=(ids,e)=>{const left=half.slice();ids.forEach(i=>{let best=0,bd=1e9;left.forEach((h,j)=>{const d=(A[i][0]-e*.55-h[0])**2+(A[i][1]-h[1])**2+(A[i][2]-h[2])**2;if(d<bd){bd=d;best=j}});B[i]=[left[best],e];left.splice(best,1)})};pair(L,-1);pair(R,1);
  const m=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.28,clearcoat:.6}),c=k.many(n,k.geo.ball(.3,20,14),m),C=A.map(()=>r()<.4?'#e2604a':'#8fb0cf');const nb=new THREE.MeshBasicMaterial({color:'#ffffff',fog:false});s.n=k.many(8,k.geo.ball(.15,18,12),nb);s.tr=k.many(8,k.geo.ball(.1,12,9),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false,transparent:true,opacity:.35,depthWrite:false}));
  s.gl=k.smoke(10,'#ffd9a0',{add:true,gain:2});s.late=k.smoke(8,OR,{add:true,gain:1.6});s.fl=k.light(0,Y,2.4,'#ffd9a0');s.fo=k.light(-3,Y+.6,2.2,OR);s.kl=k.light(-3,5.6,4,'#dfeeff');s.Y=Y;
  // w = shake, q = split 0 to 1, d = distance of the two parts, spin = slow turn
  s.atom=(w,q,d,T)=>{const e2=smooth(q);for(let i=0;i<n;i++){const [h,e]=B[i],a=A[i],st=1+.42*w,ax=a[0]*st,ay=a[1]*(1-.16*w),az=a[2]*(1-.16*w),x=mix(ax,h[0]+e*.62,e2)+e*d,y=mix(ay,h[1],e2),z=mix(az,h[2],e2),j=.03*Math.sin(T*9+i*1.7);c.put(i,x+j,Y+y+.03*Math.sin(T*8+i*2.3),z+j,{col:C[i]})}};
  // free neutrons: list of [x,y,z,dx,dy,dz,colour,strength]
  s.free=L=>{for(let i=0;i<8;i++){const v=L[i];if(!v){s.n.put(i,0,-99,0,{s:0});s.tr.put(i,0,-99,0,{s:0});continue}const [x,y,z,dx,dy,dz,col,g]=v,l=Math.hypot(dx,dy,dz)||1;s.n.put(i,x,Y+y,z,{col,gain:3.4*g,s:1});s.tr.put(i,x-dx/l*.75,Y+y-dy/l*.75,z-dz/l*.75,{sx:8,sy:.9,sz:.9,rz:Math.atan2(dy,Math.hypot(dx,dz)*Math.sign(dx||1)),ry:-Math.atan2(dz,Math.abs(dx)||1e-6)*Math.sign(dx||1),col,gain:1.6*g})}}});
 // ---------- 1b. a chain reaction: every split atom hits up to three others ----------
 k.set('chain',()=>{const r=seeded(17),P=[];let w=0;while(P.length<74&&w++<9000){const q=[(r()-.5)*11.5,.7+r()*4.6,(r()-.5)*5];if(P.every(a=>Math.hypot(a[0]-q[0],a[1]-q[1],a[2]-q[2])>1.12))P.push(q)}const n=P.length;let st=0;P.forEach((a,i)=>{if(Math.hypot(a[0]+4.6,a[1]-2.9,a[2])<Math.hypot(P[st][0]+4.6,P[st][1]-2.9,P[st][2]))st=i});
  const D=.62,when=Array(n).fill(1e9),fl=[];when[st]=1;fl.push({a:[P[st][0]-5,P[st][1]+.3,P[st][2]+.6],b:P[st],t0:0,t1:1});let gen=[st];while(gen.length){const nx=[];for(const i of gen){const c=P.map((q,j)=>[Math.hypot(q[0]-P[i][0],q[1]-P[i][1],q[2]-P[i][2])+(q[0]<P[i][0]?.8:0),j]).filter(([,j])=>when[j]>1e8).sort((a,b)=>a[0]-b[0]).slice(0,3);for(const [,j] of c){when[j]=when[i]+D;fl.push({a:P[i],b:P[j],t0:when[i],t1:when[j]});nx.push(j)}}gen=nx}s.last=Math.max(...when.filter(v=>v<1e8));
  const m=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.3,clearcoat:.5});m.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=max(vColor-vec3(.62),vec3(0.))*1.6;')};
  const A=k.many(n*2,k.geo.ball(.3,22,16),m),N=k.many(fl.length,k.geo.ball(.085,12,9),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false})),G=k.smoke(n,'#ffc27a',{add:true,gain:2}),J=P.map(()=>{const a=r()*TAU,b=(r()-.5)*1.4;return [Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)]}),C=new THREE.Color(),c0=new THREE.Color('#7f9fbd'),c1=new THREE.Color('#ff7a30');s.ch=k.light(0,3,4.5,'#ffc890');s.ck=k.light(-3,6.5,5,'#dfeeff');
  s.chain=t=>{let hot=0;for(let i=0;i<n;i++){const u=t-when[i],q=u>0?1-Math.exp(-u*3):0,o=.42*q,g=u>0?Math.exp(-u*2.2):0;hot+=g;C.copy(c0).lerp(c1,u>0?.55+.45*g:0).multiplyScalar(1+1.6*g);for(const e of [0,1]){const w=e?1:-1;A.put(i*2+e,P[i][0]+w*J[i][0]*o,P[i][1]+w*J[i][1]*o,P[i][2]+w*J[i][2]*o,{s:u>0?.78:e?0:1,col:C})}G.put(i,P[i][0],P[i][1],P[i][2]+.2,.7+1.1*q,.55*g)}
   fl.forEach((f,i)=>{const u=(t-f.t0)/(f.t1-f.t0);if(u<=0||u>=1){N.put(i,0,-99,0,{s:0});return}N.put(i,mix(f.a[0],f.b[0],u),mix(f.a[1],f.b[1],u),mix(f.a[2],f.b[2],u),{s:1,col:'#bfe6ff',gain:3})});s.ch.intensity=6+7*Math.min(5,hot);s.ck.intensity=20}});
 // ---------- 2. a thousand neutrons ----------
 k.set('wall',()=>{const NX=40,NY=25,c=k.many(1000,k.geo.ball(.1,14,10),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false})),r=seeded(21),late=new Map([[7,5],[12,17],[18,9],[24,20],[29,4],[34,14],[21,13]].map(([a,b],i)=>[b*NX+a,i])),C=new THREE.Color(),b=new THREE.Color(BL),o=new THREE.Color(OR),dk=new THREE.Color('#1c2c3c');const J=Array.from({length:1000},()=>r());
  s.wall=(t,t2)=>{for(let i=0;i<1000;i++){const x=i%NX,y=Math.floor(i/NX),px=(x-19.5)*.27,py=.35+y*.27,pz=-.035*(px*px)*.6;const l=late.get(i);let v,z=pz;if(l===undefined){v=smooth((t-J[i]*.25-.02*x)/.18);C.copy(dk).lerp(b,v).multiplyScalar(1+.9*Math.exp(-Math.max(0,t-J[i]*.25-.02*x)*1.6)*v)}else{const u=t2-l*.32;v=smooth(u/.3);C.copy(dk).lerp(o,.25+.75*v).multiplyScalar(1+2.8*v);z=pz+.7*pop(clamp(u/.5))*(u>0?1:0)}c.put(i,px,py,z,{s:l===undefined?.72+.28*v:1+.75*v,col:C})}};s.wl=k.light(0,5,5,'#cfe4ff')});
 // ---------- 3. two power towers ----------
 k.set('towers',()=>{k.round(8.6,.4,3.4,.08,'darkSteel',0,.2,0);const mk=(x,c,n)=>{const m=new THREE.MeshPhysicalMaterial({color:c,emissive:new THREE.Color(c),emissiveIntensity:.7,roughness:.25,clearcoat:.8}),d=k.many(n,k.geo.rod(.86,.86,.17,48),m);k.pipe(1.12,.98,.14,'metal:#aab4be:.3',x,.46,0,'y');return v=>{const N=v/.2;for(let i=0;i<n;i++){const q=clamp(N-i);d.put(i,x,.5+i*.2+.1*q,0,{sx:q>0?1:0,sy:q,sz:q>0?1:0})}}};s.ta=mk(-2.1,'#ff5a3c',70);s.tb=mk(2.1,'#4fdc93',20);k.text('without them',2.9,.46,'#ffb09f',-2.1,.2,1.72);k.text('with them',2.4,.46,'#a4ffc9',2.1,.2,1.72);const e=[];for(let i=1;i<=3;i++)e.push([[-3.6,.5+.42*3**(i-1)*1.0,-1.1],[3.6,.5+.42*3**(i-1),-1.1]]);
  s.t1=k.light(-2.1,3,2.8,'#ff8a6a');s.t2=k.light(2.1,2.4,2.8,'#8dffba');s.t3=k.light(0,6,4,'#dfeeff')});
 // ---------- 4. the reactor ----------
 k.set('core',()=>{s.r=k.reactor();s.cl=k.light(-3.5,7,6,'#dfeeff')});
 return s},
shots:[
 {say:['A neutron hits a uranium atom. The atom splits, and new neutrons fly out at once.'],show:'atom',size:6,blur:.008,hold:.5,fx:[['ping',0,.5,.5],['boom',0,2.5,.9],['spark',0,2.6,.5]],
  cam:[[-4.6,3.4,6.8,-.8,2.6,0,36],[-1.2,3,8.4,-.2,2.6,0,37],[1,3.4,10.4,0,2.7,0,38]],
  act(s,f){const th=1.9,ts=2.7,t=f.t-ts,w=f.t<th?0:t<0?f.smooth((f.t-th)/.8)*(1+.12*Math.sin(f.t*30)):1;s.atom(t<.0?w:1-f.smooth(t/.5),f.clamp(t/.4),t>0?2.35*(1-Math.exp(-t*1.5)):0,f.T);const L=[];if(f.t<th)L.push([-7.5+6.2*f.t/th,.05,.1,1,0,0,'#cfeaff',1]);if(t>0){const v=1.6*t+.5*(1-Math.exp(-t*8));[[.55,.75,.35],[.5,-.62,.6],[-.35,.86,-.35]].forEach(d=>L.push([d[0]*v,d[1]*v,d[2]*v,...d,'#9fdcff',1]))}s.free(L);s.late.hide();for(let i=0;i<10;i++)s.gl.put(i,Math.cos(i)*.4,s.Y+Math.sin(i*2)*.4,.5,1.6+3*f.clamp(t),t>0?.55*Math.exp(-t*3.2):0);s.fl.intensity=t>0?120*Math.exp(-t*3):0;s.fo.intensity=0;s.kl.intensity=22},
  draw(h,f,s){h.title('The late neutrons','Why a reactor can be controlled',2.6);const v=1.6*(f.t-2.7)+.5;h.tag('New neutrons',[.55*v,s.Y+.75*v,.35*v],{on:0,off:2.75,dx:190,dy:-30,col:'#9fdcff',until:4.6})}},
 {say:['They split more atoms. That is the chain reaction.'],show:'chain',size:8,blur:.007,hold:.5,fx:[['zap',0,.7,.4],['boom',0,2.2,.6],['boom',0,2.9,.7]],
  cam:[[-7.4,3.4,7.4,-3,2.9,0,36],[-1.2,3.7,10.6,.2,2.9,0,37]],
  act(s,f){s.chain(f.t*.95+.35)}},
 {say:['But a few neutrons come late. A broken piece keeps them back, for about thirteen seconds.'],show:'atom',size:6,blur:.008,hold:.9,fx:[['tick',0,1.2,.5],['tick',0,2.2,.5],['tick',0,3.2,.5],['ping',0,4.9,.8]],
  cam:[[-5.6,3.4,6.6,-2.6,2.7,0,34],[-3.9,3,5.6,-2.7,2.7,0,34]],
  act(s,f){s.atom(0,1,2.35,f.T);const tl=4.9,t=f.t-tl,g=t<0?.35+.65*f.clamp(f.t/tl):Math.max(0,1-t*2);const L=[];if(t>0){const v=1.5*t+.5*(1-Math.exp(-t*8)),d=[-.45,.72,.5];L.push([-2.9+d[0]*v,.2+d[1]*v,.6+d[2]*v,...d,'#ffb45a',1.1])}s.free(L);for(let i=0;i<8;i++)s.late.put(i,-2.97+.35*Math.cos(i*2.1),s.Y+.35*Math.sin(i*2.1),.75,1.5+.25*Math.sin(f.T*4+i),.06*g);s.gl.hide();s.fl.intensity=0;s.fo.intensity=20*g+(t>0?50*Math.exp(-t*4):0);s.kl.intensity=20;s.clk=13*f.clamp(f.t/tl)},
  draw(h,f,s){h.big(h.fmt(s.clk)+' s','still waiting',{on:0,off:.2,x:1800,y:210,align:'right',col:'#ffb45a',until:4.9});const t=f.t-4.9,v=1.5*t+.5;h.tag('One late neutron',[-2.9-.45*v,s.Y+.2+.72*v,.6+.5*v],{on:0,off:5,dx:230,dy:-30,col:'#ffb45a'})}},
 {say:['Out of a thousand, only six or seven are late.'],show:'wall',size:7,blur:.007,hold:1,fx:[['rise',0,.2,.6],['ping',0,1.7,.6],['ping',0,2.6,.6]],
  cam:[[-5.4,2.2,5.6,-1.8,3.2,-.4,36],[-1,3.6,9.4,0,3.5,0,37]],
  act(s,f){s.wall(f.t-.2,f.t-1.7);s.wl.intensity=6},
  draw(h,f,s){h.big('0.65%','come late',{on:0,off:1.7,x:110,y:210,col:'#ffb45a',box:true})}},
 {say:['Does that matter? Without them, one small push would triple the power every second.'],show:'towers',size:9,blur:.007,hold:.9,fx:[['rise',0,2.3,.9],['boom',0,4.6,.8]],
  cam:[[.2,3.6,11.8,-.6,2.1,0,36],[-1.8,4.2,12.8,-1.2,2.7,0,37]],
  act(s,f){const t=Math.max(0,f.t-2.2);s.pt=t;s.ta(Math.min(14,.42*3**t));s.tb(.42*(1+.18*f.smooth(t/.6))*Math.exp(t/71.4));s.t1.intensity=5+4*Math.min(9,3**t*.6);s.t2.intensity=7;s.t3.intensity=14},
  draw(h,f,s){const p=3**s.pt;h.big('× '.trim()+h.fmt(p,p<10?1:0),'after '+h.fmt(s.pt,1)+' s, without them',{on:0,off:2.2,x:110,y:210,col:h.C.danger})}},
 {say:['With them, the same push needs more than a minute.'],show:'towers',size:9,blur:.007,hold:.9,fx:[['tick',0,.5,.5],['tick',0,1.3,.5],['tick',0,2.1,.5],['good',0,3.2,.7]],
  cam:[[2.4,3.7,11.4,1.5,2.1,0,36],[1.6,3.3,10.2,1.3,1.9,0,36]],
  act(s,f){s.pt=67*f.clamp((f.t-.4)/2.9);const p=(1+.182*f.smooth(s.pt/2))*Math.exp(s.pt/71.4);s.p=p;s.ta(0);s.tb(.42*p);s.t1.intensity=0;s.t2.intensity=12;s.t3.intensity=14},
  draw(h,f,s){h.big('×'+h.fmt(s.p,1),'after '+h.fmt(s.pt)+' s, with them',{on:0,off:.2,x:110,y:210,col:h.C.good})}},
 {say:['That is enough time to move a rod, and the power settles again.'],show:'core',mood:'night',place:['hall',{back:1.8,gain:.35}],size:10,blur:.006,hold:.7,fx:[['hum',-1,.1,.6],['spin',0,1.8,.6],['good',0,3.7,.6]],
  cam:[[4.4,5.2,9.4,.2,3.6,0,36],[1.2,5,11.4,-.2,3.6,0,36]],
  act(s,f){const t=f.t,up=f.smooth((t-.2)/.7),dn=f.smooth((t-1.8)/1.1);s.pw=1+.34*f.smooth((t-.3)/1.7)-.34*f.smooth((t-2.2)/1.5);s.r.rods(.5*up-.42*dn);s.r.stop(0);s.r.power(.35+.6*(s.pw-1)/.34);s.r.dots(f.T,.4+.55*(s.pw-1)/.34);s.cl.intensity=30},
  draw(h,f,s){h.big(h.fmt(s.pw*100)+'%','power',{on:0,off:-.2,x:110,y:210,col:s.pw>1.1?'#ffb45a':h.C.good})}},
 {say:['Less than one percent of the neutrons keeps a reactor in our hands.'],show:'core',mood:'night',place:['hall',{back:1.8,gain:.35}],size:10,blur:.006,hold:1.9,fx:[['good',0,3.6,.6]],
  cam:[[1.2,5,11.4,-.2,3.6,0,36],[-1.8,5.2,12.6,-.2,3.6,0,37]],
  act(s,f){s.r.rods(.08);s.r.stop(0);s.r.power(.35);s.r.dots(f.T,.4);s.cl.intensity=30},
  draw(h,f,s){h.end('A few late neutrons make it controllable.',3)}}
]};
