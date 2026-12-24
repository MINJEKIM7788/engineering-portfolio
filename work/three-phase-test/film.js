// Film: why one busy phase pulls its own voltage down.
window.FILM={/*world*/mood:'lab',place:'lamps',
title:'One busy phase',
build(k,u){const {PI}=u,s={};
 // a point at distance fraction q along a path
 const along=(P,q)=>{const L=[];let T=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);L.push(d);T+=d}let e=q*T;for(let i=0;i<L.length;i++){if(e<=L[i]||i===L.length-1){const w=Math.min(1,e/L[i]);return P[i].map((c,j)=>c+(P[i+1][j]-c)*w)}e-=L[i]}};
 // the page's transformer with equal loads
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build()});
 // the same transformer when phase A carries the most current
 k.set('busy',g=>{s.pb=u.page({Va:220.2,Vb:235.5,Vc:234.9,Ia:157.8,Ib:89.5,Ic:70.2});s.busy=s.pb.build();
  // find the three glowing lamps: they are the parts at lamp height that change size
  s.busy(.2);s.bulbs=[];
  g.traverse(q=>{if(Math.abs(q.position.y-.92)<.001&&Math.abs(q.position.z-1.75)<.001&&Math.abs(q.scale.x-1)>.02)s.bulbs.push([q,Math.round(q.position.x/2.058)+1])});
  // a stronger flow of current on the wire of phase A
  s.wireA=[[-1.558,2.6,.13],[-1.508,2.3,.6],[-1.558,.62,1.05],[-2.058,.42,1.45]];
  s.flowA=k.dots(9,.13,'glow:#ff9a2e');
  s.shine=[-2.058,0,2.058].map(x=>k.light(x,1.2,2.5,'#ffb52e'))});
 s.part=[1,89.5/157.8,70.2/157.8];
 s.busyAct=T=>{s.busy(T);
  s.bulbs.forEach(b=>{const r=s.part[b[1]]||0,w=T*2-b[1]*2*PI/3;b[0].scale.setScalar((.35+1.25*r*r)*(.95+.05*Math.cos(2*w)))});
  s.flowA.forEach((d,i)=>{const p=along(s.wireA,u.clamp((i+.5)/9+.05*Math.sin(T*2)));d.position.set(p[0],p[1],p[2])});
  s.shine.forEach((l,i)=>{l.intensity=9*s.part[i]*s.part[i]*s.part[i]})};
 // close-up: two coils, one inside the other, around the middle leg of a steel core. And a motor.
 k.set('close',()=>{
  const c=s.cut=k.group(0,0,0);
  for(let i=0;i<11;i++){const z=-.5+i*.1,m=i%2?'steel':'darkSteel';
   k.box(1,2.8,.09,m,0,0,z,c);
   for(const x of [-2.4,2.4])k.box(.7,2.8,.09,m,x,0,z,c);
   for(const y of [-1.75,1.75])k.box(5.5,.7,.09,m,0,y,z,c)}
  k.box(7.5,.14,1.8,'black',.65,-2.18,0,c);
  // the lowest turns are whole. Above them the front half is cut away, so both coils show as half-sections.
  const RI=.95,RO=1.5,turn=(r,y,m,whole)=>{const p=[],a0=whole?PI:PI/2,len=whole?2*PI:PI,n=whole?48:28;
   for(let i=0;i<=n;i++){const a=a0+len*i/n;p.push([r*Math.sin(a),y,r*Math.cos(a)])}
   k.tube(p,.085,m,c);
   if(!whole)for(const x of [-r,r])k.cyl(.1,.05,m,x,y,.01,'z',c)};
  for(let i=0;i<11;i++){const y=-1.1+i*.22;turn(RO,y,'orange',i<3);turn(RI,y,'copper',i<5)}
  // lamp on the output coil
  k.cyl(.3,.16,'black',3.7,-2.03,0,'y',c);k.cyl(.18,.24,'brass',3.7,-1.84,0,'y',c);k.sphere(.5,'glass',3.7,-1.28,0,c);s.lamp=k.sphere(.29,'glow:#ffb52e',3.7,-1.28,0,c);
  s.wire=[[.9,-1.1,.3],[1.2,-1.3,.8],[1.7,-1.32,1.2],[2.5,-1.55,1.1],[3.1,-1.9,.7],[3.45,-2.02,.2]];
  s.back=[[.95,1.1,0],[1.25,1.25,.35],[1.75,1.25,.75],[2.4,1.1,.9],[3,.4,.7],[3.12,-1,.45],[3.45,-2.02,.1]];
  k.tube(s.wire,.05,'red',c);k.tube(s.back,.05,'red',c);
  s.dOut=k.dots(15,.1,'glow:#ff9a2e',c);s.dIn=k.dots(10,.1,'glow:#ffd24a',c);s.dW=k.dots(7,.1,'glow:#ffd24a',c);s.dB=k.dots(9,.1,'glow:#ffd24a',c);
  // the field goes through the middle leg and closes through both side legs
  const R=.35,x1=.22,x2=2.4;
  s.loops=[1,-1].map(side=>{const F=[];
   for(const q of [[x2-R,1.75-R,0],[x1+R,1.75-R,1],[x1+R,-1.75+R,2],[x2-R,-1.75+R,3]])for(let i=0;i<=6;i++){const a=(q[2]+i/6)*PI/2;F.push([side*(q[0]+R*Math.cos(a)),q[1]+R*Math.sin(a),.62])}
   F.push(F[0].slice());
   for(let i=1;i<F.length;i++)k.tube([F[i-1],F[i]],.022,'glow:#2a6fb0',c);
   return {F,dots:k.dots(24,.08,'glow:#4aa8ff',c)}});
  s.warm=k.light(0,.4,2.6,'#ff7a3a');
  // the motor
  const m=s.motor=k.group(0,0,0);
  k.cyl(1.05,2.4,'blue',0,0,0,'x',m);
  for(let i=0;i<28;i++){const a=i*2*PI/28,b=k.box(2.2,.16,.05,'blue',0,1.1*Math.cos(a),1.1*Math.sin(a),m);b.rotation.x=a}
  for(const x of [-1.28,1.28])k.cyl(1.14,.18,'grey',x,0,0,'x',m);
  k.cyl(.42,.16,'darkSteel',1.44,0,0,'x',m);
  for(let i=0;i<6;i++){const a=i*PI/3+.3;k.cyl(.06,.08,'steel',1.4,.9*Math.cos(a),.9*Math.sin(a),'x',m)}
  k.box(.8,.4,.6,'grey',-.2,.3,1.25,m);
  for(const x of [-.8,.8]){k.box(.4,.5,1.7,'blue',x,-1.12,0,m);k.box(.55,.12,2.2,'darkSteel',x,-1.4,0,m)}
  const r=s.rot=k.group(0,0,0,m);k.cyl(.17,1.1,'steel',1.9,0,0,'x',r);k.pipe(.58,.44,.3,'steel',2.2,0,0,'x',r);
  for(let i=0;i<3;i++){const b=k.box(.18,.95,.13,'steel',2.2,0,0,r);b.rotation.x=i*PI/3}
  // heat waves that grow out of the top of the motor body
  s.waves=[0,1,2,3,4].map(()=>k.line('glow:#ff6a3a',m));s.hot=k.light(0,1.7,1.9,'#ff5a2a')});
 // r is the current compared with the busy phase. Load currents in the two coils always flow in opposite directions.
 s.coils=(T,r)=>{s.cut.visible=true;s.motor.visible=false;
  const w=T*3,sw=Math.sin(w)*.3*(.4+.6*r),size=.45+.75*r;
  s.dOut.forEach((d,i)=>{const y=-1.1+Math.floor(i/5)*.22,a=-1+.5*(i%5)+sw;d.position.set(1.59*Math.sin(a),y,1.59*Math.cos(a));d.scale.setScalar(size)});
  s.dIn.forEach((d,i)=>{const y=-.44+Math.floor(i/5)*.22,a=-1+.5*(i%5)-sw;d.position.set(1.04*Math.sin(a),y,1.04*Math.cos(a));d.scale.setScalar(size)});
  s.dW.forEach((d,i)=>{const p=along(s.wire,u.clamp((i+.5)/7-sw*.22));d.position.set(p[0],p[1],p[2]);d.scale.setScalar(size)});
  s.dB.forEach((d,i)=>{const p=along(s.back,u.clamp((i+.5)/9+sw*.17));d.position.set(p[0],p[1],p[2]);d.scale.setScalar(size)});
  s.loops.forEach(l=>l.dots.forEach((d,i)=>{const p=along(l.F,((i+.5)/24-.06*Math.cos(w)+1)%1);d.position.set(p[0],p[1],p[2])}));
  s.lamp.scale.setScalar((.5+.75*r)*(.95+.05*Math.cos(2*w)))};
 s.heat=(T,e)=>{s.waves.forEach((L,j)=>{const x=-.88+.44*j,H=.04+1.05*e*(j%2?.82:1),p=[];
  for(let i=0;i<=20;i++){const q=i/20;p.push([x+.1*e*Math.min(1,q*3)*Math.sin(q*10-T*4+j*.9),1+H*q,0])}
  L.make(p,.012+.026*e)})};
 s.low=89.5/157.8;
 s.volts=(h,p,busy)=>['a','b','c'].map((n,i)=>({label:'Phase '+'ABC'[i]+', '+h.fmt(p.v['I'+n])+' mA',value:p.v['V'+n],max:245,text:h.fmt(p.v['V'+n],1)+' V',col:busy&&i===0?h.C.danger:h.C.good}));
 return s},
