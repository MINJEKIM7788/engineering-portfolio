// Film: how a row of small microphones keeps one voice and weakens noise from the side.
window.FILM={title:'One voice in a noisy room',music:'wonder',mood:'studio',
build(k,u){const {PI,mix,clamp}=u,TAU=2*PI,s={};
 const BLUE='#3b8cff',ORANGE='#ff8a2a';
 // ---------- 1. the glasses (the page's own model) ----------
 k.set('glasses',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.wire=k.pulse([[-2.3,1.007,-.01],[0,1.007,-.01],[2.3,1.007,-.01],[2.66,1.002,-.12],[2.8,.9,-.45],[2.85,.82,-.76]],.024,'#6fb4ff',{n:4,gain:6,base:.35});
  // a bright ring around each of the four microphones, 1.25 units apart as in the model
  s.halo=[];for(let i=0;i<4;i++)s.halo.push(k.ring(.15,.02,'neon:#ffd27a:4',(i-1.5)*1.25,.86,.2,'z'));
  // find the two groups of sound arcs in the page's model, so that they can be moved clear of the microphones
  s.arcV=null;s.arcN=null;
  const root=k.group(0,0,0).parent;
  if(root&&root.traverse)root.traverse(o=>{const p=o.position,c=o.children;
   if(c.length===1&&c[0].children.length>=5&&Math.abs(p.x)<1e-4&&Math.abs(p.y-.86)<1e-4&&Math.abs(p.z)<1e-4){if(Math.abs(o.rotation.y)>.01)s.arcN=o;else s.arcV=o}})});
 // place an arc group: height, distance forward, size
 s.arcs=(o,y,z,q)=>{if(!o)return;o.visible=q>.02;o.position.set(0,y,z);const r=Math.max(.02,q);o.scale.set(r,r,r)};
 // ---------- 2. the row of microphones and the sound around it, drawn to scale: 0.4 units for 1 cm ----------
 const NX=46,NZ=30;
 k.set('array',()=>{
  k.box(60,.2,60,'matte:#0c131b:.95',0,-.95,-8);
  k.round(8.1,.42,.42,.1,'black',0,0,-.02);
  k.box(7.7,.02,.05,'gold',0,.215,-.12);
  for(const x of [-3.9,3.9])k.cyl(.09,.8,'darkSteel',x,-.5,-.02,'y');
  s.mic=[];
  for(let i=0;i<4;i++){const g=k.group((i-1.5)*1.4,0,0);
   k.cyl(.2,.12,'metal:#aab4bd:.3',0,0,.22,'z',g);
   const ring=k.ring(.2,.035,'gold',0,0,.29,'z',g);
   k.cyl(.07,.03,'black',0,0,.29,'z',g);
   k.cyl(.07,.08,'darkSteel',0,.24,0,'y',g);
   k.cyl(.018,1.6,'steel',0,1.02,0,'y',g);
   const bead=k.sphere(.15,'neon:#ffffff:2.4',0,1.15,0,g);
   s.mic.push({g,ring,bead})}
  s.link=k.line('neon:#ffffff:2');
  const sound=(col)=>{const g=k.group(0,0,0),d=k.drops(NX*NZ,.055,'neon:'+col+':2.6',g),turn=k.group(0,0,0,g),bars=[];
   for(let j=0;j<7;j++){const b=k.group(0,.42,0,turn);k.cyl(.045,8.4,'neon:'+col+':4',0,0,0,'x',b);bars.push(b)}
   return {g,d,turn,bars}};
  s.voice=sound(BLUE);s.noise=sound(ORANGE)});
 // w: which sound, a: angle from the front, lam: wavelength, per: period on screen, step: microphone spacing
 s.wave=(w,a,lam,per,step,T)=>{
  s.voice.g.visible=w===s.voice;s.noise.g.visible=w===s.noise;
  const kk=TAU/lam,om=TAU/per,sn=Math.sin(a),cs=Math.cos(a),c0=lam>4?1:3,end=w===s.voice?2.3:4.8;
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const n=j*NX+i,x=-6.3+i*.28,z=-2.4+j*.3;
   if(Math.abs(x)<4.15&&Math.abs(z)<.36){w.d.hide(n);continue}
   const c=Math.cos(kk*(x*sn-z*cs)-om*T),e=clamp((6.7-Math.abs(x))/1.6,0,1)*clamp((6.7-z)/1.6,0,1)*clamp((z+2.8)/1,0,1),q=(c+1)/2,r=Math.max(.01,(.3+.8*q*q)*e);
   w.d.put(n,x,.3*c,z,r,r,r)}
  w.turn.rotation.y=-a;
  w.bars.forEach((b,j)=>{const p=((T/per+j)%7-c0)*lam,e=clamp((p+6.9)/1.2,0,1)*clamp((end-p)/1,0,1);b.visible=e>.02;b.position.z=-p;b.scale.x=Math.max(.02,e)});
  const pts=[];
  s.mic.forEach((m,i)=>{const x=(i-1.5)*step,c=Math.cos(kk*x*sn-om*T),y=1.15+.45*c,r=1+.35*Math.pow(Math.max(0,c),8);
   m.g.position.x=x;m.bead.position.y=y;m.ring.scale.set(r,r,1);pts.push([x,y,0])});
  s.link.make(pts,.022)};
 // ---------- 3. the processor board: four signals go in, their sum comes out ----------
 const Y=i=>3.8-i,A=.3,KX=TAU/2.6,W0=2.7;
 k.set('sum',()=>{
  k.round(11.8,4.7,.12,.05,'paint:#0f3328:.45',0,2.35,-.12);
  k.round(12.2,.2,1.7,.06,'paint:#1a232d:.45',0,-.1,0);
  for(const x of [-5.6,5.6])for(const y of [.3,4.4])k.cyl(.1,.06,'steel',x,y,-.04,'z');
  k.round(1,3.8,.42,.06,'paint:#10151b:.35',.7,2.3,.12);
  for(let i=0;i<4;i++){
   k.box(4.8,.035,.02,'copper',-2.3,Y(i),-.05);
   k.cyl(.27,.24,'metal:#aab4bd:.3',-5,Y(i),.06,'z');
   k.ring(.27,.04,'gold',-5,Y(i),.19,'z');
   k.cyl(.09,.03,'black',-5,Y(i),.19,'z')}
  for(let i=0;i<13;i++)for(const x of [.12,1.28])k.box(.18,.09,.05,'gold',x,.8+i*.25,0);
  k.box(4.1,.05,.02,'copper',3.35,2.3,-.05);
  for(let i=0;i<5;i++)k.round(.24,.13,.1,.02,i%2?'white':'darkSteel',2+i*.62,.45,0);
  k.face(.72,.72,(c,W,H)=>{c.fillStyle='#10151b';c.fillRect(0,0,W,H);c.fillStyle='#e8f2ff';c.fillRect(W*.2,H*.45,W*.6,H*.1);c.fillRect(W*.45,H*.2,W*.1,H*.6)},{px:256,glow:1.2,x:.7,y:2.3,z:.345});
  s.ghost=k.group(0,0,0);
  for(const e of [-1,1])for(let i=0;i<14;i++)k.box(.17,.025,.02,'glow:'+BLUE,1.5+i*.29,2.3+e*4*A,.1,s.ghost);
  const set=col=>{const g=k.group(0,0,0),l=[];for(let i=0;i<4;i++)l.push(k.line('neon:'+col+':3.2',g));return {g,l,out:k.line('neon:'+col+':4.5',g)}};
  s.sv=set(BLUE);s.sn=set(ORANGE)});
 // p: shift between neighbours in radians, q1 and q2: how much of the inputs and the output is drawn
 s.add=(w,p,q1,q2,T)=>{
  s.sv.g.visible=w===s.sv;s.sn.g.visible=w===s.sn;
  const sig=(x,i)=>Math.sin(W0*T-KX*(x+4.7)-i*p);
  const x1=mix(-4.65,.2,Math.max(.02,q1)),x2=mix(1.2,5.35,Math.max(.01,q2));
  w.l.forEach((l,i)=>{const pts=[];for(let j=0;j<=60;j++){const x=mix(-4.7,x1,j/60);pts.push([x,Y(i)+A*sig(x,i),.12])}l.make(pts,.035)});
  const pts=[];for(let j=0;j<=60;j++){const x=mix(1.15,x2,j/60);let y=0;for(let i=0;i<4;i++)y+=A*sig(x,i);pts.push([x,2.3+y,.12])}
  w.out.make(pts,.06)};
 // the page's own formulas: shift and level for four microphones
 s.shift=(f,d,a)=>TAU*f*d/100*Math.sin(a*PI/180)/343;
 s.level=p=>{const b=4*Math.sin(p/2);return Math.abs(b)<1e-6?1:Math.min(1,Math.abs(Math.sin(2*p)/b))};
 s.rad=PI/180;
 return s},
