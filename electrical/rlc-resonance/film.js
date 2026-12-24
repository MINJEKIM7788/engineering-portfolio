// Film: why a series RLC circuit passes the most current at one frequency.
window.FILM={/*world*/mood:'deep',place:'lamps',
title:'The frequency a circuit likes best',
build(k,u){const {PI,smooth,clamp}=u,s={};
 // an arrow whose length and angle can change on each frame
 const arrow=(m,w)=>{const g=k.group(0,0,0),b=k.box(1,w,w,m,.5,0,0,g),c=k.cone(w*1.15,.004,.3,m,1,0,0,'x',g);
  return (x,y,z,len,ang)=>{g.visible=len>.02;if(!g.visible)return;const h=Math.min(.3,len*.6);g.position.set(x,y,z);g.rotation.z=ang;
   b.scale.x=Math.max(.001,len-h);b.position.x=(len-h)/2;c.scale.set(h/.3,h/.3,h/.3);c.position.x=len-h/2}};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // the page's current dots all lie on the return wire at y=0.08, z=1.4
  s.plant(0);s.wire=[];g.traverse(q=>{if(Math.abs(q.position.y-.08)<1e-5&&Math.abs(q.position.z-1.4)<1e-5)s.wire.push([q,q.position.x])});
  s.lamp=k.light(.5,1.1,2.4,'#ffc928')});
 // same formulas as the page
 s.calc=f=>{const v=s.pg.v,w=2*PI*f,XL=w*v.L/1000,XC=1e6/(w*v.C),X=XL-XC,Z=Math.sqrt(v.R*v.R+X*X);return {XL,XC,X,Z,I:v.V/Z}};
 // swing, size and light of the dots all grow with the current
 s.swing=(T,f,phase)=>{s.plant(T);const I=s.calc(f).I;s.wire.forEach(a=>{a[0].position.x=a[1]+.3*I*Math.sin(phase);const z=I/.8;a[0].scale.set(z,z,z)});s.lamp.intensity=8*I*I};
 // a short name written next to a 3D point
 s.name=(h,text,p,dx,dy,col,on)=>{const q=h.p(p),x=q.x===undefined?q[0]:q.x,y=q.y===undefined?q[1]:q.y;
  h.note(text,{x:x+dx,y:y+dy,size:32,col,align:'left',on,off:0})};

 // close-up: coil and capacitor in one wire
 k.set('parts',()=>{
  const r=.8,p1=[[-8,-r,0],[-6,-r,0],[-4.2,-r,0],[-3.6,-r,0]],n=8*16;
  for(let i=0;i<=n;i++){const a=i/16*2*PI;p1.push([-3.1+2.4*i/n,-r*Math.cos(a),r*Math.sin(a)])}
  p1.push([-.2,-r,0],[.4,-r,0],[.85,-.55,0],[1.1,-.15,0],[1.45,0,0],[1.88,0,0]);
  const p2=[[3.04,0,0],[4,0,0],[6,0,0],[8.5,0,0]];
  k.tube(p1,.05,'copper');k.tube(p2,.05,'copper');
  k.cyl(.45,3,'darkSteel',-1.9,0,0,'x');
  for(const x of [1.9,3])k.cyl(1.05,.08,'steel',x,0,0,'x');
  const path=(pts,m)=>{const c=[0];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];c.push(c[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]))}
   const L=c[c.length-1],N=Math.ceil(L)+2,d=k.dots(N,.085,m);
   return sh=>d.forEach((q,i)=>{const e=i-.5+sh;q.visible=e>0&&e<L;if(!q.visible)return;let j=1;for(let a=1;a<c.length;a++)if(c[a]<e)j=a+1;j=Math.min(j,c.length-1);
    const t=(e-c[j-1])/(c[j]-c[j-1]),a=pts[j-1],b=pts[j];q.position.set(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t)})};
  s.d1=path(p1,'glow:#ffc928');s.d2=path(p2,'glow:#ffc928');
  // closed magnetic loops: along the core, out of one end, back outside to the other end
  s.loops=[0,60,-60,120,-120,180].map(q=>{const a=q*PI/180,ca=Math.cos(a),sa=Math.sin(a),pts=[],add=(x,h)=>pts.push([-1.9+x,h*ca,h*sa]);
   for(let i=0;i<8;i++)add(-1.5+3*i/8,.44);
   for(let i=0;i<=32;i++){const b=i/32*PI,sb=Math.max(0,Math.sin(b));add(1.5*Math.cos(b)+1.6*sb*Math.cos(b),.44+1.15*Math.pow(sb,1.5))}
   const tip=k.group(-1.9,1.59*ca,1.59*sa);k.cone(.11,.004,.28,'glow:#4aa8ff',0,0,0,'x',tip);
   return {L:k.line('glow:#4aa8ff'),pts,tip}});
  // charge sits on the inner faces of the two plates
  s.spots=[];for(let i=0;i<16;i++){const q=.95*Math.sqrt((i+.5)/16),a=i*2.39996;s.spots.push([q*Math.cos(a),q*Math.sin(a)])}
  s.plus=k.drops(16,.11,'glow:#ff5a4a');s.minus=k.drops(16,.11,'glow:#4aa8ff');
  s.gap=[-.7,0,.7].map(y=>({L:k.line('glow:#ff9a2e'),y}));
  s.vL=arrow('glow:#4aa8ff',.15);s.vC=arrow('glow:#ff9a2e',.15)});
 // current i=cos(a), so the charge on the left plate is q=sin(a)
 s.beat=(a,volts)=>{const i=Math.cos(a),q=Math.sin(a),e=Math.abs(q),z=Math.sqrt(e);s.i=i;s.q=q;
  s.d1(.7*q);s.d2(.7*q);
  // with this winding, a current to the right gives a field to the left in the core and to the right outside
  s.loops.forEach(o=>{o.L.make(o.pts,Math.max(.001,.034*Math.abs(i)));const w=Math.max(.001,Math.abs(i));o.tip.scale.set(w,w,w);o.tip.rotation.z=i>0?0:PI});
  s.gap.forEach(o=>o.L.make([[1.96,o.y,0],[2.45,o.y,0],[2.94,o.y,0]],Math.max(.001,.018*e)));
  s.spots.forEach((p,j)=>{if(z<.05){s.plus.hide(j);s.minus.hide(j);return}
   s.plus.put(j,q>0?1.95:2.95,p[0],p[1],z,z,z);s.minus.put(j,q>0?2.95:1.95,p[0],p[1],z,z,z)});
  // both voltages use the same left to right direction as positive
  const c=s.calc(s.pg.v.f),m=3/c.XC,vc=volts*m*c.XC*q,vl=-volts*m*c.XL*q;
  s.vC(2.45-vc/2,2.4,0,Math.abs(vc),vc<0?PI:0);s.vL(-1.9-vl/2,2.4,0,Math.abs(vl),vl<0?PI:0)};

 // the opposing effects drawn to one scale, 20 ohms per grid line
 k.set('ohms',()=>{
  k.box(4.6,5.4,.1,'darkSteel',.1,1,-.35);
  for(const y of [-1.1,1.1,2.2,3.3])k.box(4.4,.015,.02,'grey',.1,y,-.29);
  k.box(4.4,.05,.06,'white',.1,0,-.27);
  s.aL=arrow('glow:#4aa8ff',.26);s.aC=arrow('glow:#ff9a2e',.26);s.aR=arrow('glow:#ffe08a',.24);s.aX=arrow('glow:#ff5a4a',.16);s.aZ=arrow('glow:#3fbf74',.1);
  s.top=k.box(1.1,.03,.03,'white',-.9,0,-.16);s.low=k.box(2.1,.03,.03,'red',.55,0,-.18)});
 s.tri=(f,gl,gc,gt)=>{const c=s.calc(f),m=.055,R=s.pg.v.R*m,x=c.X*m;s.topY=c.XL*m;s.xY=x;
  s.aL(-1.3,0,0,c.XL*m*gl,PI/2);
  s.aC(-.5,c.XL*m,0,c.XC*m*gc,-PI/2);
  s.top.visible=gl>.98;s.top.position.y=c.XL*m;
  s.low.visible=gt>.5&&Math.abs(x)>.03;s.low.position.y=x;
  s.aR(.5,0,0,R*gt,0);
  s.aX(.5+R,0,.05,Math.abs(x)*gt,x<0?-PI/2:PI/2);
  s.aZ(.5,0,.22,c.Z*m*smooth(gt*2-1),Math.atan2(x,R))};
 // names that stay beside the blue and orange arrows
 s.names=(h,on)=>{s.name(h,'Coil',[-1.5,.9,0],-80,10,h.C.water,on);s.name(h,'Capacitor',[-.5,s.topY,0],-66,-26,h.C.power,on)};
 return s},
