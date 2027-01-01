window.FILM={title:'Seconds stored in steel',music:'deep',mood:'studio',
build(k,u){const {PI}=u,TAU=2*PI,s={};
 // results of the page, and the same inertia with four poles
 s.H2=3.4741;s.W2=1579.14;s.H4=s.H2/4;s.W4=s.W2/4;s.w0=4;
 // energy left after x seconds, and the angle turned, for a constant load
 s.left=(x,H)=>1-u.clamp(x/H);
 s.turned=(t,t0,H,w)=>w*Math.min(t,t0)+w*H*(2/3)*(1-Math.pow(s.left(Math.max(0,t-t0),H),1.5));
 const loop=(x,R,rad,o)=>{const p=[];for(let i=0;i<=40;i++){const a=i*TAU/40;p.push([x,R*Math.cos(a),R*Math.sin(a)])}return k.pulse(p,rad,'#ff9a3a',o)};
 // ---------- 1. the page's machine ----------
 k.set('machine',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.steam=[-2.95,-2.65].map(x=>k.pulse([[x,1,-1.16],[x,1.25,-1.16],[x,1.49,-.93],[x,1.49,-.4],[x,1.25,-.17],[x,1,-.17]],.024,'#bfe6ff',{n:3,gain:7,base:.05}));
  s.halo=[[-2.64,.65],[-1.5,.82],[-.9,.82],[.95,.5],[1.55,.5],[2.15,.5]].map(q=>loop(q[0],q[1],.012,{n:2,gain:6,base:.3}))});
 // the whole shaft: two turbine rotors and the generator rotor, with bearings, seen without casing and stator
 // endView adds a slice of the generator rotor that faces the camera and turns with the shaft
 const mk=(p,poles,endView)=>{const R=1.05,gc=2.2,r=k.group(0,0,0,p),pitch=TAU/poles,RED='paint:#d8402c:.35',BLUE='paint:#2468d8:.35';
  k.cyl(.26,10.8,'steel',-.3,0,0,'x',r);
  // one bladed wheel
  const wheel=(x,r0,r1,n)=>{const g=k.group(x,0,0,r),q=[];g.rotation.y=PI/2;
   for(let i=0;i<n;i++){const a=i*TAU/n,w=TAU/n*.46;q.push([r0*Math.cos(a),r0*Math.sin(a)],[r1*Math.cos(a),r1*Math.sin(a)],[r1*Math.cos(a+w),r1*Math.sin(a+w)],[r0*Math.cos(a+w),r0*Math.sin(a+w)])}
   k.plate(q,.09,'metal:#c6ced5:.24',0,0,0,g);k.cyl(r0+.03,.12,'metal:#7f8b96:.34',x,0,0,'x',r)};
  // small turbine rotor, steam enters at the left
  k.cyl(.4,1.4,'metal:#76828e:.34',-4.35,0,0,'x',r);
  for(let i=0;i<6;i++)wheel(-4.85+.2*i,.44+.02*i,.62+.055*i,36);
  // large turbine rotor, steam enters in the middle
  k.cyl(.48,1.8,'metal:#76828e:.34',-2,0,0,'x',r);
  for(const e of [-1,1])for(let i=0;i<4;i++)wheel(-2+e*(.14+.21*i),.52+.04*i,.78+.15*i,40);
  // coupling
  for(const e of [-1,1])k.cyl(.48,.09,'metal:#98a3ad:.3',-.28+e*.05,0,0,'x',r);
  for(let i=0;i<10;i++){const a=i*TAU/10;k.cyl(.04,.26,'darkSteel',-.28,.37*Math.cos(a),.37*Math.sin(a),'x',r)}
  // generator rotor body with copper slots between the poles
  const b=k.group(gc,0,0,r),slot=poles===2?.3:.35;
  k.cyl(R,3.2,'metal:#8a96a1:.32',0,0,0,'x',b);
  for(let i=0;i<40;i++){const a=i*TAU/40,m=a%pitch,d=Math.min(m,pitch-m);if(d>slot*pitch){const g=k.group(0,0,0,b);g.rotation.x=a;k.box(3.16,.03,.12,'black',0,R,0,g);k.box(3.16,.04,.075,'copper',0,R+.012,0,g)}}
  // pole faces: two wide ones, or four narrower ones in turn red, blue, red, blue
  const n=poles===2?7:4,sector=(q,rad)=>{const o=[[0,0]];for(let i=0;i<=24;i++){const a=PI/2+(q-.5+i/24)*pitch;o.push([rad*Math.cos(a),rad*Math.sin(a)])}return o};
  for(let q=0;q<poles;q++){const m=q%2?BLUE:RED;
   for(let j=-n;j<=n;j++){const g=k.group(0,0,0,b);g.rotation.x=q*pitch+j*.115;k.box(3.18,.04,.126,m,0,R+.004,0,g)}
   // the end rings carry the same colours, as halves or quarters
   for(const e of [-1,1]){const g=k.group(e*1.86,0,0,b);g.rotation.y=PI/2;k.plate(sector(q,1.12),.5,m,0,0,0,g)}}
  for(const e of [-1,1])k.cyl(.55,.08,'darkSteel',e*2.15,0,0,'x',b);
  // one white line to follow the speed
  k.box(3.2,.03,.05,'neon:#ffffff:2',0,R+.025,0,b);
  // bearings and base stand still
  for(const x of [-5.35,-3.3,-.75,4.78]){k.pipe(.46,.28,.32,'paint:#1b5c98:.4',x,0,0,'x',p);k.round(.4,1.26,.9,.06,'paint:#2c3a47:.5',x,-1.06,0,p)}
  k.round(11,.16,1.9,.04,'concrete',-.3,-1.74,0,p);
  // the rotor seen from its right end: two halves or four quarters
  let ev=null;
  if(endView){const X=6.4;ev=k.group(X,0,0,p);
   for(let q=0;q<poles;q++)k.plate(sector(q,1.1),.3,q%2?BLUE:RED,0,0,0,ev);
   k.pipe(1.17,1.09,.7,'metal:#98a3ad:.3',0,0,0,'z',ev);
   k.cyl(.42,.76,'metal:#76828e:.34',0,0,0,'z',ev);k.cyl(.24,.9,'steel',0,0,0,'z',ev);
   for(let i=0;i<40;i++){const a=i*TAU/40,m=a%pitch,d=Math.min(m,pitch-m);if(d>slot*pitch)k.cyl(.05,.74,'copper',.97*Math.cos(PI/2+a),.97*Math.sin(PI/2+a),0,'z',ev)}
   k.box(.05,.3,.05,'neon:#ffffff:2',0,.9,.4,ev);
   k.round(.34,1.8,.2,.04,'paint:#2c3a47:.5',X,-.8,-.58,p);k.round(1.9,.16,1.9,.04,'concrete',X+.2,-1.74,0,p)}
  const rings=[[-4.3,1.02],[-2,1.4],[1.2,1.26],[2.2,1.26],[3.2,1.26]].map(q=>loop(q[0],q[1],.018,{n:2,gain:7,base:.3,in:p}));
  return {r,pose(a,e){r.rotation.x=a;if(ev)ev.rotation.z=a;for(const w of rings)w.run(a/TAU*2,e)}}};
 // ---------- 2. the whole shaft alone ----------
 k.set('shaft',()=>{s.one=mk(k.group(0,1.82,0),2,false)});
 // ---------- 3. the shaft feeds a load alone ----------
 k.set('drain',()=>{const X=-3.5,Z=.62,g=k.group(X,0,0);g.scale.set(Z,Z,Z);
  s.gen=k.generator({x:1.55,poles:2,p:g});
  s.tb=[k.turbine({x:-5.1,len:2.35,r1:1.2,p:g}),k.turbine({x:-2.3,len:2.35,r1:1.2,p:g})];
  k.box(12.2,.34,3.7,'concrete',-.8,.17,0,g);
  for(let j=0;j<3;j++){const z=-.5+j*.5;k.cyl(.07,.5,'porcelain',2.55,3.2,z,'y',g);k.cyl(.045,.12,'copper',2.55,3.5,z,'y',g)}
  s.city=k.city({x:4.4,z:-.9,w:4.2,d:4.4,tall:2.1});const tw=k.tower({x:.9,z:-.4,h:3.4,ry:PI/2});s.wires=[];
  for(let j=0;j<6;j++){const a=tw.hang[j],z=(-.5+(j%3)*.5)*Z,o={n:2,gain:9,base:.25,len:.3};
   s.wires.push(k.pulse(k.sag([X+2.55*Z,3.55*Z,z],a,.14),.014,'#ffc070',o));
   s.wires.push(k.pulse(k.sag(a,[2.6,1.1+.16*(j>>1),a[2]*.6-.5],.14),.014,'#ffc070',o))}});
 // ---------- 4. two poles above, four poles below ----------
 k.set('pair',()=>{k.box(13.4,3.28,.9,'paint:#1f2a34:.5',.85,1.64,-2.3);
  s.p2=mk(k.group(0,5.12,-1.5),2,true);s.p4=mk(k.group(0,1.82,0),4,true)});
 return s},
