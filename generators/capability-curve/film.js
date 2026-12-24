// Film: which part of a generator reaches its limit first when it supports the grid.
window.FILM={title:'What gets hot first?',music:'tension',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp}=u,TAU=2*PI,s={};
 // ---------- numbers, same formulas as the page ----------
 const X=1.8,Em=Math.hypot(1+Math.sqrt(1-.85*.85)*X,.85*X);
 s.calc=(P,Q)=>({st:Math.hypot(P,Q),fi:Math.hypot(1+Q*X,P*X)/Em,d:Math.atan2(P*X,1+Q*X)});
 s.qf=p=>(Math.sqrt(Math.max(0,Em*Em-p*p*X*X))-1)/X;
 s.qa=p=>p/Math.tan(75*PI/180)-1/X;
 // a winding is made once for each heat level, and only one level is visible at a time
 const HOT=['paint:#b8481c:.4','paint:#e04a14:.4','neon:#ff5214:2','neon:#ff5a1e:4'];
 const levels=(mats,parent,make)=>mats.map(m=>{const g=k.group(0,0,0,parent);make(g,m);g.visible=false;return g});
 const pick=(set,n)=>set.forEach((g,i)=>{g.visible=i===n});
 const step=load=>[.9,.94,.97,.99].filter(x=>load>=x).length;
 // ---------- 1. turbine hall ----------
 k.set('hall',()=>{k.hall({x0:-10.5,x1:7,z:-4.6,n:7});k.box(15.2,.34,3.7,'concrete',-2.4,.17,0);for(const e of [-1,1])k.box(15.2,.05,.12,'paint:#e5a823:.5',-2.4,.36,e*1.78);
  s.t=[k.turbine({x:-7.7,len:1.7,r0:.42,r1:.72,n:5,double:false,paint:'paint:#5d6a76:.42',hub:.24}),k.turbine({x:-5.1,len:2.35,r1:1.2}),k.turbine({x:-2.3,len:2.35,r1:1.2})];
  s.g1=k.generator({x:1.55});s.lamp=k.light(1.2,2.4,2,'#ff6a2a')});
 // ---------- 2. the page's machine, with windings that can glow ----------
 k.set('page',()=>{s.pg=u.page();s.plant=s.pg.build();
  const rad=PI/180,at=(x,r,a)=>[x,r*Math.sin(a*rad),-r*Math.cos(a*rad)];
  const stator=(g,m)=>{for(let i=0;i<24;i++){const c=97.5+15*i,open=c<180,q=at(0,.9,c),len=open?1.94:3.36,b=k.round(len,.2,.087,.02,m,open?-.71:0,q[1],q[2],g);b.rotation.x=(c-90)*rad;
   for(const e of [-1,1]){if(e>0&&(open||c+22>=450))continue;k.tube([at(e*1.6,.9,c),at(e*1.76,.95,c+4),at(e*1.9,1.03,c+13),at(e*2.02,1.08,c+22)],.053,m,g)}}};
  const field=(g,m)=>{for(let j=0;j<2;j++)for(let i=0;i<8;i++){const a=PI/2+j*PI+(i-3.5)*.2,b=k.round(3.2,.085,.082,.015,m,0,.63*Math.cos(a),.63*Math.sin(a),g);b.rotation.x=a}};
  s.pr=k.group(0,0,0);const still=k.group(0,0,0);
  s.pS=levels(HOT,still,stator);s.pF=levels(HOT,s.pr,field);
  s.cS=levels(['paint:#2f6fb8:.4','neon:#2f8cff:2'],still,stator);s.cF=levels(['paint:#d98a35:.4','neon:#ff9a35:2'],s.pr,field)});
 s.spin=T=>{s.plant(T);s.pr.rotation.x=T*1.3};
 s.warm=(T,o)=>{s.spin(T);pick(s.cS,-1);pick(s.cF,-1);pick(s.pS,step(o.st)-1);pick(s.pF,step(o.fi)-1)};
 s.show=(T,a,b)=>{const n=x=>x>.6?1:x>.15?0:-1;s.spin(T);pick(s.pS,-1);pick(s.pF,-1);pick(s.cS,n(a));pick(s.cF,n(b))};
 // ---------- 3. generator, line and city ----------
 k.set('flow',()=>{s.fg=k.generator({x:-5.2});k.box(8.4,.24,3.4,'concrete',-4.8,.12,0);
  s.tw=k.tower({x:1.2,h:4.6,ry:PI/2});s.city=k.city({x:7.4,z:-.8,w:6.4,d:6,tall:2.3});s.real=[];s.reac=[];
  for(const e of [-1,1])k.insulator(.6,.13,'brown',-4.4,3.1,e*.45,'y');
  for(let j=0;j<6;j++){const L=j>>1;if(L===1)continue;const a=s.tw.hang[j],col=L?'#4fb4ff':'#ff9a35',st=[-4.4,3.55,(j%2?1:-1)*.45],en=[5,1.2+.35*(L?0:1),a[2]*.6];
   const w=[k.pulse(k.sag(st,a,.25),.026,col,{n:3,gain:9,base:.35,len:.3}),k.pulse(k.sag(a,en,.25),.026,col,{n:2,gain:9,base:.35,len:.3})];(L?s.reac:s.real).push(...w)}
  s.hR=s.tw.hang[1];s.hQ=s.tw.hang[5]});
 // ---------- 4. looking along the shaft ----------
 k.set('face',()=>{const o=s.fo={},ALL=['copper',...HOT];
  k.pipe(2.52,2.34,1.2,'paint:#1b5c98:.4',0,0,-.1,'z');k.pipe(2.34,2,1,'metal:#8b97a3:.42',0,0,-.1,'z');
  for(const x of [-1.25,1.25])k.round(.8,.7,1.1,.08,'paint:#1b5c98:.4',x,-2.45,-.1);k.round(4.4,.16,1.7,.04,'concrete',0,-2.86,-.1);
  for(let i=0;i<24;i++){const g=k.group(0,0,0);g.rotation.z=i*TAU/24;k.round(.55,.17,1,.02,'metal:#8b97a3:.42',1.76,0,-.1,g)}
  o.sm=levels(ALL,k.group(0,0,0),(p,m)=>{for(let i=0;i<24;i++){const c=k.group(0,0,0,p);c.rotation.z=(i+.5)*TAU/24;k.round(.2,.2,1.16,.04,m,1.63,0,-.02,c);k.round(.2,.22,1.16,.04,m,1.87,0,-.02,c)}});
  const r=o.rotor=k.group(0,0,-.1);k.cyl(1.36,1,'metal:#7c8792:.35',0,0,0,'z',r);k.cyl(.3,2,'steel',0,0,.1,'z',r);
  for(let q=0;q<2;q++){const p=[];for(let i=-10;i<=10;i++){const a=q*PI+i/10*.6;p.push([1.38*Math.cos(a),1.38*Math.sin(a)])}for(let i=10;i>=-10;i--){const a=q*PI+i/10*.6;p.push([1.02*Math.cos(a),1.02*Math.sin(a)])}k.plate(p,1.06,q?'paint:#2a66c4:.35':'paint:#cf3f2e:.35',0,0,0,r)}
  o.fm=levels(ALL,r,(p,m)=>{for(let q=0;q<2;q++)for(let i=0;i<8;i++){const g=k.group(0,0,0,p);g.rotation.z=PI/2+q*PI+(i-3.5)*.2;k.round(.24,.14,1.18,.03,m,1.19,0,0,g)}});
  // field lines: out of the north pole, round through the steel, into the south pole
  o.lines=[];for(const e of [-1,1])[.12,.32,.52].forEach((f,i)=>{const A=e*f,B=e*(PI-f),ry=2.28-.09*i,pts=[],at=(a,q)=>pts.push([q*Math.cos(a),q*Math.sin(a),.78]);at(A,.6);at(A,1.1);at(A,1.45);at(A,1.8);for(let j=0;j<=12;j++)at(mix(A+e*.12,B-e*.12,j/12),ry);at(B,1.8);at(B,1.45);at(B,1.1);at(B,.6);o.lines.push(k.pulse(pts,.016,'#8fe3ff',{n:5,gain:5,base:.4,len:.5,in:r,seg:140}))});
  o.ref=k.group(0,0,.95);k.arrow(.045,1.2,'neon:#4fb4ff:3',.35,0,0,'x',o.ref);
  o.mark=k.group(0,0,1);k.arrow(.045,1.2,'neon:#ffb44a:3',.35,0,0,'x',o.mark);
  o.arc=k.slice('#ffb44a',null,.5);o.over=k.slice('#ff3b30',null,.75)});
 s.pose=(ref,o,T,ang)=>{const F=s.fo,lim=75*PI/180;F.rotor.rotation.z=ref+o.d;pick(F.sm,step(o.st));pick(F.fm,step(o.fi));const q=clamp((o.fi-.42)/.58);for(const l of F.lines)l.run(T*.5,.08+.92*q);
  F.ref.visible=F.mark.visible=F.arc.mesh.visible=ang;F.over.mesh.visible=ang&&o.d>lim;F.ref.rotation.z=ref;F.mark.rotation.z=ref+o.d;
  if(ang){F.arc.make(.45,.85,ref,ref+Math.min(o.d,lim),.9);if(o.d>lim)F.over.make(.45,.95,ref+lim,ref+o.d,.92)}};
 // ---------- 5. the map of safe working points ----------
 k.set('map',()=>{const Z=3.6,pt=(q,p)=>[q*Z,p*Z,.14];s.pt=pt;
  k.round(7.2,4.7,.14,.06,'paint:#141d27:.45',.35,1.8,-.2);k.round(7.6,.2,1.3,.05,'metal:#76828e:.4',.35,-.6,-.1);
  for(let i=-4;i<=4;i++)k.box(.012,Z,.012,'paint:#34475a:.6',i*.2*Z,Z/2,-.11);for(let i=1;i<=5;i++)k.box(2*Z*.9,.012,.012,'paint:#34475a:.6',.1,i*.2*Z,-.11);
  const L=[],R=[],N=80;for(let i=0;i<=N;i++){const p=i/N*.999,c=Math.sqrt(1-p*p);L.push([Math.max(-c,s.qa(p))*Z,p*Z]);R.push([Math.min(c,s.qf(p))*Z,p*Z])}
  k.plate(L.concat(R.reverse()),.1,'paint:#1f7a4c:.45',0,0,0);
  k.box(6.6,.03,.03,'neon:#c8d4e0:2',.2,0,.08);k.box(.03,Z+.3,.03,'neon:#c8d4e0:2',0,Z/2+.1,.08);
  const f=[],a=[],c=[];for(let i=0;i<=24;i++){f.push(pt(s.qf(.85*i/24),.85*i/24));a.push(pt(s.qa(.956*i/24),.956*i/24));const w=mix(Math.asin(.85),PI-Math.asin(.956),i/24);c.push(pt(Math.cos(w),Math.sin(w)))}
  const op={n:3,gain:6,base:.5,len:.4};s.eF=k.pulse(f,.035,'#ff5a3a',op);s.eA=k.pulse(a,.035,'#ffb44a',op);s.eS=k.pulse(c,.035,'#4fb4ff',op);
  s.dot=k.sphere(.11,'neon:#ffffff:4',0,0,.22)});
 return s},
