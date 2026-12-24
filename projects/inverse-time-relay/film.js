// Film: how a turning disc makes an overcurrent relay trip faster when the fault is larger.
window.FILM={/*world*/moods:{plant:'hall',gap:'lab',race:'hall'},place:'lamps',
title:'Why a bigger fault trips faster',
build(k,u){const {PI}=u,s={};
 k.set('plant',()=>{
  s.pg=u.page();s.plant=s.pg.build();
  // find the disc group by comparing two moments of the page's own motion
  const all=[];const root=k.group(0,0,0);const top=root.parent;
  s.plant(.1);top.traverse(q=>all.push([q,q.rotation.y]));s.plant(1.5);
  s.disc=all.filter(a=>Math.abs(a[0].rotation.y-a[1])>.3)[0][0];
  // current in the copper bar, same angle as the current transformer
  const bar=k.group(-2,-.55,0);bar.rotation.y=-.6;
  s.bar=k.dots(20,.05,'glow:#ff9a2e',bar);
  // a small breaker at the front end of the same bar
  const b=s.brk=k.group(-2,-.55,0);b.rotation.y=-.6;
  k.box(.8,.1,1.6,'darkSteel',0,-.95,2.12,b);
  k.box(.34,.15,.36,'copper',0,0,1.33,b);
  k.box(.34,.15,.6,'copper',0,0,2.6,b);
  for(const z of [1.44,2.42]){k.cyl(.11,.84,'white',0,-.49,z,'y',b);for(let i=0;i<4;i++)k.cyl(.18,.07,'white',0,-.8+i*.2,z,'y',b)}
  for(const x of [-.13,.13]){k.box(.05,.26,.16,'steel',x,.17,1.44,b);k.box(.05,.26,.2,'steel',x,.17,2.42,b)}
  k.cyl(.05,.4,'darkSteel',0,.17,2.42,'x',b);
  s.blade=k.group(0,.17,2.42,b);
  k.box(.17,.12,1.04,'orange',0,0,-.5,s.blade);
  s.brkDots=k.dots(8,.05,'glow:#ff9a2e',b)});
 // p is the part of the contact travel that is done, from 0 to 1.
 // open is how far the breaker has opened, from 0 to 1. Without it, the breaker is not in the picture.
 s.run=(T,p,open)=>{
  const done=p>=1,show=open!==undefined,o=open||0,flow=show?o<.15:!done;
  if(done)s.plant(s.pg.o.top+.4);
  else{s.plant(T%(PI/3));s.disc.rotation.y=-.3+s.pg.v.k/5*4.4*(1-p)}
  const w=.09*Math.sin(T*6);
  s.bar.forEach((d,i)=>{const n=Math.floor(i/2);d.visible=flow;d.position.set(i%2?.12:-.12,.135,-1.02+n*.2267+w)});
  s.brk.visible=show;s.blade.rotation.x=1.05*o;
  s.brkDots.forEach((d,i)=>{d.visible=show&&flow;d.position.set(0,.27,1.36+i*.19+w)})};
 // close-up of the gap: the disc edge between the two poles of the core
 k.set('gap',()=>{
  const lam=(w,h,x,y)=>{for(let i=0;i<8;i++)k.box(w,h,.095,'darkSteel',x,y,-.635+i*.11)};
  lam(1.05,.65,-.7,1.175);lam(1.05,.65,.7,1.175);lam(2.5,.35,0,1.675);lam(.8,1.15,0,2.4);
  lam(3.5,.5,1.35,3.2);lam(.7,5.75,2.75,.575);lam(3.5,.5,1.35,-2.1);lam(.8,.5,0,-1.6);lam(2.4,.5,0,-1.15);
  k.coil(.68,.9,7,.055,'copper',0,2.4,-.25,'y');
  // one closed copper ring: around the left half of the pole and back through the slot
  const x0=-1.48,x1=0,z0=-1,z1=.52,c=.2,loop=[];
  [[x1-c,z1-c],[x0+c,z1-c],[x0+c,z0+c],[x1-c,z0+c]].forEach((q,n)=>{for(let i=0;i<=5;i++){const a=(n+i/5)*PI/2;loop.push([q[0]+c*Math.cos(a),1.1,q[1]+c*Math.sin(a)])}});
  loop.push([x1,1.1,z1-c]);
  k.tube(loop,.1,'glow:#e88d52');
  s.ringLight=k.light(-1.3,2,1.7,'#ffd9b0');
  const d=s.big=k.group(0,0,-2.6);
  k.cyl(3,.1,'steel',0,0,0,'y',d);k.cyl(.35,.4,'brass',0,.1,0,'y',d);k.cyl(.13,3,'darkSteel',0,0,0,'y',d);
  for(let i=0;i<8;i++){const a=i*PI/4;k.cyl(.24,.11,'black',1.5*Math.cos(a),0,1.5*Math.sin(a),'y',d)}
  for(let i=0;i<24;i++){const g=k.group(0,0,0,d);g.rotation.y=i*PI/12;k.box(.2,.108,.05,i%6?'darkSteel':'red',2.89,0,0,g)}
  s.arr=[];
  for(const side of [1,-1])for(const x of [-.27,.27])for(const z of [-.03,-.47]){
   const g=k.group(side*.7+x,0,z);
   k.cyl(.035,1.1,'glow:#46a6ff',0,-.15,0,'y',g);k.cone(.11,.004,.34,'glow:#46a6ff',0,.56,0,'y',g);
   s.arr.push({g,side})}
  s.eddy=k.drops(28,.05,'glow:#ff9a2e');
  s.coilDots=k.drops(20,.07,'glow:#ff9a2e');
  const f=s.push=k.group(-1.5,.28,.1);f.rotation.z=PI;
  k.box(.75,.12,.12,'glow:#3fbf74',.375,0,0,f);k.cone(.2,.004,.4,'glow:#3fbf74',.95,0,0,'x',f)});
 // the ring makes the left half of the field arrive later, so the field moves from right to left
 s.field=(T,amp)=>{
  const w=T*3.2,B=side=>side>0?Math.cos(w):.85*Math.cos(w-1);
  s.arr.forEach(a=>{const b=B(a.side)*amp,L=Math.max(.03,Math.abs(b)),e=.45+.55*L;
   a.g.rotation.x=b>=0?0:PI;a.g.scale.set(e,L,e)});
  // current in the disc circles so that it works against each change of the field
  for(let i=0;i<28;i++){const side=i<14?1:-1,a=i%14*2*PI/14-.9*amp*B(side);
   s.eddy.put(i,side*.67+.5*Math.cos(a),.1,-.25-.5*Math.sin(a),1,1,1)}
  for(let i=0;i<20;i++){const a=i/20*2*PI*7+.8*amp*Math.sin(w);
   s.coilDots.put(i,.77*Math.cos(a),1.99+.82*i/19,-.25-.77*Math.sin(a),1,1,1)}};
 // two equal relays, one with a small fault and one with a large fault
 k.set('race',()=>{
  s.small=u.page({If:1500});s.large=u.page({If:6000});
  k.box(9.2,.18,4.6,'wood',0,-.2,0);
  s.r=[-2.25,2.25].map(cx=>{
   const g=k.group(cx,0,0);
   k.box(4.3,.08,4.3,'darkSteel',0,-.08,0,g);
   const d=k.group(0,.5,0,g);
   k.cyl(1.6,.07,'steel',0,0,0,'y',d);k.cyl(.08,1,'darkSteel',0,0,0,'y',d);k.cyl(.24,.2,'brass',0,.1,0,'y',d);
   for(let i=0;i<6;i++){const a=i*PI/3+.5;k.cyl(.14,.078,'black',.7*Math.cos(a),0,.7*Math.sin(a),'y',d)}
   k.box(.24,.076,.09,'red',1.46,0,0,d);
   k.cyl(.17,.18,'brass',0,.4,0,'y',d);k.box(1.1,.1,.15,'brass',.55,.4,0,d);k.sphere(.14,'gold',1.1,.4,0,d);
   const fx=1.1*Math.cos(.56),fz=1.1*Math.sin(.56);
   k.sphere(.14,'gold',fx,.9,fz,g);
   k.tube([[fx,.9,fz],[1.45,.9,.9],[1.75,.88,1.1],[1.8,.5,1.14],[1.8,0,1.14]],.06,'brass',g);
   k.cyl(.17,.14,'white',1.8,.02,1.14,'y',g);
   k.box(.24,1.05,.5,'darkSteel',-2,.52,0,g);k.box(.8,.24,.5,'darkSteel',-1.72,.95,0,g);k.box(.8,.24,.5,'darkSteel',-1.72,.09,0,g);
   k.coil(.3,.42,6,.035,'copper',-2,.52,0,'y',g);
   k.cyl(.24,.2,'white',1.6,.05,-1.6,'y',g);k.sphere(.19,'grey',1.6,.2,-1.6,g);
   const lamp=k.sphere(.22,'glow:#ff3b30',1.6,.22,-1.6,g);
   return {d,lamp}})});
 s.race=(i,p)=>{s.r[i].d.rotation.y=-.3+1.32*(1-p);s.r[i].lamp.visible=p>=1};
 // trip time for any fault current, the same formula as the page
 s.trip=I=>{const M=I/s.pg.o.CTR/s.pg.v.Is;return s.pg.v.k*(19.61/(M*M-1)+.491)};
 return s},
shots:[
 {say:['This metal disc can shut down a power line.','The worse the fault, the faster it acts. But how?'],show:'plant',size:5,
  cam:[[-1,2.6,10.8,-2.75,-.1,0,34],[.5,2.3,10.2,-2.65,-.1,0,34],[1.8,2.1,9.6,-2.45,-.1,0,34]],
  act(s,f){s.run(f.T,.05+.75*f.clamp(f.q))},
  draw(h){h.title('Faster trip','How a turning disc times a fault')}},

 {say:['A fault pushes {3,200 amps|three thousand two hundred amps} through this bar.','This ring sends out a copy, {120 times|one hundred twenty times} smaller.'],show:'plant',size:5,hold:.3,
  cam:[[-2.6,1.5,5.6,-2.9,-.4,0,34],[-2.1,1.3,5.2,-2.85,-.4,0,34],[-1.5,1.2,5.3,-2.7,-.35,0,34]],
  act(s,f){s.run(f.T,0)},
  draw(h,f,s){
   h.big(h.fmt(s.pg.v.If)+' A','in the line',{on:0,off:.6,x:110,y:220,col:h.C.power});
   h.big(h.fmt(s.pg.o.Ir,1)+' A','in the relay',{on:1,off:1.4,x:110,y:430,col:h.C.water});
   h.tag('Current transformer',[-2,.16,0],{on:1,off:.2,dx:120,dy:-150});
   h.tag('Small copy',[-1.03,-.05,.79],{on:1,off:1.4,dx:150,dy:190,col:h.C.water})}},

 {say:['That copy feeds a coil, which sends out a magnetic field.','A copper ring delays half of it, so the field sweeps across the disc.','That drags the disc along.'],show:'gap',size:5,hold:.7,
  cam:[[-1.8,3,10.8,-1.3,.85,-.2,34],[-2.4,3.6,9.8,-1.25,.9,-.2,34],[-2.7,3.6,9.4,-1.2,.9,-.2,34]],
  act(s,f){
   s.field(f.T,.35+.55*f.on(0,1.4,.6));
   s.ringLight.intensity=7*f.on(1,.6,0);
   const a=Math.max(0,f.t-f.at[2]+.5);
   s.big.rotation.y=-.4*a*a/(a+.5);
   const e=f.on(2,.5,-.2);s.push.visible=e>.01;s.push.scale.set(Math.max(.01,e),1,1)},
  draw(h){
   h.tag('Coil',[-.72,2.4,-.1],{on:0,off:.7,dx:-300,dy:-40,col:h.C.power});
   h.tag('Magnetic field',[-.97,.45,0],{on:0,off:2,dx:-330,dy:90,col:h.C.water,until:1});
   h.tag('Copper ring',[-1.48,1.1,-.1],{on:1,off:.2,dx:-280,dy:-50});
   h.tag('Disc is dragged',[-2.4,.28,.1],{on:2,off:0,dx:-250,dy:140,col:'#8dffb8'})}},

 {say:['The disc turns until two contacts touch, and the breaker opens.','Here, that takes {1.81 seconds|one point eight one seconds}.'],show:'plant',size:5,hold:.3,fx:[['click',0,2.31]],
  cam:[[.3,2.7,9.3,-1.15,-.3,0,34],[.6,2.6,8.7,-1.1,-.3,0,34],[.8,2.5,8.4,-1.1,-.3,0,34]],
  act(s,f){const e=f.t-f.at[0]-.5;s.p=f.clamp(e/s.pg.o.top);
   s.run(f.T,s.p,f.smooth(f.clamp((e-s.pg.o.top-.05)/.4)))},
  draw(h,f,s){const done=s.p>=1;
   h.big(h.fmt(s.p*s.pg.o.top,2)+' s',done?'contacts closed':'since the fault began',{x:110,y:220,col:done?h.C.good:h.C.danger});
   h.tag('Contacts',[1.62,.58,.42],{on:0,off:.4,dx:170,dy:-60});
   h.tag('Breaker opens',[-3.08,.4,1.57],{on:0,off:2.35,dx:70,dy:-150,col:h.C.power})}},

 {say:['Race a small fault against a large one.','The large one trips in about {1 second|one second}.','The small one takes more than {6 seconds|six seconds}.'],show:'race',size:5.5,hold:1.5,fx:[['click',1,.45],['click',1,3.76]],
  cam:[[-.7,6.6,9,0,.45,0,34],[0,6.8,8.8,0,.45,0,34],[.6,6.6,8.8,0,.45,0,34]],
  // the clock runs 1.6 times faster than real time, so both relays finish while the voice speaks
  act(s,f){s.rt=1.6*Math.max(0,f.t-f.at[1]+.2);
   s.p0=f.clamp(s.rt/s.small.o.top);s.p1=f.clamp(s.rt/s.large.o.top);s.race(0,s.p0);s.race(1,s.p1)},
  draw(h,f,s){
   h.note('Clock runs faster than real time',{on:0,off:.6,x:960,y:56,size:26,align:'center',col:h.C.dim});
   h.big(h.fmt(s.p0*s.small.o.top,2)+' s','small fault: '+h.fmt(1500)+' A',{on:0,off:.3,x:440,y:170,size:84,col:s.p0>=1?h.C.good:h.C.danger});
   h.big(h.fmt(s.p1*s.large.o.top,2)+' s','large fault: '+h.fmt(6000)+' A',{on:0,off:.9,x:1190,y:170,size:84,col:s.p1>=1?h.C.good:h.C.danger})}},

 {say:['More current pushes harder, so the wait gets shorter.'],show:'gap',size:5,hold:1,
  cam:[[-1.6,2.6,11.4,-2.1,.55,-.2,34],[-1,2.4,11,-2.1,.55,-.2,34]],
  act(s,f){const D=3.2,x=Math.max(0,f.t-.3),r=Math.min(x,D);
   s.I=1500+4500*(r/D);s.field(f.T,s.I/6000);
   // the disc speeds up from the slow case to the fast case
   s.big.rotation.y=-(.21*x+.5*1.07/D*r*r+1.07*(x-r));
   s.push.visible=true;const e=.4+.6*s.I/6000;s.push.scale.set(e,e,e)},
  draw(h,f,s){
   h.chart({x:130,y:130,w:560,h:400,fn:I=>s.trip(I),x0:1500,x1:6000,y0:0,y1:7,xl:'fault current (A)',yl:'Time to trip (s)',xt:[1500,3200,6000],yt:[0,2,4,6],upto:s.I});
   h.big(h.fmt(s.trip(s.I),2)+' s','time to trip',{x:130,y:730,size:84,col:h.C.good})}},

 {say:['Bigger fault, faster trip.'],show:'plant',size:5,hold:1.6,fx:[['click',0,1.23]],
  cam:[[1.8,2.6,8.6,-.7,-.2,0,34],[1,3,10.2,-.7,-.2,0,34]],
  act(s,f){const e=f.t-f.at[0]-.2,T=s.large.o.top;
   s.run(f.T,f.clamp(e/T),f.smooth(f.clamp((e-T-.05)/.4)))},
  draw(h){h.end('More current turns the disc faster, so the contacts close sooner.')}}
]};
