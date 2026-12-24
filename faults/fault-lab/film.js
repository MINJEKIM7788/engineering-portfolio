// Film: the fault lab. All numbers come from the page: a small grid with five stations and four kinds of faults.
// Three wires at the East station: 4.50 kA. Voltages then: generator 67, north 51, east 0, grid 85, factory 13 percent. Breakers open after 67 ms.
// Generator: three wires 42.8 kA, one wire to ground only 0.01 kA because of the neutral resistor.
window.FILM={title:'One grid, twenty faults',music:'tension',mood:'dusk',accent:'#ff8a4a',small:'A small study grid, not a real one.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE,pop}=u,TAU=2*PI,s={},G0=.5,ST=[['Generator',-5.1,-.7],['North',-2.35,-2.1],['East',2.35,-1.9],['Grid',.1,1.75],['Factory',5.25,-.1]],LN=[[0,1],[1,2],[3,2],[3,1],[4,2]];s.ST=ST;s.V=[67,51,0,85,13];s.AMP=[.99,1.75,2.32,.77,.44];
 k.set('land',()=>{const r=seeded(31);k.round(14.6,G0,8.6,.16,'metal:#26313c:.5',0,G0/2-.02,0);k.round(14.3,.08,8.3,.04,'matte:#294a3c:.97',0,G0,0);
  const rv=k.group(0,G0+.045,0);rv.scale.y=.03;k.tube([[-7.1,0,2.2],[-5,0,2.5],[-3,0,1.4],[-1.9,0,.2],[-.4,0,-.6],[.6,0,-2],[.2,0,-4.1]],.27,'water',rv,{seg:160});
  // hills at the back
  for(const [x,z,a,h] of [[-6,-3.3,1.2,.8],[-4.6,-3.6,.95,.55],[4.6,-3.4,1.25,.7],[6.1,-3,1,.95],[.9,-3.7,.8,.35]]){const m=k.sphere(1,'matte:#254437:.97',x,G0,z);m.scale.set(a,h,a*.7)}
  const T=[];let w=0;const far=(x,z)=>ST.every(q=>Math.hypot(q[1]-x,q[2]-z)>1.25&&!(Math.abs(q[1]-x)<1.15&&z>q[2]&&z<q[2]+2.3))&&LN.every(([a,b])=>{const A=ST[a],B=ST[b],dx=B[1]-A[1],dz=B[2]-A[2],t=clamp(((x-A[1])*dx+(z-A[2])*dz)/(dx*dx+dz*dz));return Math.hypot(A[1]+dx*t-x,A[2]+dz*t-z)>.36});while(T.length<210&&w++<9000){const x=(r()-.5)*13.8,z=(r()-.5)*7.8;if(!far(x,z)||(x>2.6&&z>1.1)||(x<-2.6&&z>1.5&&x>-6.4)||Math.abs(x+2.2-z*-1.1)<.5)continue;T.push([x,z,.7+r()*.7])}
  const tr=k.many(T.length,k.geo.rod(.13,.005,.42,9),'matte:#ffffff:.95'),tk=k.many(T.length,k.geo.rod(.022,.022,.12,6),'matte:#4a3626:.95');T.forEach(([x,z,q],i)=>{tr.put(i,x,G0+.1+.21*q,z,{s:q,col:['#2f6b4c','#27593f','#3a7a55'][i%3]});tk.put(i,x,G0+.07,z,{s:q})});
  s.c1=k.city({x:-4.4,y:G0+.04,z:2.75,w:3.3,d:1.7,cell:.3,tall:.75,seed:6,win:1.2});s.c2=k.city({x:4.5,y:G0+.04,z:3,w:3.9,d:1.8,cell:.3,tall:.62,seed:9,win:1.2});
  // stations
  s.st=ST.map(([n,x,z],i)=>{const P=k.group(x,G0+.04,z);k.cyl(.98,.1,'metal:#46535f:.5',0,.05,0,'y',P);const m=new THREE.MeshBasicMaterial({color:'#4fdc93',fog:false});k.put(new THREE.TorusGeometry(.98,.028,10,80).rotateX(PI/2),m,0,.1,0,P);
   if(i===0){k.round(.95,.42,.55,.03,'paint:#c9d3db:.5',.1,.31,.35,P);k.box(.8,.08,.02,'glow:#ffe2a0',.1,.36,.632,P);for(const e of [-.42,.34]){k.cone(.34,.2,.62,'matte:#d7dde2:.8',e,.41,-.3,'y',P);k.cone(.2,.235,.26,'matte:#d7dde2:.8',e,.85,-.3,'y',P)}}
   else if(i===4){k.round(1.2,.38,.8,.03,'paint:#b9654a:.6',0,.29,0,P);for(let j=0;j<3;j++){const q=k.box(.42,.05,.82,'metal:#8d99a4:.4',-.4+j*.4,.57,0,P);q.rotation.z=.5;k.box(.03,.2,.82,'glow:#ffe2a0',-.21+j*.4,.57,0,P)}k.cyl(.07,.75,'matte:#8a6a5a:.8',.42,.8,-.3,'y',P);k.box(1,.09,.02,'glow:#ffe2a0',0,.3,.405,P)}
   else{k.transformer({x:-.3,y:.1,z:.2,s:.34,p:P});k.put(k.geo.bars([[[-.55,.1,-.35],[-.55,.95,-.35]],[[.55,.1,-.35],[.55,.95,-.35]],[[-.62,.95,-.35],[.62,.95,-.35]],[[.05,.1,-.35],[.05,.95,-.35]]],.045),'metal:#c1cad2:.4',0,0,0,P);for(const e of [-.3,.3])k.insulator(.18,.045,'brown',e,.85,-.35,'y',P);k.round(.3,.26,.24,.03,'paint:#c9d3db:.5',.5,.23,.4,P)}
   k.box(1.72,.36,.05,'matte:#0d151d:.9',0,.24,1.14,P);k.text(n,1.66,.34,'#eef5fb',0,.24,1.172,P);
   // voltage tube
   const X=1.22,Z=-.15;k.cyl(.2,.08,'metal:#aab4be:.3',X,.06,Z,'y',P);k.cyl(.135,2,'clear:#cfe6ff:.16',X,1.1,Z,'y',P);k.put(new THREE.TorusGeometry(.137,.012,8,40).rotateX(PI/2),'metal:#dfe7ee:.25',X,2.1,Z,P);const vm=new THREE.MeshBasicMaterial({color:'#4fdc93',fog:false}),fg=k.group(X,.1,Z,P);k.cyl(.1,1,vm,0,.5,0,'y',fg);return {P,m,vm,fg,x,z}});
  // lines with small towers, two wires each
  s.ln=LN.map(([a,b],i)=>{const A=ST[a],B=ST[b],dx=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,ry=Math.atan2(-dx,-dz),px=Math.cos(ry),pz=-Math.sin(ry),n=Math.max(1,Math.round(L/1.55)-1),tw=[];for(let j=1;j<=n;j++){const u=(.62+(L-1.24)*j/(n+1))/L;tw.push(k.tower({x:A[1]+dx*u,y:G0+.04,z:A[2]+dz*u,h:1.08,ry,t:.012}))}
   const ends=e=>[[A[1]+ux*.5+px*.14*e,G0+.98,A[2]+uz*.5+pz*.14*e],[B[1]-ux*.5+px*.14*e,G0+.98,B[2]-uz*.5+pz*.14*e]];return [0,1].map(e=>{const [p,q]=ends(e?-1:1),S=[p,...tw.map(t=>t.hang[e]),q],pts=[];for(let j=0;j<S.length-1;j++){const g=k.sag(S[j],S[j+1],.045,6);pts.push(...(j?g.slice(1):g))}return k.pulse(pts,.017,'#ffffff',{n:Math.max(2,Math.round(L*1.15)),gain:5,base:.32,len:.3,type:'catmullrom',tension:.2,seg:pts.length*4})})});
  s.bk=[[1,2],[3,2],[4,2]].map(([a,b])=>{const A=ST[a],B=ST[b],L=Math.hypot(B[1]-A[1],B[2]-A[2]),x=B[1]-(B[1]-A[1])/L*.86,z=B[2]-(B[2]-A[2])/L*.86,g=k.group(x,G0+.98,z);g.rotation.y=-Math.atan2(B[2]-A[2],B[1]-A[1]);const m=new THREE.MeshBasicMaterial({color:'#ffffff',fog:false});k.box(.2,.12,.42,m,0,0,0,g);return {g,m,x,z}});
  s.bolt=k.bolt(null,{hot:'#f3f7ff',cool:'#86a8ff',gain:1.3});s.arc=k.bolt(null,{gain:.9});s.sp=k.sparks(120,'#ffc27a');s.sm=k.smoke(22,'#aab4c2',{gain:.55});s.st1=k.smoke(16,'#dfe8f0',{gain:.6});s.fl=k.light(2.35,2.4,-1.4,'#ffc08a');s.sun=k.light(-5,8,5,'#cfdcff')});
 const col=v=>v>90?'#4fdc93':v>45?'#ffd166':v>20?'#ff9a4a':'#ff5240';
 // v = voltage in percent, i = size of the fault current 0 to 1, D = way of the light, open = breakers 0 to 1, on = which stations still have power
 s.land=(v,i,D,open,T)=>{s.st.forEach((q,j)=>{const a=clamp(v[j]/100,0,1.05),c=col(v[j]);q.fg.scale.y=Math.max(.004,1.96*a);q.vm.color.set(c).multiplyScalar(1.7);const dead=v[j]<2;q.m.color.set(j===2&&i>.02?'#ff3a28':dead?'#39424c':c).multiplyScalar(j===2&&i>.02?2.2+1.2*Math.sin(T*20):1.5)});
  s.c1.power(clamp(v[1]/100));s.c2.power(clamp(v[4]/100));
  s.ln.forEach((w,j)=>{const cut=(j===1||j===2||j===4)&&open>.5,f=j===4&&i<=.02?-1:1,g=cut?0:i>.02?.45+s.AMP[j]*.42:.42;w.forEach(p=>{p.color(i>.02?'#ff7a3a':'#5fe0a0',cut?.06:.34);p.run(D*f*(i>.02?(.7+.3*s.AMP[j]):1),g)})});
  s.bk.forEach(b=>{const q=pop(clamp(open));b.g.rotation.x=q*PI/2;b.m.color.set(open>.02?'#ffffff':'#ff6a58').multiplyScalar(open>.02?1.2+4*Math.exp(-open*5):.9)});s.sun.intensity=46;
  for(let j=0;j<16;j++){const e=j%2?.34:-.42,q=(T*.22+j*.0625)%1;s.st1.put(j,-5.1+e+.5*q*q,G0+1.05+q*1.2,-.95,.22+.6*q,.34*Math.sin(PI*q))}};
 // ---------- 2. the generator and its resistor ----------
 k.set('gen',()=>{k.box(12.4,1.05,4.6,'matte:#5e4634:.95',0,.52,0);k.box(12.5,.1,4.7,'concrete',0,1.07,0);const g=s.g=k.generator({x:-2.5,y:2.95});s.nw=k.pulse([[-.55,2.95,0],[.4,2.95,.6],[1.5,2.95,.9],[1.9,3.95,.95],[2.6,4.12,.95],[3.0,4.12,.95]],.045,'#b79bff',{n:5,gain:4,base:.4,len:.22,type:'catmullrom',tension:.12,seg:200});
  const R=k.group(3,1.12,.95);k.round(1.5,.14,1.3,.04,'darkSteel',0,.07,0,R);for(const e of [-1,1])for(const z of [-.5,.5])k.box(.08,2.9,.08,'metal:#8c98a4:.4',e*.62,1.5,z,R);k.round(1.5,.1,1.3,.03,'metal:#8c98a4:.4',0,2.95,0,R);s.rm=new THREE.MeshPhysicalMaterial({color:'#c9764a',metalness:.6,roughness:.35,emissive:new THREE.Color('#ff6a2a'),emissiveIntensity:.1});for(let i=0;i<7;i++){const y=.5+i*.34;k.coil(.13,1.02,9,.03,s.rm,0,y,0,'x',R);k.cyl(.09,1.1,'porcelain',0,y,0,'x',R)}
  s.n2=k.pulse([[3,1.35,.95],[3,1.35,2.36],[3,.8,2.4],[3,.18,2.4]],.045,'#b79bff',{n:3,gain:4,base:.4,len:.3,type:'catmullrom',tension:.1,seg:90});k.cyl(.08,.9,'copper',3,.62,2.42,'y');
  s.h1=k.light(-3,6.4,4.4,'#dfeeff');s.h2=k.light(3.2,3.2,3.2,'#ffb27a')});
 // ---------- 3. twenty answers as a small city of bars ----------
 const KA=[[42.81,37.08,37.08,.01],[5.35,4.63,5.80,5.90],[4.50,3.90,4.10,3.05],[21.62,18.72,21.17,20.14],[19.52,16.91,21.19,21.69]];s.KA=KA;
 k.set('bars',()=>{k.round(11.2,.4,6.6,.12,'metal:#26313c:.45',0,.2,0);const C=['#ff6b57','#58b4ff','#b79bff','#ffd166'];s.C4=C;s.br=[];KA.forEach((R,i)=>R.forEach((v,j)=>{const x=(i-2)*2.05,z=(j-1.5)*1.42,g=k.group(x,.4,z);k.round(1.1,.03,1.02,.012,'matte:#101a24:.8',0,.016,0,g);const m=new THREE.MeshPhysicalMaterial({color:C[j],emissive:new THREE.Color(C[j]),emissiveIntensity:.42,roughness:.28,clearcoat:.7}),b=k.group(0,.03,0,g);k.round(.82,1,.74,.04,m,0,.5,0,b);s.br.push({b,v,i,j,x,z})}));
  ST.forEach(([n],i)=>k.text(n,1.95,.36,'#eef5fb',(i-2)*2.05,.2,3.315));s.b1=k.light(-4,7,5,'#dfeeff');s.b2=k.light(5,5,4,'#ffd9b0')});
 s.bars=t=>{s.br.forEach(q=>{const e=pop(clamp((t-q.i*.16-q.j*.1)/.7));q.b.scale.y=Math.max(.001,e*Math.max(.02,q.v*.102))});s.b1.intensity=40;s.b2.intensity=30};
 return s},