shots:[
 {say:['How can glasses hear one voice in a noisy room?','These gold rings are four tiny microphones, {3.5 cm|three point five centimeters} apart.'],show:'glasses',mood:'studio',size:6,exposure:1.25,blur:.007,hold:1,
  cam:[[4.4,3.1,9.6,-1.7,.1,-.5,36],[2.8,2.8,9.2,-.9,.2,-.4,35],[1.5,2.5,8.4,-.6,.3,-.2,34]],
  act(s,f){s.plant(f.T);s.wire.run(f.T*.6,.25+.75*f.on(1,1));
   // the voice arcs sit in front of the lenses, then shrink away before the microphones are named
   s.arcs(s.arcV,-.05,.3,1-f.on(1,.6,-.5));s.arcs(s.arcN,.6,0,.8);
   s.halo.forEach((r,i)=>{const q=f.on(1,.45,.1+.18*i),z=f.mix(1.7,1,q);r.visible=q>.02;r.scale.set(z,z,1)})},
  draw(h,f){h.title('One voice in a noisy room','How a row of microphones listens to the front');
   // the label waits until the title has gone, and sits to the right of where the title was
   h.tag('4 microphones',[1.875,1.02,.2],{on:1,off:2.2,dx:125,dy:-210,col:h.C.water,sub:'3.5 cm apart'})}},
 {say:['A voice from the front reaches all four at the same moment.'],show:'array',mood:'deep',size:6,exposure:1.1,blur:.006,hold:.5,
  cam:[[-3.4,4.9,9.6,-.9,.6,.2,35],[-.6,5.2,9.4,-.7,.6,.2,35]],
  act(s,f){s.wave(s.voice,0,6.86,3,1.4,f.T)},
  draw(h,f){h.tag('All in step',[2.1,1.15,0],{on:0,off:1.6,dx:130,dy:-170,col:h.C.water,sub:'the white beads move together'});
   h.note('Slowed down about 6,000 times',{x:110,y:130,size:28,col:h.C.dim,align:'left',on:0,off:.6})}},
 {say:['Noise from the side arrives at one microphone first.','Then it reaches the others, one by one.'],show:'array',mood:'deep',size:6,exposure:1,bloom:.85,blur:.006,hold:.9,
  cam:[[-.6,5.2,9.4,-.7,.6,.2,35],[1.6,5,9.2,-.6,.6,.2,35],[2.6,4.7,8.8,-.6,.6,.1,35]],
  act(s,f){s.wave(s.noise,60*s.rad,6.86,3,1.4,f.T)},
  draw(h,f){h.tag('First',[-2.1,.1,.3],{on:0,off:1.3,dx:-170,dy:150,col:h.C.power});
   h.tag('Last',[2.2,.15,.25],{on:1,off:.1,dx:190,dy:-330,col:h.C.power});
   h.big('64°','shift to the next microphone, 2,000 Hz from 60°',{on:1,off:.4,x:110,y:220,col:h.C.power})}},
 {say:['Now add the four signals.','The voice waves line up into one big wave.'],show:'sum',mood:'studio',size:6.4,exposure:1.15,blur:.006,hold:.7,fx:[['rise',1,.1]],
  cam:[[-4.2,3.5,11.6,-.4,2.85,0,35],[-1.4,3.3,12.4,0,2.9,0,35],[.8,3.2,12.5,.1,2.9,0,35]],
  act(s,f){s.ghost.visible=false;s.add(s.sv,0,f.on(0,1.3,-.6),f.on(1,1.6,-.1),f.T)},
  draw(h,f){h.tag('Four microphone signals',[-3.6,3.85,.1],{on:0,off:-1.5,dx:-60,dy:-170,col:h.C.water});
   h.tag('Their sum',[3.4,3.5,.1],{on:1,off:1.1,dx:90,dy:-170,col:h.C.water,sub:'four times as tall'})}},
 {say:['The noise waves are out of step, so they partly cancel.','The noise comes out {62%|sixty two percent} weaker.'],show:'sum',mood:'studio',size:6.4,exposure:1.15,blur:.006,hold:1,fx:[['ping',1,.7]],
  cam:[[.8,3.2,12.5,.1,2.9,0,35],[2,3.2,12.3,.1,2.9,0,35],[2.8,3.1,12,.2,2.9,0,35]],
  act(s,f){s.ghost.visible=true;s.add(s.sn,s.shift(2000,3.5,60),f.on(0,1.1,-.3),f.on(0,1.6,1.3),f.T)},
  draw(h,f){h.tag('Voice level',[4.6,3.5,.1],{on:0,off:1.8,dx:60,dy:-150,col:h.C.water});
   h.big('62%','weaker, for a 2,000 Hz sound from 60°',{on:1,off:.5,x:110,y:190,size:110,col:h.C.good})}},
 // 6 cm, 6,000 Hz and 72 degrees give a shift of 359 degrees: one full wave, so the beads are level again
 {say:['But if the gaps are too wide, a high sound slips by a full wave.','Then it lines up again and gets through.'],show:'array',mood:'deep',size:6.4,exposure:1.1,blur:.006,hold:.8,fx:[['clunk',0,1.9]],
  cam:[[-1.6,7.2,9.4,0,.5,0,36],[0,7.5,9,0,.5,0,36],[1.2,7.2,8.8,0,.5,0,36]],
  act(s,f){s.gap=f.mix(3.5,6,f.on(0,1.7,.3));s.wave(s.noise,72*s.rad,2.2867,1.6,s.gap*.4,f.T)},
  draw(h,f,s){const d=s.gap||3.5,q=s.level(s.shift(6000,d,72));
   h.big(h.fmt(d,1)+' cm','apart, 6,000 Hz sound from 72°',{on:0,off:.1,x:110,y:200,size:100,col:h.C.danger});
   h.bars([{label:'Voice',value:1,max:1,text:'100%',col:h.C.water},{label:'Side noise',value:q,max:1,text:h.fmt(q*100,0)+'%',col:h.C.danger}],{x:1270,y:120,w:540,on:0,off:.3})}},
 {say:['So the glasses do not block the noise.','They add every signal, and the voice wins.'],show:'glasses',mood:'studio',size:5,exposure:1.25,blur:.007,hold:1.6,fx:[['good',1,1.4]],
  cam:[[-3.6,2.3,7.6,-.4,.3,-.5,35],[1.8,2.6,7.8,.1,.35,-.6,35],[6,2.6,5.4,.7,.45,-.8,35]],
  act(s,f){s.plant(f.T);s.wire.run(f.T*.8,.4+.6*f.on(1,.8));
   s.arcs(s.arcV,.86,0,1);s.arcs(s.arcN,.86,0,1);
   s.halo.forEach(r=>{r.visible=false})},
  draw(h,f){h.end('Waves in step grow. Waves out of step cancel.')}}
]};
