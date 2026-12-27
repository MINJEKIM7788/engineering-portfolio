window.FILM={title:'The current that starts too high',music:'tension',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp}=u,TAU=2*PI,XR=28,s={};
 // c = cycles after the fault. All currents are in units of the AC peak (40.8 kA).
 s.E=c=>Math.exp(-TAU*c/XR);
 s.I=c=>s.E(c)-Math.cos(TAU*c);
 s.D=c=>XR*(1-s.E(c))-Math.sin(TAU*c);
 s.kA=v=>v/(Math.SQRT2*28.8675);
 // ---------- 1. the page's own machine, with light along the bars ----------
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.bus=[-.8,0,.8].map((z,j)=>({j,w:[
   k.pulse([[-1.45,.865,z+.075],[-.4,.865,z+.075],[.68,.865,z+.075]],.016,'#ff8a2a',{n:3,gain:6,base:.4}),
   k.pulse([[1.92,.865,z+.075],[2.5,.865,z+.075],[3.08,.865,z+.075]],.016,'#ff8a2a',{n:2,gain:6,base:.4})]}));
  s.join=k.pulse([[3.22,.985,-.95],[3.22,.985,0],[3.22,.985,.95]],.018,'#ff5a30',{n:3,gain:6,base:.5})});
 s.runPlant=t=>{s.plant(t);const c=(t*.7)%8,w=TAU*c,e=s.E(c);let sum=0;
  for(const b of s.bus){const ph=b.j*TAU/3,i=Math.cos(ph)*e-Math.cos(w-ph),d=Math.cos(ph)*XR*(1-e)-Math.sin(w-ph)-Math.sin(ph);sum+=Math.abs(i);for(const l of b.w)l.run(d*.12,clamp(Math.abs(i)/1.4))}
  s.join.run(Math.sin(w)*.2,clamp(sum/3))};
 // ---------- 2. one winding and its magnetic field ----------
 k.set('coil',()=>{const turns=8,R=.92,L=3.2;
  const path=(r,z)=>{const p=[[-3.4,-1.5,z],[-2.8,-1.5,z],[-2.2,-1.5,z],[-1.78,-1.35,z*.7]];const n=turns*18;
   for(let i=0;i<=n;i++){const a=PI+i/n*turns*TAU;p.push([-L/2+L*i/n,r*Math.cos(a),r*Math.sin(a)])}
   p.push([1.78,-1.35,z*.7],[2.2,-1.5,z],[2.8,-1.5,z],[3.4,-1.5,z]);return p};
  k.tube(path(R,0),.085,'copper',null,{seg:620});
  s.wire=k.pulse(path(R+.095,.095),.022,'#ff8a2a',{n:9,gain:6,base:.35,seg:620});
  k.round(6.6,.2,2.6,.05,'concrete',0,-2.62,0);
  for(const x of [-2.8,2.8]){k.cyl(.12,.92,'porcelain',x,-2.06,0,'y');for(let i=0;i<4;i++)k.cyl(.23,.06,'porcelain',x,-2.36+i*.19,0,'y');k.cyl(.1,.08,'steel',x,-1.6,0,'y');k.cyl(.26,.06,'darkSteel',x,-2.49,0,'y')}
  s.field=[];
  for(let q=0;q<6;q++)for(let j=0;j<2;j++){const a=q*PI/3+j*PI/6,ri=.22+.32*j,ro=2.1-.5*j,xe=2.75-.4*j,md=(ri+ro)/2;
   const p=[[-1.6,ri],[-.8,ri],[0,ri],[.8,ri],[1.6,ri],[xe-.25,ri+.3],[xe,md],[xe-.4,ro-.22],[1.3,ro-.04],[0,ro],[-1.3,ro-.04],[-xe+.4,ro-.22],[-xe,md],[-xe+.25,ri+.3],[-1.6,ri]].map(v=>[v[0],v[1]*Math.cos(a),v[1]*Math.sin(a)]);
   s.field.push(k.pulse(p,.014,'#8fe3ff',{n:4,gain:5,base:.5,seg:150}))}});
 s.coilPose=(i,d)=>{const m=clamp(Math.abs(i)/1.5);s.wire.run(d*.12,m);for(const l of s.field){l.run(d*.12,m);l.color('#8fe3ff',.03+.65*m)}};
 // ---------- 3. the wave as a solid object ----------
 s.X=c=>-3.6+1.2*c;
 k.set('wave',()=>{const X=s.X;
  k.round(8.1,4.1,.14,.06,'paint:#141d28:.42',0,.42,-.42);
  k.round(8.4,.2,1.7,.06,'paint:#2b3742:.5',0,-1.72,-.1);
  for(const x of [-4.02,4.02])k.round(.09,4.2,.22,.03,'metal:#aab4bd:.3',x,.42,-.4);
  k.round(8.13,.09,.22,.03,'metal:#aab4bd:.3',0,2.5,-.4);
  // grid lines at -40, 40 and 80 kA
  for(const a of [-40,40,80])k.box(7.4,.012,.012,'paint:#3c4c5c:.6',0,s.kA(a),-.34);
  for(let c=0;c<=6;c++){k.box(.012,3.7,.012,'paint:#3c4c5c:.6',X(c),.45,-.34);k.box(.025,.2,.025,'neon:#c8d6e4:2',X(c),0,-.2)}
  k.box(7.5,.022,.022,'neon:#c8d6e4:2',0,0,-.2);
  s.gAC=k.group(0,0,0);s.gDC=k.group(0,0,0);s.gTot=k.group(0,0,0);s.gPost=k.group(0,0,0);
  s.lAC=k.line('neon:#3f9dff:3',s.gAC);s.lDC=k.line('neon:#3fdc8a:3',s.gDC);s.lTot=k.line('neon:#ff8a2a:4',s.gTot);
  s.posts=[];for(let i=0;i<=30;i++){const c=i*.2;s.posts.push({c,b:k.box(.022,1,.022,'neon:#3fdc8a:2',X(c),0,-.02,s.gPost)})}
  s.ball=k.sphere(.085,'neon:#ffffff:5',0,0,.2);
  s.peak=k.sphere(.085,'neon:#ffffff:5',X(.5),s.I(.5),.14);
  s.mark=k.box(.025,3.7,.025,'neon:#ffffff:2',X(1.5),.45,-.1)});
 const curve=(fn,c1,z)=>{const n=Math.max(3,Math.ceil(c1*22)),p=[];for(let i=0;i<=n;i++){const c=c1*i/n;p.push([s.X(c),fn(c),z])}return p};
 // ac, dc, tot = cycles drawn so far; lift = 0 to 1; ball = cycles or -1
 s.wavePose=o=>{const ac=Math.max(.03,o.ac),dc=Math.max(.03,o.dc),tot=Math.max(.03,o.tot),L=o.lift;
  s.gAC.visible=o.ac>0;s.gDC.visible=o.dc>0;s.gTot.visible=o.tot>0;s.gPost.visible=o.posts>0;
  s.lAC.make(curve(c=>-Math.cos(TAU*c),ac,-.08),.026);
  s.lDC.make(curve(c=>L*s.E(c),dc,.04),.026);
  s.lTot.make(curve(c=>L*s.E(c)-Math.cos(TAU*c),tot,.12),.04);
  for(const p of s.posts){const h=Math.max(.001,L*s.E(p.c)),y=-Math.cos(TAU*p.c);p.b.visible=p.c<=o.posts;p.b.scale.y=h;p.b.position.y=y+h/2}
  s.ball.visible=o.ball>=0;if(o.ball>=0)s.ball.position.set(s.X(o.ball),s.I(o.ball),.14);
  s.peak.visible=!!o.peak;
  s.mark.visible=!!o.mark};
 return s},
