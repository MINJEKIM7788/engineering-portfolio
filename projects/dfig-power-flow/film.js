// Film: why the rotor of a doubly fed generator can give power or take it.
window.FILM={/*world*/moods:{plant:'day',gap:'deep',slow:'day'},place:{plant:'hills',gap:'lamps',slow:'hills'},
title:'The rotor that gives and takes',
build(k,u){const {PI}=u,s={W:2};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // find the turning shaft and the moving power dots by comparing two moments
  s.plant(.2);const all=[];g.traverse(q=>all.push([q,q.rotation.x,q.position.x,q.position.y,q.position.z]));s.plant(1.2);
  const turn=all.filter(a=>Math.abs(a[0].rotation.x-a[1])>1);s.spin=turn.length?turn[0][0]:null;
  const mv=all.filter(a=>Math.abs(a[0].position.x-a[2])+Math.abs(a[0].position.y-a[3])+Math.abs(a[0].position.z-a[4])>1e-5).map(a=>a[0]);
  s.rd=mv.length===24?mv.slice(12):[]});
 // same machine in light wind, one of the cases on the page
 k.set('slow',()=>{s.pg2=u.page({n:1200,Pt:900});s.slow=s.pg2.build()});
 // place the rotor power dots along the three rotor cables, ph is how far they have moved
 s.flow=ph=>s.rd.forEach((d,i)=>{const j=i%3,x=.17*j;let q=(ph+Math.floor(i/3)/4)%1;if(q<0)q+=1;
  const a=[1.75+x,.53,0],b=[1.8+x,1.05,-.15],c=[1.87+x,.8,-.7],p=[0,1,2].map(n=>(1-q)*(1-q)*a[n]+2*q*(1-q)*b[n]+q*q*c[n]);
  d.position.set(p[0],p[1],p[2])});
 // cross-section, looking along the shaft
 k.set('gap',()=>{
  k.pipe(2.5,2.3,1.1,'blue',0,0,-.4,'z');k.pipe(2.3,1.5,.9,'steel',0,0,-.35,'z');
  for(let i=0;i<36;i++){const a=(i+.5)*PI/18;k.cyl(.075,1.06,'copper',1.64*Math.cos(a),1.64*Math.sin(a),-.35,'z')}
  for(let i=0;i<12;i++){const a=i*PI/6;k.cyl(.045,.1,'darkSteel',2.4*Math.cos(a),2.4*Math.sin(a),.18,'z')}
  for(const x of [-1.4,1.4]){k.box(.7,.7,1,'blue',x,-2.25,-.4);k.box(1,.14,1.2,'darkSteel',x,-2.65,-.4)}
  const r=s.rotor=k.group(0,0,0);
  k.cyl(1.36,.9,'grey',0,0,-.35,'z',r);k.cyl(.34,1.3,'steel',0,0,-.25,'z',r);
  s.cur=[];
  for(let i=0;i<24;i++){const a=(i+.5)*PI/12,x=1.22*Math.cos(a),y=1.22*Math.sin(a);
   k.cyl(.075,1.02,'copper',x,y,-.35,'z',r);s.cur.push([k.sphere(.125,'glow:#ff9a2e',x,y,.18,r),a])}
  const hand=(m,z,L,p)=>{const h=k.group(0,0,z,p);k.box(L-.3,.1,.05,m,(L-.3)/2,0,0,h);const c=k.cone(.16,.004,.34,m,L-.17,0,0,'x',h);c.scale.z=.35;return h};
  // magnetic field of a four pole winding: four sets of loops across the air gap
  const f=s.field=k.group(0,0,0);
  for(let j=0;j<4;j++)for(const w of [.24,.43,.62]){const c=PI/4+j*PI/2,p=[];
   for(let i=0;i<=40;i++){const q=i*2*PI/40,sn=Math.sin(q),R=1.43+sn*(sn>0?.72:.78)*w/.62,a=c+w*Math.cos(q);p.push([R*Math.cos(a),R*Math.sin(a),.24])}
   k.tube(p,.024,'glow:#3b8fe0',f)}
  s.fHand=hand('glow:#3b8fe0',.46,2.8,f);s.rHand=hand('glow:#ff9a2e',.36,2.8,r);
  k.cyl(.15,.3,'steel',0,0,.45,'z');
  s.wedge=k.slice('#ffb44a',null,.36)});
 // field angle, how far the rotor is ahead of it, strength of the rotor current
 s.pose=(af,gain,amp,hand)=>{const ar=af+gain;s.field.rotation.z=af;s.rotor.rotation.z=ar;s.rHand.visible=hand;
  if(hand)s.wedge.make(.45,2.2,Math.min(af,ar),Math.max(af,ar)+.002,.3);else s.wedge.make(.1,.101,0,.002,-.5);
  // the current pattern keeps step with the field, so each coil slowly rises and falls
  s.cur.forEach(c=>{const z=amp*Math.abs(Math.cos(2*(c[1]+gain)));c[0].visible=z>.03;const q=Math.max(.03,z);c[0].scale.set(q,q,q)})};
 return s},
