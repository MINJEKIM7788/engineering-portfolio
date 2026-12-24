window.FILM={title:'The fault that fades',music:'tension',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp}=u,D2=PI/180,s={};
 // fault current in kA, and its three parts, from the page's numbers
 s.pa=t=>24*(1/.16-1/.28)*Math.exp(-t/.035);
 s.pb=t=>24*(1/.28-1/1.8)*Math.exp(-t/1.1);
 s.pc=24/1.8;
 s.I=t=>s.pa(t)+s.pb(t)+s.pc;
 // a yellow frame with a ram that lowers the copper shorting bar; returns the moving group
 const gantry=(cx,y,z,hw,y0,yb,bw,S)=>{const Y='paint:#e5a823:.5';
  for(const e of [-1,1])k.round(.16*S,yb-y0,.2*S,.02,Y,cx+e*hw,(y0+yb)/2,z);
  k.round(2*hw+.34*S,.2*S,.3*S,.02,Y,cx,yb,z);
  k.cyl(.17*S,.95*S,'paint:#2b3742:.45',cx,yb+.57*S,z,'y');
  const b=k.group(cx,y,z);
  k.round(bw,.17*S,.38*S,.03*S,'copper',0,0,0,b);
  k.cyl(.1*S,.5*S,'porcelain',0,.33*S,0,'y',b);
  for(let i=0;i<3;i++)k.cone(.2*S,.12*S,.07*S,'porcelain',0,(.2+i*.14)*S,0,'y',b);
  k.cyl(.06*S,1.1*S,'steel',0,1.1*S,0,'y',b);
  return b};
 // the letters N and S, made from thin white strips
 const letter=(ch,x,y,z,h,rz,p)=>{const g=k.group(x,y,z,p),m='matte:#f2f5f8:.4',w=h*.58,b=h*.17;g.rotation.z=rz;
  if(ch==='N'){for(const e of [-1,1])k.box(b,h,.03,m,e*w/2,0,0,g);const d=k.box(b,Math.hypot(w,h)*.93,.028,m,0,0,0,g);d.rotation.z=Math.atan2(w,h)}
  else{for(const e of [-1,0,1])k.box(w+b,b,.03,m,0,e*(h-b)/2,0,g);k.box(b,h/2,.028,m,-w/2,h/4-b/4,0,g);k.box(b,h/2,.028,m,w/2,-h/4+b/4,0,g)}
  return g};
 // ---------- 1. the machine in its hall ----------
 k.set('hall',()=>{
  k.hall({x0:-10.5,x1:8,z:-4.6,n:7});
  k.box(16.5,.34,3.7,'concrete',-1.8,.17,0);
  for(const e of [-1,1])k.box(16.5,.05,.12,'paint:#e5a823:.5',-1.8,.36,e*1.78);
  s.tb=[k.turbine({x:-7.7,len:1.7,r0:.42,r1:.72,n:5,double:false,paint:'paint:#5d6a76:.42',hub:.24}),k.turbine({x:-4.7,len:2.35,r1:1.2})];
  s.g1=k.generator({x:1.55});
  s.lead=[];
  for(const x of [1,1.8,2.6]){
   k.cyl(.075,1.9,'copper',x,3.4,-.55,'y');
   for(let i=0;i<4;i++)k.cone(.21,.14,.07,'porcelain',x,3.35+i*.14,-.55,'y');
   s.lead.push(k.pulse([[x,2.7,-.45],[x,3.5,-.45],[x,4.3,-.45]],.03,'#ff8a2a',{n:2,gain:7,base:.12}));
  }
  s.hb=gantry(1.8,4.4,-.55,1.2,2.7,5.34,2,.62);
  s.hbHot=k.group(0,0,0,s.hb);
  s.lead.push(k.pulse([[-.8,0,.15],[0,0,.15],[.8,0,.15]],.03,'#ff8a2a',{n:2,gain:7,base:.12,in:s.hbHot}));
  s.sp1=k.sparks(150,'#ffc070');
  // the relay cabinet, seen only in the last shot
  const r=s.relay=k.group(2.4,0,4.4);
  k.round(1.5,3.5,.5,.04,'paint:#2b3742:.45',0,1.75,0,r);
  k.round(1.36,3.3,.04,.02,'paint:#3a4856:.45',0,1.75,.26,r);
  k.round(1.08,1.02,.12,.04,'metal:#8b97a3:.4',0,2.72,.31,r);
  k.round(1,.94,.14,.04,'paint:#11181f:.5',0,2.72,.34,r);
  k.box(.64,.52,.02,'paint:#06131c:.3',-.13,2.83,.415,r);
  k.box(.14,.24,.02,'neon:#4fb8ff:2',-.3,2.63+.12,.43,r);
  k.box(.14,.133,.02,'neon:#ff7a22:3',-.02,2.63+.0665,.43,r);
  k.box(.58,.016,.02,'neon:#ff4a3a:4',-.13,2.63+.33,.435,r);
  k.sphere(.045,'neon:#39d98a:4',.36,2.98,.42,r);
  k.sphere(.045,'paint:#4a1512:.4',.36,2.78,.42,r);
  for(let i=0;i<4;i++)k.cyl(.045,.05,'metal:#aab4bd:.3',-.36+i*.2,2.4,.43,'z',r);
  k.round(.06,.4,.07,.02,'steel',.56,1.75,.31,r);
 });
 // ---------- 2. the terminals ----------
 k.set('term',()=>{
  k.hall({x0:-9,x1:8,z:-5.4,n:6});
  k.cyl(1.6,7.4,'paint:#1b5c98:.4',0,1.6,0,'x');
  for(const x of [-3.4,-2.5,2.5,3.4])k.cyl(1.68,.12,'paint:#174f84:.4',x,1.6,0,'x');
  k.round(4.6,.6,1.5,.07,'paint:#2b3742:.45',0,3.3,0);
  for(let i=0;i<8;i++)k.cyl(.05,.05,'steel',-2.1+i*.6,3.62,.62,'y');
  s.stud=[];
  for(const x of [-1.4,0,1.4]){
   k.cyl(.34,.1,'metal:#aab4bd:.3',x,3.65,0,'y');
   k.cyl(.17,.85,'porcelain',x,4.1,0,'y');
   for(let i=0;i<5;i++)k.cone(.34,.2,.09,'porcelain',x,3.8+i*.15,0,'y');
   k.cyl(.1,.62,'copper',x,4.8,0,'y');
   k.cyl(.17,.08,'brass',x,4.6,0,'y');
   s.stud.push(k.pulse([[x,4.66,.11],[x,4.88,.11],[x,5.1,.11]],.028,'#ff8a2a',{n:1.5,gain:8,base:.1}));
  }
  s.bar=gantry(0,5.2,0,2.1,3.6,6.75,3.5,1);
  s.barHot=k.group(0,0,0,s.bar);
  s.run=[k.pulse([[-1.4,0,.21],[-.7,0,.21],[0,0,.21]],.03,'#ff8a2a',{n:2,gain:8,base:.35,in:s.barHot}),k.pulse([[1.4,0,.21],[.7,0,.21],[0,0,.21]],.03,'#ff8a2a',{n:2,gain:8,base:.35,in:s.barHot})];
  s.bolts=[-1.4,0,1.4].map(()=>k.bolt());
  s.sp2=k.sparks(190,'#ffc070');
  s.lamp=k.light(0,5.3,1.4,'#ffb070');
 });
 // ---------- 3. the rotor alone: a magnet with bars along its surface ----------
 k.set('rotor',()=>{
  k.round(8.4,.2,2.8,.05,'concrete',0,.1,0);
  for(const x of [-3.35,3.55]){
   k.round(.55,1.45,.95,.05,'paint:#2b3742:.45',x,.9,0);
   k.cyl(.5,.5,'paint:#1b5c98:.4',x,1.9,0,'x');
   k.pipe(.4,.27,.6,'brass',x,1.9,0,'x');
  }
  const g=k.group(0,1.9,0);g.rotation.y=PI/2;
  const r=s.rot3=k.group(0,0,0,g);
  k.cyl(1.09,4.36,'metal:#6d7883:.36',0,0,0,'z',r);
  k.sector(.34,1.12,4.42,'paint:#cf3f2e:.35',0,0,0,'z',r,-42*D2,84*D2);
  k.sector(.34,1.12,4.42,'paint:#2a66c4:.35',0,0,0,'z',r,138*D2,84*D2);
  for(const c of [90,270])for(let j=-2;j<=3;j++){const b=k.group(0,0,0,r);b.rotation.z=(c+j*15-7.5)*D2;k.round(.3,.13,4.3,.02,'copper',.98,0,0,b)}
  for(let i=0;i<24;i++){const b=k.group(0,0,0,r);b.rotation.z=i*15*D2;k.round(.16,.1,4.56,.02,'brass',1.12,0,0,b)}
  for(const z of [-2.31,2.31])k.pipe(1.22,1.05,.1,'brass',0,0,z,'z',r);
  k.cyl(.27,8.2,'steel',0,0,.1,'z',r);
  for(const z of [-2.6,2.6])k.cyl(.36,.3,'darkSteel',0,0,z,'z',r);
  letter('N',.72,0,2.235,.44,-95*D2,r);
  letter('S',-.72,0,2.235,.44,-95*D2,r);
  // the turning arrow stands still, and points the way the rotor turns
  const q=[];for(let a=55;a<=165;a+=5)q.push([1.5*Math.cos(a*D2),1.5*Math.sin(a*D2),2.5]);
  k.tube(q,.03,'neon:#ffffff:2.5',g);
  const h=k.group(1.5*Math.cos(168*D2),1.5*Math.sin(168*D2),2.5,g);h.rotation.z=168*D2;
  k.cone(.11,.004,.3,'neon:#ffffff:2.5',0,.08,0,'y',h);
 });
 // a point on that rotor, in the scene
 s.on3=(r,deg,x)=>{const w=deg*D2+s.a3;return [x,1.9+r*Math.sin(w),-r*Math.cos(w)]};
 // ---------- 4. looking along the shaft ----------
 // a lit patch on the end of a conductor: its area follows the current in that conductor
 const lit=(r,w,h,z,m,p)=>{const g=k.group(r,0,z,p);k.box(w,h,.06,m,0,0,0,g);return g};
 s.lit=(g,v)=>{const c=Math.sqrt(Math.max(0,Math.min(1,v)));g.visible=c>.06;g.scale.set(Math.max(.06,c),Math.max(.06,c),1)};
 k.set('face',()=>{const o=s.fo={};
  k.pipe(2.52,2.34,1.2,'paint:#1b5c98:.4',0,0,-.1,'z');
  k.pipe(2.34,1.62,1,'metal:#8b97a3:.42',0,0,-.1,'z');
  for(const x of [-1.25,1.25])k.round(.8,.7,1.1,.08,'paint:#1b5c98:.4',x,-2.45,-.1);
  k.round(4.4,.16,1.7,.04,'concrete',0,-2.86,-.1);
  o.coil=[];
  for(let i=0;i<24;i++){const a=(i*15+7.5)*D2,g=k.group(0,0,0);g.rotation.z=a;k.round(.27,.2,1.12,.04,'copper',1.81,0,0,g);o.coil.push({g:lit(1.81,.23,.16,.56,'neon:#ff7a22:2.6',g),a})}
  const r=o.rot=k.group(0,0,0);
  k.cyl(1.25,.9,'metal:#6d7883:.36',0,0,-.1,'z',r);
  // the magnet: it shrinks towards the shaft when it gets weaker
  const m=o.pole=k.group(0,0,0,r);
  k.sector(.34,1.08,.94,'paint:#cf3f2e:.35',0,0,-.1,'z',m,-36*D2,72*D2);
  k.sector(.34,1.08,.94,'paint:#2a66c4:.35',0,0,-.1,'z',m,144*D2,72*D2);
  letter('N',.76,0,.385,.36,0,m);
  letter('S',-.76,0,.385,.36,0,m);
  k.cyl(.28,1.4,'steel',0,0,-.1,'z',r);
  o.bars=[];
  for(let i=0;i<24;i++){const a=i*15*D2,g=k.group(0,0,0,r);g.rotation.z=a;k.round(.11,.17,1.02,.02,'brass',1.185,0,-.1,g);o.bars.push({g:lit(1.185,.11,.17,.41,'neon:#ffc52e:3.6',g),a})}
  o.wind=[];
  for(const c of [90,270])for(let j=-3;j<=3;j++){const g=k.group(0,0,0,r);g.rotation.z=(c+j*15)*D2;k.round(.32,.14,1,.02,'paint:#2c7a52:.4',.93,0,-.1,g);o.wind.push(lit(.93,.28,.11,.4,'neon:#39d98a:2.4',g))}
  // the fault field: around the rotor, then in the bar layer, then through the rotor
  o.fg=k.group(0,0,0,r);o.fault=[];
  for(const e of [-1,1])[[25,1.34,1.12,2.13],[42,1.42,1.18,2.05],[60,1.5,1.24,1.98]].forEach(([deg,rg,r2,ry])=>o.fault.push({e,th:deg*D2,rg,r2,ry,L:k.line('neon:#8fe3ff:2.6',o.fg)}));
  o.dots=k.dots(30,.036,'neon:#e8fbff:4',o.fg);
 });
 s.path=(l,q1,q2)=>{const p=[],{e,th,ry}=l,rr=mix(l.rg,l.r2,q1),z=.76;
  const at=(a,r)=>p.push([r*Math.cos(a),e*r*Math.sin(a),z]);
  at(th,ry);at(th,(ry+rr)/2);
  for(let i=0;i<=20;i++){const c=i/20,w=mix(th,PI-th,c);
   p.push([mix(rr*Math.cos(w),rr*Math.cos(th)*(1-2*c),q2),e*mix(rr*Math.sin(w),rr*Math.sin(th),q2),z])}
  at(PI-th,(ry+rr)/2);
  for(let i=0;i<=14;i++)at(mix(PI-th,th,i/14),ry);
  return p};
 s.along=(p,c)=>{let L=0;const n=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);n.push(d);L+=d}
  let x=c*L;for(let i=0;i<n.length;i++){if(x<=n[i]){const g=n[i]>0?x/n[i]:0;return [mix(p[i][0],p[i+1][0],g),mix(p[i][1],p[i+1][1],g),p[i][2]]}x-=n[i]}
  return p[p.length-1]};
 // tau = seconds after the fault, boost = how strongly the rotor currents are lit
 s.pose=(f,tau,boost)=>{const o=s.fo,a=s.a=.045*(f.T-30),D=Math.exp(-tau/.035),F=Math.exp(-tau/1.1),i=s.I(tau)/150;
  const q1=1-D,q2=s.q2=smooth(clamp((.7-F)/.7));
  o.rot.rotation.z=a;
  s.ps=mix(1,.45,q2);o.pole.scale.set(s.ps,s.ps,1);
  for(const c of o.coil)s.lit(c.g,i*Math.abs(Math.sin(c.a-a)));
  for(const b of o.bars)s.lit(b.g,D*boost*(.25+.75*Math.abs(Math.sin(b.a))));
  for(const g of o.wind)s.lit(g,.08+.85*F*boost);
  o.fault.forEach((l,n)=>{const p=s.path(l,q1,q2);l.L.make(p,.018);
   for(let j=0;j<5;j++){const c=(j/5+f.T*.09+n*.07)%1,v=s.along(p,c);o.dots[n*5+j].position.set(v[0],v[1],v[2]+.02)}})};
 s.spot=(r,deg,z)=>{const w=deg*D2+s.a;return [r*Math.cos(w),r*Math.sin(w),z]};
 return s},