shots:[
 {say:['This circuit has a favorite frequency.','Hit it, and the current jumps, with no extra voltage.'],show:'plant',size:5,hold:.4,fx:[['rise',1,.1]],
  cam:[[-1.6,4.9,12.8,-2,.8,0,35],[-.8,4.6,12.3,-1.95,.8,0,35],[0,4.3,12,-1.9,.8,0,35]],
  act(s,f){const D=1.6,t0=f.at[1]+.1,e=f.clamp((f.t-t0)/D),f1=s.pg.v.f,f2=s.pg.o.f0;s.fq=f.mix(f1,f2,e);
   // the phase is the running sum of the frequency, so the motion has no jumps
   const ph=4*(f.t+(f2/f1-1)*(D*e*e/2+Math.max(0,f.t-t0-D)));s.swing(f.T,s.fq,ph)},
  draw(h,f,s){const I=s.calc(s.fq).I;h.title('One best frequency','Why one circuit lets more current through');
   h.bars([{label:'Supply voltage',value:s.pg.v.V,max:30,text:h.fmt(s.pg.v.V)+' V',col:h.C.water},{label:'Current at '+h.fmt(s.fq)+' Hz',value:I,max:1.4,text:h.fmt(I,2)+' A',col:h.C.power}],{on:0,off:.4,x:1260,y:90,w:540});
   h.tag('Current',[1.2,.1,1.45],{on:1,off:.3,dx:130,dy:90,col:h.C.power})}},

 {say:['The coil builds a magnetic field that fights fast changes in current.','The capacitor fills with charge, and that holds back slow currents.'],show:'parts',size:5,
  cam:[[-1.8,2,10.4,-.4,.15,0,36],[-.4,1.9,10,-.2,.15,0,36],[1,1.7,9.6,0,.15,0,36]],
  act(s,f){// the plates are empty when the second sentence starts, then they fill slowly
   const t=f.t-f.at[1],w=t+.8,G=w<0?w:w<1?w-w*w/2:.5;s.beat(2*Math.PI+.5*t+.7*(G-.5),0)},
  draw(h,f,s){if(Math.abs(s.i)>.25)h.tag('Magnetic field',[-1.3,1.55,0],{on:0,off:.6,until:1,dx:190,dy:-110,col:h.C.water});
   h.tag('Charge: red +, blue −',[2.45,.9,0],{on:1,off:.7,dx:150,dy:-170,col:h.C.ink})}},

 {say:['At every moment, their voltages point in opposite directions.'],show:'parts',size:5,hold:.9,
  cam:[[-1.4,1.9,11.6,.1,.6,0,34],[.6,1.8,11.4,.1,.6,0,34]],
  act(s,f){// long arrows, one quick swap of direction, then long arrows again
   s.beat(.95+.45*f.t+2.1*f.smooth((f.q-.56)/.2),f.on(0,.5,.1))},
  draw(h,f,s){if(Math.abs(s.q)>.5){h.tag('Coil voltage',[-1.9,2.48,0],{on:0,off:.4,dx:-190,dy:-80,col:h.C.water});
   h.tag('Capacitor voltage',[2.45,2.48,0],{on:0,off:.6,dx:170,dy:-80,col:h.C.power})}}},

 {say:['At {120 Hz|one hundred twenty hertz}, the capacitor wins.','What is left, together with the resistor, holds the current to {0.80 A|zero point eight amps}.'],show:'ohms',size:4,
  cam:[[-2.6,1.4,10.9,-1.2,.35,0,34],[-1.2,1.2,10.9,-1.2,.35,0,34],[-.2,1.1,10.8,-1.2,.35,0,34]],
  act(s,f){s.tri(s.pg.v.f,f.on(0,.8,.1),f.on(0,1,1),f.on(1,1.2,0))},
  draw(h,f,s){const c=s.calc(s.pg.v.f);
   h.big(h.fmt(s.pg.v.f)+' Hz','frequency',{on:0,x:110,y:220});
   h.big(h.fmt(c.I,2)+' A','current',{on:1,off:2.2,x:110,y:430,size:80,col:h.C.power});
   h.tag('Coil '+h.fmt(c.XL,1)+' Ω',[-1.3,1.2,.1],{on:0,off:.7,until:1,dx:-130,dy:-50,col:h.C.water});
   h.tag('Capacitor '+h.fmt(c.XC,1)+' Ω',[-.5,1.2,.1],{on:0,off:1.7,until:1,dx:190,dy:-110,col:h.C.power});
   s.names(h,1);
   h.tag('Left over '+h.fmt(Math.abs(c.X),1)+' Ω',[1.62,-.6,.1],{on:1,off:.5,dx:130,dy:10,col:h.C.danger});
   h.tag('Resistor '+h.fmt(s.pg.v.R)+' Ω',[1,.1,.1],{on:1,off:1,dx:90,dy:-150,col:'#ffe08a'});
   h.tag('Total '+h.fmt(c.Z,1)+' Ω',[1.05,-.64,.25],{on:1,off:1.6,dx:40,dy:135,col:h.C.good})}},

 {say:['Now raise the frequency.','At about {152 Hz|one hundred fifty two hertz}, they cancel, and the current climbs to {1.2 A|one point two amps}.'],show:'ohms',size:4,hold:.4,fx:[['rise',0,.5],['click',1,2.2]],
  cam:[[-.2,1.2,10.8,-1.2,.5,0,34],[-.9,1.3,10.6,-1.2,.6,0,34],[-1.6,1.4,10.6,-1.2,.65,0,34]],
  act(s,f){const t0=f.at[0]+.5,t1=f.at[1]+2.2;s.fq=f.mix(s.pg.v.f,s.pg.o.f0,f.smooth((f.t-t0)/(t1-t0)));s.tri(s.fq,1,1,1)},
  draw(h,f,s){const c=s.calc(s.fq),done=f.t>f.at[1]+2.2;
   h.big(h.fmt(s.fq)+' Hz','frequency',{x:110,y:220});
   h.big(h.fmt(c.I,2)+' A','current',{x:110,y:430,size:80,col:done?h.C.good:h.C.power});
   s.names(h,0);
   h.tag('Left over',[1.62,s.xY/2,.1],{on:0,off:0,until:1,dx:130,dy:20,col:h.C.danger});
   h.tag('Nothing left over',[-.5,.02,.1],{on:1,off:2.3,dx:-150,dy:120,col:h.C.good});
   h.tag('Only the resistor, '+h.fmt(s.pg.v.R)+' Ω',[1.1,.05,.25],{on:1,off:2.9,dx:90,dy:-150,col:'#ffe08a'})}},

 {say:['Go higher, and the coil takes over.','The current drops again.'],show:'ohms',size:4,hold:.6,
  cam:[[-1.6,1.4,10.6,-1.2,.65,0,34],[-.2,1.5,11.3,-1.2,.85,0,34]],
  act(s,f){s.fq=f.mix(s.pg.o.f0,200,f.smooth((f.t-.3)/(f.at[1]+.7)));s.tri(s.fq,1,1,1)},
  draw(h,f,s){const c=s.calc(s.fq);
   h.big(h.fmt(c.I,2)+' A','current at '+h.fmt(s.fq)+' Hz',{x:110,y:220,col:h.C.power});
   h.chart({x:110,y:430,w:560,h:350,fn:x=>s.calc(x).I,x0:50,x1:200,y0:0,y1:1.3,xl:'frequency (Hz)',yl:'Current (A)',xt:[50,120,152,200],yt:[0,.8,1.2],upto:s.fq,col:h.C.power});
   s.names(h,0);
   s.name(h,'Resistor',[.6,-.2,0],0,30,'#ffe08a',0);
   s.name(h,'Total',[1.05,s.xY/2,.22],-105,-12,h.C.good,1);
   h.tag('Left over',[1.62,s.xY/2,.1],{on:0,off:1.4,dx:120,dy:-60,col:h.C.danger})}},

 {say:['That peak is called resonance.','Only the resistor is left to limit the current.'],show:'plant',size:5,hold:2.4,
  cam:[[1.8,3.4,11,-.7,.9,.1,34],[.6,3.2,10,-.85,.9,.2,34],[-.2,3.1,9.5,-.9,.9,.2,34]],
  act(s,f){s.swing(f.T,s.pg.o.f0,f.t*5)},
  draw(h,f,s){const e=f.clamp((f.t-(f.d-2.3))/.45),I=s.calc(s.pg.o.f0).I;
   if(e<1){h.big(h.fmt(I,1)+' A','current at '+h.fmt(s.pg.o.f0)+' Hz',{on:0,x:110,y:200,size:90,col:h.C.good});
    h.tag('Resistor '+h.fmt(s.pg.v.R)+' Ω, '+h.fmt(I,1)+' A',[-.55,.82,.5],{on:1,off:0,dx:60,dy:-230,col:h.C.power})}
   // the voice is finished: cover the model fully, then show the end card
   if(e>0){const c=h.ctx;c.save();c.globalAlpha=e;c.fillStyle='#0c1118';c.fillRect(0,0,1920,1080);c.restore();
    h.end('At resonance, the coil and the capacitor cancel.')}}}
]};
