// Film: why a steam power plant has to throw heat away. The page's own plant is the main stage.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',cond:'lamps',squeeze:'lamps'},
title:'Why a power plant throws away heat',
build(k,u){const {PI,mix,smooth,clamp}=u,s={};
 const fr=x=>x-Math.floor(x);
 // point at the fraction q of the length of a path
 const road=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));
  return q=>{const d=q*L[L.length-1];let i=1;for(let j=1;j<pts.length-1;j++)if(d>L[j])i=j+1;const w=(d-L[i-1])/(L[i]-L[i-1]);return [0,1,2].map(c=>mix(pts[i-1][c],pts[i][c],w))}};
 const ends=q=>smooth(q/.08)*smooth((1-q)/.08);

 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.pSteam=k.drops(12,.115,'glow:#ff9a2e');s.pFeed=k.drops(14,.085,'glow:#3aa0e8');s.pCond=k.drops(12,.08,'glow:#3aa0e8');
  s.pHeat=k.drops(27,.04,'glow:#ff6a2a');s.pBlade=k.drops(150,.024,'glow:#ff9a2e');
  s.pWarm=k.drops(22,.055,'glow:#ff9a2e');s.pCold=k.drops(22,.055,'glow:#3aa0e8');
  s.fire=k.light(-2.6,.9,1.7,'#ff8a30')});
 const steamRoad=road([[-2.6,3.3,0],[-2.6,3.6,0],[-2.35,3.72,0],[-1,3.72,0],[-.77,3.6,0],[-.75,3.3,0],[-.75,2.65,0]]),
  feedRoad=road([[-.95,.65,1.4],[-.95,.92,1.4],[-1.08,1,1.4],[-1.4,1,1.4],[-1.5,1,1.28],[-1.5,1,.6],[-1.6,1,.5],[-1.82,1,.5]]),
  condRoad=road([[.25,.12,.24],[.25,.12,.85],[.08,.12,1.03],[-1.2,.12,1.03],[-1.36,.2,1.12],[-1.36,.4,1.35],[-1.07,.42,1.4]]);
 s.run=T=>{s.plant(T*1.3);
  const beads=(d,n,way,v)=>{for(let i=0;i<n;i++){const q=fr(T*v+i/n),p=way(q),e=ends(q);d.put(i,p[0],p[1],p[2],e,e,e)}};
  beads(s.pSteam,12,steamRoad,.3);beads(s.pFeed,14,feedRoad,.2);beads(s.pCond,12,condRoad,.2);
  // heat going from the fire up into the boiler tubes
  for(let i=0;i<27;i++){const q=fr(T*.5+i*.618),e=ends(q)*(1.1-.6*q);s.pHeat.put(i,-3.16+(i%9)*.14,mix(1.1,2.6,q),.94,e,e,e)}
  // steam through the blade rows: the passage gets wider and the steam spreads out
  for(let i=0;i<150;i++){const q=fr(T*.45+i*.618034),x=mix(-.72,1.02,q),st=clamp((x+.55)/.28,0,5),hub=.24+.02*st,R=.34+.1*st,r=mix(hub,R,.15+.85*fr(i*.7548)),a=(fr(i*.5698)-.5)*3+.6*q,e=ends(q)*mix(.75,1.35,q);
   s.pBlade.put(i,x,2.25+r*Math.cos(a),r*Math.sin(a),e,e,e)}
  // separate cooling water: cold in below, warm out above
  for(let i=0;i<22;i++){const q=fr(T*.4+i/22),e=ends(q),a=i*2.4,r=.055;
   s.pWarm.put(i,1.05+r*Math.cos(a),.88+r*Math.sin(a),mix(1.48,2.7,q),e,e,e);
   s.pCold.put(i,1.05+r*Math.cos(a),.42+r*Math.sin(a),mix(2.7,1.48,q),e,e,e)}
  s.fire.intensity=5+Math.sin(T*9)};

 // the condenser with its front wall removed
 const tubes=[[.75,.25],[.1,.25],[-.55,.25],[.42,-.4],[-.23,-.4]];
 k.set('cond',()=>{
  k.box(5.2,3.3,.1,'grey',0,-.05,-.95);k.box(2,1.1,.1,'grey',0,2.1,-.95);
  k.box(5.4,.16,1.9,'blue',0,-1.78,0);
  for(const x of [-1,1]){k.box(1.7,.14,1.9,'blue',x*1.85,1.6,0);k.box(.12,1.1,1.9,'blue',x*1.05,2.1,0);k.box(.16,3.4,1.9,'blue',x*2.65,-.05,0)}
  k.box(5.1,.3,1.7,'water',0,-1.54,0);k.cyl(.17,.5,'steel',0,-2.05,0,'y');
  for(const p of tubes){k.cyl(.18,6.4,'glass',0,p[0],p[1],'x');for(const x of [-2.77,2.77])k.pipe(.25,.18,.08,'copper',x,p[0],p[1],'x')}
  s.cold=k.drops(100,.1,'glow:#3aa0e8');s.warm=k.drops(100,.1,'glow:#ff9a2e');
  s.vap=k.drops(130,.055,'glow:#ff9a2e');s.wet=k.drops(130,.06,'glow:#3aa0e8')});
 s.condense=T=>{
  for(let i=0;i<100;i++){const p=tubes[i%5],n=Math.floor(i/5),q=fr(T*.16+n/20+(i%5)*.013),x=mix(-3.2,3.2,q),w=smooth((x+2)/4),e=ends(q),a=(1-w)*e,b=w*e;
   s.cold.put(i,x,p[0],p[1],a,a,a);s.warm.put(i,x,p[0],p[1],b,b,b)}
  for(let i=0;i<130;i++){const p=tubes[i%5],q=fr(T*.27+i*.618034),x1=(fr(i*.7548)-.5)*4.6,x0=(fr(i*.5698)-.5)*1.7,z=p[1]+.23,yt=p[0]+.2;
   if(q<.5){const h=q/.5,y=mix(2.6,yt,h),x=mix(x0,x1,smooth((1.45-y)/(1.45-yt))),e=1.25*smooth(h/.1);
    s.vap.put(i,x+.04*Math.sin(T*3+i),y,z,e,e,e);s.wet.hide(i)}
   else{const g=smooth((q-.5)/.12),fall=clamp((q-.64)/.36,0,1),y=mix(yt-.3*g,-1.42,fall*fall),e=.4+.6*g;
    s.wet.put(i,x1,y,z,e,e*(1+.35*Math.min(1,fall*3)),e);s.vap.hide(i)}}};

 // the same mass as steam and as water, each under a piston
 k.set('squeeze',()=>{
  const cyl=x=>{k.cyl(1.2,.2,'darkSteel',x,-1.65,0,'y');k.pipe(1.02,.95,3.4,'glass',x,.15,0,'y');k.pipe(1.08,.95,.1,'steel',x,1.85,0,'y');
   const g=k.group(x,0,0);k.cyl(.92,.22,'steel',0,.11,0,'y',g);k.cyl(.13,.8,'steel',0,.6,0,'y',g);
   const a=k.group(0,1.45,0,g);a.rotation.z=PI;k.arrow(.1,.8,'glow:#3fbf74',0,0,0,'y',a);return g};
  s.pA=cyl(-1.4);s.pB=cyl(1.7);
  k.cyl(.92,.52,'water',1.7,-1.28,0,'y');
  s.dA=k.drops(60,.12,'glow:#ff9a2e');s.dB=k.drops(60,.12,'glow:#3aa0e8')});
 s.press=(p,w,T)=>{const H=mix(2.75,1,p),Hw=.56-.02*w;s.pA.position.y=-1.55+H;s.pB.position.y=-1.55+Hw;
  for(let i=0;i<60;i++){const a=i*2.39996,r=.78*Math.sqrt((i+.5)/60),f=fr(i*.7548),j=.05;
   s.dA.put(i,-1.4+r*Math.cos(a)+j*Math.sin(T*5+i*1.7),-1.41+(H-.28)*f,r*Math.sin(a)+j*Math.cos(T*4.3+i*2.1),1,1,1);
   s.dB.put(i,1.7+r*Math.cos(a),-1.42+(Hw-.27)*(i%3)/2,r*Math.sin(a),1,1,1)}};

 // end card: fades its text in with a, and draws its small print large and white
 s.card=(h,line,a)=>{const c=h.ctx,ft=c.fillText;
  c.fillText=(txt,x,y)=>{c.save();c.globalAlpha=c.globalAlpha*a;
   const m=/([\d.]+)px/.exec(String(c.font));
   if(m&&Number(m[1])<32){c.font=String(c.font).replace(/[\d.]+px/,'32px');c.fillStyle='#ffffff';c.globalAlpha=a}
   ft.call(c,txt,x,y);c.restore()};
  h.end(line);c.fillText=ft};
 return s},
