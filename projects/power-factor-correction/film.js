// Film: why capacitors beside a motor make the supply current smaller.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',motor:'lamps',line:'lamps'},
title:'Less current, same power',
build(k,u){const {PI,smooth,clamp}=u,s={},BLUE='glow:#3f8cff',ORANGE='glow:#ff9a2e';
 // point at fraction q of the length of a path
 s.at=(P,q)=>{let L=0;const D=[];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],e=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);D.push(e);L+=e}
  let r=clamp(q)*L;for(let i=0;i<D.length;i++){if(r<=D[i]||i===D.length-1){const w=D[i]?Math.min(1,r/D[i]):0,a=P[i],b=P[i+1];return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w,a[2]+(b[2]-a[2])*w]}r-=D[i]}return P[0]};

 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // the blue dots are the moving parts that ride in front of the orange ones
  s.plant(.2);const all=[];g.traverse(q=>all.push([q,q.position.x,q.position.y]));s.plant(.5);
  s.blue=all.filter(a=>a[0].position.z>.2&&(Math.abs(a[0].position.x-a[1])>1e-5||Math.abs(a[0].position.y-a[2])>1e-5)).map(a=>a[0])});
 s.ride=(d,part)=>{const q=7*clamp(part);d.visible=true;if(q<5.4)d.position.set(-3.4+q,1.95,.22);else d.position.set(2,1.95-(q-5.4),.34)};
 // before correction: the blue energy travels the whole cable
 s.far=T=>s.blue.forEach((d,i)=>s.ride(d,.11+.78*(i+.5)/s.blue.length+.1*Math.sin(T*2.4)));
 // after correction: a small part still comes along the supply cable
 s.near=T=>s.blue.slice(6).forEach((d,i)=>s.ride(d,.16+.3*i+.12*Math.sin(T*2.4)));

 // the motor cut across its shaft
 k.set('motor',()=>{
  k.pipe(2.32,2.12,1.1,'blue',0,0,-.45,'z');k.pipe(2.12,1.75,.95,'steel',0,0,-.4,'z');
  for(let i=0;i<20;i++){const a=(i+.5)*PI/10;if(Math.sin(a)<-.75)continue;const q=k.group(0,0,-.45);q.rotation.z=a;k.box(.2,.07,1,'blue',2.4,0,0,q)}
  s.slots=[];
  for(let i=0;i<24;i++){const a=i*PI/12,q=k.group(0,0,-.4);q.rotation.z=a;k.box(.34,.17,1,'copper',1.54,0,0,q);
   const t=k.group(0,0,-.4);t.rotation.z=a+PI/24;k.box(.5,.19,.95,'steel',1.54,0,0,t);
   s.slots.push([k.sphere(.075,'glow:#ffe2a0',1.54*Math.cos(a),1.54*Math.sin(a),.12),a])}
  for(const x of [-1.25,1.25]){k.box(.7,.7,1,'blue',x,-2.1,-.45);k.box(1.05,.14,1.2,'darkSteel',x,-2.48,-.45)}
  const r=s.rotor=k.group(0,0,0);k.cyl(1.2,.95,'grey',0,0,-.4,'z',r);
  for(let i=0;i<18;i++){const a=i*PI/9;k.cyl(.075,1.02,'copper',1.05*Math.cos(a),1.05*Math.sin(a),-.4,'z',r)}
  k.cyl(.32,1.3,'steel',0,0,-.4,'z',r);k.box(.1,.16,.06,'black',0,.23,.25,r);
  const F=s.fld=k.group(0,0,0);s.loops=[];s.heads=[];
  [[.2,2.03],[.52,1.93],[.86,1.83]].forEach(c=>{for(const m of [1,-1]){const y=Math.sqrt(1.44-c[0]*c[0]),a=Math.atan2(y,c[0]),p=[];
   for(let i=0;i<=12;i++)p.push([m*c[0],-y+2*y*i/12,.36]);
   for(let i=0;i<=30;i++){const b=a-2*a*i/30;p.push([m*c[1]*Math.cos(b),c[1]*Math.sin(b),.36])}
   p.push([m*c[0],-y,.36]);s.loops.push([k.line(BLUE,F),p]);s.heads.push(k.cone(.095,.004,.24,BLUE,m*c[0],.12,.36,'y',F))}})});
 s.field=(T,w)=>{s.fld.rotation.z=T*.8;s.rotor.rotation.z=T*.75;
  s.loops.forEach(l=>{const n=Math.max(2,Math.round(w*l[1].length));l[0].make(l[1].slice(0,n),w>.02?.026:.0005)});
  s.heads.forEach(q=>{q.visible=w>.25});
  s.slots.forEach(q=>q[0].scale.setScalar(.05+w*1.05*Math.abs(Math.cos(q[1]-T*.8))))};

 // the path of the energy: supply, cable, capacitor, motor, all cut open
 k.set('line',()=>{
  const shell=(R,len,m,x,y,rz,n)=>{const g=k.group(x,y,0);g.rotation.z=rz;for(let i=0;i<n;i++){const t=k.group(0,0,0,g);t.rotation.x=PI+(i+.5)*PI/n;k.box(len,.05,R*PI/n*1.15,m,0,R,0,t)}};
  k.box(10.4,.14,2.6,'concrete',.1,-2.02,0);
  // supply
  k.box(1.1,3.4,1.1,'grey',-4.2,-.25,0);k.box(1.2,.1,1.2,'darkSteel',-4.2,1.48,0);k.box(1.2,.14,1.2,'darkSteel',-4.2,-1.88,0);
  for(let i=0;i<6;i++)k.box(.06,2.1,.1,'darkSteel',-4.55+i*.14,-.55,.58);
  for(const x of [-4.5,-4.2,-3.9])k.cone(.09,.05,.3,'white',x,1.67,0,'y');
  k.tube([[-4.7,.9,0],[-6.5,.9,0],[-9,.9,0]],.12,'black');
  // cable and branch
  shell(.3,5.65,'black',-.775,.9,0,8);k.cyl(.05,5.6,'copper',-.775,.9,-.18,'x');
  shell(.2,.3,'black',.3,.45,PI/2,6);shell(.2,.3,'black',.3,-.2,PI/2,6);
  k.box(.14,.08,.1,'copper',.3,.32,-.06);k.box(.14,.08,.1,'copper',.3,-.07,-.06);
  s.sw=k.group(.3,.32,-.02);k.box(.07,.42,.06,'copper',0,-.2,0,s.sw);
  // capacitor
  shell(.64,1.5,'steel',.3,-1.1,PI/2,12);k.cyl(.67,.08,'darkSteel',.3,-1.9,0,'y');
  for(const x of [-.42,.42])k.box(.06,1.2,.55,'copper',.3+x,-1.15,-.05);
  // motor
  shell(.95,1.9,'blue',3.1,.9,0,14);for(const x of [2.15,4.05])k.pipe(1,.86,.1,'darkSteel',x,.9,0,'x');
  k.box(1.5,1.8,.9,'concrete',3.1,-1.02,-.1);k.box(1.7,.1,1.1,'darkSteel',3.1,-.1,-.1);
  k.coil(.5,1.3,8,.045,'copper',3.1,.9,0,'x');
  const r=s.shaft=k.group(3.1,.9,0);k.cyl(.3,1.45,'steel',0,0,0,'x',r);k.cyl(.11,1.8,'steel',.9,0,0,'x',r);k.cyl(.38,.16,'steel',1.55,0,0,'x',r);
  for(let i=0;i<4;i++){const a=i*PI/2;k.cyl(.055,.12,'black',1.66,.26*Math.cos(a),.26*Math.sin(a),'x',r);const b=k.group(0,0,0,r);b.rotation.x=a;k.box(1.4,.05,.09,'darkSteel',0,.3,0,b);k.box(.17,.05,.12,'black',1.55,.38,0,b)}
  s.fl=[.3,1.05,PI-1.05,PI-.3].map(a=>[k.line(BLUE),a]);
  s.or=k.drops(16,.075,ORANGE);s.bl=k.drops(30,.082,BLUE);
  s.realPath=[[-4.2,1.02,0],[-3.6,1.02,.12],[1.95,1.02,.12],[2.4,.9,.64],[3.8,.9,.64],[4.1,.9,.32],[4.5,.9,.2]];
  s.sup=[];s.cap=[];
  for(let j=0;j<30;j++){const a=[.25,.8,PI-.55][j%3],m=[2.45+Math.floor(j/3)*.14,.9+.68*Math.cos(a),.68*Math.sin(a)];
   s.sup.push([[-4.2,.76,0],[-3.6,.76,.2],[2.05,.76,.2],m]);
   const c=j-9;
   s.cap.push(c>=0?[[.3+(c%4-1.5)*.19,-1.68+Math.floor(c/4)*.19,.15],[.3,-.5,.12],[.3,.62,.14],[.42,.76,.2],[2.05,.76,.2],m]:null)}});
 // p: 0 = field low, 1 = field full. on: capacitor connected, then 21 of 30 blue parts come from it and 9 from the supply.
 // en: blue enters from the supply. train: keep a row of blue moving in the short path.
 s.flow=(T,p,on,sw,en,train)=>{s.shaft.rotation.x=T*4;s.sw.rotation.z=(1-sw)*.95;
  for(let i=0;i<16;i++){const c=s.at(s.realPath,(T*.11+i/16)%1);s.or.put(i,c[0],c[1],c[2],1,1,1)}
  const row=w=>clamp(.6+p-1.3*w-.7*(1-en));
  for(let j=0;j<30;j++){let c,z=1;
   if(!on)c=s.at(s.sup[j],row(j/29));
   else if(j<9){c=s.at(s.sup[j],row(j/8));z=.82}
   else{const w=(j-9)/20;c=s.at(s.cap[j],train?clamp(.75+p-1.4*w):smooth(clamp(p*1.6-.6*w)))}
   s.bl.put(j,c[0],c[1],c[2],z,z,z)}
  // a small ring always stays, so the field never disappears under its label
  const E=(.25+.75*p)*en,A=.05+.77*E,B=.03+.36*E;
  s.fl.forEach(l=>{const pt=[];for(let i=0;i<=36;i++){const w=i*PI/18,r=.5+B*Math.sin(w);pt.push([3.1+A*Math.cos(w),.9+r*Math.cos(l[1]),r*Math.sin(l[1])])}
   l[0].make(pt,E>.03?.009+.015*E:.0005)});
  s.tip=[3.1,.9+(.5+B)*Math.cos(.3),(.5+B)*Math.sin(.3)]};
 // supply current and power factor when a part b of the bank is connected, same formulas as the page
 s.sup2=b=>{const v=s.pg.v,o=s.pg.o,Q=o.Q1-b*o.Qc,S=Math.sqrt(v.P*v.P+Q*Q);return {I:S*1000/(Math.sqrt(3)*v.VLL),pf:v.P/S}};
 return s},