shots:[
 {say:['This generator can send power out through its own spinning rotor.','Slow it down, and that power runs backward.','Why?'],show:'plant',size:5,hold:.3,
  cam:[[-4.2,3,9.6,-1.9,.1,0,35],[.6,2.6,8.8,-1.5,.1,0,35],[3.4,2.2,5.8,.7,.4,-.3,34]],
  act(s,f){s.plant(f.T);const t1=f.at[1]+.5,a=Math.min(f.t,t1),b=Math.max(0,f.t-t1);
   if(s.spin)s.spin.rotation.x=2.784*a+1.92*b;
   s.flow(.45*(a-b))},
  draw(h){h.title('Power from the rotor','Why one wind generator can give power and take it')}},
 {say:['The grid sets up a magnetic field inside, shown in blue.','It turns at {1,500 rpm|fifteen hundred turns a minute}.'],show:'gap',size:4,
  cam:[[-3.2,1.8,10.4,-1.1,0,0,34],[-.6,1,10.2,-1.1,0,0,34]],
  act(s,f){s.pose(s.W*f.T,-.16*s.W*(f.d-f.t),0,false)},
  draw(h,f){h.tag('Outer coils',[1.26,1.05,.18],{on:0,off:.6,dx:300,dy:-190});
   h.big('1,500 rpm','magnetic field',{on:1,x:110,y:220,col:h.C.water})}},
 {say:['Strong wind spins the rotor faster, at {1,740 rpm|seventeen forty}.','So the rotor keeps sliding past the field.','That sliding drives current in the rotor coils, and power leaves with it.'],show:'gap',size:4,fx:[['rise',1,0]],
  cam:[[-.6,1,10.2,-1.1,0,0,34],[.6,1.2,9.8,-1.1,0,0,34],[1.4,1.2,9,-.95,0,0,34]],
  act(s,f){s.pose(s.W*f.T,.16*s.W*f.t,f.on(2,1,.4),true)},
  draw(h,f,s){const n=s.pg.v.n;
   h.big(h.fmt(n)+' rpm','rotor',{on:0,off:1.2,x:110,y:220,col:h.C.power});
   h.big('+'+h.fmt(n-1500)+' rpm','faster than the field',{on:1,off:.5,x:110,y:430,size:80,col:h.C.power});
   h.tag('Rotor current',[1.06,-.61,.2],{on:2,off:.8,dx:330,dy:140,col:h.C.power})}},
 {say:['Three brass rings carry that power to a converter.','The outer coils send {1,792 kW|seventeen ninety two kilowatts}, and the rotor adds {250 kW|two fifty}.'],show:'plant',size:5,hold:.6,
  cam:[[3.2,1.6,4.6,2.3,.5,-.3,34],[3,1.8,5.4,2.65,.5,-.3,34],[2.7,2.1,6.6,2.9,.4,-.3,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f,s){const o=s.pg.o;
   h.tag('Slip rings',[2.09,.05,.27],{on:0,off:.3,until:1,dx:380,dy:190,col:h.C.power});
   h.tag('Converter',[2.72,.3,-.77],{on:0,off:1.8,until:1,dx:260,dy:-130});
   h.big('+'+h.fmt(o.Ps)+' kW','outer coils to the grid',{on:1,off:.4,x:1290,y:220,size:90,col:h.C.water});
   h.big('+'+h.fmt(o.Pr)+' kW','rotor to the grid',{on:1,off:2.8,x:1290,y:430,size:90,col:h.C.power});
   h.big(h.fmt(o.Pn)+' kW','total',{on:1,off:3.8,x:1290,y:640,size:80,col:h.C.good})}},
 {say:['In light wind, the rotor falls behind the field.'],show:'gap',size:4,hold:.7,
  cam:[[1.4,1.2,10,-1.1,0,0,34],[-1,1.4,10,-1.1,0,0,34]],
  act(s,f){s.pose(s.W*f.T,-.2*s.W*f.t,1,true)},
  draw(h,f,s){const n=s.pg2.v.n;
   h.big(h.fmt(n)+' rpm','rotor',{on:0,off:.3,x:110,y:220,col:h.C.power});
   h.big('\u2212'+h.fmt(1500-n)+' rpm','slower than the field',{on:0,off:1.4,x:110,y:430,size:80,col:h.C.danger})}},
 {say:['Now the grid must feed the rotor instead.'],show:'slow',size:5,hold:1,fx:[['click',0,.3]],
  cam:[[3.2,1.7,5,2.5,.5,-.3,34],[2.8,2,6.2,2.85,.4,-.3,34]],
  act(s,f){s.slow(f.T)},
  draw(h,f,s){const o=s.pg2.o;
   h.big('+'+h.fmt(o.Ps)+' kW','outer coils to the grid',{on:0,off:.2,x:1290,y:220,size:90,col:h.C.water});
   h.big('\u2212'+h.fmt(Math.abs(o.Pr))+' kW','rotor takes from the grid',{on:0,off:1,x:1290,y:430,size:90,col:h.C.danger});
   h.note('Light wind: '+h.fmt(s.pg2.v.Pt)+' kW at the shaft',{on:0,off:1.4,x:1290,y:620,size:30,align:'left',col:h.C.dim})}},
 {say:['Rotor speed decides which way its power flows.'],show:'plant',size:5,hold:1.8,
  cam:[[3.2,2.2,7,.8,.2,0,34],[-3.4,3.2,10.4,-.2,0,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h){h.end('Well above field speed the rotor gives power. Below it, the rotor takes power.')}}
]};
