// Film: how four diodes and one capacitor turn AC into nearly steady DC.
window.FILM={/*world*/mood:'lab',place:'lamps',
title:'From AC to steady DC',
build(k,u){const {PI,mix,clamp}=u,s={};
 // walk along a path at constant speed, q from 0 to 1
 const walk=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));
  return q=>{const d=q*L[L.length-1];let i=1;for(let n=1;n<L.length-1;n++)if(L[n]<d)i=n+1;
   const e=(d-L[i-1])/(L[i]-L[i-1]);return [0,1,2].map(j=>mix(pts[i-1][j],pts[i][j],e))}};
 k.set('board',g=>{s.stage=g;s.pg=u.page();s.plant=s.pg.build();
  // find the page's own dots (the parts that change place) and its capacitor group
  s.plant(.6);const all=[];g.traverse(q=>all.push([q,q.position.x,q.position.y,q.position.z]));s.plant(.9);
  s.old=all.filter(a=>Math.abs(a[0].position.x-a[1])+Math.abs(a[0].position.y-a[2])+Math.abs(a[0].position.z-a[3])>.0001).map(a=>a[0]);
  g.traverse(q=>{if(q.children&&q.children.length>0&&Math.abs(q.position.x-1.32)<.001)s.cap=q});
  // new dot paths that stay on the wires, copper tracks and diode leads
  const y=.08;
  const wire1=[[-1.55,.62,-.39],[-1.2,.55,-.62],[-.95,.4,-.68],[-.87,.2,-.665],[-.84,y,-.65]];
  const wire2=[[-1.55,.5,.39],[-1.15,.5,.55],[-.8,.42,.3],[-.66,.2,.09],[-.6,y,0]];
  const back=a=>a.slice().reverse();
  const right=z=>[[-.6,y,z],[-.57,.2,z],[-.46,.25,z],[.46,.25,z],[.57,.2,z],[.6,y,z]];
  const capway=[[1.32,y,-1.05],[1.32,y,-.25],[1.32,y,.25],[1.32,y,1.05]];
  s.qA=walk([...wire1,[-.84,y,-1.05],...right(-1.05),...capway,[.6,y,1.05],...back(right(.35)),...back(wire2)]);
  s.qB=walk([...wire2,...right(-.35),[.6,y,-1.05],...capway,...back(right(1.05)),[-.84,y,1.05],...back(wire1)]);
  const load=[[1.32,y,-1.05],[2.16,y,-1.05],[2.16,.37,-1],[2.16,.45,-.82],[2.16,.45,.82],[2.16,.37,1],[2.16,y,1.05],[1.32,y,1.05]];
  s.qL=walk(load);s.qC=walk([[1.32,y,-.25],...load,[1.32,y,.25]]);
  s.main=k.dots(40,.07,'glow:#ff9a3c');s.feed=k.dots(18,.075,'glow:#ffe08a');
  // the capacitor opened up, with its charge shown as a level
  const c=s.cut=k.group(1.32,0,0);
  k.cyl(.47,.12,'blue',0,.08,0,'y',c);k.cyl(.46,1.1,'glass',0,.69,0,'y',c);k.cyl(.47,.05,'steel',0,1.26,0,'y',c);
  k.ring(.45,.025,'blue',0,1.21,0,'y',c);
  s.charge=k.cyl(.4,1,'glow:#3f9dff',0,.5,0,'y',c)});
 // pol: 1 = D1 and D3 charge, -1 = D2 and D4 charge, 0 = the capacitor feeds the load alone
 s.show=(t,pol,T,turn,open,lev)=>{s.plant(t);s.old.forEach(d=>{d.visible=false});s.stage.rotation.y=turn;
  const P=pol<0?s.qB:s.qA,Q=pol?s.qL:s.qC;
  s.main.forEach((d,i)=>{const p=P((T*.12+i/40)%1);d.position.set(p[0],p[1],p[2]);d.visible=pol!==0});
  s.feed.forEach((d,i)=>{const p=Q((T*.14+i/18)%1);d.position.set(p[0],p[1],p[2]);d.visible=true});
  if(s.cap){const z=Math.max(.001,s.cap.scale.x*(1-open));s.cap.scale.set(z,z,z);s.cap.position.y=1.5*open;s.cap.visible=open<.98}
  s.cut.visible=open>0;const l=Math.max(.01,1.04*lev);s.charge.scale.y=l;s.charge.position.y=.15+l/2};
 // normal running, same timing as the page's glowing diodes
 s.live=(t,T)=>{const c=t/2,ph=c%1,on=ph>.22&&ph<.52;s.show(t,on?(Math.floor(c)%2?-1:1):0,T,0,0,1)};
 // the four diodes opened out into a clear circuit, with only a load
 k.set('bridge',()=>{
  k.box(9.4,.12,1.8,'darkSteel',0,-2.62,0);
  const w=(a,b,m)=>k.tube([a,b],.045,m||'copper');
  k.box(.55,3,.55,'darkSteel',-3.6,0,0);k.box(1.2,.35,.7,'steel',-3.6,1.6,0);k.box(1.2,.35,.7,'steel',-3.6,-1.6,0);
  k.coil(.5,1.4,8,.06,'copper',-3.6,0,0,'y');
  w([-3.6,.7,.5],[-3.1,.7,0]);w([-3.1,.7,0],[-1,.7,0]);
  // the lower wire is yellow and jumps over the left column in a wide arc
  const hop=[],halo=[];
  for(let i=0;i<=16;i++){const a=PI-i*PI/16;hop.push([-1+.34*Math.cos(a),-.7+.34*Math.sin(a),.42*Math.sin(a)]);if(i>4&&i<12)halo.push([-1+.34*Math.cos(a),-.7+.34*Math.sin(a),.42*Math.sin(a)-.14])}
  w([-3.6,-.7,.5],[-3.1,-.7,0],'yellow');w([-3.1,-.7,0],[-1.34,-.7,0],'yellow');k.tube(hop,.05,'yellow');k.tube(halo,.12,'black');w([-.66,-.7,0],[1,-.7,0],'yellow');
  w([-1,-2,0],[-1,2,0]);w([1,-2,0],[1,2,0]);w([-1,2,0],[3.2,2,0]);w([-1,-2,0],[3.2,-2,0]);w([3.2,2,0],[3.2,.8,0]);w([3.2,-2,0],[3.2,-.8,0]);
  // large balls only where wires really join, small ones just round the corners
  for(const p of [[-1,.7],[1,-.7],[1,2],[1,-2]])k.sphere(.11,'copper',p[0],p[1],0);
  for(const p of [[-1,2],[-1,-2],[3.2,2],[3.2,-2]])k.sphere(.046,'copper',p[0],p[1],0);
  k.box(.6,1.6,.5,'white',3.2,0,0);k.box(.64,.1,.54,'grey',3.2,.8,0);k.box(.64,.1,.54,'grey',3.2,-.8,0);
  // all four let current pass upward only; the white band is the exit end
  const diode=(x,y)=>{k.cyl(.27,.8,'black',x,y,0,'y');k.cyl(.28,.12,'white',x,y+.27,0,'y');
   const c=m=>{const q=k.cone(.17,.004,.34,m,x,y-.08,.3,'y');q.scale.z=.35;return q};
   return {off:c('grey'),on:c('glow:#ff9a2e'),r:k.ring(.29,.035,'glow:#ff9a2e',x,y-.36,0,'y')}};
  s.di=[diode(-1,1.35),diode(1,1.35),diode(1,-1.35),diode(-1,-1.35)];
  const arrow=(m,x,y,a)=>{const g=k.group(x,y,.1);k.box(1,.12,.06,m,-.2,0,0,g);k.cone(.2,.004,.4,m,.5,0,0,'x',g);g.rotation.z=a;return g};
  s.inA=arrow('glow:#ff9a2e',-2.1,1.15,0);s.outA=arrow('glow:#3fbf74',4.05,0,-PI/2);
  const load=[[3.2,2,0],[3.2,1,0],[3.2,.9,.42],[3.2,-.9,.42],[3.2,-1,0],[3.2,-2,0]];
  s.pA=walk([[-3.6,-.7,.6],[-3.6,.7,.6],[-3.1,.7,0],[-1,.7,0],[-1,2,0],...load,[1,-2,0],[1,-.7,0],...hop.slice().reverse(),[-3.1,-.7,0],[-3.6,-.7,.6]]);
  s.pB=walk([[-3.6,.7,.6],[-3.6,-.7,.6],[-3.1,-.7,0],...hop,[1,-.7,0],[1,2,0],...load,[-1,-2,0],[-1,.7,0],[-3.1,.7,0],[-3.6,.7,.6]]);
  s.dots=k.dots(34,.095,'glow:#ffb347')});
 // pol +1: D1 and D3 conduct, pol -1: D2 and D4 conduct
 s.flow=(pol,amp,T)=>{const live=amp>.03;
  s.di.forEach((d,i)=>{const on=live&&(pol>0?(i===0||i===2):(i===1||i===3));d.on.visible=on;d.r.visible=on;d.off.visible=!on});
  const P=pol>0?s.pA:s.pB,z=Math.max(.01,amp);
  s.dots.forEach((d,i)=>{const p=P((T*.07+i/34)%1);d.position.set(p[0],p[1],p[2]);d.scale.set(z,z,z);d.visible=live});
  s.inA.rotation.z=pol>0?0:PI;s.inA.scale.set(z,z,z);s.outA.scale.set(z,z,z);s.inA.visible=s.outA.visible=live};
 // voltage against time, newest value at the right, next to the capacitor level
 k.set('wave',()=>{
  k.box(6.1,.1,1.1,'darkSteel',-1.3,-1.56,0);
  s.N=72;s.lo=[];s.hi=[];
  for(let i=0;i<s.N;i++){const x=-4.16+i*.08;s.lo.push(k.box(.07,1,.8,'orange',x,0,0));s.hi.push(k.box(.07,1,.8,'blue',x,0,0))}
  s.raw=k.line('glow:#ff9a2e');s.out=k.line('glow:#5ab4ff');
  s.can=k.group(3.1,0,0);
  k.cyl(.86,.12,'black',0,-1.57,0,'y',s.can);k.cyl(.8,3.1,'glass',0,.04,0,'y',s.can);k.cyl(.82,.08,'steel',0,1.62,0,'y',s.can);
  s.level=k.cyl(.7,1,'glow:#3f9dff',0,0,0,'y',s.can)});
 s.wave=(T,fill,C)=>{const Vp=s.pg.o.Vp,Vr=s.pg.o.Vr*1000/C,A=[],B=[];let last=0;
  for(let i=0;i<s.N;i++){const x=-4.16+i*.08,q=(x-1.52)/1.9+T*.45+20,h=q-Math.floor(q);
   const r=Math.max(0,(Vp+1.4)*Math.abs(Math.cos(PI*h))-1.4),c=Math.max(r,Vp-Vr*h),v=r+(c-r)*fill;
   const a=Math.max(.002,3*r/Vp),b=Math.max(.002,3*(v-r)/Vp);
   s.lo[i].scale.y=a;s.lo[i].position.y=-1.5+a/2;
   s.hi[i].visible=fill>0&&b>.004;s.hi[i].scale.y=b;s.hi[i].position.y=-1.5+a+b/2;
   A.push([x,-1.5+a,.43]);B.push([x,-1.5+3*v/Vp,fill>0?.46:0]);last=v}
  s.raw.make(A,.03);s.out.make(B,fill>0?.05:.005);
  s.can.visible=fill>0;const w=Math.sqrt(C/1000)*Math.max(.01,fill);s.can.scale.set(w,1,w);
  const l=Math.max(.01,3*last/Vp);s.level.scale.y=l;s.level.position.y=-1.5+l/2;s.Vr=Vr;s.C=C};
 return s},
