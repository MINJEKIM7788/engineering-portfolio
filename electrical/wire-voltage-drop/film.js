// Film: where the missing volts go in a long pair of copper wires. Drawn by studio/film.js.
window.FILM={/*world*/mood:'hall',place:'lamps',
title:'Where the volts go',
build(k,u){const {PI,mix}=u,s={};
 const hash=(a,b)=>{const q=Math.sin(a*127.1+b*311.7+1.3)*43758.5;return q-Math.floor(q)};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // the five wire sizes are five groups with two tubes each, placed at the origin
  s.sets=[];g.traverse(q=>{if(q!==g&&!q.isMesh&&q.children.length===2&&q.position.x===0&&q.position.y===0&&q.position.z===0&&Math.abs(q.rotation.y)<.01)s.sets.push(q)});
  s.warm=k.drops(42,.026,'glow:#ff4a2a');
  s.l1=k.light(-.2,.5,1.3,'#ff4a20');s.l2=k.light(.5,-.5,1.3,'#ff4a20')});
 s.page=(T,awg,heat)=>{s.plant(T*1.5);
  if(s.sets.length===5)s.sets.forEach((q,i)=>{q.visible=[6,8,10,12,14][i]===awg});
  for(let i=0;i<42;i++){if(heat<.02){s.warm.hide(i);continue}
   const q=(T*.45+hash(i,3))%1,c=heat*(1-q);
   s.warm.put(i,-1.3+2.2*hash(i,1)+.04*Math.sin(T*4+i),[.98,.1,-.8][i%3]+.34*q,.32+.25*q,c,c,c)}
  s.l1.intensity=heat*5;s.l2.intensity=heat*5};
 // a wire with a clear window, so the copper atoms and the moving charge can be seen
 k.set('cut',()=>{
  const wire=(R,spots,n,speed)=>{const g=k.group(0,0,0),w={R,g,n,speed,pos:[]};
   k.cyl(R,4.4,'glass',0,0,0,'x',g);
   for(const d of [-1,1]){k.cyl(R*.99,1.6,'copper',d*3,0,0,'x',g);k.pipe(R+.24,R,1,'black',d*2.7,0,0,'x',g)}
   for(let i=0;i<9;i++)for(const p of spots)w.pos.push([-2+.5*i,p[0],p[1]]);
   w.atoms=k.drops(w.pos.length,.13,'copper',g);w.hot=k.drops(w.pos.length,.138,'glow:#ff3f1c',g);
   w.charge=k.drops(n,.075,'glow:#ffe27a',g);return w};
  const ringOf=(n,r,a0)=>Array.from({length:n},(_,i)=>[r*Math.sin(a0+i*2*PI/n),r*Math.cos(a0+i*2*PI/n)]);
  s.thin=wire(1,[[0,0]].concat(ringOf(6,.62,PI/6)),22,.6);
  // the real thickness ratio is 1.26, drawn here as 1.5; more charge moving slower gives the same current
  s.thick=wire(1.5,[[0,0]].concat(ringOf(6,.62,PI/6),ringOf(12,1.24,PI/12)),35,.6/1.59);
  s.rise=k.drops(26,.06,'glow:#ff4a2a');s.cl=k.light(0,1.2,2.6,'#ff6a30')});
 // few: the share of the atoms that can glow
 s.flow=(w,T,heat,few)=>{
  w.pos.forEach((p,i)=>{const a=.015+.03*heat,x=p[0]+a*Math.sin(T*17+i*2.1),y=p[1]+a*Math.sin(T*19+i*1.3),z=p[2]+a*Math.sin(T*15+i*3.7);
   w.atoms.put(i,x,y,z,1,1,1);
   const c=hash(i,11)<=few?Math.pow(Math.max(0,Math.sin(T*3+hash(i,7)*2*PI)),4)*heat:0;
   if(c>.25){const b=.95+.2*c;w.hot.put(i,x,y,z,b,b,b)}else w.hot.hide(i)});
  const side=(i,j)=>{const r=.82*w.R*Math.sqrt(hash(i,j)),a=2*PI*hash(i,j+40);return [r*Math.cos(a),r*Math.sin(a)]};
  for(let i=0;i<w.n;i++){const d=(T*w.speed+4.8*(i+.6*hash(i,90))/w.n)%4.8,j=Math.floor(d/.5),q=d/.5-j,a=side(i,j),b=side(i,j+1);
   w.charge.put(i,-2.4+d,mix(a[0],b[0],q),mix(a[1],b[1],q),1,1,1)}};
 // the same circuit pulled straight, with the voltage drawn above it
 k.set('run',()=>{
  k.box(9.2,.16,1.8,'concrete',0,-2.4,0);
  k.box(1.1,2.3,.8,'grey',-3.75,-1.17,0);k.box(.9,2.05,.04,'steel',-3.75,-1.17,.41);
  for(let i=0;i<4;i++)for(const d of [-1,1]){k.box(.3,.24,.12,'black',-3.75+d*.19,-.6-i*.36,.47);k.box(.1,.08,.08,'white',-3.75+d*.17,-.6-i*.36,.56)}
  k.box(1.1,2.3,.5,'darkSteel',3.75,-1.17,-.15);
  for(const y of [-2.27,-.07])k.box(1.1,.1,.8,'steel',3.75,y,0);
  for(const d of [-1,1])k.box(.08,2.3,.8,'steel',3.75+d*.52,-1.17,0);
  for(let i=0;i<4;i++)k.coil(.12,.84,14,.024,'glow:#ff6a2a',3.75,-1.86+i*.46,.24,'x');
  k.cyl(.07,6.5,'black',0,-.8,.1,'x');k.cyl(.07,6.5,'white',0,-1.6,.1,'x');
  for(const x of [-2,0,2]){k.box(.12,1.6,.1,'grey',x,-1.52,-.12);for(const y of [-.8,-1.6])k.cyl(.11,.16,'rubber',x,y,.1,'x')}
  k.box(6.5,2.05,.08,'darkSteel',0,1.05,-.25);
  for(const x of [-2.9,2.9])k.box(.1,2.4,.08,'steel',x,-1.12,-.3);
  k.cyl(.025,6.1,'glow:#3fbf74',0,1.75,-.1,'x');
  s.bars=[];for(let i=1;i<=28;i++)s.bars.push(k.box(.13,1,.06,'glow:#ff9a2e',-3+6*i/28,1.25,-.15));
  s.level=k.line('glow:#4ab0ff');
  s.out=k.dots(16,.095,'glow:#ffb03a');s.back=k.dots(16,.095,'glow:#ffb03a');
  const m=s.meter=k.group(0,0,0);
  k.box(.58,.42,.2,'yellow',0,-1.2,.42,m);k.box(.42,.22,.03,'black',0,-1.17,.53,m);
  k.tube([[0,-1,.42],[0,-.88,.34],[0,-.8,.19]],.025,'red',m);k.tube([[0,-1.4,.42],[0,-1.52,.34],[0,-1.6,.19]],.025,'black',m)});
 s.walk=(p,T)=>{const x=-3+6*p;s.meter.position.x=x;
  s.bars.forEach((b,i)=>{const n=(i+1)/28,on=n<=p+.0001,h=1.4*n;b.visible=on;b.scale.y=h;b.position.y=1.75-h/2});
  const e=Math.max(.004,p);s.level.make([[-3,1.75,-.06],[-3+6*e,1.75-1.4*e,-.06]],.045);
  s.out.forEach((d,i)=>d.position.set(-3.2+6.4*((T*.12+i/16)%1),-.8,.15));
  s.back.forEach((d,i)=>d.position.set(3.2-6.4*((T*.12+i/16)%1),-1.6,.15))};
 return s},