shots:[
 {say:['A quarter of the current in these cables does not need to be there.','So what is it doing?'],show:'plant',size:5,
  cam:[[-3.8,2.5,14.4,-1.9,1.05,0,34],[-1.4,2.6,14,-1.8,1.05,0,34],[.8,2.6,13.5,-1.6,1.05,0,34]],
  act(s,f){s.plant(f.T);s.far(f.T)},
  draw(h){h.title('Less current, same power','What a capacitor bank does for a motor')}},
 {say:['To turn, this motor needs a magnetic field.','Building that field takes energy, but does not use it up.'],show:'motor',size:4,fx:[['rise',0,.9]],
  cam:[[-2.6,1.4,10.2,.1,-.2,0,34],[-.6,1,9.6,.3,-.2,0,34],[1.4,1,9.4,.4,-.2,0,34]],
  act(s,f){s.field(f.T,f.on(0,1.7,.8))},
  draw(h){h.tag('Coils',[1.49,-.4,.12],{on:0,off:.3,dx:300,dy:120,col:h.C.power});h.tag('Magnetic field',[1.5,1.15,.36],{on:0,off:1.9,dx:270,dy:-120,col:h.C.water})}},
 {say:['Orange is real power, and it turns the shaft.','Blue is energy the field borrows, then sends all the way back.','The cable must carry both, and that takes {502 A|five hundred and two amps}.'],show:'line',size:5.5,
  cam:[[-1.8,2.1,13.4,.1,.6,0,34],[0,2,13.1,.1,.6,0,34],[1.3,1.9,13,.1,.6,0,34]],
  act(s,f){const t=Math.max(0,f.t-f.at[1]-.2);s.flow(f.T,.5-.5*Math.cos(t*1.9),false,0,f.on(1,.9,0),false)},
  draw(h,f,s){const n=s.sup2(0);
   h.tag('Real power',[-1.5,1.02,.12],{on:0,off:.1,dx:70,dy:-130,col:h.C.power});
   h.tag('Borrowed energy',[-1.6,.76,.2],{on:1,off:.8,dx:-60,dy:190,col:h.C.water});
   h.big(h.fmt(n.I)+' A','supply current',{on:2,off:.8,x:110,y:220,col:h.C.danger});
   h.big(h.fmt(n.pf,2),'power factor',{on:2,off:1.4,x:760,y:220,size:80})}},
 {say:['Now connect capacitors beside the motor.','When the field lets energy go, they store it.','When the field needs it, they give it back.'],show:'line',size:5.5,fx:[['click',0,.9]],
  cam:[[.6,1.6,9.6,1.7,-.25,0,34],[1.4,1.4,9.2,1.8,-.25,0,34],[2.4,1.4,9.3,1.8,-.25,0,34]],
  act(s,f){const p=f.clamp(1-f.on(1,1.9,.2)+f.on(2,1.9,.2));s.flow(f.T,p,true,f.on(0,.35,.6),1,false)},
  draw(h,f,s){h.tag('Capacitors',[-.3,-1.1,.05],{on:0,off:.3,dx:-250,dy:30,col:h.C.water});h.tag('Magnetic field',s.tip,{on:1,off:0,dx:340,dy:-80,col:h.C.water})}},
 {say:['Most of the blue now stays here, and the supply current drops to {377 A|three hundred and seventy seven amps}.'],show:'line',size:5.5,hold:.6,
  cam:[[1.3,1.9,13,.1,.6,0,34],[0,2,13.1,.1,.6,0,34],[-1,2,13.1,.1,.6,0,34]],
  act(s,f){s.b=f.on(0,1.6,2.6);s.flow(f.T,.5+.5*Math.cos(f.t*1.9),true,1,1,true)},
  draw(h,f,s){const n=s.sup2(s.b),c=s.b>.98?h.C.good:h.C.danger;
   h.big(h.fmt(n.I)+' A','supply current',{x:110,y:220,col:c});
   h.big(h.fmt(n.pf,2),'power factor',{x:760,y:220,size:80,col:c});
   h.tag('Short trip',[1.2,.76,.2],{on:0,off:.5,dx:70,dy:190,col:h.C.water});
   h.tag('A small part',[-1.6,.76,.2],{on:0,off:1.6,dx:-60,dy:190,col:h.C.water})}},
 {say:['Same motor, same power, and a quarter less current.'],show:'plant',size:5,hold:1.6,
  cam:[[3.2,2.7,7.6,.4,.4,0,34],[.6,2.9,9.6,.2,0,0,34],[-2.4,3,11,.1,0,0,34]],
  act(s,f){s.plant(f.T);s.near(f.T)},
  draw(h){h.end('Keep the borrowed energy close to the motor.')}}
]};
