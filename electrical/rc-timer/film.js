// Film: how a resistor and a capacitor make a time delay.
window.FILM={/*world*/mood:'night',place:'lamps',
title:'A delay without a clock',
build(k,u){const {PI,clamp}=u,s={tau:2.2,td:-2.2*Math.log(.3)};
 // the page's own model. Five model seconds are four time constants, so one model second is 1.76 real seconds
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();s.led=k.light(2.89,1,.95,'#ff4a30')});
 s.run=sec=>{s.plant(sec<0?9.99:Math.min(4.95,sec/1.76));s.led.intensity=sec>=s.td?5:0};
 // the circuit opened up: supply, resistor, two plates
 k.set('cell',()=>{
  k.box(1.1,1.7,1,'grey',-3.1,0,0);k.box(.96,1.5,.04,'black',-3.1,0,.51);
  k.cyl(.16,.16,'red',-3.1,.93,0,'y');k.cyl(.16,.16,'rubber',-3.1,-.93,0,'y');
  k.box(.34,.08,.03,'white',-3.1,.45,.545);k.box(.08,.34,.03,'white',-3.1,.45,.545);k.box(.34,.08,.03,'white',-3.1,-.45,.545);
  s.top=[[-3.1,1],[-3.1,1.7],[2.3,1.7],[2.3,.65]];
  s.bot=[[2.3,-.65],[2.3,-1.7],[-3.1,-1.7],[-3.1,-1]];
  for(const p of [s.top,s.bot])for(let i=0;i<3;i++)k.tube([[p[i][0],p[i][1],0],[p[i+1][0],p[i+1][1],0]],.04,'copper');
  for(const p of [s.top,s.bot])for(const i of [1,2])k.sphere(.04,'copper',p[i][0],p[i][1],0);
  // resistor with a clear body, so the charge can be seen inside
  k.pipe(.34,.31,1.7,'glass',-.8,1.7,0,'x');
  for(const x of [-1.75,.15])k.cyl(.4,.26,'wood',x,1.7,0,'x');
  [[-1.35,'red'],[-1,'red'],[-.65,'orange'],[-.15,'gold']].forEach(b=>k.ring(.35,.035,b[1],b[0],1.7,0,'x'));
  for(let i=0;i<34;i++){const a=i*2.4;k.sphere(.05,'darkSteel',-1.55+i*.045,1.7+.21*Math.cos(a),.21*Math.sin(a))}
  // capacitor plates
  k.box(2.5,.1,1,'steel',2.3,.6,0);k.box(2.5,.1,1,'steel',2.3,-.6,0);
  s.flowA=k.dots(13,.09,'glow:#ff9a2e');s.flowB=k.dots(13,.09,'glow:#ff9a2e');
  s.plus=k.dots(20,.09,'glow:#ff9a2e');s.minus=k.dots(20,.09,'glow:#4aa3ff');
  for(let i=0;i<20;i++){const n=(i*7)%20,row=n%2,x=1.23+Math.floor(n/2)*.225+row*.11,z=row?-.15:.38;
   s.plus[i].position.set(x,.47,z);s.minus[i].position.set(x,-.47,z)}
  // field between the plates, from plus to minus
  s.field=[-.9,-.45,0,.45,.9].map(x=>{const g=k.group(2.3+x,0,.1);k.box(.035,.4,.035,'glow:#9be7c4',0,.08,0,g);k.cone(.004,.09,.2,'glow:#9be7c4',0,-.2,0,'y',g);return g});
 });
 s.along=(p,d)=>{for(let i=0;i<3;i++){const L=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);if(d<=L||i===2){const q=Math.min(1,d/L);return [p[i][0]+(p[i+1][0]-p[i][0])*q,p[i][1]+(p[i+1][1]-p[i][1])*q]}d-=L}};
 // q is the stored share of the full charge, move is how many bead steps the flow has made
 s.cell=(q,move)=>{const n=q*20;
  for(let i=0;i<13;i++){const d=((i+move)%13)*.55,a=s.along(s.top,d),b=s.along(s.bot,d);s.flowA[i].position.set(a[0],a[1],0);s.flowB[i].position.set(b[0],b[1],0)}
  for(let i=0;i<20;i++){const v=i<Math.floor(n);s.plus[i].visible=v;s.minus[i].visible=v}
  s.field.forEach(g=>{g.visible=q>.04;const c=Math.max(.05,q);g.scale.set(c,c,c)})};
 // two voltage levels side by side, the full height is the 9 V supply
 k.set('race',()=>{
  s.cols=[-1,1].map(e=>{const x=e*1.7,c={e};
   k.box(1.7,.28,1.5,'darkSteel',x,-1.95,0);k.pipe(.5,.46,3.6,'glass',x,0,0,'y');
   c.fill=k.group(x,-1.8,0);k.cyl(.43,1,'blue',0,.5,0,'y',c.fill);
   k.ring(.54,.04,'glow:#ff9a2e',x,.72,0,'y');
   k.cyl(.54,.12,'darkSteel',x,1.86,0,'y');k.cyl(.27,.08,'steel',x,1.96,0,'y');
   c.off=[k.cyl(.21,.24,'red',x,2.1,0,'y'),k.sphere(.21,'red',x,2.22,0)];
   c.on=[k.cyl(.215,.24,'glow:#ff4a30',x,2.1,0,'y'),k.sphere(.215,'glow:#ff4a30',x,2.22,0)];
   c.lamp=k.light(x,2.5,.8,'#ff4a30');
   k.tube([[e*3.9,-1.5,0],[e*2.2,-1.5,0]],.04,'copper');k.cyl(.13,.12,'brass',e*2.24,-1.5,0,'x');
   c.dots=k.dots(5,.085,'glow:#ff9a2e');return c});
  k.box(4.5,.03,.03,'glow:#ff9a2e',0,.72,-.62)});
 s.race=(qs,lit)=>s.cols.forEach((c,j)=>{const q=qs[j];
  c.fill.scale.y=Math.max(.002,3.6*q);
  c.on.forEach(m=>{m.visible=lit[j]});c.off.forEach(m=>{m.visible=!lit[j]});c.lamp.intensity=lit[j]?5:0;
  c.dots.forEach((b,i)=>{const d=((i+q*12)%5)*.32;b.position.set(c.e*(3.85-d),-1.5,0)})});
 s.level=(sec,tau)=>1-Math.exp(-Math.max(0,sec)/tau);
 s.c01=x=>clamp(x,0,1);return s},
