// Film: what the field current of a synchronous generator changes, and what it does not.
window.FILM={title:'What the magnet controls',music:'wonder',mood:'studio',
build(k,u){const {PI,clamp}=u,TAU=2*PI,s={};
 // page numbers: real power 0.7, reactance 1.6, grid voltage 1
 const P=.7,Xs=1.6,V=1,PX=P*Xs/V;
 s.PX=PX;s.ang=E=>Math.asin(Math.min(1,PX/E));
 s.Q=E=>(E*V*Math.cos(s.ang(E))-V*V)/Xs;
 s.I=E=>Math.sqrt(P*P+s.Q(E)**2)/V;
 s.phi=E=>Math.atan2(s.Q(E),P);
 s.D12=s.ang(1.2);s.D15=s.ang(1.5);s.D22=s.ang(2.2);
 const rnd=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
 // ---------- 1. turbine hall ----------
 k.set('hall',()=>{k.hall({x0:-10.5,x1:7,z:-4.6,n:7});k.box(15.2,.34,3.7,'concrete',-2.4,.17,0);
  for(const e of [-1,1])k.box(15.2,.05,.12,'paint:#e5a823:.5',-2.4,.36,e*1.78);
  s.t=[k.turbine({x:-7.7,len:1.7,r0:.42,r1:.72,n:5,double:false,paint:'paint:#5d6a76:.42',hub:.24}),k.turbine({x:-5.1,len:2.35,r1:1.2}),k.turbine({x:-2.3,len:2.35,r1:1.2})];
  s.g1=k.generator({x:1.55});
  s.beams=[-8,-4.2,-.5,3.2].map(x=>k.beam([x,5.4,-4.4],[x+1.6,.2,2.2],.5,1.1,'#ffe2b4',.16))});
 // ---------- 2. the page's own machine ----------
 k.set('page',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.dcIn=k.pulse([[3.08,.44,-.85],[3.08,.44,-.4],[3.08,.44,0]],.045,'#ffb040',{n:2,gain:7,base:.4});
  s.dcOut=k.pulse([[3.34,.44,0],[3.34,.44,-.4],[3.34,.44,-.85]],.045,'#ffb040',{n:2,gain:7,base:.4})});
 // ---------- 3. looking along the shaft ----------
 k.set('face',()=>{const o=s.fo={};
  k.pipe(2.52,2.36,1.2,'paint:#1b5c98:.4',0,0,-.1,'z');k.pipe(2.36,1.58,1,'metal:#8b97a3:.42',0,0,-.1,'z');
  for(const x of [-1.25,1.25])k.round(.8,.7,1.1,.08,'paint:#1b5c98:.4',x,-2.45,-.1);k.round(4.4,.16,1.7,.04,'concrete',0,-2.86,-.1);
  // stator coils: two for each phase, each one joins two slots half a turn apart
  o.coil=[];
  for(let j=0;j<3;j++)for(let e=0;e<2;e++){const A=j*TAU/3+(e?1:-1)*PI/12,r=1.88+.08*(j*2+e),q=[];
   for(const B of [A,A+PI]){const g=k.group(0,0,.02);g.rotation.z=B;k.round(.3,.24,1.14,.05,'copper',1.76,0,0,g)}
   q.push([1.76*Math.cos(A),1.76*Math.sin(A),.56]);
   for(let i=0;i<=16;i++){const w=A+PI*i/16;q.push([r*Math.cos(w),r*Math.sin(w),.7])}
   q.push([1.76*Math.cos(A+PI),1.76*Math.sin(A+PI),.56]);
   o.coil.push({A,w:k.pulse(q,.032,'#ff8a2a',{n:4,gain:6,base:.35,seg:110})})}
  // rotor: round steel body, north pole red, south pole blue, copper in slots
  const r=o.rotor=k.group(0,0,0);
  k.cyl(1.2,.94,'metal:#6d7883:.36',0,0,-.05,'z',r);k.cyl(.24,1.3,'steel',0,0,.05,'z',r);
  for(let n=0;n<2;n++){const c=n*PI,p=[];
   for(let i=-8;i<=8;i++){const a=c+i/8*.7;p.push([1.47*Math.cos(a),1.47*Math.sin(a)])}
   for(let i=8;i>=-8;i--){const a=c+i/8*.7;p.push([1.16*Math.cos(a),1.16*Math.sin(a)])}
   k.plate(p,.96,n?'paint:#2a66c4:.35':'paint:#cf3f2e:.35',0,0,-.05,r)}
  for(const c of [50,66,82,98,114,130])for(const e of [-1,1]){const g=k.group(0,0,-.03,r);g.rotation.z=e*c*PI/180;k.round(.26,.19,1.04,.03,'copper',1.31,0,0,g)}
  // direct current: at the front it crosses from the upper side to the lower side around both poles
  o.dc=[];
  for(const c of [50,66,82])for(let n=0;n<2;n++){const a=c*PI/180,q=[];
   for(let i=0;i<=14;i++){const x=a-2*a*i/14,w=n?PI-x:x,R=1.3-(c-50)/16*.09;q.push([R*Math.cos(w),R*Math.sin(w),.56])}
   o.dc.push(k.pulse(q,.026,'#ffc14a',{n:3,gain:6,base:.4,in:r,seg:70}))}
  // field lines: out of the north pole, through the steel ring, back into the south pole
  o.lines=[];
  for(const e of [-1,1])for(let i=0;i<2;i++){const a=.16+.3*i,ry=2.2-.26*i,q=[],at=(w,R)=>q.push([R*Math.cos(w),R*Math.sin(w),.62]);
   at(e*a,.95);at(e*a,1.25);at(e*a,1.62);
   for(let j=0;j<=9;j++)at(e*(a+.14+(PI-2*a-.28)*j/9),ry);
   at(e*(PI-a),1.62);at(e*(PI-a),1.25);at(e*(PI-a),.95);
   o.lines.push(k.pulse(q,.014,'#8fe3ff',{n:4,gain:5,base:.5,len:.5,in:r,seg:130}))}
  // two pointers, the angle between them, and the pull drawn as a spring
  const ptr=(L,w,m,p)=>k.plate([[.32,-w],[L-.34,-w],[L-.34,-w*3],[L,0],[L-.34,w*3],[L-.34,w],[.32,w]],.05,m,0,0,.82,p);
  ptr(1.72,.045,'neon:#ff8a2a:3',r);
  o.grid=k.group(0,0,0);ptr(2.3,.045,'neon:#39a8ff:3',o.grid);
  o.hold=k.group(0,0,0);o.arc=k.slice('#ffd58a',o.hold,.35);o.spring=k.arcSpring('neon:#e8f4ff:2',o.hold)});
 s.pose=(grid,del,E,T,hold=true)=>{const o=s.fo,ok=E>=PX-1e-6,I=ok?s.I(E):.9,ph=ok?s.phi(E):0;
  o.rotor.rotation.z=grid+del;o.grid.rotation.z=grid;o.hold.visible=hold;
  if(hold){o.arc.make(.34,.95,grid,grid+del,.74);o.spring.make(1.12,grid,grid+del,.9,9,.085,.008+.011*E)}
  for(const c of o.coil)c.w.run(.35*Math.sin(grid-ph-c.A),clamp(I*Math.abs(Math.cos(grid-ph-c.A))));
  for(const d of o.dc)d.run(T*.35,clamp(E/2.4));
  for(const l of o.lines)l.run(T*.4,clamp(E/2.4))};
 // ---------- 4. what travels between generator and grid ----------
 k.set('flow',()=>{
  k.pipe(1.62,1.3,1.6,'paint:#1b5c98:.4',-5.1,1.8,0,'x');k.cyl(1.66,.14,'paint:#17486f:.4',-4.26,1.8,0,'x');
  for(const x of [-5.75,-5.3,-4.85])k.ring(1.64,.05,'paint:#17486f:.4',x,1.8,0,'x');
  for(let i=0;i<12;i++){const a=i*TAU/12;k.cyl(.06,.1,'darkSteel',-4.16,1.8+1.48*Math.cos(a),1.48*Math.sin(a),'x')}
  k.round(1.9,.3,2.6,.05,'concrete',-5.1,.12,0);
  k.round(.55,2.9,1.2,.06,'paint:#2b3742:.5',4.32,1.65,0);k.round(1,.24,1.7,.05,'concrete',4.32,.12,0);
  for(const y of [2.5,1.1]){k.pipe(.36,.33,7.7,'glass',0,y,0,'x');
   for(const e of [-1,1]){k.cyl(.47,.24,'porcelain',e*3.95,y,0,'x');k.cyl(.41,.12,'copper',e*3.78,y,0,'x')}}
  s.real=k.drops(60,.065,'neon:#ff8a2a:4');s.reac=k.drops(60,.065,'neon:#39a8ff:4');
  s.rd=[];for(let i=0;i<60;i++){const a=rnd(i)*TAU,r=.23*Math.sqrt(rnd(i+100));s.rd.push([(i+rnd(i+200)*.7)/60,r*Math.cos(a),r*Math.sin(a)])}
  const tw=k.tower({x:7,z:-.6,h:4,ry:PI/2});s.fw=[];
  for(let j=0;j<3;j++)s.fw.push(k.pulse(k.sag([4.5,3.1,-.35+.35*j],tw.hang[j],.2),.014,'#ffc070',{n:2,gain:7,base:.4,len:.3}))});
 return s},