shots:[
 {say:['In a short circuit, the first moment is the worst.','Why does the current start so high, then fade?'],show:'plant',mood:'hall',size:5,blur:.008,hold:.3,fx:[['hum',0,.1]],
  cam:[[-5.4,2,13,-.9,.35,0,35],[-3,2.1,12.9,-.7,.33,0,35],[.2,2.3,12.6,-.5,.3,0,35]],
  act(s,f){s.runPlant(f.t)},
  draw(h,f){h.title('The current that starts too high','What happens in the first cycles of a short circuit')}},

 {say:['One copper bar joins all three phases.','The alternating current alone is {28.9 kA|twenty eight point nine thousand amps}.'],show:'plant',mood:'hall',size:5,blur:.006,hold:.4,fx:[['clunk',0,.5]],
  cam:[[4,2.8,13.2,-1.2,0,0,34],[3.2,2.8,13.4,-1.3,.1,0,34],[2.4,2.8,13.6,-1.4,.2,0,34]],
  act(s,f){s.runPlant(f.t+.2)},
  draw(h,f){h.tag('Bolted fault',[3.22,.98,.3],{on:0,off:.4,dx:60,dy:-190,col:h.C.danger});
   h.big('28.9 kA','AC part, rms',{on:1,off:.6,x:110,y:220,col:h.C.water,box:true})}},

 {say:["This current builds a magnetic field in the generator's coils.",'The field cannot jump, so current must start at zero.'],show:'coil',mood:'deep',size:4,blur:.006,hold:.6,
  cam:[[-3.6,1.9,9.6,-1.2,-.3,0,34],[-1.8,1.6,10.4,-1.6,-.3,0,34],[-.2,1.3,10.6,-1.7,-.3,0,34]],
  act(s,f){const t1=f.at[1]+.5;
   if(f.t<t1){const env=f.smooth(f.clamp(f.t/.8))*(1-f.smooth(f.clamp((f.t-t1+1)/.9)));s.c=0;s.coilPose(1.4*env*Math.sin(2.2*f.t),-1.4*Math.cos(2.2*f.t))}
   else{s.c=Math.min(1,(f.t-t1)*.2);s.coilPose(s.I(s.c),s.D(s.c))}},
  draw(h,f,s){h.tag('Magnetic field',[.2,2.08,0],{on:0,off:.8,dx:190,dy:-90,col:h.C.water});
   h.tag('Winding, simplified',[1.1,-.9,.35],{on:0,off:.3,dx:170,dy:190,col:h.C.power,until:1});
   h.chart({x:130,y:150,w:430,h:290,fn:c=>s.I(c),x0:0,x1:1,y0:-.4,y1:2,xl:'cycles after the fault',yl:'Current',xt:[0,.5,1],yt:[[0,'0']],on:1,off:.1,dur:.4,upto:Math.max(.002,s.c),col:h.C.power})}},

 {say:['But this wave wants to start at its lowest point.','So a direct current appears, and lifts the whole wave.'],show:'wave',mood:'studio',size:4.6,blur:.005,hold:.7,fx:[['rise',1,.4]],
  cam:[[-4.6,1.5,7.6,-2,.2,0,34],[-2.4,1.5,9.8,-.9,.35,0,34],[-.6,1.5,11.4,-.3,.45,0,34]],
  act(s,f){const a=6*f.smooth(f.clamp((f.t-.3)/2.6)),l=f.on(1,1.9,.4),show=l>.002;
   s.wavePose({ac:Math.max(.03,a),dc:show?6:0,tot:show?6:0,posts:show?6:0,lift:l,ball:-1})},
  draw(h,f,s){h.tag('Wave alone starts here',[s.X(0),-1,0],{on:0,off:1,dx:150,dy:130,col:h.C.water,until:1});
   h.tag('DC part',[s.X(4),s.E(4),.05],{on:1,off:1.8,dx:150,dy:-230,col:h.C.good});
   h.tag('Total starts at zero',[s.X(0),0,.12],{on:1,off:2.2,dx:-40,dy:290,col:h.C.power})}},

 {say:['The first peak is about {77 kA|seventy seven thousand amps}.','Then resistance makes the lift fade.'],show:'wave',mood:'studio',size:4.6,blur:.004,hold:1.1,fx:[['ping',0,.8]],
  cam:[[-1.4,1.4,11.7,-.1,.15,0,34],[0,1.4,11.4,0,.15,0,34],[1,1.4,11.7,.1,.15,0,34]],
  act(s,f){const c=.5*f.smooth(f.clamp((f.t-.1)/.9))+5.5*f.smooth(f.clamp((f.t-f.at[1]+.1)/Math.max(1,f.d-f.at[1]-.4)));
   s.wavePose({ac:6,dc:c,tot:c,posts:c,lift:1,ball:c,peak:f.t>=1})},
  draw(h,f,s){for(const a of [-40,0,40,80]){const q=h.p([-4.12,s.kA(a),-.3]),x=q.x===undefined?q[0]:q.x,y=q.y===undefined?q[1]:q.y;
    h.note(a===0?'0':(a<0?'−40 kA':a+' kA'),{x:x-16,y:y+9,size:27,col:h.C.ink,align:'right',on:0,off:0})}
   h.tag('First peak ≈ 77 kA',[s.X(.5),s.I(.5),.14],{on:0,off:.6,dx:130,dy:-150,col:h.C.power});
   h.tag('DC part fades',[s.X(3.5),s.E(3.5),.05],{on:1,off:1.3,dx:170,dy:-270,col:h.C.good})}},

 {say:['After one and a half cycles, the total is still {41 kA|forty one thousand amps}.','That is {42%|forty two percent} more than the wave alone.'],show:'wave',mood:'studio',size:4.6,blur:.004,hold:.6,
  cam:[[1.6,1.4,12.3,2.1,.4,0,34],[2.2,1.3,12.6,2.2,.4,0,34]],
  act(s,f){s.wavePose({ac:6,dc:6,tot:6,posts:6,lift:1,ball:1.5,mark:true})},
  draw(h,f,s){h.tag('1.5 cycles',[s.X(1.5),2.25,-.1],{on:0,off:.2,dx:90,dy:-110,col:h.C.ink});
   h.bars([{label:'AC part, rms',value:28.9,max:50,text:'28.9 kA',col:h.C.water},{label:'DC part',value:29.2,max:50,text:'29.2 kA',col:h.C.good},{label:'Total rms',value:41,max:50,text:'41.0 kA',col:h.C.power}],{x:1300,y:190,w:520,on:0,off:.6});
   h.big('+42%','total rms against the AC part',{on:1,off:.4,x:1300,y:690,col:h.C.power})}},

 {say:['So a breaker that opens early must handle both.'],show:'plant',mood:'hall',size:4,blur:.004,exposure:1.35,hold:3.1,fx:[['good',0,3.2]],
  cam:[[3.3,2,6.4,1.1,.2,0,34],[2.9,2.1,6.8,1,.2,0,34],[2.3,2.4,8,.7,.15,0,34]],
  act(s,f){s.runPlant(f.t+.2)},
  draw(h,f){const t0=f.d-2.8;
   if(f.t<t0+.25)h.tag('Circuit breaker',[1.3,1.08,.8],{on:0,off:0,dx:200,dy:-130,col:h.C.power});
   if(f.t>=t0)h.end('The wave stays and the lift fades. Early on, the breaker meets both.',2.8)}}
]};
