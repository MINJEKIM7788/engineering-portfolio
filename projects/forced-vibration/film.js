// Film: why a small push at the natural frequency moves a heavy block so far.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',rig:'lamps',calm:'hall'},
title:'Why small pushes add up',
build(k,u){const {PI}=u,s={SC:.075,SLOW:8};
 // the same formulas as the page: mass 20 kg, stiffness 40 kN/m, force 60 N
 s.res=(f,c)=>{const K=40000,m=20,fn=Math.sqrt(K/m)/(2*PI),z=c/(2*Math.sqrt(K*m)),r=f/fn,a=1-r*r,b=2*z*r,M=1/Math.sqrt(a*a+b*b);
  return {fn,z,M,X:60/K*M*1000,phi:Math.atan2(b,a)}};
 s.st=60/40000*1000;s.w=f=>2*PI*f/s.SLOW;
 k.set('plant',()=>{s.pg=u.page({f:7.1});s.plant=s.pg.build()});
 k.set('calm',()=>{s.pg2=u.page({f:7.1,c:800});s.calm=s.pg2.build()});
 // close-up: one spring, one damper that can be seen through, and a scale
 k.set('rig',()=>{
  // an arrow is never shorter than half a unit, and it hides while the force or speed changes direction
  // it returns the height of its middle, so a label can stay on it
  const arrow=(m,p,x,z)=>{const g=k.group(x,0,z,p);k.cyl(.08,.7,m,0,.35,0,'y',g);k.cone(.2,.004,.32,m,0,.84,0,'y',g);
   return (y,L,touch)=>{const n=.5+.5*Math.abs(L),lo=touch?y:y-n/2;g.visible=Math.abs(L)>.15;g.scale.y=n;g.rotation.z=L<0?PI:0;g.position.y=L<0?lo+n:lo;return lo+n/2}};
  const rig=(R,gap)=>{const g=k.group(0,0,0),r={g};
   k.box(4.2,.25,2,'concrete',-.3,-2.3,0,g);k.box(3.9,.08,1.6,'darkSteel',-.3,-2.135,0,g);
   for(const x of [-2,1.4])for(const z of [-.62,.62])k.cyl(.06,.07,'steel',x,-2.06,z,'y',g);
   // scale: one mark for each 1.5 mm
   k.box(.34,3.6,.08,'white',-1.98,-.3,.2,g);
   for(let i=-5;i<=5;i++)k.box(i%5?.15:.28,.02,.02,'black',-1.98,.65+i*s.st*s.SC,.25,g);
   // spring
   k.cyl(.46,.08,'black',-.75,-2.06,0,'y',g);
   r.sp=k.group(-.75,-2.1,0,g);k.coil(.35,2.2,7,.06,'red',0,1.1,0,'y',r.sp);
   // damper
   const inner=R-.05,pr=inner-gap;
   k.cyl(R+.05,.08,'yellow',.7,-2.06,0,'y',g);k.pipe(R,inner,1.4,'glass',.7,-1.4,0,'y',g);k.pipe(R+.03,.1,.06,'yellow',.7,-.68,0,'y',g);
   // moving block
   const b=r.mass=k.group(0,.65,0,g);
   k.box(2.6,1.1,1.3,'steel',0,0,0,b);k.box(2.1,.7,.05,'darkSteel',0,0,.66,b);
   for(const x of [-1.15,1.15])for(const y of [-.42,.42])k.cyl(.05,.06,'black',x,y,.67,'z',b);
   k.cyl(.46,.06,'black',-.75,-.56,0,'y',b);
   k.box(.5,.06,.06,'red',-1.55,0,.31,b);
   k.cyl(.06,1.5,'steel',.7,-1.3,0,'y',b);k.cyl(pr,.14,'brass',.7,-2.05,0,'y',b);
   k.cyl(.24,.06,'black',0,.57,0,'y',b);
   // oil that slips past the piston, always against its motion
   r.oil=k.dots(40,Math.min(.035,gap*.45),'glow:#4fb3ff',g);r.or=pr+gap/2;
   r.F=arrow('glow:#ff9a2e',g,0,0);r.V=arrow('glow:#3fbf74',g,1.78,.2);
   return r};
  s.A=rig(.4,.13);s.B=rig(.52,.06)});
 // mm: position of the block, F: force, V: speed arrow (up is positive)
 s.move=(r,mm,F,V)=>{const d=mm*s.SC;r.mass.position.y=.65+d;r.sp.scale.y=(2.2+d)/2.2;
  const py=-1.4+d;
  for(let i=0;i<40;i++){const a=(i%8)*PI/4+.2,j=Math.floor(i/8);let q=(j*.08-d*2.5)%.4;if(q<0)q+=.4;
   const y=py+q-.2,o=r.oil[i];o.position.set(.7+r.or*Math.cos(a),y,r.or*Math.sin(a));o.visible=Math.abs(y+1.4)<.66}
  r.Fy=r.F(1.25+d,F,true);r.Vy=r.V(.65+d,V,false)};
 s.one=()=>{s.B.g.visible=false;s.A.g.position.x=0};
 // label whose text stays still on the picture while its line follows a moving point
 s.tag=(h,text,P,tx,ty,o)=>{const q=h.p(P),x=Array.isArray(q)?q[0]:q.x,y=Array.isArray(q)?q[1]:q.y;
  h.tag(text,P,Object.assign({dx:tx-x,dy:ty-y},o))};
 s.slow=(h,o)=>{h.note('8 times slower,',Object.assign({x:110,y:800,size:44,align:'left',col:h.C.ink},o));
  h.note('motion enlarged',Object.assign({x:110,y:855,size:44,align:'left',col:h.C.ink},o))};
 return s},
