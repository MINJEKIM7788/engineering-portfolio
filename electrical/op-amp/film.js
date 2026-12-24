// Film: how two resistors turn a tiny sensor voltage into a readable one, and where it stops.
window.FILM={/*world*/mood:'deep',place:'lamps',
title:'Making a tiny voltage readable',
build(k,u){const {PI,clamp}=u,s={};
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build();
  // a 0 to 5 V scale in front of the meter face, with numbers, and the needle at 3.34 V
  const X=-1.2,Y=.36,ang=v=>(150-24*v)*PI/180;
  k.box(1.96,1.06,.03,'white',X,.8,-2.04);
  for(let i=0;i<=10;i++){const a=ang(i/2),big=i%2===0;
   k.box(big?.026:.014,big?.13:.07,.01,'black',X+.71*Math.cos(a),Y+.71*Math.sin(a),-2.018).rotation.z=a-PI/2}
  const P={a:[0,1],b:[1,.5],c:[1,-.5],d:[0,-1],e:[-1,-.5],f:[-1,.5],g:[0,0]};
  ['abcdef','bc','abged','abgcd','fgbc','afgcd'].forEach((code,n)=>{const a=ang(n),x=X+.87*Math.cos(a),y=Y+.87*Math.sin(a);
   code.split('').forEach(c=>{const q=P[c];if(q[0]===0)k.box(.088,.018,.01,'black',x,y+q[1]*.06,-2.018);else k.box(.018,.078,.01,'black',x+q[0]*.035,y+q[1]*.06,-2.018)})});
  k.box(.02,.14,.01,'black',X-.272,.5,-2.018).rotation.z=.3;k.box(.02,.14,.01,'black',X-.228,.5,-2.018).rotation.z=-.3;
  const n=k.group(X,Y,-1.998);k.box(.028,.68,.016,'red',0,.34,0,n);n.rotation.z=ang(3.34)-PI/2;
  k.cyl(.06,.05,'black',X,Y,-1.995,'z')});
 // the same circuit, stood up and enlarged
 k.set('loop',()=>{
  k.box(7.4,5.7,.12,'green',-.3,-.3,-.62);
  for(const x of [-3.75,3.15])for(const y of [-2.9,2.3])k.cyl(.11,.1,'brass',x,y,-.52,'z');
  k.plate([[-1.3,-1.2],[1.2,0],[-1.3,1.2]],.4,'black',0,1.1,-.2);
  k.box(.34,.08,.4,'white',-.95,1.7,.1);k.box(.08,.34,.4,'white',-.95,1.7,.1);
  k.box(.34,.08,.4,'white',-.95,.5,.1);
  // sensor probe and its wire to the plus input
  k.cyl(.16,.7,'black',-3.45,1.7,0,'x');k.cyl(.08,.4,'steel',-2.95,1.7,0,'x');
  k.tube([[-2.8,1.7,0],[-2,1.7,0],[-1.25,1.7,0]],.05,'blue');
  // output wire, feedback path, minus input, ground
  k.cyl(.05,1.9,'copper',2.05,1.1,0,'x');k.sphere(.13,'gold',3,1.1,0);k.sphere(.09,'copper',2.4,1.1,0);
  k.cyl(.05,2.3,'copper',2.4,-.05,0,'y');k.sphere(.06,'copper',2.4,-1.2,0);
  k.cyl(.05,1.05,'copper',1.875,-1.2,0,'x');k.cyl(.05,1.55,'copper',-1.325,-1.2,0,'x');
  k.sphere(.1,'copper',-2.1,-1.2,0);
  k.cyl(.05,1.7,'copper',-2.1,-.35,0,'y');k.sphere(.05,'copper',-2.1,.5,0);k.cyl(.05,.85,'copper',-1.675,.5,0,'x');
  k.cyl(.05,.35,'copper',-2.1,-1.375,0,'y');k.cyl(.05,.35,'copper',-2.1,-2.525,0,'y');
  k.box(.8,.07,.14,'steel',-2.1,-2.7,0);k.box(.5,.07,.14,'steel',-2.1,-2.83,0);k.box(.22,.07,.14,'steel',-2.1,-2.96,0);
  // Rf, lying down, with a clear body so the current can be seen
  k.cyl(.3,1.9,'glass',.4,-1.2,0,'x');
  for(const x of [-.55,1.35])k.cyl(.33,.12,'steel',x,-1.2,0,'x');
  [['grey',-.25],['red',.05],['black',.35],['red',.65],['glow:#6b3a14',1.08]].forEach(b=>k.ring(.31,.045,b[0],b[1],-1.2,0,'x'));
  // R1, standing up
  k.cyl(.25,.8,'glass',-2.1,-1.95,0,'y');
  for(const y of [-1.55,-2.35])k.cyl(.28,.1,'steel',-2.1,y,0,'y');
  [['glow:#6b3a14',-1.7],['green',-1.84],['black',-1.98],['glow:#6b3a14',-2.12]].forEach(b=>k.ring(.26,.035,b[0],-2.1,b[1],0,'y'));
  s.dots=k.dots(19,.095,'glow:#ffb020');
  s.l1=k.light(-1.7,-1.9,1.3,'#ffb060');s.lf=k.light(.4,-1.1,1.5,'#ffb060')});
 // current leaves the output, goes through Rf, then R1, then to ground
 const path=[[1.2,1.1],[2.4,1.1],[2.4,-1.2],[-2.1,-1.2],[-2.1,-2.7]],seg=[];let total=0;
 for(let i=0;i<path.length-1;i++){const L=Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);seg.push(L);total+=L}
 // amt is the share of the full current: no current, no dots
 s.flow=(dist,amt)=>s.dots.forEach((d,i)=>{let q=(dist+i*total/19)%total,j=0;
  for(let n=0;n<seg.length-1;n++)if(j===n&&q>seg[n]){q-=seg[n];j=n+1}
  const e=Math.min(1,q/seg[j]),a=path[j],b=path[j+1],z=Math.max(.01,amt);d.position.set(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,0);
  d.visible=amt>.02;d.scale.set(z,z,z)});
 // voltage drawn as height: ground is the pivot, R1 the short arm, Rf the long arm
 k.set('lever',()=>{
  k.box(7.6,.18,2.2,'wood',0,-1.86,0);
  for(const z of [-.36,.36])k.box(.5,.55,.16,'darkSteel',-3,-1.52,z);
  k.cyl(.12,1.05,'steel',-3,-1.5,0,'z');
  // one rigid bar from the pivot to the end, with a blue sleeve on its first part
  const b=s.beam=k.group(-3,-1.5,0);
  s.arm=k.box(6,.17,.36,'orange',3,0,0,b);k.box(1.5,.19,.38,'blue',.75,0,0,b);
  k.sphere(.24,'glow:#4aa8ff',1.5,0,0,b);s.tip=k.sphere(.2,'glow:#ff9a2e',6,0,0,b);
  // the height the gain asks for: a dashed rise straight up from the stopped end
  s.ghost=k.group(0,0,0);s.dash=[0,1,2].map(i=>k.box(.1,.1,.1,'white',0,2.16+i*.17,0,s.ghost));
  s.want=k.sphere(.18,'white',0,2.7,0,s.ghost);
  s.c1=k.line('glow:#4aa8ff');s.c2=k.line('glow:#ff9a2e');
  s.ceil=k.group(0,0,0);k.box(4.6,.2,1.4,'red',1.1,1.95,0,s.ceil);
  k.box(.16,3.7,.16,'darkSteel',3.3,.1,-.6,s.ceil);
  s.hit=k.light(2.1,1.3,1.4,'#ff5a3a')});
 // v: output the gain asks for, lim: highest output possible, U: height per volt, L: length of the whole bar
 s.tilt=(v,lim,U,L)=>{const r=U*Math.min(v,lim),a=Math.asin(clamp(r/L,0,1)),top=-1.5+U*v;
  s.beam.rotation.z=a;s.arm.scale.x=L/6;s.arm.position.x=L/2;s.tip.position.x=L;
  s.J=[-3+1.5*Math.cos(a),-1.5+1.5*Math.sin(a),0];s.E=[-3+L*Math.cos(a),-1.5+r,0];s.W=[s.E[0],top,0];
  s.clip=v>lim+.01;s.ghost.visible=s.clip;s.ghost.position.x=s.E[0];s.want.position.y=top;
  s.dash.forEach((m,i)=>{m.visible=2.21+i*.17<top-.13});
  s.c1.make([[s.J[0],-1.77,0],[s.J[0],s.J[1],0]],.028);s.c2.make([[s.E[0],-1.77,0],[s.E[0],s.E[1],0]],.028)};
 return s},
