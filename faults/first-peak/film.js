// Film: why the first wave of a short circuit is the biggest. Numbers from the page: 28 kA rms, X/R 22, contacts open after 3 cycles.
// Steady crest 39.6 kA, first peak 73.9 kA, force (73.9 / 39.6) squared = 3.5 times, 42 percent of the shift is left after 50 ms.
window.FILM={title:'The first wave is the worst',music:'tension',mood:'hall',accent:'#ff8a5a',small:'A study model. The bending is drawn larger than real.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE}=u,TAU=2*PI,s={},CR=28*Math.SQRT2,TC=22/(TAU*60),CU='metal:#d98a55:.24';
 // current in kA after x cycles. q = how much of the shift is there (0 = normal wave, 1 = the worst case)
 const cur=s.cur=(x,q=1)=>CR*(q*Math.exp(-x/60/TC)-Math.cos(TAU*x));s.PK=CR*(1+Math.exp(-1/120/TC));s.CR=CR;s.dc=x=>CR*Math.exp(-x/60/TC);
 // ---------- 1. two copper bars that can bend ----------
 const YS=[.95,3.1,5.25],bend=y=>{for(let i=0;i<2;i++)if(y>=YS[i]&&y<=YS[i+1]){const v=(y-YS[i])/(YS[i+1]-YS[i]);return [(1-Math.cos(TAU*v))/2,PI/(YS[i+1]-YS[i])*Math.sin(TAU*v)]}return [0,0]};
 k.set('bars',()=>{k.round(7.4,.34,3.2,.05,'concrete',0,.17,0);k.box(6.3,6,.14,'paint:#26303b:.5',0,3.3,-1.15);for(const x of [-2.1,-.7,.7,2.1])k.box(.08,5.8,.1,'paint:#313d4a:.5',x,3.3,-1.04);
  for(const e of [-1,1]){k.box(.36,6,2.2,'paint:#3b4855:.45',e*3,3.3,-.1);for(const y of YS){k.insulator(1.9,.27,'brown',e*1.84,y,0,'x');k.cyl(.17,.12,'metal:#aab4be:.3',e*.84,y,0,'x');k.cyl(.3,.1,'metal:#aab4be:.3',e*2.79,y,0,'x')}k.tube([[e*.5,.62,0],[e*.5,.3,.1],[e*.9,.36,.9],[e*2.4,.36,1.3],[e*4.6,.1,1.8]],.15,'black')}
  const N=66,seg=k.many(N*2,k.geo.box(.26,.107,.64,.012),CU),m=s.hot=seg.mesh.material=seg.mesh.material.clone();m.emissive=new THREE.Color('#ff5a1e');m.emissiveIntensity=0;
  s.dots=k.many(44,k.geo.ball(.075,14,10),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));const C=new THREE.Color();
  // a = how far the bars bend, D = how far the light has moved, g = its strength
  s.pose=(a,D,g)=>{for(let j=0;j<2;j++)for(let i=0;i<N;i++){const y=.6+(i+.5)*5.35/N,[b,r]=bend(y),e=j?1:-1;seg.put(j*N+i,e*(.5+a*b),y,0,{rz:-e*a*r})}
   for(let i=0;i<44;i++){const v=(((D/11.9+i/44)%1)+1)%1*11.9;let x,y;if(v<5.35){y=.6+v;x=-(.5+a*bend(y)[0])}else if(v<6.55){y=6.06;x=-.6+(v-5.35)}else{y=5.95-(v-6.55);x=.5+a*bend(y)[0]}s.dots.put(i,x,y,v>=5.35&&v<6.55?.14:.36,{s:g>0?.6+.7*Math.min(1,g):0,col:C.set('#ffc46a').multiplyScalar(1+3.2*g)})}m.emissiveIntensity=.55*g*g};
  // the tool that falls across the bars
  const w=s.tool=k.group(0,6.06,0),st='metal:#c6ced6:.26';k.round(1.7,.15,.24,.06,st,0,0,0,w);for(const e of [-1,1]){const h=k.pipe(.25,e<0?.13:.14,.16,st,e*.95,0,0,'y',w);if(e<0)k.box(.24,.17,.2,'black',-1.16,0,0,w)}
  s.a1=k.bolt(null,{gain:1.1});s.a2=k.bolt(null,{gain:1.1});s.sp=k.sparks(120,'#ffc070');s.sm=k.smoke(20,'#b9b2aa',{gain:.6});s.fl=k.light(0,6.3,1.6,'#ffd9a8');s.kl=k.light(-2.4,4.6,3.4,'#ffe6c4');
  s.arr=[];for(const e of [-1,1])for(const y of [2.02,4.18]){const g=k.arrow(.075,1.15,'neon:#ff5a4f:3',0,0,0,'x');g.position.set(e*.78,y,.62);if(e<0)g.rotation.y=PI;s.arr.push(g)}});
 s.calm=()=>{s.a1.show(false);s.a2.show(false);s.sp.hide();s.sm.hide();s.fl.intensity=0;s.kl.intensity=14;s.arr.forEach(a=>a.scale.setScalar(.001))};
 s.push=q=>s.arr.forEach(a=>{const v=Math.max(.001,q);a.scale.set(v,.6+.5*v,.6+.5*v);a.visible=q>.03});
 // ---------- 2. a coil. The light in the wire can only speed up slowly ----------
 k.set('coil',()=>{const L=3.9,n=11,R=1.05,Y=2.35;k.round(6.6,.3,2.8,.05,'darkSteel',0,.15,0);for(const e of [-1,1])k.box(.34,1.9,1.3,'paint:#3b4855:.45',e*2.55,1.15,0);k.cyl(.7,5.6,'metal:#8d98a3:.4',0,Y,0,'x');
  const P=[];for(let i=0;i<=n*28;i++){const a=i/28*TAU;P.push([-L/2+L*i/(n*28),Y+R*Math.cos(a),R*Math.sin(a)])}const all=[[-3.9,.45,1.3],[-2.9,.8,1.2],[-2.2,2.4,.9],...P,[2.2,2.4,.9],[2.9,.8,1.2],[3.9,.45,1.3]];k.tube(all,.125,CU,null,{seg:n*90,tension:.5,type:'centripetal'});
  const cv=new THREE.CatmullRomCurve3(all.map(q=>new THREE.Vector3(...q)),false,'centripetal'),pts=cv.getSpacedPoints(1400),d=k.many(60,k.geo.ball(.085,14,10),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false})),C=new THREE.Color();
  s.run=(D,g)=>{for(let i=0;i<60;i++){const v=(((D+i/60)%1)+1)%1,p=pts[Math.floor(v*1400)],o=1.13;const r=Math.hypot(p.y-Y,p.z),k2=Math.abs(p.x)<L/2+.05&&r>.8?1.12:1;d.put(i,p.x,Y+(p.y-Y)*k2,p.z*k2+(k2===1?.1:0),{s:1,col:C.set('#ffc46a').multiplyScalar(.7+3*g)})}};
  s.fld=[];for(let j=0;j<6;j++){const a=j/6*TAU+.3,ca=Math.cos(a),sa=Math.sin(a),q=[];for(let i=0;i<40;i++){const t=i/40*TAU,x=3.5*Math.cos(t),r=.35+1.55*(1-Math.cos(t*0+0))/2+1.75*Math.max(0,Math.sin(t))*1;q.push([x*(.86+.14*Math.abs(Math.cos(t))),Y+ca*(Math.sin(t)>0?.3+2.05*Math.sin(t):.3+.16*Math.sin(t)),sa*(Math.sin(t)>0?.3+2.05*Math.sin(t):.3+.16*Math.sin(t))])}s.fld.push(k.pulse(q,.02,'#6fb4ff',{closed:true,n:5,gain:5,base:.25,seg:200,type:'centripetal'}))}
  s.cl=k.light(0,3.4,3.2,'#ffe2ba')});
 // ---------- 3. the current as a landscape. One wave is 2.5 long, 10 kA is 0.5 high ----------
 const X0=-6.2,WX=2.5,KY=.05,B=2.35,NC=5,PER=46,N3=NC*PER;s.x=c=>X0+c*WX;s.y=a=>B+a*KY;s.B=B;
 k.set('wave',()=>{const M=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.3,clearcoat:.4});M.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor*.75;')};
  const col=k.many(N3,k.geo.box(WX/PER*.78,1,.9,.012),M),C=new THREE.Color(),lo=new THREE.Color('#d8552a'),hi=new THREE.Color('#ffd27a'),blue=new THREE.Color('#3f8fe0'),gh=new THREE.Color('#39536e'),gy=new THREE.Color('#3a424c');s.top=k.line('neon:#fff1d0:3');s.top2=k.line('neon:#9fd0ff:2');s.dcl=k.line('neon:#ff5a4f:4');
  // q: 0 = normal wave, 1 = pushed up. n: how many waves are drawn. cut: after this many waves the current is gone
  s.wave=(q,n,{cut=99,ghost=0}={})=>{const L=[];for(let i=0;i<N3;i++){const c=(i+.5)/PER,a=cur(c,q);if(c>n){col.put(i,0,-99,0,{s:0});continue}const h=Math.max(.02,Math.abs(a)*KY),off=c>cut;C.copy(a>0?lo:blue);if(a>0)C.lerp(hi,clamp(a/s.PK));if(ghost)C.lerp(gh,ghost);if(off)C.copy(gy).multiplyScalar(.6);col.put(i,s.x(c),B+a*KY/2,0,{sy:h,col:C})}
   const m=Math.max(4,Math.round(n*24));for(let i=0;i<=m;i++){const c=n*i/m;if(c>cut)break;L.push([s.x(c),B+cur(c,q)*KY,.47])}const t=ghost>.5?s.top2:s.top;s.top.mesh.visible=ghost<=.5;s.top2.mesh.visible=ghost>.5;if(L.length>2)t.make(L,.03,L.length*3)};
  s.shift=(on,n=NC)=>{s.dcl.mesh.visible=on;if(on){const L=[];for(let i=0;i<=30;i++)L.push([s.x(n*i/30),B+s.dc(n*i/30)*KY,.5]);s.dcl.make(L,.03,90)}};
  k.box(NC*WX+.4,.03,.05,'neon:#ffffff:1.2',X0+NC*WX/2,B,.47);const f=[];for(let i=0;i<=NC*2;i++)f.push([[s.x(i/2),.03,-2.4],[s.x(i/2),.03,2.4]]);for(let z=-2;z<=2;z++)f.push([[X0,.03,z*1.2],[s.x(NC),.03,z*1.2]]);k.put(k.geo.bars(f,.016),'neon:#5d87b8:.5',0,0,0);
  const d=[];for(let i=0;i<62;i++)d.push([[X0+i*.2,s.y(CR),.5],[X0+i*.2+.1,s.y(CR),.5]]);s.crest=k.put(k.geo.bars(d,.026),'neon:#9fd0ff:1.6',0,0,0);
  s.ball=k.sphere(.13,'neon:#ffffff:3',X0,B,.5);s.gate=k.group(s.x(3),B,0);k.box(.05,4.6,1.9,'clear:#7dffb0:.24',0,.5,0,s.gate);k.put(k.geo.bars([[[0,-1.8,-.95],[0,2.8,-.95]],[[0,-1.8,.95],[0,2.8,.95]],[[0,2.8,-.95],[0,2.8,.95]]],.04),'neon:#5fe39a:2.4',0,0,0,s.gate);
  s.wl=k.light(-4.6,6.4,2.4,'#ffc890');s.wr=k.light(2,5,3.2,'#bcd8ff')});
 s.plain=()=>{s.gate.visible=false;s.shift(false);s.crest.visible=false;s.ball.visible=false;s.wl.intensity=14;s.wr.intensity=8};
 return s},