shots:[
 {say:['At one shaking speed, a small push can throw a heavy machine around.','Why only at that speed?'],show:'plant',size:5,
  cam:[[-5,2.4,13.4,-3.4,.4,0,35],[-3.8,1.9,13.3,-3.3,.4,0,35],[-2.6,1.5,13.4,-3.2,.4,0,35]],
  act(s,f){s.plant(f.T)},
  draw(h){h.title('One bad frequency','Why small pushes add up')}},
 {say:['Here is the block on a spring.','A steady push of {60 N|sixty newtons} moves it only {1.5 mm|one and a half millimeters}.'],show:'rig',size:4,
  cam:[[-2.8,1.2,11,-.7,-.25,0,34],[-1,.8,10.9,-.7,-.25,0,34],[.2,.7,10.8,-.7,-.25,0,34]],
  act(s,f){s.one();const q=f.on(1,.8,.2);s.q=q;s.move(s.A,-s.st*q,-q,0)},
  draw(h,f,s){h.tag('Spring',[-1.1,-1,.2],{on:0,off:.6,dx:-430,dy:50,col:h.C.danger});h.tag('Damper',[1.1,-1.4,.2],{on:0,off:1,dx:250,dy:50});
   s.tag(h,'Steady push, 60 N',[0,s.A.Fy,.08],1330,200,{on:1,off:.7,col:h.C.power});
   h.big(h.fmt(s.st*s.q,1)+' mm','under a steady push',{on:1,off:.2,x:110,y:220})}},
 {say:['Push it down and let go.','It bounces about seven times every second.','That is its natural frequency.'],show:'rig',size:4,fx:[['click',0,1.35]],
  cam:[[.2,.7,10.8,-.7,-.25,0,34],[1.2,1,10.9,-.7,-.25,0,34]],
  act(s,f){s.one();const e=f.t-f.at[0]-1.35;
   if(e<0){const q=f.smooth(f.clamp(f.t/1.1));s.move(s.A,-6*q,-1.4*q,0)}
   else{const R=s.res(7.1,180),w=s.w(R.fn);s.move(s.A,-6*Math.exp(-R.z*w*e)*(Math.cos(w*e)+R.z*Math.sin(w*e)),0,0)}},
  draw(h,f,s){h.big(h.fmt(s.res(7.1,180).fn,1)+' Hz','natural frequency',{on:1,off:.6,x:110,y:220});
   s.slow(h,{on:0,off:1.2})}},
 {say:['Now push in time with that bounce.','Each push goes the same way as the block, so it adds energy.','The motion grows to {7.5 mm|seven and a half millimeters}, about five times as far.'],show:'rig',size:4,fx:[['rise',1,0]],hold:.4,
  cam:[[1.2,1,11.1,-.7,-.15,0,34],[0,.8,11,-.7,-.15,0,34],[-1.8,1,11.1,-.7,-.15,0,34]],
  act(s,f){s.one();const R=s.res(7.1,180),w=s.w(7.1),a=w*f.t,e=Math.exp(-R.z*w*f.t);s.amp=R.X*(1-e);
   s.move(s.A,R.X*(e*(Math.cos(a)+R.z*Math.sin(a))-Math.cos(a)),Math.sin(a),Math.sin(a)*(1-e))},
  draw(h,f,s){h.big(h.fmt(s.amp,1)+' mm','each way from rest',{x:110,y:220,col:h.C.danger});
   s.tag(h,'Push',[0,s.A.Fy,.08],1340,190,{on:0,off:.4,col:h.C.power});
   s.tag(h,'Block motion',[1.78,s.A.Vy,.28],1560,570,{on:1,off:.4,col:h.C.good});
   h.note('about 5 × the steady push',{on:2,off:1.8,x:110,y:390,size:38,align:'left',col:h.C.danger});
   s.slow(h,{on:0,off:0})}},
 {say:['Shake much faster, and the block has no time to move.'],show:'rig',size:4,hold:.8,
  cam:[[-1.6,1,11.8,-.25,-.2,0,34],[-.6,.8,11.5,-.25,-.2,0,34]],
  act(s,f){s.one();const D=2.2,t1=Math.min(f.t,D),fr=7.1+12.9*t1/D,R=s.res(fr,180);
   const a=2*Math.PI/s.SLOW*(7.1*t1+12.9*t1*t1/(2*D)+20*Math.max(0,f.t-D))+Math.PI/2;
   s.fr=fr;s.amp=R.X;s.move(s.A,R.X*Math.sin(a-R.phi),Math.sin(a),0)},
  draw(h,f,s){h.big(h.fmt(s.fr,1)+' Hz','push frequency',{x:110,y:220});h.big(h.fmt(s.amp,1)+' mm','motion',{x:110,y:430,size:80,col:s.amp<1.5?h.C.good:h.C.danger});
   h.chart({x:1360,y:100,w:490,h:380,fn:x=>s.res(x,180).X,x0:0,x1:20,y0:0,y1:8,xl:'push frequency (Hz)',yl:'Motion (mm)',xt:[0,7.1,20],yt:[0,1.5,7.5],upto:s.fr});
   s.slow(h,{on:0,off:0})}},
 {say:['Same push, but a stronger damper on the right.','It resists harder, so the block moves far less.'],show:'rig',size:6,
  cam:[[-1.6,1.4,14.4,0,0,0,34],[0,1.1,14.2,0,0,0,34],[1.4,1.2,14.2,0,0,0,34]],
  act(s,f){s.B.g.visible=true;s.A.g.position.x=-2.1;s.B.g.position.x=2.7;const a=s.w(7.1)*f.t;
   for(const [r,c] of [[s.A,180],[s.B,800]]){const R=s.res(7.1,c);s.move(r,R.X*Math.sin(a-R.phi),Math.sin(a),0)}},
  draw(h,f,s){h.big(h.fmt(s.res(7.1,180).X,1)+' mm','light damper',{on:0,off:.4,x:90,y:220,size:84,col:h.C.danger});
   h.big(h.fmt(s.res(7.1,800).X,1)+' mm','strong damper',{on:1,off:.6,x:1570,y:220,size:84,col:h.C.good});
   h.note('Both pushed at 7.1 Hz with 60 N',{on:0,off:.8,x:960,y:80,size:40,align:'center',col:h.C.ink});
   h.note('8 times slower, motion enlarged',{on:0,off:0,x:960,y:135,size:40,align:'center',col:h.C.ink})}},
 {say:['Avoid the natural frequency, or add damping.'],show:'calm',size:5,hold:1.6,
  cam:[[1.6,1.5,8.6,-.6,-.1,0,34],[-2.6,2.4,11,-.3,0,0,34]],
  act(s,f){s.calm(f.T)},
  draw(h,f){const c=h.ctx,q=f.smooth(f.clamp((f.t-f.d+2.7)/.7));
   // an extra dark layer behind the closing text
   if(q>0){c.save();c.globalAlpha=.74*q;c.fillStyle='#070b11';c.fillRect(0,0,h.W,h.H);c.restore()}
   h.end('Pushes in time with the bounce add up.')}}
]};