shots:[
 {say:['This heater never gets the full {120 volts|one hundred twenty volts}.','So where does the rest go?'],show:'plant',size:5,hold:1.1,
  cam:[[-3.4,2.6,13.2,-1.3,.8,0,35],[-1.6,2.3,13.2,-1.2,.8,0,35],[.6,2,12.9,-1.1,.8,0,35]],
  act(s,f){s.page(f.T,12,0)},
  draw(h,f){h.title('The missing volts','What a long wire takes away');
   h.tag('120 V sent',[-2.6,1.7,.36],{on:1,off:.9,dx:-300,dy:35,col:h.C.good});h.tag('115.4 V arrives',[2.6,1.02,.45],{on:1,off:1.2,dx:60,dy:-130,col:h.C.power})}},
 {say:['Inside the wire, moving charge keeps bumping into the copper.','With each bump, a little voltage is lost as heat.'],show:'cut',size:4.5,fx:[['rise',1,0]],
  cam:[[-3,1.6,9.6,0,.25,0,34],[0,1.1,9.3,0,.3,0,34],[2.2,1.3,9.4,0,.3,0,34]],
  act(s,f){const heat=f.on(1,1.4,.1);s.thin.g.visible=true;s.thin.g.position.set(0,0,0);s.thin.g.scale.set(1,1,1);s.thick.g.visible=false;
   s.flow(s.thin,f.T,.2+.8*heat,1);
   for(let i=0;i<26;i++){if(heat<.02){s.rise.hide(i);continue}
    const q=(f.T*.4+i*.618)%1,c=heat*(1-q);s.rise.put(i,-1.9+3.8*((i*.381)%1)+.07*Math.sin(f.T*4+i),1.08+1.2*q,.3*Math.sin(i*2.4),c,c,c)}
   s.cl.intensity=8*heat},
  draw(h,f){h.tag('Copper atoms',[.5,.62,0],{on:0,off:1.6,dx:170,dy:-230});h.tag('Heat',[-.9,1.5,0],{on:1,off:.5,dx:-170,dy:-120,col:h.C.danger})}},
 {say:['The current goes out on black and comes back on white.','So {28 meters|twenty eight meters} away means {56 meters|fifty six meters} of wire.'],show:'plant',size:5,
  cam:[[-1.4,1.4,12.7,-1.65,-.15,0,35],[-.6,1.2,12.5,-1.65,-.15,0,35]],
  act(s,f){s.page(f.T,12,0)},
  draw(h,f){h.tag('Out',[0,1.03,.25],{on:0,off:.5,dx:60,dy:-180,col:h.C.power});h.tag('Back',[.3,-1.03,.25],{on:0,off:1.9,dx:60,dy:180,col:h.C.water});
   h.big('56 m','of wire, out and back',{on:1,off:1.2,x:110,y:220})}},
 {say:['Slide a voltage tester toward the heater, and the reading falls all the way.','At the end, {4.6 volts|four point six volts} are gone.'],show:'run',size:5,fx:[['click',1,.3]],hold:.3,
  cam:[[-3,1.5,12.8,-1.6,0,0,34],[-1.2,1.1,12.8,-1.5,0,0,34],[.2,1.2,12.7,-1.4,0,0,34]],
  act(s,f){s.p=f.clamp((f.t-.8)/Math.max(.5,f.at[1]+.3-.8));s.walk(s.p,f.T)},
  draw(h,f,s){h.big(h.fmt(120-4.6203*s.p,1)+' V','between the wires',{x:110,y:220,size:96,col:h.C.water});
   h.note('Drop drawn larger',{on:0,off:1,x:110,y:420,align:'left',size:28,col:h.C.dim});
   h.tag('120 V',[-2.4,1.75,-.1],{on:0,off:.5,dx:-30,dy:-150,col:h.C.good});
   h.tag('4.6 V lost',[2.95,1.1,-.1],{on:1,off:.4,dx:-20,dy:-230,col:h.C.power})}},
 {say:['That is {60 watts|sixty watts} of heat in the wires.','And {3.9%|three point nine percent} is over the {3%|three percent} limit.'],show:'plant',size:5,
  cam:[[.1,1.5,12.7,-1.75,-.1,0,35],[-.8,1.2,12.4,-1.75,-.1,0,35]],
  act(s,f){s.page(f.T,12,f.on(0,1.3,.2))},
  draw(h,f){h.big(h.fmt(60*f.on(0,1.2,.2))+' W','heat in the wires',{on:0,off:.2,x:110,y:220,col:h.C.danger});
   h.bars([{label:'Voltage lost',value:3.85,max:4.5,text:'3.9%',col:h.C.danger},{label:'Limit',value:3,max:4.5,text:'3%',col:h.C.good}],{on:1,x:110,y:560,w:440})}},
 {say:['Now go one size thicker.','The current has more room, so only {2.4%|two point four percent} is lost.'],show:'cut',size:4.5,fx:[['rise',0,.4]],hold:.5,
  cam:[[-2.6,1.2,11,-1.2,-.45,0,34],[-1.2,.8,11.2,-1.2,-.45,0,34],[0,.9,11.1,-1.2,-.45,0,34]],
  act(s,f){const g=f.mix(1/1.5,1,f.on(0,1.2,.3));
   s.thin.g.visible=true;s.thick.g.visible=true;s.thin.g.position.set(0,1.2,0);s.thin.g.scale.set(.7,.7,.7);
   s.thick.g.position.set(0,-1.2,0);s.thick.g.scale.set(.7,.7*g,.7*g);
   s.flow(s.thin,f.T,1,1);s.flow(s.thick,f.T,.4,.22);
   for(let i=0;i<26;i++)s.rise.hide(i)},
  draw(h,f){h.tag('12 AWG',[1.9,1.4,.84],{on:0,off:.1,dx:190,dy:-30});h.tag('10 AWG',[1.9,-1.4,1.2],{on:0,off:1.4,dx:190,dy:-30,col:h.C.good});
   h.note('Size difference drawn larger',{on:0,off:1.4,x:110,y:720,align:'left',size:28,col:h.C.dim});
   h.bars([{label:'Thin wire loses',value:3.85,max:4.5,text:'3.9%',col:h.C.danger},{label:'Thicker wire loses',value:2.42,max:4.5,text:'2.4%',col:h.C.good},{label:'Limit',value:3,max:4.5,text:'3%',col:h.C.dim}],{on:1,off:.6,x:110,y:200,w:480})}},
 {say:['On a long run, use thicker wire.'],show:'plant',size:5,hold:1.6,
  cam:[[1.2,1.6,11.4,0,.3,0,35],[-1.6,2.6,14,0,1,0,35]],
  act(s,f){s.page(f.T,10,0)},
  draw(h,f){
   // darken the model well below the text, so the heater bars do not compete with it
   const c=h.ctx;c.save();c.globalAlpha=.8*f.smooth((f.t-.7)/.7);c.fillStyle='#05080d';c.fillRect(0,0,1920,1080);c.restore();
   // two passes make the small, faint line of the end card brighter
   h.end('Thicker copper loses less voltage on the way.');h.end('Thicker copper loses less voltage on the way.')}}
]};
