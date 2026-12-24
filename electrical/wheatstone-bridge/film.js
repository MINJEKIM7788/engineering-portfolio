window.FILM={/*world*/mood:'hall',place:'lamps',
title:'Reading a stretch you cannot see',
build(k,u){const {PI}=u,s={};
 // point at a fraction q (repeats every 1) along a chain of points
 const track=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const all=L[L.length-1];
  return q=>{const d=(q-Math.floor(q))*all;let i=1;for(let j=1;j<pts.length;j++){i=j;if(L[j]>=d)break}
   const w=(d-L[i-1])/Math.max(1e-6,L[i]-L[i-1]),a=pts[i-1],b=pts[i];return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w]}};
 // foil gauge: thin backing, one long folded track, two solder tabs on the right
 const foil=p=>{k.box(4.5,1.9,.04,'yellow',.2,0,.02,p);
  for(let i=0;i<8;i++){k.box(3.1,.09,.04,'copper',0,(i-3.5)*.19,.06,p);if(i<7)k.box(.1,.28,.04,'copper',i%2?1.5:-1.5,(i-3)*.19,.06,p)}
  for(const y of [-1,1]){k.box(.3,.09,.04,'copper',1.62,y*.665,.06,p);k.box(.5,.34,.05,'copper',1.95,y*.62,.065,p);k.sphere(.09,'steel',1.98,y*.62,.11,p)}};
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();s.plant(0)});
 k.set('gauge',()=>{
  const G=s.G=k.group(0,0,0);
  k.box(6,2.6,.6,'steel',0,0,-.3,G);
  const big=s.bigG=k.group(0,0,0,G);foil(big);
  k.tube([[1.98,.62,.12],[2.25,.9,.45],[2.45,1.7,.6],[2.5,3,.4]],.05,'red',big);
  k.tube([[1.98,-.62,.12],[2.25,-.9,.45],[2.45,-1.7,.6],[2.5,-3,.4]],.05,'black',big);
  s.flow=k.dots(46,.062,'glow:#ff9a2e',big);
  const p=[[1.95,-.665]];
  for(let i=0;i<8;i++){const y=(i-3.5)*.19;if(i%2){p.push([-1.5,y]);p.push([i===7?1.95:1.5,y])}else{p.push([i===0?1.9:1.5,y]);p.push([-1.5,y])}}
  s.grid=track(p);
  const pair=s.pair=k.group(0,0,0,G);
  const a=k.group(-1.45,0,0,pair);a.scale.set(.5,.5,.5);foil(a);
  const b=k.group(1.45,-.05,0,pair);b.scale.set(.5,.5,.5);b.rotation.z=PI/2;foil(b);
  // thin frame: the size of the bar before the pull
  const fr=s.frame=k.group(0,0,0);
  for(const y of [-1.3,1.3])k.box(6,.025,.025,'glow:#8fd0ff',0,y,.04,fr);
  for(const x of [-3,3])k.box(.025,2.6,.025,'glow:#8fd0ff',x,0,.04,fr);
  s.pull=[1,-1].map(d=>{const g=k.group(d*3.6,0,-.3);if(d<0)g.rotation.y=PI;k.arrow(.13,1,'glow:#ff9a2e',0,0,0,'x',g);return g})});
 s.stretch=(e,pair,arrows)=>{s.G.scale.set(1+e,1-.3*e,1);s.bigG.visible=!pair;s.pair.visible=pair;s.frame.visible=e>.002;
  s.pull.forEach((g,i)=>{g.visible=arrows&&e>.002;g.position.x=(i?-1:1)*(3*(1+e)+.55)})};
 s.run=q=>s.flow.forEach((d,i)=>{const a=s.grid(q+i/s.flow.length);d.position.set(a[0],a[1],.11)});
 // the bridge: supply on the left, two paths from top to bottom, meter between the middle points
 k.set('bridge',()=>{const r=2.3,T=[0,r,0],B=[0,-r,0],L=[-r,0,0],R=[r,0,0];
  for(const a of [[T,L],[L,B],[T,R],[R,B]])k.tube(a,.045,'copper');
  k.tube([[-4,.75,0],[-4,r,0]],.045,'copper');k.tube([[-4,r,0],T],.045,'copper');
  k.tube([[-4,-.75,0],[-4,-r,0]],.045,'copper');k.tube([[-4,-r,0],B],.045,'copper');
  k.cyl(.42,.9,'black',-4,-.2,0,'y');k.cyl(.425,.35,'brass',-4,.42,0,'y');k.cyl(.14,.16,'steel',-4,.67,0,'y');
  k.box(.26,.06,.04,'white',-4,-.1,.42);k.box(.06,.26,.04,'white',-4,-.1,.42);k.box(.26,.06,.04,'white',-4,-.5,.42);
  for(const n of [T,B])k.sphere(.1,'steel',n[0],n[1],0);
  for(const c of [[-1.15,1.15,PI/4],[-1.15,-1.15,-PI/4],[1.15,1.15,-PI/4]]){const g=k.group(c[0],c[1],0);g.rotation.z=c[2];
   k.cyl(.23,1.15,'white',0,0,0,'x',g);['orange','green','black','gold'].forEach((m,j)=>k.cyl(.24,.09,m,-.36+j*.23,0,0,'x',g))}
  const g=s.arm=k.group(1.15,-1.15,-.03);g.rotation.z=PI/4;const h=k.group(0,0,0,g);h.scale.set(.4,.4,.4);foil(h);
  k.tube([L,[-.8,0,0]],.04,'black');k.tube([[.8,0,0],R],.04,'red');
  k.cyl(.85,.3,'darkSteel',0,0,0,'z');k.cyl(.75,.04,'white',0,0,.16,'z');
  for(let i=-3;i<=3;i++){const a=i*.27,q=k.box(.03,i?.1:.17,.02,'black',Math.sin(a)*.9,-.33+Math.cos(a)*.9,.19);q.rotation.z=-a}
  const nd=s.needle=k.group(0,-.33,.22);k.box(.045,.82,.03,'red',0,.41,0,nd);k.cyl(.09,.08,'darkSteel',0,-.33,.23,'z');
  s.level=[L,R].map(n=>{const c=k.cyl(.07,1,'glow:#4db4ff',n[0],.5,0,'y'),b=k.sphere(.15,'glow:#4db4ff',n[0],1,0);k.sphere(.12,'steel',n[0],0,0);return {c,b}});
  const loop=m=>track([[-4,.75],[-4,r],[0,r],[m,0],[0,-r],[-4,-r],[-4,-.75]]);
  s.loops=[loop(-r),loop(r)];s.cur=[0,1].map(()=>k.dots(20,.085,'glow:#ff9a2e'))});
 s.bridge=(a,q)=>{s.arm.scale.x=1+.14*a;s.arm.scale.y=1-.042*a;s.needle.rotation.z=-.54*a;
  s.lv=[.8,.8+.55*a];s.level.forEach((l,i)=>{l.c.scale.y=s.lv[i];l.c.position.y=s.lv[i]/2;l.b.position.y=s.lv[i]});
  s.cur.forEach((ds,j)=>ds.forEach((d,i)=>{const p=s.loops[j](q+(i+j*.5)/ds.length);d.position.set(p[0],p[1],.02)}))};
 return s},