shots:[
 {say:['This power plant throws away more than half of its heat.','Why not just keep it?'],show:'plant',size:5,
  cam:[[-4.35,4.2,14.2,-2.95,2.35,0,34],[-3,4.1,14.2,-2.75,2.35,0,34],[-1.6,3.9,14.2,-2.5,2.35,0,34]],
  act(s,f){s.run(f.T)},
  draw(h,f){h.title('Lost heat','Why a steam plant lets it go');
   h.tag('Heat thrown away',[1.05,.88,2.1],{on:0,off:1.4,dx:60,dy:90,col:h.C.power})}},
 {say:['The boiler turns water into steam with {125 MW|one hundred twenty five megawatts} of heat.'],show:'plant',size:5,hold:.3,
  cam:[[-.6,2.7,9,-3.2,1.7,0,34],[-1.6,2.5,8.2,-3.3,1.7,0,34]],
  act(s,f){s.run(f.T)},
  draw(h,f){h.tag('Water in',[-1.5,1,.95],{on:0,off:.7,dx:130,dy:60,col:h.C.water});
   h.tag('Steam out',[-1.1,3.72,.1],{on:0,off:1.3,dx:130,dy:50,col:h.C.power});
   h.big(h.fmt(125*f.on(0,1.3,1.8))+' MW','heat into the boiler',{on:0,off:1.7,x:110,y:220,col:h.C.power})}},
 {say:['Steam rushes through the turbine and pushes the blades around.','It gives up {48 MW|forty eight megawatts} as work.'],show:'plant',size:5,hold:.3,
  cam:[[-.4,3.9,5.8,.35,2.4,0,33],[.8,3.8,5.6,.35,2.42,0,33],[1.6,3.6,5.7,.45,2.42,0,33]],
  act(s,f){s.run(f.T)},
  draw(h,f){h.tag('Steam spreads out',[.55,2.95,.1],{on:0,off:1.2,dx:-120,dy:-170,col:h.C.power});
   h.tag('Shaft to the generator',[1.2,2.3,.1],{on:1,off:.2,dx:60,dy:230,col:h.C.good});
   h.big(h.fmt(48*f.on(1,1.1,.3))+' MW','work from the turbine',{on:1,off:.2,x:1290,y:190,size:110,col:h.C.good})}},
 {say:['The used steam still holds a lot of heat.','Cold pipes carry away {77 MW|seventy seven megawatts}, and the steam turns into water.'],show:'cond',size:4,fx:[['water',1,1.8]],hold:.3,
  cam:[[1.4,2.2,11.4,-1.1,.35,0,34],[.2,1.7,11.8,-1.2,.2,0,34],[-.9,1.5,11.6,-1.2,.15,0,34]],
  act(s,f){s.condense(f.T)},
  draw(h,f){h.tag('Used steam',[.5,2.2,.5],{on:0,off:.4,until:1,dx:230,dy:-30,col:h.C.power});
   h.tag('Cold water in',[-3.1,.1,.25],{on:1,off:.1,dx:-210,dy:110,col:h.C.water});
   h.tag('Warm water out',[3.1,.75,.25],{on:1,off:.8,dx:20,dy:-190,col:h.C.power});
   h.tag('Steam is now water',[1.9,-1.45,.85],{on:1,off:2.6,dx:150,dy:-10,col:h.C.water});
   h.big(h.fmt(77*f.on(1,1.1,.6))+' MW','heat carried away',{on:1,off:.5,x:110,y:220,col:h.C.power})}},
 {say:['What if we squeezed the steam straight back instead?','That would use all {48 MW|forty eight megawatts} the turbine made.','Water is already packed tight, so pumping it takes only {0.24 MW|about a quarter of a megawatt}.'],show:'squeeze',size:4,fx:[['rise',1,0],['click',2,1.6]],hold:.3,
  cam:[[-1.6,2,12,-1.5,.4,0,34],[-.4,1.8,11.8,-1.4,.4,0,34],[.8,1.7,11.8,-1.4,.4,0,34]],
  act(s,f){const a=f.at[0]+.8,b=f.at[1]+1.8;s.press(f.smooth((f.t-a)/(b-a)),f.on(2,.8,1.4),f.T)},
  draw(h,f){h.tag('Used steam',[-2.4,-.7,0],{on:0,off:.3,dx:-210,dy:40,col:h.C.power});
   h.tag('Water, same mass',[2.65,-1.25,0],{on:0,off:.9,dx:60,dy:-150,col:h.C.water});
   const a=f.on(1,1.5,.3),b=f.on(2,.6,1.8);
   h.bars([{label:'Squeeze the steam',value:48*a,max:50,text:h.fmt(48*a)+' MW',col:h.C.danger},{label:'Pump the water',value:.24*b,max:50,text:b>.5?'0.24 MW':'?',col:h.C.good}],{on:1,x:110,y:170,w:470});
   h.note('Ideal machines, sizes not to scale',{on:1,off:.4,x:110,y:840,size:26,col:h.C.dim,align:'left'})}},
 {say:['So {38%|thirty eight percent} of the heat becomes power.'],show:'plant',size:5,hold:1,
  cam:[[1.8,3.6,13,-2.1,1.1,0,34],[.2,3.4,12.8,-2.2,1.1,0,34]],
  act(s,f){s.run(f.T)},
  draw(h,f){h.big(h.fmt(38*f.on(0,.9,.2))+'%','of the heat becomes power',{on:0,off:.1,x:110,y:220,col:h.C.good});
   h.bars([{label:'Heat in',value:125,max:130,text:'125 MW',col:h.C.power},{label:'Net power out',value:48,max:130,text:'48 MW',col:h.C.good},{label:'Heat carried away',value:77,max:130,text:'77 MW',col:h.C.water}],{on:0,off:.9,x:110,y:420,w:470})}},
 // the condenser stays bright until the line is finished, then the end card fades in
 {say:['That is why the steam must turn back into water.'],show:'cond',size:4,hold:3,
  cam:[[1.5,1.3,11.4,0,-.2,0,34],[.2,1,10.9,0,-.2,0,34]],
  act(s,f){s.condense(f.T)},
  draw(h,f,s){const e=f.t-(f.d-2.75);
   if(e<.15){h.tag('Steam in',[.5,2.2,.5],{on:0,off:.2,dx:260,dy:-20,col:h.C.power});
    h.tag('Water out',[1.9,-1.45,.85],{on:0,off:1.1,dx:190,dy:-10,col:h.C.water})}
   if(e>0){const c=h.ctx;c.save();c.globalAlpha=.5*f.smooth(e/.5);c.fillStyle='#0b1016';c.fillRect(0,0,1920,1080);c.restore()}
   if(e>.4)s.card(h,'Water is easy to pump. Steam is not.',f.smooth((e-.4)/.45))}}
]};