shots:[
 {say:['The steam to this machine just stopped.','How long can it feed a full load?'],show:'machine',mood:'hall',size:4.6,blur:.008,hold:.3,fx:[['off',0,1.2]],
  cam:[[-4.8,2.9,10.2,-1.5,1.12,0,34],[-3,2.9,10.8,-1.4,1.1,0,34],[-1.4,2.9,11.1,-1.3,1.08,0,34]],
  act(s,f){s.plant(f.T);const q=1-f.on(0,.8,1.2);s.steam.forEach(w=>w.run(f.T*.8,q));s.halo.forEach(w=>w.run(f.T*.8,0))},
  draw(h){h.title('Seconds stored in steel','The inertia constant of a turbine generator')}},
 {say:['Only the parts that turn store energy, the turbine rotor and generator rotor.','The casing and stator stand still, so they add nothing.'],show:'machine',mood:'hall',size:4.2,blur:.007,hold:.2,
  cam:[[-2,3.7,7.9,-.1,.5,0,34],[.2,3.6,8.4,.1,.5,0,34],[2,3.2,8.3,.2,.45,0,34]],
  act(s,f){s.plant(f.T);const q=f.on(0,1,.3);s.steam.forEach(w=>w.run(f.T*.8,0));s.halo.forEach(w=>w.run(f.T*.9,q))},
  draw(h,f){h.tag('Generator rotor',[1.4,.33,.28],{on:0,off:.3,dx:-80,dy:-290,col:h.C.power,sub:'turns'});
   if(f.t<f.at[1]-.1)h.tag('Turbine rotor',[-.9,.6,.5],{on:0,off:.1,dx:-170,dy:-220,col:h.C.power,sub:'turns'});
   else{h.tag('Casing',[-2.64,-.4,.62],{on:1,off:0,dx:-100,dy:-330,col:h.C.dim,sub:'stands still'});h.tag('Stator',[2.35,-.45,.78],{on:1,off:.5,dx:230,dy:-330,col:h.C.dim,sub:'stands still'})}}},
 {say:['This whole shaft turns {3,000|three thousand} times a minute.','That stores {1,579 MJ|one thousand five hundred seventy nine million joules}.'],show:'shaft',mood:'studio',size:6,blur:.008,hold:.4,fx:[['rise',1,.2]],
  cam:[[-3.6,3.7,11.7,-.5,2.8,0,35],[-.6,3.8,12.4,-.3,2.8,0,35],[2.2,3.6,12.2,-.3,2.8,0,35]],
  act(s,f){s.one.pose(f.T*s.w0,.12+.88*f.on(1,2,.1))},
  draw(h,f){h.big('3,000 rpm','two poles on a 50 Hz grid',{on:0,off:.5,x:110,y:220,col:h.C.water});h.big('1,579 MJ','turbine + generator, J = 32,000 kg·m²',{on:1,off:.4,x:1140,y:220,col:h.C.power});h.note('Shown about 80 times slower',{on:0,off:1,x:110,y:350,size:28,col:h.C.dim,align:'left'})}},
 {say:['Now let it feed the load alone.','Its energy drains away, and after {3.47 s|three point four seven seconds} it is gone.','That time is called the inertia constant, H.'],show:'drain',mood:'night',size:8,exposure:1.3,bloom:1.15,blur:.006,hold:.5,fx:[['off',1,3.85]],fog:[20,62],
  cam:[[-1.8,3.7,15.2,-.2,2.6,-.2,37],[-.2,3.6,15.5,-.2,2.6,-.2,37],[1,3.6,15.3,-.2,2.6,-.2,37]],
  act(s,f){const t0=f.at[1]+.4,x=f.t-t0,a=s.turned(f.t,t0,s.H2,s.w0);s.gen.rotor.rotation.x=a;for(const t of s.tb)t.spin.rotation.x=a;const on=1-f.smooth(f.clamp((x-s.H2)/.25));s.wires.forEach(w=>w.run(f.T*.8,on));s.city.power(on)},
  draw(h,f,s){const x=Math.max(0,Math.min(s.H2,f.t-f.at[1]-.4)),e=s.left(x,s.H2),sp=Math.sqrt(e);
   h.big(h.fmt(x,2)+' s','since the steam stopped',{on:0,off:.4,x:110,y:220,col:h.C.water});
   h.note('Imagined case: constant 455 MW load, no losses',{on:0,off:.8,x:110,y:350,size:26,col:h.C.dim,align:'left'});
   if(f.t<f.at[2]-.1)h.bars([{label:'Energy left in the shaft',value:e,max:1,text:h.fmt(s.W2*e,0)+' MJ',col:h.C.power},{label:'Speed',value:sp,max:1,text:h.fmt(3000*sp,0)+' rpm',col:h.C.water}],{x:1180,y:130,w:600,on:0,off:.5});
   else h.formula(['H = ',['1,579 MJ','454.5 MVA'],' = 3.47 s'],{x:1080,y:240,size:52,on:2,off:0})}},
 {say:['With four poles and the same inertia, the shaft turns at half the speed.','It holds a quarter of the energy, and lasts only {0.87 s|zero point eight seven seconds}.'],show:'pair',mood:'studio',size:7.6,blur:.006,hold:.9,
  cam:[[-3.4,4,17.3,-1.4,2.98,0,34],[-2.6,4,17.4,-1.4,2.98,0,34],[-1.8,3.9,17.4,-1.4,2.98,0,34]],
  act(s,f){const t0=f.at[1]+1.9,x=Math.max(0,f.t-t0);s.p2.pose(s.turned(f.t,t0,s.H2,s.w0),s.left(x,s.H2));s.p4.pose(s.turned(f.t,t0,s.H4,s.w0/2),.25*s.left(x,s.H4))},
  draw(h,f,s){const x=Math.max(0,f.t-f.at[1]-1.9),a=s.left(x,s.H2),b=s.left(x,s.H4),ta=Math.min(x,s.H2),tb=Math.min(x,s.H4);
   h.big('2 poles','3,000 rpm at the start',{on:0,off:.1,x:70,y:105,size:64,col:h.C.good});
   h.big('4 poles','1,500 rpm at the start',{on:0,off:.3,x:70,y:525,size:64,col:h.C.danger});
   h.tag('Rotor from the end',[6.4,6.28,-1.5],{on:0,off:.5,dx:-190,dy:-95,col:h.C.dim});
   h.bars([{label:'Energy',value:a,max:1,text:h.fmt(s.W2*a,0)+' MJ',col:h.C.power},{label:'Time at full load',value:ta,max:s.H2,text:h.fmt(ta,2)+' s',col:h.C.good}],{x:70,y:252,w:400,on:1,off:-.2});
   h.bars([{label:'Energy',value:.25*b,max:1,text:h.fmt(s.W4*b,0)+' MJ',col:h.C.power},{label:'Time at full load',value:tb,max:s.H2,text:h.fmt(tb,2)+' s',col:h.C.danger}],{x:70,y:672,w:400,on:1,off:-.2})}},
 {say:['So H counts the seconds of full load stored in the spin.'],show:'machine',mood:'hall',size:4.4,blur:.007,hold:1.6,fx:[['good',0,1.2]],
  cam:[[3.2,2.6,7,.8,.25,0,34],[.8,2.9,8.6,.1,.2,0,34],[-1,3.1,9.6,0,.2,0,34]],
  act(s,f){s.plant(f.T);s.steam.forEach(w=>w.run(f.T*.8,1));s.halo.forEach(w=>w.run(f.T*.9,1))},
  draw(h){h.end('H = stored energy ÷ MVA rating. Here it is 3.47 seconds.')}}
]};