shots:[
 {say:['This steel bar is stretching, but you cannot see it.','So how do we measure it?'],show:'plant',size:5,
  cam:[[-3.4,3,9,-1.3,1,0,35],[-1.2,2.5,6.2,-.5,1.3,0,34],[.25,1.9,2.7,0,1.57,-.1,32]],
  act(s,f){s.plant(f.T)},
  draw(h){h.title('The invisible stretch','How a strain gauge bridge reads a pull')}},
 {say:['We glue a thin metal track onto the bar.','When the bar stretches, the track gets longer and thinner.','Then it is harder for current to pass.'],show:'gauge',size:5,fx:[['rise',1,.3]],
  cam:[[-1.6,1.4,9.4,0,-.1,0,34],[.6,1,11.2,0,-.2,0,34],[1.2,.7,8.6,.1,-.15,0,34]],
  act(s,f){s.stretch(.14*f.on(1,1.8,.3),false,true);const c=f.at[1]+1.2;s.run(.05*Math.min(f.t,c)+.022*Math.max(0,f.t-c))},
  draw(h,f){h.tag('Metal track',[-1.2,.67,.1],{on:0,off:.6,dx:-150,dy:-190,col:h.C.power,until:1});
   h.note('Effect drawn much larger than real',{on:1,off:.3,x:110,y:110,align:'left',size:30,col:h.C.dim});
   h.tag('Current',[-.4,-.67,.1],{on:2,off:.2,dx:-170,dy:210,col:h.C.power})}},
 {say:['But its resistance barely moves, from {350|three hundred fifty} to {350.3 ohms|three hundred fifty point three ohms}.'],show:'gauge',size:5,hold:.4,
  cam:[[-1,.8,10.9,-1.7,-.15,0,34],[-.3,.6,10.4,-1.6,-.15,0,34]],
  act(s,f){s.a=f.on(0,2.6,1.6);s.stretch(.14*s.a,false,false);s.run(.03*f.t)},
  draw(h,f,s){h.big(h.fmt(350+s.pg.o.dR*s.a,1)+' Ω','gauge resistance',{x:110,y:220,col:h.C.power});
   h.big('+'+h.fmt(s.pg.o.dR/350*100*s.a,2)+'%','change',{on:0,off:1.6,x:110,y:430,size:80})}},
 {say:['So we split the current into two matching paths.','With no pull, both middle points have the same voltage, and the meter reads zero.'],show:'bridge',size:5,
  cam:[[-4.2,1.6,11.6,-1.9,-.3,0,34],[-1.6,.9,11.6,-2.1,-.3,0,34]],
  act(s,f){s.bridge(0,.07*f.t)},
  draw(h,f,s){h.tag('Gauge',[1.35,-1.35,.05],{on:0,off:.8,dx:150,dy:50,col:h.C.power});
   h.tag('2.5 V',[-2.3,s.lv[0],0],{on:1,off:.9,dx:-60,dy:-110,col:h.C.water});h.tag('2.5 V',[2.3,s.lv[1],0],{on:1,off:.9,dx:50,dy:-110,col:h.C.water});
   h.big('0.00 mV','meter reading',{on:1,off:2.8,x:110,y:220})}},
 {say:['Now we pull.','The gauge resists more, its voltage rises, and the meter shows {1.09 millivolts|one point zero nine millivolts}.'],show:'bridge',size:5,fx:[['click',1,3]],hold:.6,
  cam:[[-1.6,.9,11.6,-2.1,-.3,0,34],[.2,1.1,11.4,-2.1,-.3,0,34]],
  act(s,f){s.a=f.on(0,f.at[1]-f.at[0]+2.7,.3);s.bridge(s.a,.07*f.t)},
  draw(h,f,s){h.big(h.fmt(s.pg.o.Vo*s.a,2)+' mV','meter reading',{x:110,y:220,col:h.C.good});
   h.big(h.fmt(s.pg.v.F*s.a,1)+' kN','pull on the bar',{x:110,y:430,size:80,col:h.C.power});
   h.tag('2.5000 V',[-2.3,s.lv[0],0],{on:1,off:.6,dx:-60,dy:-110,col:h.C.water});
   h.tag(h.fmt(s.pg.v.Vs/2+s.pg.o.Vo/1000*s.a,4)+' V',[2.3,s.lv[1],0],{on:1,off:.6,dx:40,dy:-110,col:h.C.water});
   h.note('Voltage rise drawn larger than real',{on:1,off:.6,x:110,y:74,align:'left',size:30,col:h.C.dim})}},
 {say:['Glue the gauge across the bar, and it gets squeezed instead.'],show:'gauge',size:5,hold:.9,
  cam:[[-.8,1,11.4,0,-.25,0,34],[1.2,.8,10.6,.1,-.25,0,34]],
  act(s,f){s.stretch(.2*f.on(0,2,1),true,true)},
  draw(h,f){h.tag('Along: gets longer',[-1.6,.45,.08],{on:0,off:.4,dx:-150,dy:-240,col:h.C.good});
   h.tag('Across: gets shorter',[1.45,1.05,.08],{on:0,off:1.2,dx:130,dy:-150,col:h.C.danger});
   h.note('Across: a much smaller signal, in the wrong direction',{on:0,off:2.4,x:960,y:860,align:'center',size:38,col:h.C.danger});
   h.note('Stretch drawn much larger than real',{on:0,off:.6,x:110,y:110,align:'left',size:30,col:h.C.dim})}},
 {say:['A stretch you cannot see becomes a force you can read.'],show:'plant',size:5,hold:1.6,
  cam:[[.5,2,4.6,.4,1.1,.4,34],[-1,2.8,7,.2,1,.2,34],[-3,3.4,9.2,.2,.9,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f,s){h.tag(h.fmt(s.pg.o.Vo,2)+' mV',[1.15,.48,1.7],{on:0,off:.2,dx:170,dy:110,col:h.C.good});
   h.end('Twice the pull gives about twice the voltage.')}}
]};
