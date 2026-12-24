window.FILM={/*world*/moods:{plant:'hall',breaker:'lab',ring:'lab'},place:{plant:'hall',breaker:'lamps',ring:'lamps'},
title:'The current that goes missing',
build(k,u){const {PI}=u,s={};
 // points along a path, and small balls that move along it
 s.path=pts=>{const c=[0];for(let i=1;i<pts.length;i++)c.push(c[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));return {pts,c,L:c[c.length-1]}};
 s.flow=(dots,m,dist,show)=>{dots.forEach((d,n)=>{d.visible=show;const L=((dist/m.L+n/dots.length)%1)*m.L;let i=1;for(let j=1;j<m.c.length-1;j++)if(m.c[j]<L)i=j+1;
  const f=(L-m.c[i-1])/Math.max(1e-6,m.c[i]-m.c[i-1]),a=m.pts[i-1],b=m.pts[i];d.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f)})};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // find the drill chuck by comparing two moments
  s.plant(6.1);const all=[];g.traverse(q=>all.push([q,q.rotation.x]));s.plant(6.5);
  const turned=all.filter(a=>Math.abs(a[0].rotation.x-a[1])>.3);s.chuck=turned.length?turned[0][0]:null;
  s.bolt=k.bolt();s.fl=k.light(1.4,.7,.8,'#ffb060')});
 // loops of the page's own motion, chosen so that the moving balls repeat without a jump
 s.go=(mode,T,e,turn)=>{
  if(mode==='before')s.plant(6+T%1.923077);
  else if(mode==='fault')s.plant(T%2.644231);
  else s.plant(3+Math.min(.9,e+.001));
  if(s.chuck)s.chuck.rotation.x=turn};
 // an ordinary breaker, cut open
 k.set('breaker',()=>{
  k.box(6,3.6,.2,'grey',0,.1,-.6);k.box(6.16,.16,1.1,'darkSteel',0,-1.7,-.15);
  k.box(2.7,.16,1.1,'darkSteel',-1.73,1.9,-.15);k.box(2.5,.16,1.1,'darkSteel',1.83,1.9,-.15);
  k.box(.16,1.35,1.1,'darkSteel',-3,1.22,-.15);k.box(.16,1.75,1.1,'darkSteel',-3,-.82,-.15);
  k.box(.16,2,1.1,'darkSteel',3,.9,-.15);k.box(.16,1.1,1.1,'darkSteel',3,-1.15,-.15);
  k.tube([[-4.3,.3,.2],[-3.4,.3,.2],[-2.5,.3,.2]],.13,'black');k.box(.5,.5,.5,'brass',-2.45,.3,-.02);k.cyl(.13,.12,'steel',-2.45,.58,-.02,'y');
  k.box(2,.08,.5,'brass',-1.25,.34,0);k.box(2,.08,.5,'steel',-1.25,.26,0);
  k.tube([[-.3,.3,0],[0,.55,0],[.32,.35,0]],.08,'copper');
  k.box(1.6,.12,.36,'copper',1.125,.125,0).rotation.z=-.222;
  k.cyl(.12,.8,'steel',.35,.3,-.1,'z');
  k.cyl(.16,.12,'brass',1.9,-.13,0,'y');k.cyl(.16,.12,'brass',1.9,-.26,0,'y');
  k.box(1,.1,.4,'copper',2.25,-.37,0);k.tube([[2.6,-.37,.2],[3.4,-.37,.2],[4.3,-.37,.2]],.13,'black');
  k.tube([[.12,1.5,0],[.2,.9,0],[.35,.3,0]],.05,'steel');
  const h=k.group(.1,1.75,0);k.box(.5,1.2,.5,'black',0,.35,0,h);k.cyl(.3,.55,'black',0,-.2,0,'z',h);h.rotation.z=-.25;
  s.bp=s.path([[-4.3,.3,.3],[-.3,.3,.3],[0,.55,.2],[.32,.35,.26],[1.9,-.03,.26],[1.95,-.37,.28],[4.3,-.37,.3]]);
  s.bd=k.dots(22,.14,'glow:#ff4a3a')});
 // the sensing ring, much larger
 k.set('ring',()=>{
  k.box(5.4,4.8,.12,'grey',.6,.05,-2.36);k.box(7.4,.25,3.8,'concrete',-.4,-2.45,-.4);
  k.box(.5,.5,.4,'black',0,0,-2.12);
  k.ring(1.5,.4,'darkSteel',0,0,0,'x');
  for(let i=0;i<26;i++){const g=k.group(0,0,0);g.rotation.x=i*2*PI/26;k.ring(.47,.055,'copper',0,1.5,0,'z',g)}
  k.tube([[-4.2,0,.36],[0,0,.36],[4.4,0,.36]],.16,'black');k.tube([[-4.2,0,-.36],[0,0,-.36],[4.4,0,-.36]],.16,'white');
  // earth wire from the floor to the neutral, on the source side
  k.box(.5,.14,.5,'steel',-3,-2.27,.7);k.tube([[-3,-2.2,.7],[-3,-1.7,.35],[-3,-.9,-.2],[-3,0,-.36]],.09,'green');k.sphere(.24,'brass',-3,0,-.36);
  // circuit board and the two ends of the winding
  k.box(1.6,1.1,.08,'green',2.1,1.4,-2.2);k.box(.55,.4,.14,'black',2.3,1.35,-2.1);for(let i=0;i<3;i++)k.cyl(.07,.2,'blue',1.65+i*.22,1.75,-2.07,'z');
  for(const q of [0,.2])k.tube([[q-.1,1.42,-1.42],[.6,1.75-q,-1.85],[1.1,1.6-q,-2.05],[1.5,1.4-q,-2.1]],.045,'yellow');
  s.ph=s.path([[-4.2,0,.36],[4.4,0,.36]]);s.pn=s.path([[4.4,0,-.36],[-4.2,0,-.36]]);
  s.pm=s.path([[3.2,-2.17,.95],[-2.8,-2.17,.95],[-3,-2.05,.72],[-3,-1.7,.46],[-3,-.9,-.08],[-3,0,-.3],[-4.2,0,-.3]]);
  s.ps=s.path([[-.1,1.44,-1.38],[.6,1.75,-1.8],[1.1,1.6,-2],[1.5,1.4,-2.05]]);
  s.dh=k.dots(15,.22,'glow:#ff4a3a');s.dn=k.dots(15,.22,'glow:#3a8cff');s.dm=k.dots(18,.14,'glow:#ff9a1f');s.ds=k.dots(5,.09,'glow:#ffe08a');
  // field arrows: for current toward +x the field turns from +y toward +z
  const set=(n,m,r,back)=>{const w=k.group(0,0,0),a=[];for(let i=0;i<n;i++){const g=k.group(0,0,0,w);g.rotation.x=i*2*PI/n;const h=k.group(.66,r,0,g);if(back)h.rotation.y=PI;k.arrow(.06,.6,m,0,0,0,'z',h);a.push(h)}
   return {w,show(v,ang){w.visible=v>.01;w.rotation.x=ang;a.forEach(h=>h.scale.setScalar(Math.max(.01,v)))}}};
  s.fh=set(6,'glow:#ff4a3a',1.75,false);s.fn=set(6,'glow:#3a8cff',1.3,true);s.fd=set(8,'glow:#a45cff',1.5,false);
  s.rl=k.light(1.6,.8,1.8,'#a45cff')});
 return s},