shots:[
 {say:['One busy lamp can upset a whole power supply.'],show:'busy',size:5,hold:.7,
  cam:[[-4.4,2.4,15.4,-2.1,1.4,0,34],[-3.2,2.9,14.5,-2.1,1.4,0,34],[-2.1,3.3,13.7,-2.1,1.4,0,34]],
  act(s,f){s.busyAct(f.T)},
  draw(h){h.title('One busy phase','When loads are not equal')}},
 {say:['This transformer feeds three lamps, each with its own pair of coils.','When they share the work, the three voltages stay close.'],show:'plant',size:5,
  cam:[[-1.4,3.4,11.3,-.78,1.25,0,34],[-.3,3.4,11,-.75,1.25,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f,s){[-2.06,0,2.06].forEach((x,i)=>h.tag('Phase '+'ABC'[i],[x,3.35,-.05],{on:0,off:.5+i*.3,dx:20,dy:-95}));
   h.bars(s.volts(h,s.pg),{x:110,y:170,w:390,on:1});
   h.big(h.fmt(s.pg.o.Vm-s.pg.v.Vc,1)+' V','largest gap from average',{on:1,off:1.2,x:110,y:610,size:80,col:h.C.good})}},
 {say:['Inside, current in the outer coil drives a changing magnetic field through the steel.','That field drives current through the inner coil to the lamp.'],show:'close',size:4,
  cam:[[-.2,1.3,11.8,.7,-.25,0,34],[.5,1.2,11.6,.35,-.25,0,34],[.6,1.1,11.8,-.4,-.25,0,34]],
  act(s,f){s.coils(f.T,s.low)},
  draw(h,f){h.tag('Input coil',[-1.5,.44,.05],{on:0,off:.5,dx:-380,dy:-50,col:h.C.power});h.tag('Magnetic field',[1.3,1.75,.62],{on:0,off:2.4,dx:70,dy:-110,col:h.C.water});h.tag('Output coil',[.95,.66,.05],{on:1,off:.8,dx:400,dy:-40,col:h.C.power})}},
 {say:['But the coils use up some voltage themselves.','More current uses up more, so less voltage comes out.'],show:'close',size:4,hold:.6,fx:[['rise',1,.2]],
  cam:[[.6,1.1,11.8,-.4,-.25,0,34],[.3,1.2,11.7,-.5,-.25,0,34],[-.1,1.3,11.6,-.5,-.25,0,34]],
  act(s,f){const e=f.on(1,1.4,.2);s.coils(f.T,f.mix(s.low,1,e));s.warm.intensity=2+9*e},
  draw(h,f,s){const v=s.pb.v;
   h.bars([{label:'At '+h.fmt(v.Ib)+' mA',value:v.Vb,max:245,text:h.fmt(v.Vb,1)+' V',col:h.C.good}],{x:110,y:170,w:420,on:0,off:.8});
   h.bars([{label:'At '+h.fmt(v.Ia)+' mA',value:v.Va,max:245,text:h.fmt(v.Va,1)+' V',col:h.C.danger}],{x:110,y:330,w:420,on:1,off:.4});
   h.big(h.fmt(v.Vb-v.Va,1)+' V','less at the output',{on:1,off:1.7,x:110,y:630,size:90,col:h.C.danger})}},
 {say:['Here phase A works hardest, so it has the lowest voltage of the three.','It is about {15 volts|fifteen volts} below the other two.'],show:'busy',size:5,hold:.6,
  cam:[[-2,3,11.6,-.9,1.25,0,34],[-1.3,3.3,11.2,-.78,1.25,0,34],[-.4,3.4,11,-.75,1.25,0,34]],
  act(s,f){s.busyAct(f.T)},
  draw(h,f,s){h.tag('Phase A: most current',[-2.06,3.35,-.05],{on:0,off:.3,dx:20,dy:-95,col:h.C.danger});
   h.bars(s.volts(h,s.pb,true),{x:110,y:170,w:390,on:0,off:.6});
   h.big(h.fmt(s.pb.o.Vm-s.pb.v.Va,1)+' V','phase A below average',{on:1,off:.9,x:110,y:610,size:80,col:h.C.danger});
   h.note('The total load is smaller here than in the equal test.',{on:0,off:1,x:110,y:830,size:26,align:'left',col:h.C.dim})}},
 {say:['Uneven voltage is hard on a motor.','By a common rule, its temperature rise grows by about {38%|thirty eight percent}.'],show:'close',size:4,hold:.6,fx:[['rise',1,.4]],
  cam:[[4.6,1.8,9.6,-1.7,.05,0,34],[3.4,1.7,9.7,-1.8,.1,0,34],[2.4,1.6,9.6,-1.8,.1,0,34]],
  act(s,f){s.cut.visible=false;s.motor.visible=true;s.rot.rotation.x=f.T*6;const e=f.on(1,2,.3);s.hot.intensity=1+16*e;s.heat(f.T,e)},
  draw(h,f,s){h.big(h.fmt(s.pb.o.Vu,1)+'%','voltage unbalance',{on:0,off:.5,x:110,y:220,size:100,col:h.C.danger});
   h.bars([{label:'Extra heating, equal loads',value:s.pg.o.heat,max:45,text:h.fmt(s.pg.o.heat,1)+'%',col:h.C.good},{label:'Extra heating, phase A busy',value:s.pb.o.heat,max:45,text:h.fmt(s.pb.o.heat)+'%',col:h.C.danger}],{x:110,y:440,w:520,on:1,off:.5});
   h.note('Example only: no motor was connected.',{on:1,off:1,x:110,y:830,size:26,align:'left',col:h.C.dim})}},
 {say:['Now the lamps match.','Share the load, and the voltages stay close.'],show:'plant',size:5,hold:2.4,
  cam:[[-1.2,3,11.2,-.78,1.25,0,34],[-.3,3.2,11.1,-.76,1.25,0,34],[.3,3.4,11.2,-.75,1.25,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f,s){const v=s.pg.v;
   [v.Ia,v.Ib,v.Ic].forEach((I,i)=>h.tag('ABC'[i]+': '+h.fmt(I)+' mA',[-2.06+2.06*i,3.35,-.05],{on:0,off:.2+i*.15,dx:20,dy:-95,col:h.C.good}));
   // the voltages are on screen before the voice names them
   h.bars([v.Va,v.Vb,v.Vc].map((V,i)=>({label:'Phase '+'ABC'[i],value:V,max:245,text:h.fmt(V,1)+' V',col:h.C.good})),{x:110,y:170,w:390,on:0,off:.6});
   h.big(h.fmt(s.pg.o.Vm-v.Vc,1)+' V','largest gap from average',{on:1,off:.2,x:110,y:610,size:80,col:h.C.good});
   // a plain dark backdrop comes in before the closing text
   const e=f.smooth(f.clamp((f.t-(f.d-2.3))/.5)),c=h.ctx;
   if(e>0){c.save();c.globalAlpha=.96*e;c.fillStyle='#0b1016';c.fillRect(0,0,h.W,h.H);c.restore()}
   if(e>.6)h.end('Equal loads keep the three voltages close.')}}
]};