shots:[
 {say:['Flip this switch, and the light waits almost three seconds before it comes on.','There is no clock in here, so what is counting?'],show:'plant',size:5,fx:[['click',0,.5]],
  cam:[[-1.5,4,10.5,-1,.4,0,35],[-.2,3.3,8.4,.2,.4,.1,35],[.8,2.9,6.8,.9,.4,.2,35]],
  act(s,f){s.run(f.t-f.at[0]-.5)},
  draw(h){h.title('A delay without a clock','How two simple parts make a light wait')}},
 {say:['This blue can is a capacitor.','It stores charge, and the resistor lets it in slowly.'],show:'plant',size:3,hold:.6,
  cam:[[2.4,2,4.7,.45,.6,.4,34],[1.4,1.9,4.5,.25,.58,.45,34],[.5,1.8,4.3,.1,.55,.5,34]],
  act(s,f){s.run(Math.min(2.5,f.t*.38))},
  draw(h){h.tag('Capacitor 100 µF',[.95,.85,.7],{on:0,off:.6,dx:230,dy:-130});h.tag('Resistor 22 kΩ',[.06,.54,.96],{on:1,off:.1,dx:-230,dy:-160,col:h.C.power})}},
 {say:['At first it is empty, so the flow is strongest.','As charge builds up, it pushes back, and the flow gets weaker.'],show:'cell',size:4.5,hold:.4,
  cam:[[-2.8,1.7,12,-1.3,0,0,34],[-1.4,1.2,11.7,-1.3,0,0,34],[-.3,1,11.5,-1.3,0,0,34]],
  // the first instant is held for the whole first sentence, then the charging runs
  act(s,f){const rate=2.6/Math.max(1,f.d-f.at[1]);
   s.first=f.t<f.at[1];s.x=rate*Math.max(0,f.t-f.at[1]);
   const q=1-Math.exp(-s.x);s.cell(q,12*(rate*Math.min(f.t,f.at[1])+q))},
  draw(h,f,s){const e=Math.exp(-s.x);
   h.big(h.fmt(9/22*1000*e)+' µA',s.first?'current at the first instant':'current',{x:110,y:220,size:90,col:h.C.power});
   h.big(h.fmt(9*(1-e),1)+' V','capacitor voltage',{x:110,y:430,size:90,col:h.C.water});
   h.tag('Resistor',[-.8,2.05,0],{on:0,off:.5,dx:60,dy:-120});
   h.tag('Stored charge',[3.2,.65,.4],{on:1,off:.4,dx:20,dy:-250,col:h.C.power})}},
 {say:['A chip watches the voltage.','At {6.3 V|six point three volts}, it turns on the light.'],show:'plant',size:3.5,fx:[['rise',1,1.3]],hold:.3,
  cam:[[1.4,2.2,5.7,2.2,.65,.15,34],[2.1,2,5.4,2.2,.65,.15,34]],
  act(s,f){s.sec=Math.max(0,s.td+(f.t-f.at[1]-1.3)*.5);s.run(s.sec)},
  draw(h,f,s){const lit=s.sec>=s.td;
   h.big(h.fmt(9*s.level(s.sec,s.tau),1)+' V',lit?'trigger passed':'capacitor voltage',{x:1370,y:200,size:100,col:lit?h.C.good:h.C.water});
   h.tag('Capacitor',[.72,1,.62],{on:0,off:.1,dx:-190,dy:-120,col:h.C.water});
   h.tag('Comparator chip',[2.23,.48,0],{on:0,off:.3,dx:40,dy:-300});
   h.tag('Light',[2.98,.6,.62],{on:1,off:1.3,dx:230,dy:70,col:h.C.danger})}},
 {say:['If the flow stayed strong, the light would come on in {1.54 s|about one and a half seconds}.','But it fades, so the wait is {2.65 s|two point six five seconds}.'],show:'race',size:4.5,hold:.4,
  cam:[[-2.4,1.5,11.9,-1,.15,0,34],[-.8,1.2,11.6,-1,.15,0,34],[.3,1.1,11.5,-1,.15,0,34]],
  act(s,f){const a=f.at[1]-.2,b=f.at[1]+Math.max(1.5,(f.d-f.at[1])*.62);
   s.sec=1.54*s.c01((f.t-.5)/Math.max(.5,a-.5))+1.11*s.c01((f.t-a)/(b-a));
   s.litA=s.sec>=1.5399;s.litB=s.sec>=s.td;
   s.race([Math.min(1,s.sec/s.tau),s.level(s.sec,s.tau)],[s.litA,s.litB])},
  draw(h,f,s){h.big(h.fmt(s.sec,2)+' s','since the switch',{x:110,y:220,size:100});
   h.tag(s.litA?'If steady: 1.54 s':'If steady',[-2.2,.1,0],{on:0,off:.3,dx:-130,dy:0,col:h.C.dim});
   h.tag(s.litB?'Real: 2.65 s':'Real',[2.2,-.3,0],{on:0,off:.5,dx:130,dy:0,col:h.C.good});
   h.tag('Trigger 6.3 V',[2.26,.72,0],{on:0,off:.9,dx:120,dy:-130,col:h.C.power})}},
 {say:['Double the resistor, and the flow is half as strong.','The wait doubles too.'],show:'race',size:4.5,hold:.7,
  cam:[[.3,1.1,11.5,-1,.15,0,34],[-1.6,1.4,11.8,-1,.15,0,34]],
  act(s,f){s.sec=5.3*s.c01((f.t-.3)/Math.max(1,f.at[1]+1-.3));
   s.litA=s.sec>=s.td;s.litB=s.sec>=2*s.td;
   s.race([s.level(s.sec,s.tau),s.level(s.sec,2*s.tau)],[s.litA,s.litB])},
  draw(h,f,s){h.big(h.fmt(s.sec,2)+' s','since the switch',{x:110,y:220,size:100});
   h.tag(s.litA?'22 kΩ: 2.65 s':'22 kΩ',[-2.2,.1,0],{on:0,off:.1,dx:-130,dy:0,col:h.C.good});
   h.tag(s.litB?'44 kΩ: 5.30 s':'44 kΩ',[2.2,-.3,0],{on:0,off:.2,dx:130,dy:0,col:h.C.power})}},
 {say:['The resistor and capacitor set the wait.'],show:'plant',size:5,hold:1.6,
  cam:[[1.4,2.4,6.2,1,.45,.2,34],[-1.2,3.8,10.4,-.3,.3,0,34]],
  act(s,f){s.run(s.td+.05+f.t*.3)},
  // an extra dark layer behind the end text, so the small line stays easy to read
  draw(h,f){const c=h.ctx;c.save();c.globalAlpha=.62*f.smooth(f.t/.25);c.fillStyle='#070b10';c.fillRect(0,0,h.W,h.H);c.restore();
   h.end('A larger resistor or capacitor makes a longer delay.')}}
]};