shots:[
 {say:['Give this generator a stronger magnet, and its real power stays the same.','So what does change?'],show:'hall',mood:'hall',size:6,blur:.011,hold:.4,fog:[14,48],fx:[['spin',0,.1]],
  cam:[[-9.6,2.7,6.2,-5,1.8,0,36],[-3.4,2.5,6.6,-.8,1.8,0,36],[.4,2.7,5.8,1.5,1.75,0,34]],
  act(s,f){for(const t of s.t)t.spin.rotation.x=f.T*8.5;s.g1.rotor.rotation.x=f.T*8.5},
  draw(h){h.title('What the magnet controls','Field current and reactive power in a synchronous generator')}},
 {say:['Only the turbine sets the real power.','Current through these two rings makes the rotor a magnet.'],show:'page',mood:'hall',size:4.4,blur:.008,hold:.4,
  cam:[[-6.4,2,6.2,-1.7,.1,0,35],[.4,2.6,7.4,.8,.1,0,35],[5.5,1.8,4.2,2.5,.15,0,33]],
  act(s,f){s.plant(f.T);const q=f.on(1,.8,-.3);s.dcIn.run(f.T*.6,.25+.75*q);s.dcOut.run(f.T*.6,.25+.75*q)},
  draw(h,f){if(f.t<f.at[1]-.2)h.tag('Shaft from turbine',[-3.6,.2,.05],{on:0,off:.3,dx:70,dy:-190,col:h.C.ink});
   h.tag('Slip rings',[3.21,.3,.1],{on:1,off:.4,dx:150,dy:-170,col:h.C.power,sub:'direct current in and out'})}},
 {say:['The grid holds that magnet like a spring.','A stronger field shrinks the angle from {69|sixty nine} to {31 degrees|thirty one degrees}.'],show:'face',size:3.4,hold:.8,blur:.005,fx:[['rise',1,.3]],
  cam:[[.7,1.1,11.6,1.6,-.15,0,34],[1.5,.8,11.2,1.62,-.15,0,34],[2.1,.6,11,1.65,-.15,0,34]],
  act(s,f){const d=f.mix(s.D12,s.D22,f.on(1,3,.3));s.d3=d;s.e3=s.PX/Math.sin(d);s.pose(.25+.4*f.t,d,s.e3,f.T)},
  draw(h,f,s){h.note('Rotor magnet',{x:1190,y:190,size:38,col:h.C.power,align:'left',on:0,off:.3});
   h.note('Grid field',{x:1190,y:245,size:38,col:h.C.water,align:'left',on:0,off:.6});
   h.note('Both turn together, shown slowed down',{x:1190,y:298,size:26,col:h.C.dim,align:'left',on:0,off:1});
   h.bars([{label:'Field current',value:s.e3,max:2.5,text:h.fmt(s.e3,1)+' pu',col:h.C.power},{label:'Rotor angle',value:s.d3*180/Math.PI,max:90,text:h.fmt(s.d3*180/Math.PI,0)+'°',col:h.C.water}],{x:1190,y:480,w:600,on:0,off:1.2})}},
 {say:['The stronger field also sends out reactive power, energy that swings back and forth.','It does no work, but it needs current.'],show:'flow',mood:'deep',size:6.5,hold:.4,blur:.006,bloom:1.15,
  cam:[[-3.4,2.9,12.2,-.4,1.85,0,35],[0,2.7,12.8,.2,1.85,0,35],[2.4,2.6,12.4,.5,1.85,0,35]],
  act(s,f){const A=1.55*f.on(0,2.4,.5),w=Math.sin(f.T*2.3);
   s.rd.forEach((r,i)=>{const x=(r[0]+f.T*.16)%1;s.real.put(i,-3.7+7.4*x,2.5+r[1],r[2],1,1,1);s.reac.put(i,-2+4*r[0]+A*w,1.1+r[1],r[2],1,1,1)});
   for(const l of s.fw)l.run(f.T*.5,.9)},
  draw(h,f){h.tag('Real power',[-.6,2.86,.1],{on:0,off:.2,dx:-90,dy:-130,col:h.C.power,sub:'flows one way, to the grid'});
   h.tag('Reactive power',[.8,.74,.1],{on:0,off:1.4,dx:110,dy:110,col:h.C.water,sub:'swings back and forth'})}},
 {say:['A weak field needs extra current too.','The best setting needs only {70%|seventy percent} of rated current.','The stronger field needs {90%|ninety percent}.'],show:'face',size:3.4,hold:1,blur:.005,
  cam:[[2.2,.6,11.2,1.65,-.15,0,34],[1.7,.8,11.3,1.65,-.15,0,34],[1.2,1,11,1.62,-.15,0,34]],
  act(s,f){let d=f.mix(1.5,s.D12,f.on(0,1.8,0));d=f.mix(d,s.D15,f.on(1,1.7,0));d=f.mix(d,s.D22,f.on(2,1.7,0));s.e5=s.PX/Math.sin(d);s.pose(.6+.4*f.t,d,s.e5,f.T)},
  draw(h,f,s){h.chart({x:1200,y:120,w:620,h:390,fn:E=>s.I(Math.max(s.PX,E)),x0:1.12,x1:2.4,y0:.6,y1:1,xl:'field current (pu)',yl:'Stator current (pu)',xt:[1.2,1.5,1.8,2.2],yt:[.6,.7,.8,.9,1],upto:s.e5,col:h.C.power,on:0,off:0});
   h.big(h.fmt(s.I(s.e5)*100,0)+'%','of rated stator current',{on:0,off:.3,x:1200,y:730,col:h.C.power,size:110});
   h.note('Real power stays at 0.70 pu',{x:1200,y:860,size:30,col:h.C.good,align:'left',on:0,off:.8})}},
 {say:['Too weak, and the pull breaks.','The rotor slips out of step.'],show:'face',size:3.4,hold:1,blur:.008,fx:[['clunk',0,2.2]],
  cam:[[1.1,1,11,1.6,-.15,0,34],[1.9,.6,10.8,1.62,-.15,0,34]],
  act(s,f){const tb=2,t=Math.max(0,f.t),v=Math.max(0,t-tb),a=Math.PI/2-s.D15;
   const d=v>0?Math.PI/2+2*a/tb*v+.8*v*v:s.D15+a*(t/tb)**2;
   s.e6=v>0?s.PX-.1*f.smooth(v/1.2):s.PX/Math.sin(d);s.lost=d>2;
   s.pose(.3+.4*f.t,d,s.e6,f.T,!s.lost)},
  draw(h,f,s){h.bars([{label:'Field current',value:s.e6,max:2.5,text:h.fmt(s.e6,2)+' pu',col:s.e6<s.PX-.001?h.C.danger:h.C.power}],{x:1190,y:230,w:600,on:0,off:.1});
   h.note('This load needs at least 1.12 pu',{x:1190,y:420,size:30,col:h.C.dim,align:'left',on:0,off:.6});
   if(s.lost)h.note('Out of step',{x:1190,y:560,size:64,col:h.C.danger,align:'left',on:0,off:0})}},
 {say:['The turbine sets the real power.','The magnet sets the reactive power.'],show:'hall',mood:'hall',size:6,blur:.01,hold:1.6,fog:[14,48],fx:[['good',1,1]],
  cam:[[-6.8,2.8,6.6,-4,1.8,0,36],[-1.6,2.8,7.2,.2,1.8,0,36],[1.6,3,7.4,1,1.75,0,36]],
  act(s,f){for(const t of s.t)t.spin.rotation.x=f.T*8.5;s.g1.rotor.rotation.x=f.T*8.5},
  draw(h){h.end('The turbine sets the real power. The magnet sets the reactive power.')}}
]};