shots:[
 {say:['Short out this generator, and its current leaps to over six times full load.','Seconds later, with nothing repaired, why is it below full load?'],show:'hall',mood:'hall',size:6,blur:.009,hold:.3,fog:[14,48],fx:[['zap',0,.9]],
  cam:[[-7.4,3,8.2,-1.6,2.1,0,36],[-3.2,3.1,9,-.4,2.4,0,36],[.2,3.3,9,.3,2.6,0,35]],
  flash:(s,f)=>{const t=f.t-f.at[0]-.9;return t<0||t>.8?0:.45*Math.exp(-t*7)},
  act(s,f){for(const t of s.tb)t.spin.rotation.x=f.T*8.5;s.g1.rotor.rotation.x=f.T*8.5;
   s.relay.visible=false;
   const t=f.t-f.at[0]-.9,c=f.clamp((t+.7)/.7),p=t<0?0:f.mix(1,.15,f.on(1,2.4,.1));
   s.hb.position.y=4.4+.45*(1-c*c);s.hbHot.visible=t>=0;
   for(const w of s.lead)w.run(f.T*1.1,p);
   if(t>=0&&t<1.5)s.sp1.at(t,[1.8,4.4,-.4],{speed:3.4,life:1.3,seed:5});else s.sp1.hide()},
  draw(h,f){h.title('The fault that fades','Why a short circuit current rises, then falls')}},

 {say:['Full load is {24 kA|twenty four thousand amps}.','Join the terminals, and it hits {150 kA|one hundred and fifty thousand amps}.'],show:'term',mood:'hall',size:4,blur:.007,hold:.4,fx:[['boom',1,.8]],
  cam:[[-3.8,6.3,7.8,-1.5,5,0,36],[-1.9,6.1,7.8,-1.6,5,0,35],[-.4,5.9,7.5,-1.5,4.9,0,35]],
  flash:(s,f)=>{const t=f.t-f.at[1]-.8;return t<0||t>.8?0:.8*Math.exp(-t*7)},
  act(s,f){const t=f.t-f.at[1]-.8,c=f.clamp((t+.9)/.9);
   s.bar.position.y=5.2+.75*(1-c*c);s.barHot.visible=t>=0;
   const p=t<0?0:f.smooth(f.clamp(t/.25));
   for(const w of s.stud)w.run(f.T*1.3,p);
   for(const w of s.run)w.run(f.T*1.1,p);
   const arc=t>-.07&&t<.35,y=s.bar.position.y-.05;
   s.bolts.forEach((b,i)=>{b.show(arc);if(arc)b.make([-1.4+i*1.4,5.02,.2],[-1.32+i*1.4,y+.12,.24],f.T+i,.09,.018)});
   s.lamp.intensity=t<0?0:14*Math.exp(-t*3)+3*p;
   if(t>=0&&t<1.6)s.sp2.at(t,[0,5.2,.25],{speed:4.2,life:1.4,seed:3});else s.sp2.hide()},
  draw(h,f){const t=f.t-f.at[1]-.8,q=t<0?0:f.smooth(f.clamp(t/.5)),list=[{label:'Full load',value:24,max:150,text:'24 kA',col:h.C.water}];
   if(t>=0)list.push({label:'Short circuit, first instant',value:150*q,max:150,text:'150 kA',col:h.C.danger});
   h.bars(list,{x:110,y:210,w:560,on:0,off:.2})}},

 {say:['The rotor is a spinning magnet with metal bars along its surface.'],show:'rotor',mood:'studio',size:4.4,blur:.006,hold:.4,
  cam:[[6.4,3.1,5.8,.6,1.85,0,35],[5.8,3.3,6,.5,1.85,0,34],[5.2,3.4,6.1,.5,1.85,0,33]],
  act(s,f){s.a3=(60+15*f.t)*Math.PI/180;s.rot3.rotation.z=s.a3},
  draw(h,f,s){h.tag('North pole',s.on3(.95,0,2.25),{on:0,off:.5,dx:270,dy:-170,col:'#ff7a66'});
   h.tag('South pole',s.on3(.95,180,2.25),{on:0,off:.9,dx:330,dy:20,col:'#6fa8ff'});
   h.tag('Metal bars',s.on3(1.2,75,-.6),{on:0,off:1.7,dx:-260,dy:-200,col:'#ffd98a'})}},

 {say:['The fault current makes a field that pushes at the rotor.','At first, currents in the rotor hold it out, so little limits the fault.'],show:'face',mood:'studio',size:3.4,blur:.004,hold:.3,
  cam:[[-1,.6,10.6,0,-.2,0,34],[-.2,.5,10,0,-.2,0,34],[.6,.4,9.6,0,-.2,0,34]],
  act(s,f){s.pose(f,0,f.mix(.3,1,f.on(1,1,.1)))},
  draw(h,f,s){h.tag('Field of the fault current',s.spot(1.5,64,.76),{on:0,off:.6,dx:360,dy:-110,col:'#8fe3ff'});
   h.tag('Magnet',s.spot(.95,-20,.4),{on:0,off:1.5,dx:500,dy:220,col:'#ff7a66'});
   const pt=s.spot(1.185,120,.45);
   h.tag('Currents in the rotor bars',pt,{on:1,off:.4,dx:-500,dy:-110,col:'#ffd23a'});
   const v=f.on(1,.5,.4);
   if(v>0){const q=h.p(pt),X=Array.isArray(q)?q[0]:q.x,Y=Array.isArray(q)?q[1]:q.y,c=h.ctx;c.save();c.globalAlpha=v;c.strokeStyle='#ffd23a';c.lineWidth=4;c.beginPath();c.arc(X,Y,26+30*(1-v),0,6.2832);c.stroke();c.restore()}
   h.note('Rotation slowed down',{x:290,y:860,size:28,col:h.C.dim,on:0,off:.8})}},

 {say:['The bar currents die in about a tenth of a second.','The rotor winding holds on for a few seconds.'],show:'face',mood:'studio',size:3.4,blur:.004,hold:.3,fx:[['off',0,1.4]],
  cam:[[1.3,.5,10.4,1.85,-.15,0,34],[1.7,.5,10.2,1.85,-.15,0,34],[2,.5,10,1.85,-.15,0,34]],
  act(s,f){const x=f.clamp((f.t-.3)/(f.at[1]-.3)),y=f.clamp((f.t-f.at[1])/(f.d-f.at[1]));
   s.tau=.2*x*x+.15*y;s.pose(f,s.tau,1)},
  draw(h,f,s){const a=s.pa(s.tau),b=s.pb(s.tau);
   h.tag('Field enters the bar layer',s.spot(1.18,108,.76),{on:0,off:2,dx:-310,dy:-225,col:'#8fe3ff'});
   h.tag('Winding still holds',s.spot(.93,270,.45),{on:1,off:.3,dx:-440,dy:130,col:h.C.good});
   h.bars([{label:'Held up by the bars',value:a,max:80,text:h.fmt(a,0)+' kA',col:'#ffd23a'},{label:'Held up by the winding',value:b,max:80,text:h.fmt(b,0)+' kA',col:h.C.good},{label:'Steady part',value:s.pc,max:80,text:h.fmt(s.pc,0)+' kA',col:h.C.water}],{x:1200,y:150,w:580});
   h.big(h.fmt(s.I(s.tau),0)+' kA','total, '+h.fmt(s.tau,2)+' s after the fault',{x:1200,y:700,col:h.C.power})}},

 {say:['Then the field gets in, weakens the magnet, and leaves only {13 kA|thirteen thousand amps}.'],show:'face',mood:'studio',size:3.4,blur:.004,hold:.8,
  cam:[[2,.5,10,1.85,-.15,0,34],[1.5,.6,9.8,1.85,-.15,0,34]],
  act(s,f){const x=f.clamp((f.t-.1)/3.8);s.tau=.35+7.65*x*x;s.pose(f,s.tau,1)},
  draw(h,f,s){h.tag('Field goes through the rotor',s.spot(.82,105,.76),{on:0,off:1.5,dx:-330,dy:-290,col:'#8fe3ff'});
   h.tag('Weaker magnet',s.spot(.8*s.ps,180,.42),{on:0,off:2,dx:-430,dy:290,col:'#ff7a66'});
   h.chart({x:1250,y:120,w:560,h:380,fn:t=>s.I(t),x0:0,x1:8,y0:0,y1:160,xt:[0,2,4,6,8],yt:[[0,'0'],[24,'24'],[75,'75'],[150,'150']],xl:'seconds after the fault',yl:'Fault current in kA (full load is 24)',upto:s.tau,mark:s.tau,col:h.C.power,on:0,off:0});
   h.big(h.fmt(s.I(s.tau),0)+' kA','fault current now',{x:1250,y:720,col:h.C.power})}},

 {say:['So a relay that only looks for high current could miss this fault.'],show:'hall',mood:'hall',size:6,blur:.004,hold:3,fog:[14,48],focus:[2.4,2.7,4.7],
  cam:[[1.5,2.9,9.6,.2,2.8,0,35],[1.2,3,9.5,.1,2.8,0,35]],
  act(s,f){for(const t of s.tb)t.spin.rotation.x=f.T*8.5;s.g1.rotor.rotation.x=f.T*8.5;
   s.relay.visible=true;s.hb.position.y=4.4;s.hbHot.visible=true;
   for(const w of s.lead)w.run(f.T*1.1,.15);s.sp1.hide()},
  draw(h,f,s){
   // the end card comes only after the voice has finished
   if(f.t>f.d-2.6){h.end('The rotor holds the fault field out, then lets it in. That is why the current falls.',2.5);return}
   const c=h.ctx,v=f.on(0,.5,.1),g=f.on(0,1.1,.5),x0=130,u=15.5,lim=33*u;
   c.save();c.globalAlpha=v;
   c.fillStyle='rgba(7,13,20,.82)';c.fillRect(90,70,720,380);
   c.textBaseline='alphabetic';c.textAlign='left';
   const row=(y,name,val,txt,col)=>{c.font='500 28px Inter, Arial, sans-serif';c.fillStyle='#e8eef4';c.fillText(name,x0,y);
    c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x0,y+16,40*u,40);
    c.fillStyle=col;c.fillRect(x0,y+16,val*u*g,40);
    c.font='700 30px Inter, Arial, sans-serif';c.fillStyle='#ffffff';c.fillText(txt,x0+14,y+47)};
   row(205,'Full load',24,'24 kA','#2f7fc4');
   row(325,'Fault, seconds later',s.pc,'13 kA','#e0561c');
   c.strokeStyle='#ff5a48';c.lineWidth=5;c.setLineDash([14,9]);c.beginPath();c.moveTo(x0+lim,150);c.lineTo(x0+lim,405);c.stroke();c.setLineDash([]);
   c.font='600 28px Inter, Arial, sans-serif';c.fillStyle='#ff8a7a';c.textAlign='right';c.fillText('Relay trips only above this line',x0+lim+40,128);
   c.restore();
   h.tag('Relay does not trip',[2.4,3.2,4.8],{on:0,off:.5,dx:-40,dy:-230,col:h.C.good})}}
]};
