window.FILM={/*world*/mood:'hall',place:{plant:'hall',motor:'lamps',wire:'lamps'},
title:'Which current sizes the wire?',
build(k,u){const {PI}=u,s={};
 const c01=x=>Math.max(0,Math.min(1,x));
 // line current as a multiple of full load, from the slip (sketch: 6 at rest, 1 at full speed)
 s.mult=slip=>6.1757*slip/Math.sqrt(slip*slip+.059423);
 // ---------- the page's own machine, with moving charge on the open cabinet wires
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();
  const px=-2.2;s.segs=[];
  for(let i=0;i<3;i++){const x=px-.33+.33*i,a=px-.08+.08*i,yb=-.55-.08*(2-i);
   s.segs.push({i,p:[[a,2.1,0],[a,1.85,.02],[x,1.65,.12],[x,1.42,.09]]});
   s.segs.push({i,p:[[x,1,.09],[x,.88,.2],[x,.74,.2],[x,.58,.11]]});
   s.segs.push({i,p:[[x,-.35,.08],[x,yb+.08,.12],[x+.12,yb,.12],[-1.35,yb,.08],[-1.1,-.6,0]]})}
  s.pd=k.dots(s.segs.length*4,.055,'glow:#ff9a2e')});
 s.along=(p,q)=>{const L=[];let sum=0;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);L.push(l);sum+=l}
  let d=q*sum;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const w=c01(d/L[i]);return [0,1,2].map(j=>p[i][j]+(p[i+1][j]-p[i][j])*w)}d-=L[i]}return p[0]};
 // alternating current: charge swings back and forth, the three phases one third of a cycle apart
 s.cabinet=(m,T,on)=>{s.segs.forEach((g,n)=>{for(let j=0;j<4;j++){const b=s.pd[n*4+j],q=(j+.5)/4+.055*m*Math.sin(5*T-g.i*2*PI/3);b.visible=on&&q>=0&&q<=1;if(b.visible){const p=s.along(g.p,q);b.position.set(p[0],p[1],p[2]+.02)}}})};

 // ---------- the motor cut across
 k.set('motor',()=>{
  k.pipe(2.42,2.2,1.1,'blue',0,0,-.45,'z');k.pipe(2.2,1.34,.9,'steel',0,0,-.35,'z');
  for(let i=0;i<30;i++){const a=(i+.5)*2*PI/30;k.box(.2,.05,1,'blue',2.5*Math.cos(a),2.5*Math.sin(a),-.45).rotation.z=a}
  for(const x of [-1.3,1.3]){k.box(.7,.7,1,'blue',x,-2.2,-.45);k.box(1,.14,1.2,'darkSteel',x,-2.62,-.45)}
  s.sg=[];
  for(let i=0;i<12;i++){const a=i*PI/6,x=1.55*Math.cos(a),y=1.55*Math.sin(a);k.cyl(.13,1,'copper',x,y,-.35,'z');s.sg.push({a,b:k.sphere(.15,'glow:#ff9a2e',x,y,.15)})}
  const r=s.rotor=k.group(0,0,0);
  k.cyl(1.25,.9,'grey',0,0,-.35,'z',r);k.cyl(.36,1.3,'steel',0,0,-.25,'z',r);k.box(.12,.3,.06,'red',0,.6,.12,r);
  s.rg=[];
  for(let i=0;i<16;i++){const a=i*PI/8,x=1.06*Math.cos(a),y=1.06*Math.sin(a);k.cyl(.11,1,'copper',x,y,-.35,'z',r);s.rg.push({a,b:k.sphere(.15,'glow:#ff9a2e',x,y,.15,r)})}
  // two-pole field: straight across the rotor, back through the outer steel
  const F=s.field=k.group(0,0,.38),m='glow:#4ab3ff';
  for(const [y0,R] of [[.36,2.05],[.86,1.8]])for(const e of [1,-1]){
   const xg=Math.sqrt(1.69-y0*y0),a0=Math.asin(y0/1.3),p=[];
   for(let j=0;j<=6;j++)p.push([-xg+2*xg*j/6,e*y0,0]);
   for(let j=0;j<=16;j++){const a=a0+(PI-2*a0)*j/16;p.push([R*Math.cos(a),e*R*Math.sin(a),0])}
   p.push([-xg,e*y0,0]);k.tube(p,.028,m,F);
   k.cone(.1,.004,.26,m,.05,e*y0,0,'x',F);
   const b=k.group(0,e*R,0,F);b.rotation.z=PI;k.cone(.09,.004,.24,m,0,0,0,'x',b)}
 });
 // phi: field angle, th: rotor angle, m: current as a multiple of full load
 s.motor=(phi,th,m)=>{s.field.rotation.z=phi;s.rotor.rotation.z=th;const c=m/6;
  const size=(b,i)=>{const z=Math.max(.001,1.15*Math.sqrt(Math.abs(i)));b.scale.set(z,z,z)};
  s.rg.forEach(q=>size(q.b,c*Math.cos(q.a+th-phi)));
  s.sg.forEach(q=>size(q.b,.06*Math.sin(q.a-phi)-c*Math.cos(q.a-phi)))};
 s.wf=1.8;
 // speeding up over Tr seconds: speed (share of field speed) and turned angle
 s.run=(t,Tr)=>{const x=c01(t/Tr),n=.96*x*x*(3-2*x),I=Tr*(x*x*x-x*x*x*x/2)+Math.max(0,t-Tr);return {n,th:s.wf*.96*I}};

 // ---------- the wire, with the insulation cut away in the middle
 k.set('wire',()=>{
  k.box(8.6,.2,2.4,'darkSteel',0,-1.6,0);
  // rs: strand radius. Copper, insulation and dots all scale with it
  const wire=(y,rs,g)=>{
   for(let i=0;i<7;i++){const a=(i-1)*PI/3,q=i?2*rs:0;k.cyl(rs*.98,7.2,'copper',0,y+q*Math.sin(a),q*Math.cos(a),'x',g)}
   for(const e of [-1,1])k.pipe(3.5*rs,3*rs,2.1,'red',e*2.75,y,0,'x',g);
   return {y,rs,dots:k.dots(30,.35*rs,'glow:#ffb02e',g),heat:k.drops(60,.055,'glow:#ff5a36',g)}};
  const posts=(top,g)=>{for(const e of [-1,1])k.box(.4,top+1.5,1.9,'grey',e*3.9,(top-1.5)/2,0,g)};
  s.one=k.group(0,0,0);posts(1,s.one);s.w1=wire(0,.23,s.one);
  // the 20 A wire is drawn at about two thirds of the diameter of the 30 A wire
  s.two=k.group(0,0,0);posts(1.8,s.two);s.w20=wire(1,.15,s.two);s.w30=wire(-.6,.23,s.two);
  s.hl=k.light(0,1.6,2,'#ff7a40')});
 // m: current multiple, W: heat leaving the wire 0..1, H: how far the heat rises
 s.wire=(w,m,W,H,T)=>{const A=.2*m*Math.pow(.23/w.rs,2),dx=A*Math.sin(5*T);
  w.dots.forEach((b,i)=>{const a=(Math.floor(i/10)-1)*PI/3,x=-2.45+(i%10)*.545+dx;b.visible=Math.abs(x)<3.6;b.position.set(x,w.y+3*w.rs*Math.sin(a),3*w.rs*Math.cos(a))});
  for(let i=0;i<60;i++){const z=c01(W*60-i),p=(T*.4+i*.618)%1;if(z<=0){w.heat.hide(i);continue}
   const x=-3+6*((i*.381966+.13)%1),a=((i*.7548)%1-.35)*1.3,R=3.5*w.rs+.03,e=Math.max(.01,z*(1-p)*Math.min(1,p*8));
   w.heat.put(i,x+.06*Math.sin(T*2+i),w.y+R*Math.cos(a)+H*p,R*Math.sin(a),e,e,e)}};
 return s},