shots:[
 {say:['This is a small power grid with five stations.','Now lightning hits the one in the east.'],show:'land',mood:['dusk','night',.35],size:14,blur:.008,hold:1.3,fx:[['hum',-1,.2,.4],['boom',1,1.05,1],['zap',1,1.05,.9]],
  cam:[[-7.8,5.6,10.2,-1.6,1.2,-.4,38],[-1.6,6.2,10.8,.1,1.0,-.4,38],[1.4,4.6,7.6,1.6,1.25,-.9,38]],
  act(s,f){const e=f.at[1]+1.1,t=f.t-e,V=t>0?s.V.map(v=>100-(100-v)*f.clamp(t/.12)):[100,100,100,100,100];s.land(V,t>0?1:0,f.t*.22+(t>0?t*.7:0),0,f.T);s.bolt.show(t>-.12&&t<.35);if(t>-.12)s.bolt.make([1.2,8.6,-3.2],[2.4,1.5,-2.2],f.T,.8,.05);s.arc.show(t>.02);if(t>.02)s.arc.make([2.1,1.5,-2.25],[2.7,1.5,-2.2],f.T,.24,.03);s.sp.at(t,[2.35,1.5,-2.2],{speed:3.2,seed:3,life:1});s.fl.intensity=t>-.12?30+220*Math.exp(-Math.max(0,t)*5):0;for(let i=0;i<22;i++){const q=t-i*.05;s.sm.put(i,2.35+.2*Math.cos(i*2.4),1.5+q*.7,-2.2,.3+q*.6,t>0&&q>0?.3*Math.exp(-q*.9):0)}},
  draw(h,f,s){h.title('One grid, twenty faults','The fault lab',2.5)}},
 {say:['Current rushes in from every side. Four and a half thousand amps.'],show:'land',mood:['dusk','night',.35],size:14,blur:.009,hold:.6,fx:[['zap',-1,.1,.6],['hum',-1,.1,.8]],
  cam:[[3.9,3.5,3.9,2.2,1.35,-1.7,38],[.9,3.9,4.8,2.2,1.25,-1.6,38]],
  act(s,f){s.land(s.V,1,f.t*.95,0,f.T);s.bolt.show(false);s.arc.show(true);s.arc.make([2.1,1.5,-2.25],[2.7,1.5,-2.2],f.T,.24,.03);s.sp.at(f.t%1.1,[2.35,1.5,-2.2],{speed:2.4,seed:5+Math.floor(f.t/1.1),life:.8});s.fl.intensity=34+12*Math.sin(f.T*43);for(let i=0;i<22;i++){const q=(f.t*.8+i/22)%1;s.sm.put(i,2.35+.2*Math.cos(i*2.4),1.55+q*1.3,-2.2,.3+q*.7,.2*Math.sin(Math.PI*q))}},
  draw(h,f,s){h.big('4.5 kA','into the fault',{on:0,off:1.9,x:110,y:210,col:'#ff8a4a',box:true})}},
 {say:['And the voltage falls everywhere. Close to the fault, almost nothing is left.'],show:'land',mood:['dusk','night',.35],size:14,blur:.006,hold:.8,fx:[['off',0,.3,.7]],
  cam:[[-1.4,5.4,10.8,.2,1.35,-.2,38],[1.2,5.1,10.2,.5,1.35,-.2,38]],
  act(s,f){s.land(s.V.map((v,i)=>v+1.6*Math.sin(f.T*9+i)*(v>0?1:0)),1,f.t*.95+3,0,f.T);s.bolt.show(false);s.arc.show(true);s.arc.make([2.1,1.5,-2.25],[2.7,1.5,-2.2],f.T,.24,.03);s.sp.hide();s.sm.hide();s.fl.intensity=34+12*Math.sin(f.T*43)},
  draw(h,f,s){s.V.forEach((v,i)=>{const q=s.st[i];h.tag(v+'%',[q.x+1.22,.62+1.96*v/100,q.z-.15],{on:0,off:.5+.3*i,dx:i===4?-30:46,dy:i===4?-90:-58,col:v>45?'#ffd166':'#ff7a5c'})})}},
 {say:['After sixty seven thousandths of a second, the breakers cut that station out.','And the rest comes back.'],show:'land',mood:['dusk','night',.35],size:14,blur:.007,hold:1,fx:[['tick',0,.5,.5],['clunk',0,2.9,1],['good',1,.5,.7]],
  cam:[[3.2,4,6,2,1.3,-1.2,38],[2.2,4.6,8,1.4,1.3,-.8,38],[-.8,6,11.4,.1,1.25,-.3,38]],
  act(s,f){const e=2.95,t=f.t-e,q=t>0?f.smooth(t/.4):0,V=s.V.map((v,i)=>i===2||i===4?(t>0?v*(1-f.clamp(t/.15)):v):v+(99-v)*q);s.ms=67*f.clamp((f.t-.4)/(e-.4));s.land(V,t>0?0:1,f.t*(t>0?.22:.8),Math.max(0,t)*2,f.T);s.bolt.show(false);s.arc.show(t<0);if(t<0)s.arc.make([2.1,1.5,-2.25],[2.7,1.5,-2.2],f.T,.24,.03);s.sp.hide();for(let i=0;i<22;i++){const z=Math.max(0,t)-i*.06;s.sm.put(i,2.35+.2*Math.cos(i*2.4),1.5+z*.6,-2.2,.3+z*.5,t>0&&z>0?.26*Math.exp(-z*.8):0)}s.fl.intensity=t<0?34+12*Math.sin(f.T*43):0},
  draw(h,f,s){h.big(h.fmt(s.ms)+' ms','since the fault',{on:0,off:.2,x:110,y:210,col:s.ms>66?h.C.good:'#ff8a4a',box:true});s.bk.slice(1,2).forEach(b=>h.tag('Breakers open',[b.x,1.6,b.z],{on:0,off:3.1,dx:-250,dy:-60}))}},
 {say:['But the place matters. At the generator, one wire to ground gives only ten amps.','A resistor holds it back.'],show:'gen',mood:'night',place:['hall',{back:2,gain:.45}],size:9,blur:.007,hold:.8,fx:[['hum',-1,.1,.6],['zap',0,2,.4],['good',1,.5,.5]],
  cam:[[-6.4,5.1,9.4,-2.4,3.1,0,38],[-.8,4.8,10.8,-.2,2.8,.3,38],[4.8,4.3,7.6,2.2,2.7,.8,38]],
  act(s,f){s.g.rotor.rotation.x=f.T*4;const w=f.smooth((f.t-1.6)/.8);s.nw.run(f.t*.35,.25+.75*w);s.n2.run(f.t*.5,.25+.75*w);s.rm.emissiveIntensity=.1+.75*w;s.h1.intensity=34;s.h2.intensity=8+12*w},
  draw(h,f,s){h.big('10 A','one wire to ground',{on:0,off:3.1,x:110,y:210,col:h.C.good,box:true});h.tag('Resistor',[3.5,3.4,1.4],{on:1,off:.2,dx:80,dy:-110})}},
 {say:['Five places, and four kinds of faults. Twenty answers.'],show:'bars',mood:'deep',size:10,blur:.007,hold:1.1,fx:[['tick',0,.1,.5],['tick',0,.5,.5],['tick',0,.9,.5],['tick',0,1.3,.5],['clunk',0,1.7,.6]],
  cam:[[-7.8,6.2,10.4,-1,1.3,.1,38],[-1.6,6.8,14,.2,1.3,.1,38]],
  act(s,f){s.bars(f.t-.2)},
  draw(h,f,s){h.tag('43 kA',[-4.1,4.85,-2.13],{on:0,off:1.4,dx:120,dy:-20,col:s.C4[0]});h.tag('10 A',[-4.1,.5,2.13],{on:0,off:2.3,dx:-60,dy:-150,col:s.C4[3]});['3 wires','2 wires','2 wires to ground','1 wire to ground'].forEach((t,j)=>h.note(t,{x:1590,y:110+j*58,size:34,align:'left',col:s.C4[j],on:0,off:.5+j*.15}))}},
 {say:['Know the number first. Then you can choose the right breaker.'],show:'bars',mood:'deep',size:10,blur:.007,hold:2.1,fx:[['good',0,3.2,.6]],
  cam:[[-1.6,6.8,14,.2,1.3,.1,38],[4.6,6.2,12.6,.3,1.3,.1,38]],
  act(s,f){s.bars(9)},
  draw(h,f,s){h.end('The place and the kind of fault set the current.',3.2)}}
]};
