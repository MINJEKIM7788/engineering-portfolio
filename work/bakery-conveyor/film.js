// Film: a conveyor motor pulls against friction under the belt, not against the weight of the trays.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',cut:'lamps',pack:'lamps'},
title:'What a conveyor motor fights',
build(k,u){const {PI,clamp}=u,s={V:.6};
 // arrow that starts at its group origin and points to +x
 const arr=(m,L,r,x,y,z,turn,p)=>{const g=k.group(x,y,z,p),c=Math.min(Math.max(.34,r*4.2),L*.5);
  k.cyl(r,L-c,m,(L-c)/2,0,0,'x',g);k.cone(r*2.5,.004,c,m,L-c/2,0,0,'x',g);g.rotation.z=turn;return g};
 s.grow=(g,q)=>{g.visible=q>.01;g.scale.x=Math.max(.01,q)};
 // one tray of buns, 2 units long
 const tray=g=>{
  k.box(2,.05,1.7,'darkSteel',0,.05,0,g);
  for(const z of [-.85,.85])k.box(2.04,.2,.05,'steel',0,.13,z,g);
  for(const x of [-1,1])k.box(.05,.2,1.7,'steel',x,.13,0,g);
  for(const x of [-.62,0,.62])for(const z of [-.53,0,.53]){const q=k.sphere(.36,'wood',x,.29,z,g);q.scale.set(.82,.72,.7)}};
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.pull=arr('glow:#ff9a2e',1,.045,1,1.52,0,0);
  s.turn=k.dots(10,.032,'glow:#ff9a2e')});
 // close-up of belt on bed: both side frames are gone and the near part of the belt is cut away.
 // The bed is a flat plate, top face y=-.72, z from -1.6 to 1.7. The belt's cut edge is at z=.55
 k.set('cut',()=>{
  k.box(18,.14,3.3,'steel',0,-.79,.05);
  k.box(18,.3,.06,'darkSteel',0,-.88,1.73);
  // seams and flush screws show that this face lies flat
  for(const x of [-6.75,-2.25,2.25,6.75])k.box(.035,.008,3.28,'darkSteel',x,-.718,.05);
  for(let i=0;i<12;i++)k.cyl(.075,.02,'darkSteel',-8.25+i*1.5,-.715,1.48,'y');
  for(const x of [-5.2,0,5.2])k.box(.3,.3,3,'darkSteel',x,-1.01,.05);
  const b=s.belt=k.group(0,0,0);
  k.box(18,.16,2.05,'blue',0,-.64,-.475,b);
  s.marks=[];
  for(let i=0;i<9;i++){const a=k.group(0,0,0,b);
   k.box(.07,.02,2.05,'white',0,-.553,-.475,a);k.box(.07,.16,.02,'white',0,-.64,.555,a);s.marks.push(a)}
  s.trays=[];
  for(let i=0;i<4;i++){const g=k.group(0,-.56,-.5);tray(g);
   const w=arr('glow:#5ab4ff',2.2,.09,0,2.78,.1,-PI/2,g);
   // two supports rise from the bed surface; together they are as long as the weight arrow
   const up=[-.6,.6].map(x=>arr('glow:#3fbf74',1.1,.1,x,-.16,1.35,PI/2,g));
   // friction acts on the belt where it touches the bed
   const fr=arr('glow:#ff4a3a',1.5,.1,.75,.09,1.4,PI,g);
   s.trays.push({g,w,up,fr})}
  s.heat=k.drops(110,.035,'glow:#ff6a3a');
  s.drag=arr('glow:#ff9a2e',1.9,.14,2.8,-.36,1,0)});
 s.x=(i,T)=>-7.5+((T*s.V+i*3.75)%15);
 // the time at which tray 0 is at x
 s.phase=x=>(x+7.5)/s.V;
 // T time, w weight arrows, up support arrows, fr friction, pull belt pull, each 0 to 1; lift raises belt and trays
 s.slide=(T,w,up,fr,pull,lift)=>{const d=T*s.V;
  s.lift=lift;s.belt.position.y=lift;
  s.marks.forEach((m,i)=>{m.position.x=-9+((d+i*2)%18)});
  s.trays.forEach((t,i)=>{const x=s.x(i,T),e=clamp((7.4-Math.abs(x))/.5);
   t.g.visible=e>.01;t.g.scale.setScalar(Math.max(.01,e));t.g.position.x=x;t.g.position.y=-.56+lift;
   s.grow(t.w,w);t.up.forEach(a=>s.grow(a,up));s.grow(t.fr,fr*clamp((2-x)/.3))});
  for(let i=0;i<110;i++){const x=-7+i*14/109;let near=9;
   for(let j=0;j<4;j++)near=Math.min(near,Math.abs(s.x(j,T)-x));
   const z=fr*(near<1?1:.35)*(.75+.35*Math.sin(T*17+i*2.4));
   if(z>.03)s.heat.put(i,x,-.705,.58,z*1.3,z*.7,z*.8);else s.heat.hide(i)}
  s.grow(s.drag,pull)};
 // the whole 3 m of conveyor, 3 units per metre, same cutaway: 4 trays close up and 2 more fit on
 k.set('pack',()=>{s.pg2=u.page({s:.5});
  k.box(9,.07,2.4,'steel',0,-.035,.25);
  k.box(10,.62,.06,'darkSteel',0,-.3,-1.02);
  for(const x of [-3.2,0,3.2])k.box(.16,.16,2.1,'darkSteel',x,-.15,.15);
  k.box(9.5,.07,1.5,'blue',0,.035,-.1);k.box(9.5,.07,1.5,'blue',0,-.615,-.1);
  s.rolls=[];
  for(const q of [-1,1]){const r=k.group(q*4.75,-.29,-.1);
   k.cyl(.285,1.54,'darkSteel',0,0,0,'z',r);k.cyl(.07,1.95,'steel',0,0,0,'z',r);
   for(let i=0;i<4;i++){const a=i*PI/2;k.cyl(.035,1.58,'steel',.18*Math.cos(a),.18*Math.sin(a),0,'z',r)}
   s.rolls.push(r);
   for(let i=0;i<10;i++){const a=-PI/2+(i+.5)*PI/10;
    k.box(.07,.125,1.5,'blue',q*(4.75+.325*Math.cos(a)),-.29+.325*Math.sin(a),-.1).rotation.z=q*a}}
  s.pmarks=[];for(let i=0;i<5;i++)s.pmarks.push(k.box(.045,.012,1.49,'white',0,.073,-.1));
  s.packs=[];
  for(let i=0;i<6;i++){const g=k.group(0,.07,-.1),c=k.group(0,0,0,g);tray(c);c.scale.setScalar(.6);
   const w=arr('glow:#5ab4ff',.95,.05,0,1.36,.05,-PI/2,g),fr=arr('glow:#ff4a3a',.8,.055,.4,.075,.92,PI,g);
   s.packs.push({g,w,fr})}
  s.dim=[0,1,2].map(()=>k.line('glow:#ffffff'))});
 // d belt travel, c closing 0 to 1, drop: how far the two new trays have come down, land: their weight on the belt
 s.pack=(d,c,drop,land)=>{
  s.rolls.forEach(r=>{r.rotation.z=-d/.36});
  s.pmarks.forEach((m,i)=>{m.position.x=-4.7+((d+19+i*1.88)%9.4)});
  s.px=[];
  s.packs.forEach((t,i)=>{const b=3.75-i*1.5,n=i-4,x=(i<4?u.mix(3.875-i*2.25,b,c):b)+d;
   const z=i<4?1:drop[n],on=i<4?1:land[n],e=clamp((4.5-Math.abs(x))/.2)*(i<4?1:clamp(z*5));
   s.px.push(x);t.g.visible=e>.01;t.g.scale.setScalar(Math.max(.01,e));
   t.g.position.x=x;t.g.position.y=.07+1.3*(1-z);
   s.grow(t.w,on);s.grow(t.fr,on)});
  const a=s.px[1],b=s.px[0],y=.05,z=1.16;
  s.dim[0].make([[a,y,z],[b,y,z]],.018);
  s.dim[1].make([[a,y,z-.12],[a,y,z+.16]],.018);
  s.dim[2].make([[b,y,z-.12],[b,y,z+.16]],.018)};
 s.motor=(T,pull,turn)=>{s.plant(T+3);s.grow(s.pull,pull);
  s.turn.forEach((b,i)=>{const a=-T*1.67-i*2*PI/10;b.visible=turn;b.position.set(2.6+.36*Math.cos(a),.8+.36*Math.sin(a),1.25)})};
 return s},
