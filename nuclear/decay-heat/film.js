// Film: why a reactor that is switched off still needs cooling.
window.FILM={title:'The heat that will not switch off',music:'tension',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp}=u,TAU=2*PI,s={};
 const rnd=n=>{const q=Math.sin(n*12.9898+4.1)*43758.5453;return q-Math.floor(q)};
 // ---------- 1. the page's own cooling loop, with light that follows the water ----------
 k.set('loop',()=>{s.pg=u.page();s.plant=s.pg.build();
  // softens the corners of a path so the light turns like water in an elbow
  const bend=pts=>{const out=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],at=q=>a.map((n,j)=>mix(n,b[j],q)),d=Math.hypot(b[0]-a[0],b[1]-a[1]),e=Math.min(.35,.2/d);if(i>1)out.push(at(e));out.push(at(.5));out.push(i<pts.length-1?at(1-e):b)}return out};
  const z=.235,w=(pts,c)=>k.pulse(bend(pts.map(p=>[p[0],p[1],z])),.022,c,{n:3,gain:6,base:.35});
  s.hotW=[w([[-1.2,.5],[.0,.5]],'#ff8a2a'),w([[.5,.5],[1.41,.5],[1.41,.05]],'#ff8a2a')];
  s.coldW=[w([[1.41,-.95],[1.41,-1.4],[-.7,-1.4],[-.7,0],[-1.2,0]],'#3aa0ff')];
  s.greenW=[w([[3.6,-1.4],[2.7,-1.4],[2.7,-.95]],'#4be08a'),w([[2,.08],[2,.55],[3.6,.55]],'#4be08a')];
  s.coreLight=k.light(-1.9,.1,1.0,'#ff8a2a')});
 s.loopPose=(f,flow,glow)=>{s.plant(f.T);s.hotW.forEach(w=>w.run(f.T*.7,flow));s.coldW.forEach(w=>w.run(f.T*.45,flow));s.greenW.forEach(w=>w.run(f.T*.7,flow));s.coreLight.intensity=glow*(3+.3*Math.sin(f.T*2.1))};

 // ---------- 2. the reactor vessel, cut in half ----------
 k.set('core',()=>{
  const cutZ=.45,up=k.group(0,0,0);up.rotation.x=-PI/2;
  // half ring that is open to the camera, standing from y0 to y1
  const half=(r1,r0,y0,y1,m)=>{const p=[],e1=Math.asin(cutZ/r1),e0=Math.asin(cutZ/r0),n=44;for(let i=0;i<=n;i++){const a=mix(-e1,PI+e1,i/n);p.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=n;i>=0;i--){const a=mix(-e0,PI+e0,i/n);p.push([r0*Math.cos(a),r0*Math.sin(a)])}return k.plate(p,y1-y0,m,0,0,(y0+y1)/2,up)};
  half(1.74,1.5,.93,4.12,'metal:#8b97a3:.4');
  half(1.37,1.3,1.12,3.25,'metal:#aab4bd:.3');
  k.lathe([[0,0],[.7,.05],[1.2,.24],[1.55,.52],[1.74,.86],[1.74,.94],[0,.94]],'metal:#7c8792:.42',0,0,0,'y');
  k.pipe(2.15,1.42,.5,'concrete',0,.25,0,'y');
  k.pipe(1.98,1.5,.2,'metal:#5d6a76:.4',0,4.2,0,'y');
  k.lathe([[1.9,0],[1.9,.16],[1.66,.2],[1.5,.46],[1.1,.76],[.55,.93],[0,.98]],'metal:#8b97a3:.38',0,4.31,0,'y');
  for(let i=0;i<24;i++){const a=i*TAU/24;k.cyl(.045,.5,'darkSteel',1.8*Math.cos(a),4.36,1.8*Math.sin(a),'y');k.cyl(.08,.09,'steel',1.8*Math.cos(a),4.54,1.8*Math.sin(a),'y')}
  // cold water comes in on the left, hot water leaves on the right
  for(const e of [-1,1]){k.cyl(.3,1.2,e<0?'paint:#1c5fa8:.4':'paint:#b5481f:.4',e*2.25,3.6,0,'x');k.cyl(.44,.12,'darkSteel',e*2.87,3.6,0,'x');for(let i=0;i<8;i++){const a=i*TAU/8;k.cyl(.035,.2,'steel',e*2.87,3.6+.37*Math.cos(a),.37*Math.sin(a),'x')}}
  // fuel rods and control rods in one grid, cut at the front
  k.cyl(1.28,.07,'darkSteel',0,1.17,0,'y');
  s.fuelW=[];
  s.rods=k.group(0,0,0);
  for(let i=-4;i<=4;i++)for(let j=-4;j<=1;j++){if(Math.hypot(i,j)>4.44)continue;const x=i*.27,z=j*.27;
   if(i%2===0&&j%2!==0){k.cyl(.075,1.6,'metal:#c3ccd4:.28',x,2,z,'y',s.rods);k.cyl(.026,1.6,'steel',x,3.6,z,'y',s.rods);k.cyl(.1,.07,'darkSteel',x,2.82,z,'y',s.rods);k.cyl(.085,1.4,'paint:#2b3742:.45',x,5.35,z,'y');k.cyl(.11,.08,'steel',x,6.06,z,'y')}
   else{
    // the front rows have a glow that can rise and fall, the rows behind have a steady one
    if(j>=-1){k.cyl(.066,1.5,'paint:#5a4636:.45',x,1.96,z,'y');s.fuelW.push(k.pulse([[x,1.24,z],[x,1.6,z],[x,1.96,z],[x,2.32,z],[x,2.7,z]],.078,'#ff7a1e',{n:1,gain:1.6,base:.7,len:.5}))}
    else k.cyl(.078,1.5,'glow:#a8420f',x,1.96,z,'y');
    k.cyl(.088,.07,'steel',x,1.24,z,'y');k.cyl(.088,.07,'steel',x,2.72,z,'y')}}
  // water: a clear flat front face, so the level is easy to see, and a thin surface on top.
  // the face is a small piece of a very large ring, which looks like a rectangle
  s.water=k.slice('#2f8fd0',k.group(0,-60,0),.24);
  const wp=[],we=Math.asin(cutZ/1.49);for(let i=0;i<=44;i++){const a=mix(-we,PI+we,i/44);wp.push([1.49*Math.cos(a),1.49*Math.sin(a)])}
  s.top=k.plate(wp,.025,'water',0,0,3,up);
  s.upD=k.drops(44,.032,'neon:#ffa050:3');s.downD=k.drops(24,.032,'neon:#4ab0ff:3');
  s.neut=k.drops(40,.03,'neon:#9fe8ff:5');
  s.bub=k.drops(90,.045,'matte:#e8f6ff:.2');
  s.steam=k.smoke(44,'#ffffff');
  s.fuelLight=k.light(0,2.1,1.1,'#ff8a2a')});
 // one pose for the vessel: everything comes from f and these values
 s.pose=(f,{raise=0,glow=1,level=3.95,flow=1,boil=0,neutrons=0})=>{
  s.rods.position.y=1.5*raise;const heat=clamp(glow/2.6*(1+.04*Math.sin(f.T*3)),0,1);s.fuelW.forEach((w,i)=>w.run(f.T*.25+i*.37,heat));s.fuelLight.intensity=2.4*glow;
  const wide=1.41/60;s.water.make(60.95,60+level,PI/2-wide,PI/2+wide,.46);s.top.position.z=level;
  for(let i=0;i<44;i++){if(flow<.02){s.upD.hide(i);continue}const q=(f.T*.32+rnd(i+3))%1,sc=flow*Math.sin(PI*q);s.upD.put(i,mix(-1.18,1.18,rnd(i+60)),mix(1.25,3.6,q),.4,sc,sc,sc)}
  for(let i=0;i<24;i++){if(flow<.02){s.downD.hide(i);continue}const q=(f.T*.3+i/24*5)%1,sc=flow*Math.sin(PI*q);s.downD.put(i,(i%2?1:-1)*1.43,mix(3.5,1.05,q),.3,sc,sc,sc)}
  for(let i=0;i<40;i++){if(neutrons<.02){s.neut.hide(i);continue}const c=f.T*1.7+rnd(i),n=Math.floor(c),q=c-n,h=i*7.3+n*3.1,a=TAU*rnd(h+2),sc=neutrons*Math.sin(PI*q);s.neut.put(i,clamp(mix(-1.05,1.05,rnd(h))+.45*q*Math.cos(a),-1.2,1.2),clamp(mix(1.35,2.6,rnd(h+1))+.45*q*Math.sin(a),1.25,2.75),.4,sc,sc,sc)}
  for(let i=0;i<90;i++){const y0=mix(1.3,2.6,rnd(i+9)),q=(f.T*(.55+.4*rnd(i+5))+rnd(i))%1,y=y0+q*(level-1.2);if(boil<.02||y>level-.03||rnd(i+31)>boil){s.bub.hide(i);continue}const sc=.5+.9*q;s.bub.put(i,mix(-1.2,1.2,rnd(i+77))+.03*Math.sin(f.T*6+i),y,.38,sc,sc,sc)}
  for(let i=0;i<44;i++){const q=(f.T*.35+rnd(i+13))%1,fade=boil*Math.sin(PI*q);
   if(i<26)s.steam.put(i,mix(-1.05,1.05,rnd(i+41)),mix(level+.05,Math.max(level+.15,4.0),q),.25,.35+.35*q,.3*fade);
   else s.steam.put(i,2.95+1.5*q,3.6+.9*q*q+.12*Math.sin(i*4),.1,.3+.8*q,.38*fade)}};

 // ---------- 3. one atom splits, and the pieces keep breaking down ----------
 k.set('atom',()=>{
  const ball=(n,R)=>{const p=[];for(let i=0;i<n;i++){const r=R*Math.cbrt((i+.5)/n),y=1-2*((i*.7548777+.3)%1),a=TAU*((i*.5698403)%1),c=Math.sqrt(1-y*y);p.push([r*c*Math.cos(a),r*y,r*c*Math.sin(a)])}return p.sort((a,b)=>a[0]-b[0])};
  const N=66,L=37,R=26,all=ball(N,.9),left=ball(L,.74),right=ball(R,.66);
  s.balls=all.map((p,i)=>i<L?{p,g:0,to:left[i],pr:rnd(i+2)<.4}:i>=N-R?{p,g:1,to:right[i-(N-R)],pr:rnd(i+2)<.4}:{p,g:2,n:i-L,pr:false});
  s.pro=k.drops(N,.2,'paint:#e0553a:.32');s.neu=k.drops(N+1,.2,'paint:#c9d3dc:.32');
  // the atoms around it: a cool ball and a glowing ball in the same place, the glowing one grows as heat arrives
  s.lat=k.drops(66,.17,'paint:#4b6074:.4');s.latHot=k.drops(66,.17,'neon:#ff6a1a:2');
  // each event: which piece, seconds after the second sentence starts, direction of the small particle
  s.ev=[{g:0,at:.7,d:[-.75,.62,.2]},{g:1,at:1.5,d:[.8,.55,.2]},{g:0,at:2.4,d:[-.5,-.82,.25]},{g:1,at:3.2,d:[.62,-.75,.2]}];
  s.puff=k.smoke(4,'#ff8a2a');
  s.beta=k.drops(32,.07,'neon:#9fe8ff:6');
  s.pl=[k.light(-1.7,.4,1.4,'#ff8a2a'),k.light(1.7,.4,1.4,'#ff8a2a')]});
 s.atom=f=>{
  const hit=f.at[0]+1.35,q=smooth(clamp((f.t-hit)/1.1,0,1)),te=f.t-f.at[1],tn=f.t-hit;
  const c=[[-1.75*q,.08*Math.sin(f.T*1.1),0],[1.75*q,.08*Math.sin(f.T*1.3+1),0]];
  const kick=[0,0];s.ev.forEach(e=>{const d=te-e.at;if(d>0)kick[e.g]+=Math.exp(-3*d)});
  s.balls.forEach((b,i)=>{let x,y,z;
   if(b.g<2){const o=c[b.g],w=.012+.05*kick[b.g];x=mix(b.p[0],b.to[0],q)+o[0]+w*Math.sin(f.T*17+i*2.1);y=mix(b.p[1],b.to[1],q)+o[1]*q+w*Math.sin(f.T*19+i*1.3);z=mix(b.p[2],b.to[2],q)+w*Math.sin(f.T*15+i*3.7)}
   else{const d=Math.max(0,tn)*3.2,a=[1.35,-1.75,1.9][b.n%3];x=b.p[0]+d*Math.cos(a);y=b.p[1]+d*Math.sin(a);z=b.p[2]+d*.15}
   if(b.pr){s.pro.put(i,x,y,z,1,1,1);s.neu.hide(i)}else{s.neu.put(i,x,y,z,1,1,1);s.pro.hide(i)}});
  // the neutron that starts the split
  if(tn<0)s.neu.put(s.balls.length,-.8+tn*3.4,0,.1,1,1,1);else s.neu.hide(s.balls.length);
  let heat=0;s.ev.forEach((e,n)=>{const d=te-e.at,o=c[e.g],on=d>0&&d<1.3;if(d>0)heat+=.25*smooth(clamp(d,0,1));
   // a soft puff of heat that grows and fades
   if(on)s.puff.put(n,o[0],o[1],.3,1.3+2.6*Math.sqrt(d/1.3),.5*Math.pow(1-d/1.3,1.5));else s.puff.put(n,o[0],o[1],.3,.01,0);
   for(let j=0;j<8;j++){const dd=d-j*.018,id=n*8+j;if(dd>0&&dd<1.2){const l=.65+4.2*dd,sc=1-j*.11;s.beta.put(id,o[0]+e.d[0]*l,o[1]+e.d[1]*l,o[2]+e.d[2]*l,sc,sc,sc)}else s.beta.hide(id)}});
  s.pl[0].intensity=7*kick[0];s.pl[1].intensity=7*kick[1];
  // heat reaches the near atoms first and the far ones later
  for(let i=0;i<66;i++){const x0=(i%11-5)*1.02,y0=(Math.floor(i/11)-2.5)*1.02,far=Math.hypot(Math.abs(x0)-1.75,y0)/4.2,hq=smooth(clamp((heat*1.25-.9*far)/.35,0,1)),w=.012+.075*hq;
   const x=x0+w*Math.sin(f.T*21+i*1.7),y=y0+w*Math.sin(f.T*23+i*2.9),z=-2.3+w*Math.sin(f.T*19+i),a=1-.35*hq,b=.6+.45*hq;
   s.lat.put(i,x,y,z,a,a,a);if(hq>.01)s.latHot.put(i,x,y,z,b,b,b);else s.latHot.hide(i)}};
 // share of full power, with time given as log10 of hours
 s.share=x=>{const t=3600*Math.pow(10,x),T=s.pg.v.run*86400;return 6.6*(Math.pow(t,-.2)-Math.pow(t+T,-.2))};
 return s},