shots:[
 {say:['The current going into this board turns around {100 times|one hundred times} every second.','So why is the voltage coming out almost steady?'],show:'board',size:4,
  cam:[[-2.2,4,9.3,-.9,.6,0,35],[-.6,3.9,9.3,-.75,.55,0,35],[1.2,3.6,9.3,-.6,.5,0,35]],
  act(s,f){s.live(f.T*1.2,f.T)},
  draw(h,f){h.title('AC in, steady DC out','How four diodes and one capacitor do it')}},
 {say:['It starts with four diodes, which are one way valves for current.','Here, two of them open, and current runs down through the load.'],show:'bridge',size:4.8,fx:[['click',1,.2]],
  cam:[[-1.8,1.2,11.2,0,-.3,0,34],[.4,.9,11,0,-.3,0,34],[1.4,.8,11.2,0,-.3,0,34]],
  act(s,f){s.flow(1,f.on(1,.6,.2),f.T)},
  draw(h,f){h.tag('Diode',[-1,1.45,.3],{on:0,off:1,dx:-210,dy:-150,until:1});
   h.tag('Open',[-1,1.45,.3],{on:1,off:.5,dx:-210,dy:-150,col:h.C.power});h.tag('Open',[1,-1.35,.3],{on:1,off:.7,dx:110,dy:-70,col:h.C.power});h.tag('Load',[3.2,.75,.3],{on:1,off:1.6,dx:90,dy:-250,col:h.C.good})}},
 {say:['Then the input flips, and the other two take over.','Yet the current still runs down through the load.'],show:'bridge',size:4.8,hold:.4,fx:[['click',0,.35]],
  cam:[[1.4,.8,11.2,0,-.3,0,34],[2.4,.9,11,.2,-.3,0,34],[3,1,10.8,.3,-.3,0,34]],
  act(s,f){const e=f.t-f.at[0]-.35;s.flow(e<0?1:-1,f.smooth(f.clamp(.2+Math.abs(e)/.25)),f.T)},
  draw(h,f){h.tag('Input flipped',[-2.1,1.15,.1],{on:0,off:.4,dx:-150,dy:-170,col:h.C.power});h.tag('Open',[1,1.45,.3],{on:0,off:.7,dx:100,dy:-160,col:h.C.power});h.tag('Open',[-1,-1.35,.3],{on:0,off:.7,dx:-190,dy:40,col:h.C.power,until:1});h.tag('Same direction',[4.05,-.4,.1],{on:1,off:.6,dx:20,dy:290,col:h.C.good})}},
 {say:['The direction is fixed, but the voltage still drops to zero between peaks.'],show:'wave',size:4.6,hold:.6,
  cam:[[-2.6,2,11.6,-1.3,.8,0,34],[-.4,1.9,11.2,-1.3,.8,0,34]],
  act(s,f){s.wave(f.T,0,1000)},
  draw(h,f,s){h.big(h.fmt(s.pg.o.Vp,1)+' V','at each peak',{on:0,off:.4,x:110,y:220,col:h.C.power});h.big('0 V','between peaks',{on:0,off:2,x:700,y:220,col:h.C.danger});h.note('Slowed down',{x:1810,y:120,size:30,align:'right',col:h.C.dim,on:0,off:.4})}},
 {say:['This blue capacitor fills those gaps.','It fills up near each peak.','Then it feeds the load until the next one.'],show:'board',size:4.2,hold:.4,fx:[['rise',1,0]],
  cam:[[-1.6,4.4,10.6,-.5,.35,0,35],[-.8,4.1,9.2,-.5,.6,0,35],[-2.4,4.1,8.9,-.55,.6,0,35]],
  act(s,f){const a=f.at[1],b=f.at[2],c1=f.clamp((f.t-a)/(b-a)),c2=f.clamp((f.t-b)/Math.max(.1,f.d-b));
   // page time: charging happens between 0.44 and 1.04, then the load is fed alone until 2.44
   const p=f.t<a?f.mix(0,.43,f.clamp(f.t/a)):f.t<b?f.mix(.45,1.03,c1):f.mix(1.05,2.42,c2);
   const lev=f.t<a?f.mix(.75,.4,f.clamp(f.t/a)):f.t<b?f.mix(.4,1,f.smooth(c1)):f.mix(1,.4,c2);
   // the board turns so that the track from the capacitor to the load is in front
   s.turn=-Math.PI*f.on(0,1.5,0);s.volts=s.pg.o.Vp-s.pg.o.Vr*(1-lev)/.6;
   s.show(p,f.t>=a&&f.t<b?1:0,f.T,s.turn,f.on(0,.7,1.4),lev)},
  draw(h,f,s){const c=Math.cos(s.turn),n=Math.sin(s.turn);
   h.tag('Capacitor',[1.32*c,1.3,-1.32*n],{on:0,off:.3,dx:-260,dy:-130,col:h.C.water,until:1});
   h.big(h.fmt(s.volts,1)+' V','output voltage',{on:1,off:.1,x:110,y:220,col:h.C.water});
   h.tag('Charging',[0,.42,1.05],{on:1,off:.1,dx:50,dy:-400,col:h.C.power,until:2});
   h.tag('Diodes off',[0,.42,1.05],{on:2,off:.3,dx:50,dy:-400,col:h.C.dim});
   h.tag('Load',[-2.16,.65,0],{on:2,off:.3,dx:-230,dy:-110,col:h.C.good});
   h.note('Slowed down, level change exaggerated',{x:1810,y:120,size:30,align:'right',col:h.C.dim,on:1,off:.1})}},
 {say:['Now the voltage dips by only about {1.3 V|one point three volts}.','With half the capacitor, the dip doubles.'],show:'wave',size:4.8,hold:1.4,
  cam:[[-1.4,2,12.6,0,.9,0,34],[.2,1.9,12.4,0,.9,0,34],[1.2,1.9,12.4,0,.9,0,34]],
  act(s,f){s.wave(f.T,Math.max(.001,f.on(0,1.1,.1)),f.mix(1000,500,f.on(1,1.2,.3)))},
  draw(h,f,s){const more=s.C<990;h.big(h.fmt(s.Vr,1)+' V','dip between peaks',{on:0,off:.9,x:110,y:220,col:more?h.C.danger:h.C.good});h.big(h.fmt(s.C)+' µF','capacitor size',{on:0,off:1.4,x:700,y:220,col:h.C.water});h.tag('Charge level',[3.1,1.3,.6],{on:0,off:1.6,dx:130,dy:-190,col:h.C.water})}},
 {say:['Diodes set the direction, and the capacitor fills the gaps.'],show:'board',size:4,hold:1.6,
  cam:[[2,3.2,8.8,0,.2,0,34],[-2.6,3.8,9.2,0,.1,0,34]],
  act(s,f){s.live(f.T*1.2,f.T)},
  draw(h){h.end('Diodes set the direction. The capacitor fills the gaps.')}}
]};