shots:[
 {say:['This drill works fine, until a loose wire touches its metal case.','Now the person is part of the circuit.'],show:'plant',size:5,fx:[['spark',0,2.5]],
  cam:[[-1,2,11.4,-3,.1,0,35],[1.4,1.5,8.4,-.3,.1,0,34],[2.4,1.2,6.6,1.5,0,0,34]],
  act(s,f){const e=f.t-f.at[0]-2.5,on=e>0;s.go(on?'fault':'before',f.T,0,f.T*9);
   const z=on&&e<.5;s.bolt.show(z);if(z)s.bolt.make([1.27,.24,.14],[1.38,.5,.2],f.T,.07,.012);if(on)s.fl.intensity=10*Math.exp(-e*4)},
  draw(h,f){h.title('The missing current','How a GFCI finds a fault');h.tag('Current in the body',[.42,.72,.53],{on:1,off:.7,dx:-330,dy:-190,col:h.C.power})}},
 {say:['{120 V|One hundred twenty volts} push {30 mA|thirty milliamps} through the body, the shoes and the floor.','Would anything notice?'],show:'plant',size:5,hold:.3,
  cam:[[2.4,1.2,6.6,1.5,0,0,34],[1.7,1.1,7.2,1.3,-.2,0,34],[.8,1.5,10.4,.2,-.1,0,34]],
  act(s,f){s.bolt.show(false);s.go('fault',f.T,0,f.T*9)},
  draw(h,f){h.big('30 mA','through the body',{on:0,off:1.4,x:1420,y:220,col:h.C.power});h.tag('Shoes and floor',[.45,-1.42,.36],{on:0,off:3.2,dx:420,dy:-70,col:h.C.power})}},
 {say:['A standard {15 A|fifteen amp} breaker sees only {8 A|eight amps}, so it stays on.'],show:'breaker',size:4.4,hold:.4,
  cam:[[-.6,1.6,11.2,-2.2,.1,0,34],[.6,1.3,10.6,-2.1,.1,0,34]],
  act(s,f){s.flow(s.bd,s.bp,f.T*1.2,true)},
  draw(h,f){h.bars([{label:'Current now',value:8,max:16,text:'8 A',col:h.C.good},{label:'Breaker rating',value:15,max:16,text:'15 A',col:h.C.dim}],{x:110,y:180,w:470,on:0,off:.5});
   h.tag('Contacts stay closed',[1.9,-.2,.18],{on:0,off:3,dx:-190,dy:210,col:h.C.danger})}},
 {say:['A {GFCI|G F C I} passes both wires through one ring.','Equal currents go out and back, so their magnetic fields cancel.'],show:'ring',size:4.6,hold:.4,
  cam:[[3.2,1.7,11.7,-1.8,-.65,0,34],[4.2,2,11.3,-1.8,-.65,0,34],[4.8,2.2,11,-1.8,-.65,0,34]],
  act(s,f){s.flow(s.dh,s.ph,f.T*.9,true);s.flow(s.dn,s.pn,f.T*.9,true);s.flow(s.dm,s.pm,0,false);s.flow(s.ds,s.ps,0,false);
   const v=f.on(1,.6,0)*(1-f.on(1,1.1,2.5));s.fh.show(v,f.T*.6);s.fn.show(v,-f.T*.6);s.fd.show(0,0)},
  draw(h,f){h.big('8 A','out, before the fault',{on:0,off:1.2,x:110,y:220,col:h.C.danger});h.big('8 A','back, before the fault',{on:0,off:1.7,x:110,y:430,col:h.C.water});
   h.tag('Sensing ring',[0,1.9,.3],{on:0,off:1.6,dx:-230,dy:-60})}},
 {say:['But now some current returns through the floor, outside the ring.','The difference leaves a magnetic field, and the coil senses it.'],show:'ring',size:4.6,hold:.3,fx:[['rise',1,.2]],
  cam:[[4.8,2.2,11,-1.8,-.65,0,34],[4.4,2,11,-1.8,-.65,0,34],[4.4,1.9,10.2,-1.6,-.5,0,34]],
  act(s,f){s.flow(s.dh,s.ph,f.T*.9,true);s.flow(s.dn,s.pn,f.T*.9,true);s.flow(s.dm,s.pm,f.T*1.1,f.t>f.at[0]+.4);
   const v=f.on(1,.8,.2);s.fh.show(0,0);s.fn.show(0,0);s.fd.show(v,f.T*.7);s.flow(s.ds,s.ps,f.T*.9,f.t>f.at[1]+1.8);s.rl.intensity=7*v},
  draw(h,f){h.big('8 A','out',{on:0,x:110,y:220,col:h.C.danger});h.big('7.97 A','back through the ring',{on:0,off:.8,x:110,y:430,col:h.C.water});
   h.tag('30 mA outside the ring',[-1.2,-2.17,.95],{on:0,off:1.6,dx:-420,dy:-90,col:h.C.power});h.tag('Field in the ring',[.66,1.5,0],{on:1,off:.7,dx:-300,dy:-120,col:'#a45cff'})}},
 {say:['The missing current is five times the trip level.','The contacts must open within {0.56 s|zero point five six seconds}.'],show:'plant',size:5,hold:.5,fx:[['click',1,.9]],
  cam:[[-3.9,1.3,5.8,-3.4,0,0,34],[-3.5,1,5.1,-3.3,-.05,0,34],[-3.3,.8,4.7,-3.1,-.1,0,34]],
  act(s,f){s.bolt.show(false);const e=f.t-f.at[1]-.9;if(e>0)s.go('open',f.T,e,(f.T-e)*9);else s.go('fault',f.T,0,f.T*9)},
  draw(h,f){h.big('5×','the 6 mA trip level',{on:0,off:1.2,x:110,y:220,col:h.C.power});h.big('0.56 s','longest allowed trip time',{on:1,off:.3,x:110,y:430,col:h.C.good});
   h.tag('Contacts open',[-1.82,.03,.2],{on:1,off:1.2,dx:170,dy:-230,col:h.C.good})}},
 {say:['This cannot make the shock smaller.','It can only make it shorter.'],show:'plant',size:5,hold:1.6,
  cam:[[-1.4,1.3,7.6,-1.4,0,0,34],[1.6,2.4,11.2,-.8,0,0,34]],
  act(s,f){s.bolt.show(false);s.go('open',f.T,.9,0)},
  draw(h){h.end('A GFCI does not limit the current. It limits the time.')}}
]};