shots:[
 {say:['This sensor gives almost nothing, just {60 mV|sixty millivolts}.','So how can this meter read over {3 V|three volts}?'],show:'plant',size:5,hold:.3,
  cam:[[-1.6,3.7,11.8,-.2,1.2,-.2,35],[-1.2,3.6,11.2,-.3,1.1,-.2,35],[-1.3,2.2,3.4,-1.5,1,-2.1,35]],
  act(s,f){s.plant(f.T)},
  draw(h,f){h.title('A tiny voltage, made readable','One chip and two resistors');
   if(f.t<f.at[1]+.2)h.tag('Sensor 60 mV',[-.6,-.12,1.95],{on:0,off:.5,dx:200,dy:25,col:h.C.water});
   h.tag('3.34 V',[-.99,.94,-2],{on:1,off:1.3,dx:170,dy:-170,col:h.C.power})}},
 {say:['The chip compares its two inputs.','It raises its output until they match.'],show:'loop',size:4,fx:[['rise',1,.1]],hold:.3,
  cam:[[-3.2,.6,10.8,-1.7,-.6,0,34],[-1,.2,11,-1.7,-.6,0,34]],
  act(s,f){const D=1.9,e=f.t-f.at[1]-.2,x=f.clamp(e/D);s.x=x;s.flow(.9*(D*x*x/2+Math.max(0,e-D)),x)},
  draw(h,f,s){const x=s.x;h.tag('Sensor',[-3.45,1.84,.1],{on:0,off:.2,dx:60,dy:-80,col:h.C.water});h.tag('Output',[3,1.2,.1],{on:1,off:0,dx:30,dy:-130,col:h.C.power});
   h.bars([{label:'Plus input (sensor)',value:60,max:75,text:'60 mV',col:h.C.water},{label:'Minus input',value:60*x,max:75,text:h.fmt(60*x)+' mV',col:x>.999?h.C.good:h.C.danger},{label:'Output',value:3.34*x,max:4.2,text:h.fmt(3.34*x,2)+' V',col:h.C.power}],{x:110,y:540,w:460,on:0,off:.4})}},
 {say:['So the small resistor also gets {60 mV|sixty millivolts}, which drives a tiny current.','The same current through the big resistor needs about {55 times|fifty five times} the voltage.','Together, that gives {3.34 V|three point three four volts}.'],show:'loop',size:4,hold:.2,
  cam:[[-1.4,-.7,9.9,-1.9,-1.1,0,34],[.2,-.5,9.8,-1.6,-1.1,0,34],[-1.2,.3,11,-1.7,-.6,0,34]],
  act(s,f){s.flow(.9*f.t,1);const m=f.on(1,.8,0),n=f.on(2,.6,0);s.l1.intensity=7*(1-m)+5*n;s.lf.intensity=9*m-4*n},
  draw(h,f){h.tag('R1 1.5 kΩ',[-1.86,-1.95,.1],{on:0,off:.3,dx:150,dy:40,col:h.C.water});
   h.tag('Rf 82 kΩ',[.5,-.9,.1],{on:1,off:.4,dx:60,dy:-115,col:h.C.power});
   h.tag('Output',[3,1.2,.1],{on:2,off:.3,dx:30,dy:-130,col:h.C.power});
   if(f.t<f.at[1]+1.6)h.big('40 µA','same current in both',{on:0,off:2.2,x:110,y:220,size:90});
   else if(f.t<f.at[2]+.4)h.big('≈ 55×','82 kΩ ÷ 1.5 kΩ',{on:1,off:1.6,x:110,y:220,size:100});
   else h.big('3.34 V','output',{on:2,off:.4,x:110,y:220,col:h.C.power,size:100});
   h.bars([{label:'Across R1',value:.06,max:3.6,text:'0.06 V',col:h.C.water},{label:'Across Rf',value:3.28,max:3.6,text:'3.28 V',col:h.C.power}],{x:110,y:600,w:460,on:1,off:1.2})}},
 {say:['Think of a lever.','A small lift near the pivot becomes a big lift at the far end.'],show:'lever',size:4.5,hold:.4,
  cam:[[-1,1.1,8.9,0,-.5,0,34],[.3,.9,8.6,0,-.6,0,34]],
  act(s,f){s.ceil.visible=false;s.ceil.position.y=0;
   // rises once and then stays up until the shot ends
   s.x=f.smooth(f.clamp((f.t-f.at[1]-.2)/2.4));s.tilt(3.34*s.x,7.5,.7,6)},
  draw(h,f,s){if(f.t<f.at[1]){h.tag('R1',[-2.2,-1.4,.18],{on:0,off:.2,dx:-20,dy:-150,col:h.C.water});h.tag('Rf',[.9,-1.4,.18],{on:0,off:.4,dx:40,dy:-150,col:h.C.power})}
   else{h.tag('Sensor '+h.fmt(60*s.x)+' mV',s.J,{on:1,off:0,dx:-30,dy:-150,col:h.C.water});h.tag('Output '+h.fmt(3.34*s.x,2)+' V',s.E,{on:1,off:0,dx:-60,dy:-110,col:h.C.power})}
   h.note('Height shows voltage. Arms not to scale.',{on:0,off:.3,x:110,y:100,size:40,align:'left',col:h.C.ink});
   h.big('55.7×','gain',{on:0,off:.8,x:110,y:260,size:100})}},
 {say:['But there is a ceiling.','A stronger signal needs {10 V|ten volts}, but the output stops at {7.5 V|seven point five}.','The top is lost.'],show:'lever',size:4.5,fx:[['click',0,.8],['boom',1,.54]],hold:.3,
  cam:[[.6,1.3,11.4,-1,.1,0,34],[-.6,1.2,11.4,-1,.15,0,34]],
  act(s,f){s.ceil.visible=true;s.ceil.position.y=2.6*(1-f.smooth((f.t-.1)/.8));
   // the sensor rises to 180 mV before "ten volts" is said, then stays there
   s.x=f.smooth(f.clamp((f.t-f.at[1]+.2)/1.1));s.tilt(10.02*s.x,7.5,.42,6);
   s.hit.intensity=s.clip?7+2*Math.sin(f.T*9):0},
  draw(h,f,s){const clip=s.clip,ideal=10.02*s.x;
   if(s.x<.3)h.tag('Limit 7.5 V',[3.1,2+s.ceil.position.y,.7],{on:0,off:.9,dx:50,dy:-90,col:h.C.danger});
   h.tag('Output '+h.fmt(Math.min(7.5,ideal),1)+' V',s.E,{on:1,off:0,dx:80,dy:110,col:clip?h.C.danger:h.C.power});
   if(clip)h.tag('Needed '+h.fmt(ideal,1)+' V',s.W,{on:1,off:0,dx:150,dy:-10,col:h.C.ink});
   h.chart({x:110,y:110,w:500,h:340,fn:x=>Math.min(7.5,10.02*x/180),x0:0,x1:200,y0:0,y1:10,xl:'sensor (mV)',yl:'Output (V)',xt:[0,135,180],yt:[0,7.5,10],upto:Math.max(1,180*s.x),on:1,off:0,dur:.3,col:clip?h.C.danger:h.C.power});
   if(f.t<f.at[2])h.big(h.fmt(180*s.x)+' mV','sensor',{on:1,off:0,x:110,y:660,size:76,col:h.C.water});
   else h.big('2.5 V','lost',{on:2,off:0,x:110,y:660,size:76,col:h.C.danger})}},
 {say:['Make the big resistor smaller, and the whole signal fits.'],show:'lever',size:4.5,fx:[['click',0,2]],hold:.7,
  cam:[[-.6,1.2,11.4,-1,.15,0,34],[.5,1.1,10.8,-1,.1,0,34]],
  act(s,f){s.ceil.visible=true;s.ceil.position.y=0;
   // Rf goes from 82 to 47 kΩ, so the long arm gets shorter while the sensor stays at 180 mV
   s.rf=f.mix(82,47,f.smooth(f.clamp((f.t-f.at[0]-.2)/2.2)));s.gain=1+s.rf/1.5;
   s.tilt(.18*s.gain,7.5,.42,6*s.gain/(1+82/1.5));
   s.hit.intensity=s.clip?7:0},
  draw(h,f,s){const clip=s.clip,ideal=.18*s.gain,g=s.gain;
   h.tag('Output '+h.fmt(Math.min(7.5,ideal),1)+' V',s.E,{on:0,off:0,dx:110,dy:100,col:clip?h.C.danger:h.C.good});
   if(clip)h.tag('Needed '+h.fmt(ideal,1)+' V',s.W,{on:0,off:0,dx:150,dy:-10,col:h.C.ink});
   else h.tag('Limit 7.5 V',[3.1,2,.7],{on:0,off:0,dx:50,dy:-90,col:h.C.danger});
   h.chart({x:110,y:110,w:500,h:300,fn:x=>Math.min(7.5,g*x/1000),x0:0,x1:200,y0:0,y1:10,xl:'sensor (mV)',yl:'Output (V)',xt:[0,180],yt:[0,7.5,10],upto:180,on:0,off:0,dur:.1,col:clip?h.C.danger:h.C.good});
   h.note('Sensor still 180 mV',{on:0,off:.1,x:110,y:545,size:36,align:'left',col:h.C.water});
   h.big('Rf '+h.fmt(s.rf)+' kΩ','gain '+h.fmt(g,1)+'×',{on:0,off:0,x:110,y:670,size:76,col:h.C.power})}},
 {say:['The resistors set the gain.','The supply sets the limit.'],show:'plant',size:5,hold:1.6,
  cam:[[-1.3,2.4,5,-1.2,.6,-1.8,34],[-2.4,3.8,10.6,-.2,.4,-.4,35]],
  act(s,f){s.plant(f.T)},
  draw(h){h.end('Two resistors set the gain. The supply sets the limit.')}}
]};