shots:[
 {say:['Switch this motor on, and for a moment it pulls six times its normal current.','So how big must its wires be?'],show:'plant',size:5,fx:[['click',0,.5]],
  cam:[[-2.4,2.6,15.5,-.6,.95,0,36],[-1.2,2.3,14.8,-.6,.96,0,36],[.2,2.1,14,-.6,.98,0,36]],
  act(s,f){const e=f.t-f.at[0]-.5,on=e>0,r=3.5,x=f.clamp(e/r);
   s.plant(e<=0?0:e<r?e*e/(2*r):e-r/2);s.cabinet(s.mult(1-.96*x),f.T,on)},
  draw(h){h.title('One motor, two currents','Which one decides the size of the wire?')}},

 {say:['Inside, a magnetic field sweeps past a rotor that is still at rest.','That drives a huge current, {112 A|one hundred twelve amps}.'],show:'motor',size:4,
  cam:[[-2,1.3,10.8,-.6,0,0,34],[.2,1,10.2,-.65,0,0,34],[1.3,1,10,-.7,0,0,34]],
  act(s,f){s.motor(s.wf*f.T,0,6)},
  draw(h,f,s){h.tag('Magnetic field',[1.45,1.45,.38],{on:0,off:.4,dx:210,dy:-110,col:h.C.water});
   h.tag('Rotor at rest',[.75,-.35,.12],{on:0,off:2,dx:350,dy:180});
   h.tag('Current in the bars',[-1.06,0,.2],{on:1,off:.3,dx:-420,dy:170,col:h.C.power});
   h.big(h.fmt(s.pg.o.Ist)+' A','starting current',{on:1,off:.6,x:110,y:220,col:h.C.danger})}},

 {say:['As the rotor catches up, the field slips past it more slowly.','The current falls to {18.7 A|eighteen point seven amps}.'],show:'motor',size:4,hold:.5,fx:[['rise',0,.2]],
  cam:[[1.3,1,10,-.7,0,0,34],[.2,1.2,10,-.7,0,0,34],[-1,1.2,10.1,-.7,0,0,34]],
  act(s,f){const r=s.run(Math.max(0,f.t-.2),f.at[1]+1.5);s.n=r.n;s.m=s.mult(1-r.n);s.motor(s.wf*f.T,r.th,s.m)},
  draw(h,f,s){const I=s.pg.o.I,low=s.m<1.05;
   h.big(h.fmt(I*s.m,low?1:0)+' A',low?'full-load current':'current now',{x:110,y:220,col:low?h.C.good:h.C.danger});
   h.chart({x:180,y:380,w:360,h:440,fn:x=>I*s.mult(1-x),x0:0,x1:.96,y0:0,y1:120,xl:'rotor speed (sketch)',yl:'Current (A)',xt:[],yt:[0,18.7,112],upto:s.n})}},

 {say:['That first rush is short, so the wire has little time to heat up.','The steady current is what warms it, hour after hour.'],show:'wire',size:4.6,hold:.3,
  cam:[[-1.6,2,11.4,-.1,.75,0,34],[0,1.8,10.8,0,.75,0,34],[1.4,1.7,10.6,.1,.75,0,34]],
  act(s,f){s.one.visible=true;s.two.visible=false;
   s.m=f.mix(6,1,f.smooth((f.t-2)/.9));s.W=.15*f.clamp(f.t/2.6)+.7*f.on(1,3,.2);
   s.wire(s.w1,s.m,s.W,1.2,f.T);s.hl.intensity=7*s.W},
  draw(h,f,s){h.bars([{label:'Current',value:s.pg.o.I*s.m,max:120,text:h.fmt(s.pg.o.I*s.m,s.m<1.05?1:0)+' A',col:h.C.power},
    {label:'Wire temperature (sketch)',value:s.W,max:1.1,text:s.W<.3?'still cool':'warm',col:h.C.danger}],{x:110,y:110,w:520});
   h.note('Time sped up',{on:1,off:.2,x:1560,y:150,size:34,align:'left',col:h.C.dim})}},

 {say:['The rule is steady current plus a quarter, {23.3 A|twenty three point three amps}.','A {20 A|twenty amp} wire leaves too little room.','A {30 A|thirty amp} wire passes.'],show:'wire',size:4.6,hold:.5,fx:[['click',2,.4]],
  cam:[[-1.2,1.7,15.2,-2.2,.15,0,34],[-.6,1.6,15,-2.2,.15,0,34],[0,1.5,15,-2.2,.15,0,34]],
  act(s,f){s.one.visible=false;s.two.visible=true;s.wire(s.w20,1,.9,.6,f.T);s.wire(s.w30,1,.57,.4,f.T);s.hl.intensity=4},
  draw(h,f,s){const o=s.pg.o;
   h.big(h.fmt(o.Imin,1)+' A',h.fmt(o.I,1)+' A × 1.25',{on:0,off:1.4,x:110,y:220});
   h.bars([{label:'Smallest rating',value:o.Imin,max:35,text:h.fmt(o.Imin,1)+' A',col:h.C.water}],{x:110,y:400,w:460,on:0,off:1.8});
   h.bars([{label:'Thinner wire',value:20,max:35,text:'20 A',col:h.C.danger}],{x:110,y:530,w:460,on:1,off:.2});
   h.bars([{label:'Thicker wire',value:30,max:35,text:'30 A',col:h.C.good}],{x:110,y:660,w:460,on:2,off:.1});
   h.tag('20 A: too small',[.6,1.4,.18],{on:1,off:.4,dx:110,dy:-170,col:h.C.danger});
   h.tag('30 A: large enough',[.6,-1.05,.52],{on:2,off:.3,dx:110,dy:175,col:h.C.good})}},

 {say:['Size wires for the long run, not for the first moment.'],show:'plant',size:5,hold:1.6,
  cam:[[-.6,1.3,7.4,-1.8,.2,0,35],[1,2.2,10.4,-.2,.1,0,35],[2,2.7,12.4,.4,0,0,35]],
  act(s,f){s.plant(f.T);s.cabinet(1,f.T,true)},
  draw(h){h.end('Wires must carry at least 125% of the full-load current.')}}
]};