shots:[
 {say:['A tool falls across two copper bars.','In a short circuit, one wave is worse than all the others. The first one.'],show:'bars',place:['hall',{back:1.5,gain:.8}],size:7,blur:.007,hold:.6,bloom:1.05,fx:[['spin',-1,.6,.4],['clunk',-1,1.45,.9],['boom',-1,1.5,1],['zap',-1,1.55,.8]],
  cam:[[-3.4,6.9,7.4,0,5.9,0,35],[-1.6,5.2,8.8,0,3.9,0,35],[-.4,4.1,11,-1.9,3.05,0,36]],
  act(s,f){const t=f.t-1.5,x=t/2.3;s.calm();const v=f.clamp(f.t/1.5);s.tool.position.set(.02,t<0?6.06+2.9*(1-v*v):6.06+.05*Math.exp(-t*6)*Math.abs(Math.sin(t*20)),0);s.tool.rotation.set(t<0?(1-v)*5:0,(1-v)*1.4,t<0?(1-v)*1.2:0);
   const i=t<0?0:s.cur(x),F=(i/s.PK)**2;s.pose(.46*F,t<0?.5*f.t:.75+2.2*t+1.6*Math.sin(Math.min(t,2))*0,t<0?0:.25+.75*Math.abs(i)/s.PK);if(t>0){const a=Math.exp(-t*1.1);if(t<1.6){s.a1.show(true);s.a2.show(true);s.a1.make([-.5,5.95,.2],[-.85,6.3,.45],f.T,.2,.03);s.a2.make([.5,5.95,.2],[.9,6.35,.4],f.T+9,.2,.03)}s.sp.at(t,[0,6.05,.2],{speed:5.2,seed:4,life:1.4});s.fl.intensity=95*a*(.8+.2*Math.sin(t*60));for(let j=0;j<20;j++){const z=(t*.35+j/20)%1;s.sm.put(j,Math.sin(j*2.4)*.5,6.1+z*2.6,.1+Math.cos(j)*.3,.7+1.6*z,.2*Math.exp(-t*.5)*Math.sin(3.14159*z))}}},
  draw(h,f,s){if(f.t>3)h.title('The first wave is the worst','What happens in the first moment of a short circuit',99)}},
 {say:['Why? The grid is full of coils, and a coil never lets the current jump.'],show:'coil',mood:'lab',size:7,blur:.007,hold:.6,fx:[['click',0,.7,.8],['hum',0,1,.6]],
  cam:[[-4.6,4.2,7.6,0,2.35,0,35],[-1.2,3.7,8.8,.4,2.3,0,35]],
  act(s,f){const t=Math.max(0,f.t-.9),g=1-Math.exp(-t/1.5);s.g=g;s.run(.02+.09*(t-1.5*(1-Math.exp(-t/1.5))),g);s.fld.forEach((l,i)=>{l.run(f.T*.5,g);l.color('#6fb4ff',.02+.4*g);l.mesh.visible=g>.03});s.cl.intensity=8+10*g},
  draw(h,f,s){const t=f.t-.9;h.chart({x:1240,y:120,w:590,h:400,lines:[{fn:x=>x<0?0:1,col:'#7d8da0',label:'a jump: impossible',at:[.55,1.1]},{fn:x=>x<0?0:1-Math.exp(-x/1.5),col:'#ffb45a',label:'real',at:[2.1,.5]}],x0:-.9,x1:5.2,y0:0,y1:1.3,xl:'time',yl:'current',on:0,off:0,upto:Math.max(-.85,Math.min(5.2,t)),n:240,dot:false})}},
 {say:['The wave wants to start at its lowest point. But the current is still almost zero.','So the whole wave is pushed up.'],show:'wave',mood:'deep',size:9,blur:.006,hold:.7,fx:[['ping',0,.4,.5],['tick',0,3,.7],['rise',1,.1,.9]],
  cam:[[-6.4,4.4,8.8,-3.2,2.5,0,35],[-4.6,4.6,11.6,-2,2.9,0,36]],
  act(s,f){s.plain();const q=f.smooth((f.since(1)-.1)/1.5);s.k=q;s.wave(q,Math.max(.1,5*f.smooth((f.t-.3)/2.2)),{ghost:1-q});s.ball.visible=true;s.ball.position.set(s.x(0),s.B,.5);s.ball.scale.setScalar(1+.25*Math.sin(f.t*5))},
  draw(h,f,s){h.tag('Wants to start here',[s.x(0),s.y(-39.6*(1-s.k)),.47],{on:0,off:1.4,dx:150,dy:130,col:'#9fd0ff',until:f.at[1]+.1});h.tag('Must start here',[s.x(0),s.B,.5],{on:0,off:3.1,dx:-60,dy:-250})}},
 {say:['Normal peaks would reach forty thousand amps. The first one hits seventy-four.'],show:'wave',mood:'deep',size:9,blur:.006,hold:.8,fx:[['boom',0,3.2,.9]],
  cam:[[-4.6,4.6,11.6,-2,2.9,0,36],[-7.4,5.4,6.2,-4.2,4.3,0,35],[-6.6,5.2,7.4,-3.6,4.1,0,35]],
  act(s,f){s.plain();s.wave(1,5);s.crest.visible=f.t>.8;s.wl.intensity=14+16*f.on(0,.5,3)},
  draw(h,f,s){h.tag('Normal: 40 kA',[s.x(1.95),s.y(39.6),.5],{on:0,off:1.1,dx:170,dy:-150,col:'#9fd0ff'});h.tag('First peak: 74 kA',[s.x(.5),s.y(s.PK),.5],{on:0,off:3,dx:150,dy:-70,col:'#ffb45a'})}},
 {say:['Force grows with the square of the current. So the first peak pushes the bars apart three and a half times harder.'],show:'bars',place:['hall',{back:1.5,gain:.8}],size:7,blur:.007,hold:.7,fx:[['boom',0,1,.9],['hum',0,1.4,.6]],
  cam:[[1.8,3.9,9.6,.2,3,0,35],[-1.3,3.6,9,-.1,3,0,35]],
  act(s,f){s.calm();s.tool.position.set(.02,6.06,0);s.tool.rotation.set(0,0,0);const x=Math.max(0,f.t-.4)/2.3,i=s.cur(x),F=(i/s.PK)**2;s.F=F;s.I=Math.abs(i);s.pose(.5*F,1.4*f.t,.25+.75*s.I/s.PK);s.push(F);s.fl.intensity=10*F},
  draw(h,f,s){h.big(h.fmt(s.I)+' kA','current now',{on:0,off:-.2,x:110,y:210,col:s.I>60?h.C.danger:'#ffb45a'});h.bars([{label:'Push at a normal peak',value:1,max:3.6,text:'1',col:'#9fd0ff'},{label:'Push at the first peak',value:3.48*f.on(0,.8,3.4),max:3.6,text:h.fmt(1+2.48*f.on(0,.8,3.4),1),col:h.C.danger}],{x:1270,y:180,w:520,on:0,off:2.6})}},
 {say:['The shift fades in a few waves. But the breaker opens before it is gone.'],show:'wave',mood:'deep',size:9,blur:.006,hold:.9,fx:[['rise',0,.4,.4],['clunk',0,3.4,.9]],
  cam:[[-5.6,5.2,10.4,-2.6,3.2,0,36],[1.2,4.6,11,-.2,2.9,0,36]],
  act(s,f){s.plain();s.on=f.smooth((f.t-3.1)/.5);s.wave(1,5,{cut:s.on>.4?3.18:99});s.shift(true,5);s.gate.visible=s.on>0;s.gate.position.y=s.B+5*(1-s.on)},
  draw(h,f,s){h.tag('The shift',[s.x(1),s.y(s.dc(1)),.5],{on:0,off:.6,dx:-40,dy:-260,col:h.C.danger});h.tag('Breaker opens: 42% is left',[s.x(3),s.y(s.dc(3)),.5],{on:0,off:3.6,dx:120,dy:-190,col:'#7dffb0'})}},
 {say:['So engineers do not build for the normal wave.','They build for the first one.'],show:'bars',place:['hall',{back:1.5,gain:.8}],size:7,blur:.007,hold:1.8,fx:[['good',1,.6,.7]],
  cam:[[-1.6,3.7,8.8,-.1,3.1,0,35],[1.6,4.3,11,.1,3.1,0,36]],
  act(s,f){s.calm();s.tool.position.set(.02,-9,0);s.pose(0,0,0)},
  draw(h,f,s){h.end('Build for the first peak.',.6)}}
]};
