// Film: how a closed control cabinet gets rid of its heat without a fan.
window.FILM={/*world*/mood:'hall',place:{panel:['hall',{big:2.5}],side:'lamps'},
title:'How a sealed box stays cool',
build(k,u){const {PI}=u,s={};
 const HOT='glow:#ff6a2e',WARM='glow:#ffc04a',COOL='glow:#4aa8ff';
 // a wavy line that travels away from its start: heat, not air
 s.wave=(L,x,y,z,axis,dir,len,T,r)=>{
  if(len<.06){L.make([[x,y,z],[x,y+.001,z],[x,y+.002,z]],.0004);return}
  const p=[];for(let i=0;i<=18;i++){const q=i/18*len,o=.07*Math.min(1,q*4)*Math.sin(q*11-T*5);p.push(axis==='x'?[x+dir*q,y+o,z]:[x+o,y+dir*q,z])}
  L.make(p,r||.022)};
 k.set('panel',()=>{s.pg=u.page();s.plant=s.pg.build();
  // two solid steel door leaves on the hinge pins of the model, same material as the body
  s.doors=[-1,1].map(e=>{const g=k.group(e*1.81,0,.94);k.box(1.79,4.78,.06,'grey',-e*.905,0,0,g);
   k.box(.07,.5,.08,'black',-e*1.66,0,.07,g);return g});
  s.src=[[.42,1.72,1],[-.29,1.62,.5],[-1.15,1.62,.4],[-1.2,.2,.5],[-.75,.2,.4],[-.45,.2,.4],[-.15,.2,.4],[.15,.2,.4]].map(a=>({a,L:k.line(HOT)}));
  s.out=[];for(const e of [-1,1])for(let i=0;i<4;i++)s.out.push({x:e*1.84,y:-1.65+i*1.1,ax:'x',d:e,L:k.line(HOT)});
  for(let i=0;i<3;i++)s.out.push({x:-1.1+i*1.1,y:2.43,ax:'y',d:1,L:k.line(HOT)});
  s.pl=k.light(.3,1.5,1.4,'#ff9a50')});
 s.door=a=>{s.doors.forEach((g,i)=>{g.visible=true;g.rotation.y=(i?1:-1)*a})};
 s.inside=(T,amt,sup)=>s.src.forEach((q,i)=>s.wave(q.L,q.a[0],q.a[1],.32,'y',1,q.a[2]*.75*(i?amt:sup),T,i?.018:.026));
 s.outside=(T,amt)=>s.out.forEach(q=>s.wave(q.L,q.x,q.y,.2,q.ax,q.d,(q.ax==='x'?.85:.45)*amt,T,.026));
 // the cabinet cut open and seen from the side: wall on the left, door on the right
 k.set('side',()=>{
  k.box(.5,8.8,2.6,'concrete',-1.52,1.2,-.3);
  s.tall=[k.box(.07,1,2,'steel',-1.21,0,0),k.box(.07,1,2,'steel',1.21,0,0),k.box(2.4,1,.05,'darkSteel',0,0,-1),k.box(.05,.95,1.8,'white',-1.08,0,0)];
  k.box(2.49,.07,2,'steel',0,-2.4,0);s.lid=k.box(2.49,.07,2,'steel',0,0,0);
  for(const y of [1.44,0,-1.44]){k.box(.06,.17,1.8,'steel',-1.03,y,0);for(const e of [-1,1])k.box(.05,.04,1.8,'steel',-.98,y+e*.095,0)}
  for(const y of [.72,-.72,-2.1])k.box(.42,.2,1.8,'grey',-.84,y,0);
  // top rail: supply in front, switching parts behind
  k.box(.7,.72,.6,'steel',-.62,1.44,.55);
  for(let i=0;i<5;i++)k.box(.42,.03,.02,'darkSteel',-.62,1.24+i*.1,.86);
  k.box(.02,.12,.4,'black',-.26,1.66,.55);k.sphere(.03,'glow:#3ddc6b',-.25,1.45,.7);
  for(let i=0;i<5;i++){k.box(.6,.51,.19,i<3?'white':'darkSteel',-.67,1.44,-.75+i*.22);k.box(.1,.12,.08,'black',-.33,1.46,-.75+i*.22)}
  // middle rail: I/O modules
  for(let i=0;i<8;i++){const z=-.78+i*.225;k.box(.66,.6,.2,'grey',-.64,0,z);k.box(.02,.06,.2,'blue',-.3,.25,z);k.box(.07,.28,.14,'black',-.29,-.12,z);k.sphere(.024,'glow:#3ddc6b',-.3,.14,z)}
  // bottom rail: terminals
  for(let i=0;i<14;i++)k.box(.45,.38,.11,i%4===3?'blue':'grey',-.75,-1.44,-.8+i*.125);
  s.air=[HOT,WARM,COOL].map(m=>k.drops(120,.045,m));
  const rnd=i=>{const q=Math.sin(i*127.1+3.7)*43758.5453;return q-Math.floor(q)};
  // a narrow band of air with an empty middle, so the loop can be read
  s.seed=[];for(let i=0;i<120;i++)s.seed.push([(i+rnd(i))/120,.36+.2*rnd(i+200),-.75+1.6*rnd(i+400)]);
  // direction arrows in the empty middle: up beside the parts, down on the door side
  s.up=[-1.2,.5].map(y=>{const g=k.group(.2,y,.9);k.arrow(.045,.85,HOT,0,0,0,'y',g);return g});
  s.down=[1.35,-.35].map(y=>{const g=k.group(.64,y,.9);g.rotation.z=PI;k.arrow(.045,.85,COOL,0,0,0,'y',g);return g});
  s.dw=[];for(let i=0;i<9;i++)s.dw.push(k.line(HOT));
  s.tw=[0,1,2].map(()=>k.line(HOT));
  s.hl=k.light(.3,1,1.6,'#ff8a40')});
 // h: cabinet height in units, warm: 0 to 1, heat: length of the heat waves, up and down: size of the arrows
 s.pose=(T,h,warm,heat,up,down)=>{
  const top=-2.4+h,cx=.42;
  s.tall.forEach((b,i)=>{b.scale.y=i===3?h-.3:h;b.position.y=-2.4+h/2});s.lid.position.y=top;
  [[s.up,up||0],[s.down,down||0]].forEach(a=>a[0].forEach(g=>{g.visible=a[1]>.02;g.scale.setScalar(Math.max(.02,a[1]))}));
  s.seed.forEach((q,i)=>{const a=q[1],yb=-2.22+a,yt=top-.18-a,L=yt-yb,c=PI*a,P=2*L+2*c,d=((T*.085+q[0])%1)*P;let x,y,e,sy=1;
   if(d<L){x=cx-a;y=yb+d;e=.1+.9*Math.min(1,1.7*d/L);sy=1.7}
   else if(d<L+c){const w=(d-L)/a;x=cx-a*Math.cos(w);y=yt+a*Math.sin(w);e=1}
   else if(d<2*L+c){const w=d-L-c;x=cx+a;y=yt-w;e=1-.9*Math.min(1,1.5*w/L);sy=1.7}
   else{const w=(d-2*L-c)/a;x=cx+a*Math.cos(w);y=yb-a*Math.sin(w);e=.1}
   e*=warm;const n=e>.62?0:e>.32?1:2;
   s.air.forEach((D,j)=>{if(j===n)D.put(i,x,y,q[2],1,sy,1);else D.hide(i)})});
  s.dw.forEach((L,i)=>{const y=-1.9+i*.75;s.wave(L,1.26,y,.6,'x',1,y<top-.25?.95*heat:0,T+i*.4,.026)});
  s.tw.forEach((L,i)=>s.wave(L,-.7+i*.7,top+.05,.6,'y',1,.42*heat,T+i*.5,.026));
  s.hl.intensity=5*warm};
 // same formulas as the page: height in metres, rise in kelvin
 s.rise=H=>{const v=s.pg.v;return s.pg.o.Q/(5.5*(1.4*v.W*(H+.25)+1.8*H*.25))};
 return s},
shots:[
 {say:['The parts in this steel box never stop making heat.','Shut the doors, and there is no fan and no vent.','So where does the heat go?'],show:'panel',size:5,fx:[['click',1,1.3]],
  cam:[[.6,.9,14,-2.8,-.5,0,35],[-1.2,1,13.4,-2.6,-.45,0,35],[-3,1.4,11.8,-2.3,-.4,0,35]],
  act(s,f){s.plant(f.T);const c=f.on(1,1.3,.1);s.door(1.95*(1-c));s.inside(f.T,1-c,1-c);s.outside(f.T,0);s.pl.intensity=5*(1-c)},
  draw(h){h.title('A sealed box','No fan and no vents')}},
 {say:['Together, they give off {78 W|seventy eight watts}.','The power supply alone wastes {29 W|twenty nine watts}.'],show:'panel',size:5,
  cam:[[-1.4,.9,12.4,-2,-.35,0,34],[-.9,.9,12,-2,-.35,0,34],[-.3,.9,11.7,-2,-.35,0,34]],
  act(s,f){s.plant(f.T);s.doors.forEach(d=>{d.visible=false});const b=f.on(1,.8,.2);s.inside(f.T,1-.45*b,.8+.5*b);s.outside(f.T,0);s.pl.intensity=4+6*b},
  draw(h,f,s){const g=f.on(0,1.5,.4),o=s.pg.o,v=s.pg.v,sup=24*v.I*(1/.9-1);
   h.big(h.fmt(o.Q*g)+' W','heat made inside',{on:0,x:110,y:220,col:h.C.power});
   h.bars([{label:'24 V supply',value:sup,max:32,text:h.fmt(sup)+' W',col:h.C.danger},{label:'I/O modules',value:3*v.M,max:32,text:h.fmt(3*v.M)+' W',col:h.C.power},{label:'Breakers, contactors',value:15,max:32,text:'15 W',col:h.C.power},{label:'Controller',value:10,max:32,text:'10 W',col:h.C.power}],{on:0,off:.8,x:110,y:420,w:470});
   h.tag('Power supply',[.6,1.6,.1],{on:1,off:.1,dx:270,dy:-80,col:h.C.danger})}},
 {say:['Air warms up at the parts and rises.','Then it cools along the door and sinks.'],show:'side',size:4.5,
  cam:[[2.8,.6,10.4,.15,-.42,0,34],[1.7,.45,10.5,.15,-.42,0,34],[1,.4,10.5,.15,-.42,0,34]],
  act(s,f){s.pose(f.T,4.8,1,0,f.on(0,.6,.2),f.on(1,.6,.1))},
  draw(h,f){h.tag('Warm air rises',[-.05,1.98,.8],{on:0,off:.9,dx:-480,dy:0,col:h.C.power});h.tag('Cooler air sinks',[.95,-1.1,.8],{on:1,off:.6,dx:260,dy:0,col:h.C.water})}},
 {say:['The air stays in, but the heat goes out through the steel.'],show:'side',size:4.5,hold:.5,
  cam:[[3.2,.8,11.4,1,-.28,0,34],[4.3,.8,11.2,1.1,-.28,0,34]],
  act(s,f){s.pose(f.T,4.8,1,f.on(0,1.2,.9),1,1)},
  draw(h,f){h.tag('Steel door',[1.24,2.2,1],{on:0,off:0,dx:260,dy:-40});h.note('Heat to the room',{on:0,off:1.7,x:1210,y:600,align:'left',size:44,col:h.C.power})}},
 {say:['The box warms up until heat leaves as fast as it is made.','Here, the air settles at {39.5 °C|thirty nine point five degrees}.'],show:'side',size:4.5,fx:[['rise',0,0],['click',1,1.3]],hold:.3,
  cam:[[1.8,1,11.5,-1.6,-.28,0,34],[1.2,.9,11.4,-1.6,-.28,0,34],[.9,.9,11.3,-1.6,-.28,0,34]],
  act(s,f){const c=f.clamp(f.t/(f.at[1]+1.3));s.w=1-(1-c)*(1-c);s.pose(f.T,4.8,s.w,s.w,0,0)},
  draw(h,f,s){const o=s.pg.o,w=s.w,ok=w>.995;h.big(h.fmt(s.pg.v.Ta+o.dT*w,1)+' °C','air inside, room at 28 °C',{x:110,y:220,col:ok?h.C.good:h.C.power});
   h.bars([{label:'Heat made',value:o.Q,max:90,text:h.fmt(o.Q)+' W',col:h.C.power},{label:'Heat leaving',value:o.Q*w,max:90,text:h.fmt(o.Q*w)+' W',col:ok?h.C.good:h.C.water}],{on:0,x:110,y:560,w:470})}},
 {say:['In a {45 °C|forty five degree} room, the air passes the {55 °C|fifty five degree} limit.','A taller box has more steel, so it stays under.'],show:'side',size:7,fx:[['rise',1,.3]],hold:.9,
  // the scale stays the same through the shot, so the gain in height is easy to see
  cam:[[1.2,1.6,18,-2.4,1,0,34],[1.7,1.6,18,-2.4,1,0,34],[2.2,1.6,17.9,-2.4,1,0,34]],
  act(s,f){const v=s.pg.v;s.Ta=45;s.H=f.mix(v.H,1.2,f.on(1,1.8,.2));const r=s.rise(s.H);s.Ti=s.Ta+r;s.pose(f.T,6*s.H,1,r/s.pg.o.dT,0,0)},
  draw(h,f,s){const bad=s.Ti>55,col=bad?h.C.danger:h.C.good;
   h.big(h.fmt(s.Ti,1)+' °C','air inside',{x:110,y:220,col});
   h.bars([{label:'Room',value:s.Ta,max:62,text:h.fmt(s.Ta)+' °C',col:h.C.water},{label:'Air inside',value:s.Ti,max:62,text:h.fmt(s.Ti,1)+' °C',col},{label:'Limit',value:55,max:62,text:'55 °C',col:h.C.dim}],{on:0,x:110,y:450,w:470});
   h.tag(h.fmt(s.H,1)+' m tall',[1.24,-2.5+6*s.H,1],{on:1,off:.1,dx:210,dy:-20,col:h.C.good})}},
 {say:['With enough steel, a closed box can cool itself.'],show:'panel',size:5,hold:1.6,
  cam:[[-1,1.2,12.6,0,-.25,0,35],[-4,2,12,0,-.25,0,35]],
  act(s,f){s.plant(f.T);const c=f.on(0,1.2,0);s.door(1.95*(1-c));s.inside(f.T,1-c,1-c);s.outside(f.T,f.on(0,1,1));s.pl.intensity=4*(1-c)},
  draw(h){h.end('The air stays in. The heat leaves through the steel.')}}
]};