shots:[
 {say:['This belt carries {18 kg|eighteen kilograms} of loaded trays, but the motor lifts none of it.','So what is it pulling against?'],show:'plant',size:5,
  cam:[[-4.2,3.2,10.4,-1.5,.3,0,34],[-1,2.6,9.8,-1.1,.3,0,34],[1.2,2.1,8.6,-.3,.25,0,34]],
  act(s,f){s.motor(f.T,0,false)},
  draw(h){h.title('What the motor fights','Belt pull and power in a bakery conveyor')}},
 {say:['Look under the belt.','It slides on a flat steel bed.'],show:'cut',size:8,hold:1.3,
  cam:[[-1.8,2.3,10.3,0,-.05,0,34],[-.6,2.9,10.1,0,-.05,0,34],[1,4.1,9.7,0,-.1,0,34]],
  act(s,f){s.ph=s.phase(-3.6)+f.t;s.slide(s.ph,0,0,0,0,1.3*f.on(0,.7,0)*(1-f.on(1,.9,1)))},
  draw(h,f,s){h.tag('Belt',[s.x(0,s.ph)+1.87,-.56+s.lift,.3],{on:0,off:.5,dx:60,dy:-220,col:h.C.water});
   h.tag('Flat steel bed',[1.2,-.72,.95],{on:1,off:0,dx:130,dy:160})}},
 {say:['The bed holds the weight.','But friction drags the belt back as it slides.'],show:'cut',size:8,hold:.6,
  cam:[[1.8,4.4,10,0,.2,0,34],[1,4.4,10.1,0,.2,0,34],[.3,4.5,10.2,0,.2,0,34]],
  act(s,f){const a=f.on(0,.5,.1),b=f.on(1,.6,.1);
   s.ph=s.phase(-2.2)+f.t-f.at[1];
   s.slide(s.ph,a,a*(1-b),b,f.on(1,.7,1.5),0)},
  draw(h,f,s){const x0=s.x(0,s.ph),x1=s.x(1,s.ph);
   if(f.t<f.at[1]){
    h.tag('Weight',[x1,1.3,-.4],{on:0,off:.4,dx:-190,dy:-60,col:h.C.water});
    h.tag('Support',[x0+.6,0,.85],{on:0,off:.5,dx:110,dy:-200,col:h.C.good})}
   else h.tag('Friction',[x0-.6,-.47,.9],{on:1,off:.3,dx:-190,dy:-260,col:h.C.danger});
   h.tag('Belt pull',[3.6,-.36,1],{on:1,off:1.7,dx:70,dy:130,col:h.C.power})}},
 {say:['Trays and belt weigh {212 N|two hundred and twelve newtons}.','Friction is only {0.3|three tenths} of that, so the pull is {64 N|sixty four newtons}.'],show:'cut',size:8,hold:.6,
  cam:[[.4,5.2,10.6,0,.9,0,34],[-.6,5.3,10.7,0,.9,0,34]],
  act(s,f){s.z=f.on(1,1.3,.1);s.ph=s.phase(-3.4)+f.t;s.slide(s.ph,1,0,s.z,s.z,0)},
  draw(h,f,s){const F=s.pg.o.F,W=F/s.pg.v.mu,z=s.z;
   h.bars([{label:'Weight on the bed',value:W,max:230,text:h.fmt(W)+' N',col:h.C.water},{label:'Belt pull',value:F*z,max:230,text:z>.03?h.fmt(F*z)+' N':'',col:h.C.power}],{x:110,y:90,w:620,on:0,off:.3});
   h.tag('Friction',[s.x(0,s.ph)-.6,-.47,.9],{on:1,off:.5,dx:-180,dy:-260,col:h.C.danger});
   h.tag('Belt pull',[3.6,-.36,1],{on:1,off:.9,dx:70,dy:85,col:h.C.power})}},
 {say:['Pack the trays closer, and more weight presses on the bed.','Now the pull is {90 N|ninety newtons}.'],show:'pack',size:6,fx:[['rise',0,1.6]],hold:.8,
  cam:[[-1.1,6,9.3,0,.7,0,34],[0,6.1,9.2,0,.7,0,34],[1,6.1,9.2,0,.7,0,34]],
  act(s,f){const p=(f.t-f.at[0])/(f.at[1]-f.at[0]),r=(a,b)=>f.smooth((p-a)/(b-a));
   // each new tray adds its share of the pull when it lands on the belt
   const land=[r(.76,.9),r(.9,1.04)];s.add=(land[0]+land[1])/2;
   s.pack(.2*(f.t-f.at[1]-.5),r(.2,.58),[r(.5,.8),r(.62,.94)],land)},
  draw(h,f,s){const a=s.pg.o.F,b=f.mix(a,s.pg2.o.F,s.add);
   h.bars([{label:'Pull, 4 trays 0.75 m apart',value:a,max:100,text:h.fmt(a)+' N',col:h.C.good},{label:s.add>.98?'Pull, 6 trays 0.5 m apart':'Pull as trays close up',value:b,max:100,text:h.fmt(b)+' N',col:h.C.power}],{x:110,y:90,w:620,on:0,off:.1});
   h.tag('Spacing '+h.fmt((s.px[0]-s.px[1])/3,2)+' m',[(s.px[0]+s.px[1])/2,.05,1.16],{on:0,off:.1,dx:50,dy:112})}},
 {say:['At the first spacing, pull times speed is {13 W|thirteen watts}.','Losses and a safety margin bring the motor to {27 W|twenty seven watts}.'],show:'plant',size:5,fx:[['click',1,1.7]],hold:.6,
  cam:[[4.4,2.6,8.4,.4,.4,.2,34],[4.6,2.55,8.2,.55,.4,.25,34],[4.8,2.5,8,.7,.4,.3,34]],
  act(s,f){s.motor(f.T,1,true)},
  draw(h,f,s){const o=s.pg.o,p=o.F*s.pg.v.vb/60;
   // the formula stays with 13 W, then both number and subtitle change together
   if(f.t<f.at[1]+1.7)h.big(h.fmt(p)+' W','64 N × 0.2 m/s',{on:0,off:1,x:110,y:220,col:h.C.water});
   else h.big(h.fmt(o.P)+' W','motor power needed',{on:1,off:1.7,x:110,y:220,col:h.C.power});
   h.tag('Gearmotor',[2.75,.2,1.18],{on:1,off:.4,dx:230,dy:-60})}},
 {say:['The motor does not fight the weight.','It fights the friction.'],show:'plant',size:5,hold:1.6,
  cam:[[3,2.4,8.8,.4,.35,0,34],[-3.4,3.2,10,0,.2,0,34]],
  act(s,f){s.motor(f.T,0,false)},
  draw(h){h.end('Belt pull is the friction coefficient times the weight on the bed.')}}
]};