shots:[
 {say:['This generator can overheat without doing any extra work.','So which part gets too hot first?'],show:'hall',mood:'hall',size:6,blur:.01,hold:.4,fx:[['hum',0,.1]],fog:[14,48],
  cam:[[-8.6,2.6,6.2,-3.6,1.8,0,36],[-3.4,2.5,6.6,-.4,1.8,0,36],[.2,2.7,6,1.3,1.75,0,34]],
  act(s,f){for(const t of s.t)t.spin.rotation.x=f.T*8.5;s.g1.rotor.rotation.x=f.T*8.5;s.lamp.intensity=14*f.on(0,2.4,.8)},
  draw(h){h.title('What gets hot first?','The limits of a power station generator')}},
 {say:['The stator winding carries the output current.','The rotor winding carries the current that makes it a magnet.'],show:'page',mood:'studio',size:4.4,blur:.007,hold:.3,
  cam:[[-4.2,3.5,7.4,-.3,.1,0,34],[-1.2,3.7,7.2,-.1,.1,0,33],[1.8,3.3,6.4,.1,.1,0,33]],
  act(s,f){const b=f.on(1,.8,0);s.show(f.T,f.on(0,.8,.1)*(1-.75*b),b)},
  draw(h){h.tag('Stator winding',[-.3,.61,.79],{on:0,off:.3,dx:-330,dy:-250,col:h.C.water,sub:'stays still, output current'});h.tag('Rotor winding',[.7,.46,.47],{on:1,off:.2,dx:290,dy:-260,col:h.C.power,sub:'turns, makes the magnet'})}},
 {say:['Real power flows one way and does work.','Reactive power swings back and forth to support the grid voltage.'],show:'flow',mood:'night',size:9,blur:.006,exposure:1.35,bloom:1.2,hold:.3,fog:[20,64],
  cam:[[-6.4,3.2,10.4,-2.6,2.3,0,37],[-1.2,3.4,13,.4,2.3,0,37],[1.4,3.6,14.4,1,2.2,0,37]],
  act(s,f){s.fg.rotor.rotation.x=f.T*8.5;s.city.power(1);const b=f.on(1,.8,-.1);s.real.forEach(w=>w.run(f.T*.8,1-.45*b));s.reac.forEach(w=>w.run(.3*Math.sin(f.T*2.8),.1+.9*b))},
  draw(h,f,s){h.tag('Real power, 450 MW',s.hR,{on:0,off:.4,dx:-420,dy:-150,col:h.C.power,sub:'one way, to the city'});h.tag('Reactive power, 240 Mvar',s.hQ,{on:1,off:.2,dx:190,dy:-190,col:h.C.water,sub:'back and forth'});h.note('Both share the same wires',{on:1,off:1.4,x:960,y:880,size:28,col:h.C.dim})}},
 {say:['Keep real power the same, but supply more reactive power.','That takes a stronger magnet, so the rotor winding heats up.','It hits its limit first, with the stator at {96%|ninety six percent}.'],show:'face',mood:'studio',size:3.4,blur:.006,hold:.6,fx:[['rise',0,.8],['clunk',2,.4]],
  cam:[[.8,1.2,10.9,1.85,-.15,0,34],[1.8,.8,10.4,1.85,-.15,0,34],[2.5,.5,10,1.85,-.15,0,34]],
  act(s,f){const q=f.smooth(f.clamp((f.t-f.at[0]-.7)/(f.at[2]+.4-f.at[0]-.7)));s.Q=f.mix(.4,s.qf(.75),q);s.o=s.calc(.75,s.Q);s.pose(f.T*.5,s.o,f.T,false)},
  draw(h,f,s){const o=s.o,hot=o.fi>.998;h.big(h.fmt(s.Q*600,0)+' Mvar','reactive power supplied',{on:0,off:.2,x:1180,y:220,col:h.C.water,size:92});
   h.bars([{label:'Rotor winding, share of limit',value:o.fi,max:1,text:h.fmt(o.fi*100,0)+'%',col:hot?h.C.danger:h.C.power},{label:'Stator winding, share of limit',value:o.st,max:1,text:h.fmt(o.st*100,0)+'%',col:h.C.water}],{x:1180,y:400,w:600,on:0,off:.4});
   h.note('Real power stays at 450 MW',{on:0,off:.8,x:1480,y:700,size:30,col:h.C.dim})}},
 {say:['Take in reactive power instead, and the magnet gets weak.','The rotor stays cooler, but swings too far ahead.'],show:'face',mood:'deep',size:3.4,blur:.005,hold:.8,exposure:1.15,
  cam:[[2.4,.6,10.6,1.85,-.15,0,34],[1.6,.8,10.2,1.85,-.15,0,34]],
  act(s,f){const a=f.smooth(f.clamp((f.t-f.at[0]-.3)/(f.at[1]-f.at[0]-.3))),b=f.on(1,2.4,.4);s.Q=f.mix(f.mix(.4,-.2,a),-.42,b);s.o=s.calc(.75,s.Q);s.rf=f.t*.1;s.pose(s.rf,s.o,f.T,true)},
  draw(h,f,s){const o=s.o,g=o.d*180/Math.PI,a=s.rf,b=a+o.d;
   h.big(h.fmt(g,0)+'°','rotor angle, limit 75°',{on:0,off:.2,x:1180,y:220,col:g>75?h.C.danger:h.C.power,size:110});
   h.bars([{label:'Rotor winding, share of limit',value:o.fi,max:1,text:h.fmt(o.fi*100,0)+'%',col:h.C.good}],{x:1180,y:420,w:600,on:0,off:.4});
   h.note((s.Q>=0?'Supplying ':'Taking in ')+h.fmt(Math.abs(s.Q)*600,0)+' Mvar',{on:0,off:.4,x:1480,y:640,size:32,col:h.C.water});
   h.tag('Grid',[1.1*Math.cos(a),1.1*Math.sin(a),.95],{on:0,off:.5,dx:130,dy:320,col:h.C.water});h.tag('Rotor',[1.1*Math.cos(b),1.1*Math.sin(b),1],{on:0,off:.8,dx:-60,dy:-310,col:h.C.power})}},
 {say:['Together, three limits draw a map of safe operation.'],show:'map',mood:'studio',size:4,blur:.004,hold:1.5,
  cam:[[-1.6,2.3,9.8,.4,1.45,0,35],[1.2,2.1,9.3,.4,1.45,0,35]],
  act(s,f){s.eF.run(f.T*.35,f.on(0,.6,.2));s.eS.run(f.T*.35,f.on(0,.6,.8));s.eA.run(f.T*.35,f.on(0,.6,1.4));
   const a=f.smooth(f.clamp((f.t-.4)/1.4)),b=f.smooth(f.clamp((f.t-2)/2)),q=f.mix(f.mix(.4,.56,a),-.3,b),p=s.pt(q,.75);s.dot.position.set(p[0],p[1],.24)},
  draw(h,f,s){h.tag('Rotor winding limit',s.pt(s.qf(.4),.4),{on:0,off:.3,dx:150,dy:-60,col:h.C.danger});h.tag('Stator winding limit',s.pt(.3,Math.sqrt(1-.09)),{on:0,off:.9,dx:230,dy:-90,col:h.C.water});h.tag('Rotor angle limit',s.pt(s.qa(.5),.5),{on:0,off:1.5,dx:-400,dy:-90,col:h.C.power});
   h.note('Up: real power.  Sideways: reactive power.',{on:0,off:1.8,x:960,y:890,size:28,col:h.C.dim})}},
 {say:['Near full real power, the stator heats first.','Below that, it is the rotor.'],show:'page',mood:'hall',size:4.4,blur:.006,bloom:1.15,hold:1.6,fx:[['good',1,1.2]],
  cam:[[2.2,3.5,7.2,.1,.1,0,34],[-.4,3.6,6.9,0,.1,0,33],[-2.4,3.4,7,-.1,.1,0,33]],
  act(s,f){const a=f.on(0,1.2,.2),b=f.on(1,.9,-.2),A=s.calc(.95,Math.sqrt(1-.95*.95)),B=s.calc(.6,s.qf(.6)),lo=.84;s.warm(f.T,{st:f.mix(f.mix(lo,A.st,a),B.st,b),fi:f.mix(f.mix(lo,A.fi,a),B.fi,b)})},
  draw(h,f){if(f.t<f.at[1]-.1)h.tag('Stator winding first',[-.3,.61,.79],{on:0,off:.5,dx:-330,dy:-250,col:h.C.danger,sub:'at 95% real power'});else h.tag('Rotor winding first',[.7,.46,.47],{on:1,off:.1,dx:290,dy:-260,col:h.C.danger,sub:'at 60% real power'});
   h.end('High real power heats the stator first. Extra reactive power at lower load heats the rotor first.')}}
]};