shots:[
 {say:['This reactor is switched off, but its fuel is still making heat.',"So why can't everyone just walk away?"],show:'loop',mood:'hall',size:5,blur:.007,hold:.3,
  // the plant sits low while the title is up, then the camera settles on the whole loop
  cam:(s,f)=>{const a=[-1.9,1.9,9.8,-1.0,1.55,0,36],b=[-.5,1.9,10.4,-.2,1.5,0,36],c=[.7,1.3,9.8,.2,-.1,0,36],p=f.clamp(f.t/f.d),q=f.smooth((f.t-f.at[1]+.4)/2.2);return a.map((n,i)=>f.mix(f.mix(n,b[i],p),c[i],q))},
  act(s,f){s.loopPose(f,.6,1.2)},
  draw(h,f){const c=h.ctx,a=.8*(1-f.on(1,1.2,.2));
   if(a>.01){const g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,'rgba(6,10,16,'+a.toFixed(3)+')');g.addColorStop(.7,'rgba(6,10,16,'+(a*.9).toFixed(3)+')');g.addColorStop(1,'rgba(6,10,16,0)');c.save();c.fillStyle=g;c.fillRect(0,0,1920,480);c.restore()}
   h.title('The heat that will not switch off','Decay heat, and why a reactor still needs cooling')}},
 {say:['Control rods drop into the fuel, and the chain reaction stops.','But the fuel stays hot.'],show:'core',mood:'studio',size:4,blur:.006,hold:.4,fx:[['clunk',0,1.75]],
  cam:[[2.6,3.9,10.2,-.3,3.1,0,36],[1.4,3.2,8,-.1,2.7,0,36],[.5,2.6,5.9,0,2.3,0,36]],
  act(s,f){const q=f.clamp((f.t-f.at[0]-.8)/1);s.raise=1-q*q;const off=f.smooth((f.t-f.at[0]-1.5)/.8);s.pose(f,{raise:s.raise,neutrons:1-off,glow:f.mix(2.6,1.25,off)})},
  draw(h,f,s){h.tag('Control rods',[1.08,2.6+1.15*s.raise,.35],{on:0,off:.3,dx:300,dy:-140,col:h.C.water});h.tag('Hot fuel',[-.81,1.8,.35],{on:1,off:.1,dx:-330,dy:-60,col:h.C.power})}},
 {say:['While it ran, the reactor split atoms into smaller, unstable pieces.','Those pieces keep breaking down, and each time they give off heat.'],show:'atom',mood:'deep',size:4,nofloor:true,blur:.005,hold:.4,fx:[['ping',1,.7]],
  cam:[[-1.2,.8,6.4,0,0,0,36],[0,.7,7.6,0,0,0,36],[1,.5,8,0,0,0,36]],
  act(s,f){s.atom(f)},
  draw(h,f){h.tag('Unstable piece',[-1.85,.3+.08*Math.sin(f.T*1.1),.8],{on:0,off:2.8,dx:-250,dy:-220,col:h.C.water});h.tag('Heat spreads into the fuel',[3.06,1.5,-2.3],{on:1,off:2.4,dx:-60,dy:-150,col:h.C.power})}},
 {say:['One hour after shutdown, the fuel still makes about {1 percent|one percent} of full power.','That is about {30 million watts|thirty million watts}, like {15,000|fifteen thousand} kettles.'],show:'core',mood:'studio',size:4,blur:.005,hold:.6,
  cam:[[-.4,3.3,9.4,-2.7,2.8,0,36],[-1.2,3.0,8.8,-2.6,2.7,0,36]],
  act(s,f){s.pose(f,{glow:1.25})},
  draw(h,f,s){h.chart({x:170,y:130,w:620,h:330,fn:s.share,x0:-2,x1:3.3,y0:0,y1:3.2,yl:'Decay heat (% of full power)',xl:'Time after shutdown',xt:[[-1.778,'1 min'],[0,'1 h'],[1.38,'1 day'],[2.857,'30 days']],yt:[[0,'0'],[1,'1'],[2,'2'],[3,'3']],upto:f.mix(-2,0,f.on(0,2.4,.3)),col:h.C.power,on:0,off:0});
   h.note(h.fmt(s.pg.o.pct,2)+' % after 1 hour',{x:475,y:322,size:28,col:h.C.power,align:'left',on:0,off:2.7});
   h.big(h.fmt(s.pg.o.Pd,0)+' MW','the heat of about 15,000 kettles',{on:1,off:.2,x:110,y:700,col:h.C.power})}},
 {say:['With no cooling, that could boil away {41 tonnes|forty one tonnes} of water every hour.'],show:'core',mood:'studio',size:4,blur:.006,hold:1.3,fx:[['steam',0,.6]],
  cam:[[-.8,3.2,9.8,-2.5,2.75,0,36],[-.2,3.0,9.0,-2.2,2.65,0,36]],
  act(s,f){const b=f.smooth((f.t-.3)/1.2),q=f.smooth((f.t-.8)/(f.d-1.2));s.bq=q;s.pose(f,{flow:1-b,boil:b,level:f.mix(3.95,2.15,q),glow:f.mix(1.25,2.5,q)})},
  draw(h,f,s){h.big(h.fmt(s.pg.o.boil*f.smooth((f.t-1)/2.6),0)+' t','of water boiled per hour',{on:0,off:.9,x:90,y:260,col:h.C.danger});h.tag('Falling water level',[-1.1,f.mix(3.95,2.15,s.bq),.45],{on:0,off:1.6,dx:-330,dy:120,col:h.C.water})}},
 {say:['So a pump keeps water moving past the fuel.','A heat exchanger takes the heat away.'],show:'loop',mood:'hall',size:5,blur:.007,hold:.6,fx:[['hum',0,.2]],
  cam:[[-1.4,1.0,6.6,-1.1,.35,0,36],[.8,1.1,7.0,.2,.15,0,36],[2.6,1.1,7.8,1.5,-.2,0,36]],
  act(s,f){s.loopPose(f,1,1.1)},
  draw(h){h.tag('Pump',[.25,1.65,.28],{on:0,off:.3,dx:170,dy:-110,col:h.C.water,until:1});h.tag('Heat exchanger',[2.4,-.1,.4],{on:1,off:.1,dx:-60,dy:-330,col:h.C.power});h.tag('Heat leaves here',[3.5,.68,.1],{on:1,off:1.2,dx:60,dy:-150,col:h.C.good})}},
 {say:['You can switch off the reaction, but you cannot switch off the heat.'],show:'loop',mood:'hall',size:5,blur:.006,hold:1.6,
  cam:[[-1.0,.8,4.6,-1.8,.1,0,36],[-.2,1.1,7.6,-.9,.1,0,36],[.8,1.6,11.4,.4,.1,0,36]],
  act(s,f){s.loopPose(f,1,1.4)},
  draw(h){h.end('Shutdown stops the chain reaction. The cooling must go on.')}}
]};
