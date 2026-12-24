// Film: why one car charger can change the size of a house service.
window.FILM={/*world*/moods:{plant:'dusk',loads:'studio',breaker:'studio'},place:{plant:'town',loads:'lamps',breaker:'lamps'},
title:'Can this house charge a car?',
build(k,u){const {PI,mix,smooth,clamp}=u,s={};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build()});

 // every load is a block, and its height is its power
 k.set('loads',()=>{
  const K=s.K=.094,B=s.B=-2.1;
  k.box(6.9,.22,2,'concrete',.85,B-.12,0);
  const v=s.pg.v,o=s.pg.o;
  s.full=[o.Pb/1000,v.R,v.oth,v.ac,v.ev];
  s.cnt=[o.Pb/1000,o.Pr/1000,o.Po/1000,v.ac,v.ev];
  const cols=['blue','orange','copper','green','red'],side=[1,-1,1,-1,0];
  s.blocks=cols.map((c,i)=>{const g=k.group(0,0,0),b=k.box(1.7,1,1.2,c,0,0,0,g),ic=k.group(side[i]*1.42,0,.1,g);
   if(side[i])k.box(.95,.05,.6,'darkSteel',-side[i]*.08,-.3,0,ic);
   return {g,b,ic}});
  // lights
  let p=s.blocks[0].ic;k.sphere(.2,'glow:#ffd27a',0,.12,0,p);k.cyl(.1,.2,'brass',0,-.12,0,'y',p);k.cyl(.15,.05,'darkSteel',0,-.25,0,'y',p);
  // stove
  p=s.blocks[1].ic;k.box(.62,.54,.5,'white',0,0,0,p);k.box(.46,.28,.03,'black',0,-.06,.26,p);k.box(.46,.03,.04,'steel',0,.13,.28,p);
  for(const x of [-.15,.15])for(const z of [-.12,.12])k.cyl(.1,.03,'black',x,.285,z,'y',p);
  // water heater and dryer
  p=s.blocks[2].ic;k.cyl(.16,.56,'grey',-.24,.01,0,'y',p);k.cyl(.03,.14,'copper',-.3,.33,0,'y',p);k.cyl(.03,.14,'copper',-.18,.33,0,'y',p);
  k.box(.42,.5,.42,'white',.18,-.02,0,p);k.cyl(.13,.03,'black',.18,-.04,.22,'z',p);k.ring(.14,.02,'steel',.18,-.04,.23,'z',p);
  // air conditioner
  p=s.blocks[3].ic;k.box(.72,.5,.36,'grey',0,-.02,0,p);k.cyl(.2,.02,'black',-.08,-.02,.185,'z',p);
  s.fan=k.group(-.08,-.02,.21,p);for(let i=0;i<4;i++){const b=k.group(0,0,0,s.fan);b.rotation.z=i*PI/2;k.box(.15,.07,.015,'steel',.1,0,0,b)}
  k.ring(.2,.015,'darkSteel',-.08,-.02,.22,'z',p);
  // car
  p=s.blocks[4].ic;
  k.plate([[-.6,.08],[.6,.08],[.62,.2],[.55,.27],[.3,.3],[.12,.46],[-.28,.46],[-.45,.3],[-.6,.27]],.5,'white',0,0,0,p);
  k.plate([[-.36,.31],[.2,.31],[.08,.43],[-.25,.43]],.52,'black',0,0,0,p);
  for(const x of [-.36,.36])for(const z of [-.22,.22]){k.cyl(.11,.1,'rubber',x,.11,z,'z',p);k.cyl(.055,.12,'steel',x,.11,z,'z',p)}
  // the minimum load, drawn as a frame around the stack
  const F=s.frame=k.group(0,B+24*K,0),m='glow:#ff5a4a';
  for(const z of [-.85,.85])k.box(2.45,.045,.045,m,0,0,z,F);
  for(const x of [-1.2,1.2])k.box(.045,.045,1.7,m,x,0,0,F);
 });
 // g: growth of each block, sh: 0 full rating to 1 counted load, out: 0 car on the stack to 1 car on the floor
 s.stack=(g,sh,out,T,min)=>{let y=s.B,tot=0;s.y=[];const away=smooth((out-.25)/.4);
  s.blocks.forEach((q,i)=>{const val=mix(s.full[i],s.cnt[i],sh)*g[i],h=Math.max(.01,val*s.K);
   q.g.visible=g[i]>.02;q.b.scale.y=Math.max(.01,h-.015);let cy=y+h/2,x=0;
   if(i===4){x=3.1*away;cy=mix(cy+.35*smooth(out/.25),s.B+h/2,smooth((out-.65)/.35));q.ic.position.y=h/2;tot+=val*(1-away)}else tot+=val;
   q.g.position.set(x,cy,0);q.ic.scale.set(Math.max(.02,g[i]),Math.max(.02,g[i]),Math.max(.02,g[i]));
   s.y.push(cy);y+=h});
  s.tot=tot;s.fan.rotation.z=-T*6;s.frame.visible=!!min};

 // one pole of a main breaker, cut open
 k.set('breaker',()=>{
  k.box(6.6,4,.2,'black',0,0,-.55);
  for(const y of [-1.95,1.95])k.box(6.6,.16,1,'darkSteel',0,y,-.1);
  for(const x of [-3.25,3.25])k.box(.16,3.9,1,'darkSteel',x,0,-.1);
  k.box(2.45,.14,.4,'copper',-2.675,.56,0);k.cyl(.14,.1,'gold',-1.65,.68,0,'y');
  k.cyl(.13,.14,'brass',-2.8,.69,0,'y');
  k.box(2.4,.14,.4,'copper',2.7,-1.25,0);k.cyl(.13,.14,'brass',2.75,-1.12,0,'y');
  k.box(.34,.3,.6,'darkSteel',2,-1.32,-.15);
  s.arm=k.group(.3,.9,0);k.box(3.52,.14,.3,'copper',-.34,0,0,s.arm);k.cyl(.14,.1,'gold',-1.95,-.12,0,'y',s.arm);
  k.cyl(.15,.8,'steel',.3,.9,-.1,'z');k.cyl(.08,.6,'steel',-1.02,1.63,-.15,'z');
  k.cyl(.06,.6,'steel',.9,-1.5,-.15,'z');
  s.coil=k.line('steel');s.braid=k.line('copper');
  s.strip=[];for(let i=0;i<13;i++)s.strip.push([k.box(.08,.19,.42,'brass',0,0,0),k.box(.08,.19,.42,'steel',0,0,0)]);
  // the catch: a bright bar that slides on a rail and holds up the end of the arm
  k.box(1.6,.07,.2,'darkSteel',1.95,.76,-.35);
  s.ledge=k.group(2,.76,0);k.box(.88,.12,.44,'yellow',-.44,0,0,s.ledge);k.cyl(.09,.52,'steel',0,0,0,'z',s.ledge);
  s.handle=k.group(.3,1.95,-.1);k.box(.32,.62,.45,'white',0,.3,0,s.handle);
  s.flow=k.dots(46,.055,'glow:#ffb02e');s.heat=k.drops(36,.04,'glow:#ff6a3a');
  s.arc=k.bolt();s.hot=k.light(1.8,-.2,1.3,'#ff6a2a');s.flash=k.light(-1.6,.9,1.1,'#ffd9a0');s.cl=k.light(1.8,1.4,1.3,'#fff0c0')});
 // points on the strip: 0 at the fixed lower end, 1 at the free upper end
 s.BEND=.62;
 s.sx=(q,d)=>2+d*q*q;s.sy=q=>-1.2+1.95*q;
 s.pose=(d,a)=>{s.arm.rotation.z=-a;s.ledge.position.x=2+d;s.handle.rotation.z=.45*(1-a/.4);
  s.strip.forEach((b,i)=>{const q=(i+.5)/13,r=Math.atan(2*d*q/1.95),x=s.sx(q,d),y=s.sy(q);
   b.forEach((e,j)=>{const w=j?.04:-.04;e.position.set(x+w*Math.cos(r),y-w*Math.sin(r),0);e.rotation.z=-r})});
  const x1=.3+.6*Math.cos(a),y1=.83-.6*Math.sin(a),c=[];
  for(let i=0;i<=90;i++){const q=i/90,w=q*9*2*PI;c.push([mix(.9,x1,q)+.1*Math.cos(w),mix(-1.5,y1,q),.1*Math.sin(w)])}
  s.coil.make(c,.022);
  const e=s.sx(.8,d);s.path=[[-3.9,.56,.3],[-1.65,.56,.3],[-1.65,.9,.3],[.3,.9,.3],[.5,.5,.42],[.85,.26,.46],[1.4,.2,.44],[e,s.sy(.8),.3],[s.sx(.5,d),s.sy(.5),.3],[s.sx(.2,d),s.sy(.2),.3],[2,-1.25,.3],[3.9,-1.25,.3]];
  s.braid.make([[.3,.9,.2],[.5,.5,.34],[.85,.26,.38],[1.4,.2,.36],[e,s.sy(.8),.2]],.05)};
 s.along=q=>{const p=s.path,L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]));
  const D=q*L[L.length-1];let i=1;for(let n=1;n<p.length-1;n++)if(D>L[n])i=n+1;
  const w=(D-L[i-1])/(L[i]-L[i-1]);return [0,1,2].map(j=>mix(p[i-1][j],p[i][j],w))};
 return s},
shots:[
 {say:['One car charger can be too much for a house.','How much current must these wires carry?'],show:'plant',size:5,
  cam:[[-.4,2,15.8,-3.15,.6,0,34],[-3,1.9,15.5,-3.15,.6,0,34],[-5.2,1.8,15,-3.15,.6,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f){h.title('One more plug','How big must a house service be?');h.tag('Service wires',[-3.15,2.3,1.15],{on:1,off:.7,dx:220,dy:-80,col:h.C.power})}},

 {say:['Stack every load at full size, and you get {46.6 kW|forty six point six kilowatts}.','A home almost never does that.'],show:'loads',size:4.5,fx:[['rise',0,.1]],
  cam:[[2.6,1.2,11.6,-.9,-.05,0,34],[1.2,1,11.8,-.9,-.05,0,34]],
  act(s,f){s.stack([0,1,2,3,4].map(i=>f.smooth((f.t-.1-i*.5)/.5)),0,0,f.T,false)},
  draw(h,f,s){h.big(h.fmt(s.tot,1)+' kW','all loads at full size',{x:110,y:220,col:h.C.danger});
   h.tag('Lights, outlets 7 kW',[1.62,s.y[0],.2],{on:0,off:.5,dx:140,dy:0});
   h.tag('Stove 14 kW',[.85,s.y[1],.6],{on:0,off:1,dx:270,dy:0});
   h.tag('Dryer, water heater 11 kW',[1.85,s.y[2],.2],{on:0,off:1.5,dx:100,dy:0});
   h.tag('Cooling 5 kW',[.85,s.y[3],.6],{on:0,off:2,dx:270,dy:-15});
   h.tag('Car charger 9.6 kW',[.85,s.y[4],.6],{on:0,off:2.5,dx:270,dy:-30})}},

 {say:['The stove and the other loads count for less.','Cooling and the car count in full.','The total is {31.15 kW|thirty one point one five kilowatts}.'],show:'loads',size:4.5,
  cam:[[1.2,1,11.8,-.9,-.05,0,34],[.4,1.1,11.4,-.9,-.3,0,34],[1.4,1.2,11,-.9,-.5,0,34]],
  act(s,f){s.stack([1,1,1,1,1],f.smooth((f.t-.4)/2),0,f.T,false)},
  draw(h,f,s){const done=f.t>2.45;h.big(h.fmt(s.tot,done?2:1)+' kW',done?'calculated load':'adding what counts',{x:110,y:220,col:done?h.C.good:h.C.power});
   h.tag('Lights, outlets 7 kW',[1.62,s.y[0],.2],{on:0,off:.1,dx:140,dy:25});
   h.tag('Stove counts 6.8 kW',[.85,s.y[1],.6],{on:0,off:.9,dx:270,dy:10});
   h.tag('Others count 2.75 kW',[1.85,s.y[2],.2],{on:0,off:1.5,dx:100,dy:-15});
   h.tag('Cooling counts 5 kW',[.85,s.y[3],.6],{on:1,off:.05,dx:270,dy:-90});
   h.tag('Car counts 9.6 kW',[.85,s.y[4],.6],{on:1,off:.6,dx:270,dy:-120})}},

 {say:['At {240 V|two hundred forty volts}, that is about {130 A|one hundred thirty amps}.'],show:'plant',size:5,hold:.6,
  cam:[[.8,2,13.6,-1.55,.25,0,34],[-2.2,1.6,12.7,-1.55,.25,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f){h.big(h.fmt(31150)+' W','divided by 240 V',{on:0,off:.1,x:110,y:220,size:80});h.big('130 A','service current',{on:0,off:1.7,x:110,y:430,col:h.C.power});
   h.tag('Service wires',[-3.15,2.3,1.15],{on:0,off:1.7,dx:240,dy:-60,col:h.C.power})}},

 {say:['Now send that through a {100 A|one hundred amp} breaker.','The extra current heats a metal strip until it bends.','The catch lets go, and the house goes dark.'],show:'breaker',size:4.5,fx:[['click',2,.8],['spark',2,.84]],hold:.4,
  cam:[[.6,1.3,11.6,-1.25,-.1,0,34],[.9,.9,10.4,-1.25,-.1,0,34],[-.2,1.1,10.6,-1.25,-.1,0,34]],
  act(s,f){const t0=f.at[1]+.2,t2=f.at[2],tt=t2+.8,e=f.t-tt,open=e>0;
   // the strip bends while it heats, then the catch slides off the end of the arm, then the arm swings
   const w=.78*f.clamp((f.t-t0)/(t2-t0))+.22*f.smooth((f.t-t2-.1)/.7),d=s.BEND*w;
   const a=.4*f.smooth(e/.3);s.pose(d,a);s.open=open;s.d=d;
   s.flow.forEach((b,i)=>{b.visible=!open;const c=s.along((f.t*.16+i/46)%1);b.position.set(c[0],c[1],c[2])});
   const heat=open?w*Math.exp(-e*.5):w;
   for(let i=0;i<36;i++){const ph=(f.t*.55+i*.37)%1,r=(i*.618)%1,z=heat*(1-ph)*1.1;
    if(z<.03)s.heat.hide(i);else s.heat.put(i,s.sx(r,d)+.14+ph*.36,s.sy(r)+ph*.4,.25,z,z,z)}
   s.hot.intensity=11*heat;s.cl.intensity=5+5*f.smooth((f.t-t2+.2)/.4);
   const arc=open&&e<.45;s.arc.show(arc);if(arc){s.arc.make([-1.65,.74,.05],[.3-1.95*Math.cos(a),.75+1.95*Math.sin(a),.05],f.T,.1,.022);s.flash.intensity=22*(1-e/.45)}},
  draw(h,f,s){h.big(s.open?'0 A':'130 A',s.open?'power is off':'current',{x:110,y:220,size:90,col:s.open?h.C.dim:h.C.danger});
   h.big('100 A','breaker rating',{on:0,off:.9,x:110,y:430,size:90});
   h.note('Time is sped up',{on:1,off:.3,x:110,y:620,size:28,align:'left',col:h.C.dim});
   h.tag('Metal strip',[s.sx(.4,s.d)+.08,s.sy(.4),.22],{on:1,off:.5,dx:110,dy:30,col:h.C.power});
   h.tag('Catch',[1.8+s.d,.82,.22],{on:1,off:1.5,dx:150,dy:-105});
   if(s.open)h.tag('Contact open',[-1.5,1.45,.15],{on:2,off:1.15,dx:50,dy:-190,col:h.C.danger})}},

 {say:['Without the car, the loads fall below the {24 kW|twenty four kilowatt} minimum.','Then {100 A|one hundred amps} is enough.'],show:'loads',size:5,hold:.4,
  cam:[[1.4,1.2,12,-.6,-.5,0,34],[.6,1.5,12.6,-.4,-.45,0,34]],
  act(s,f){s.stack([1,1,1,1,1],1,f.clamp((f.t-.2)/2.3),f.T,true)},
  draw(h,f,s){const low=s.tot<24;h.big(h.fmt(s.tot,2)+' kW',low?'loads without the car':'loads with the car',{x:110,y:220,size:90,col:low?h.C.good:h.C.danger});
   h.tag('Minimum 24 kW',[1.2,s.B+24*s.K,.85],{on:0,off:1.9,dx:170,dy:-110,col:h.C.danger});
   h.big('100 A','24,000 W divided by 240 V',{on:1,off:.2,x:110,y:430,size:90,col:h.C.good})}},

 {say:['Add up the loads before you add the car.'],show:'plant',size:5,hold:1.6,
  cam:[[2.4,1.8,13.4,0,.2,0,34],[.4,2.4,15,0,.2,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f){const c=h.ctx;c.save();c.globalAlpha=.5+.26*f.smooth(f.t/.8);c.fillStyle='#070b12';c.fillRect(0,0,h.W,h.H);c.restore();
   h.end('With the car: 130 A. Without it: 100 A.')}}
]};
