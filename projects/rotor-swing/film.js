// Film: why a short circuit makes a generator run ahead of the grid. Drawn by studio/film.js.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',dial:'lamps'},
title:'Why protection must be fast',
build(k,u){const {PI,mix,smooth}=u,s={RAD:PI/180};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // find the parts that turn by comparing two moments
  s.plant(.2);const all=[];g.traverse(q=>all.push([q,q.rotation.x]));s.plant(1.2);s.spin=all.filter(a=>Math.abs(a[0].rotation.x-a[1])>.3)[0][0];
  s.bolts=[0,1].map(()=>k.bolt());s.fl=k.light(.6,2.6,.4,'#ffb060')});
 // the rotor angle, seen by somebody who turns with the grid
 k.set('dial',()=>{
  k.pipe(2.25,2.02,1.1,'blue',0,0,-.35,'z');k.pipe(2.02,1.32,.9,'steel',0,0,-.35,'z');
  for(let i=0;i<30;i++){const a=(i+.5)*2*PI/30;k.cyl(.075,1.06,'copper',1.52*Math.cos(a),1.52*Math.sin(a),-.35,'z')}
  for(let i=0;i<12;i++){const a=i*PI/6;k.cyl(.05,.1,'darkSteel',2.13*Math.cos(a),2.13*Math.sin(a),.22,'z')}
  for(const x of [-1.3,1.3]){k.box(.7,.7,1,'blue',x,-2.1,-.35);k.box(1,.14,1.2,'darkSteel',x,-2.48,-.35)}
  const r=s.rotor=k.group(0,0,0),p=[];
  for(const side of [PI/2,-PI/2]){for(let i=-3;i<=3;i++){const a=side+i*.27;for(const q of [[1.2,a-.07],[.9,a-.07],[.9,a+.07],[1.2,a+.07]])p.push([q[0]*Math.cos(q[1]),q[0]*Math.sin(q[1])]);k.box(.27,.13,1,'copper',1.04*Math.cos(a),1.04*Math.sin(a),-.33,r).rotation.z=a}
   for(let j=1;j<14;j++){const a=side+.9+j*(PI-1.8)/14;p.push([1.2*Math.cos(a),1.2*Math.sin(a)])}}
  k.plate(p,.95,'grey',0,0,-.33,r);k.cyl(.36,1.6,'steel',0,0,-.1,'z',r);
  const hand=(m,z,L,p)=>{const g=k.group(0,0,z,p);k.box(L-.3,.11,.06,m,(L-.3)/2,0,0,g);const c=k.cone(.17,.004,.34,m,L-.17,0,0,'x',g);c.scale.z=.35;return g};
  s.grid=hand('glow:#3fbf74',.5,2.95);s.hand=hand('glow:#ff9a2e',.64,2.95,r);k.cyl(.17,.3,'steel',0,0,.62,'z');
  s.spring=k.arcSpring('steel');s.wedge=k.slice('#ffb44a',null,.34);s.dl=k.light(1.5,1.5,2,'#ff6a4a')});
 s.pose=(deg,slack)=>{const a=deg*s.RAD;s.rotor.rotation.z=a;s.wedge.make(.45,2.3,0,a,.53);s.spring.mesh.visible=!slack;if(!slack)s.spring.make(2.52,.05,Math.max(.12,a-.05),.57,9,.085,.02)};
 // angle in degrees after q seconds of fault, the same formula as the page
 s.ang=q=>s.pg.v.d0+.5*s.pg.o.acc*q*q*180/PI;return s},
shots:[
 {say:['Inside a power plant, steam spins this rotor {50 times|fifty times} every second.','It must stay in step with the whole grid.'],show:'plant',size:5,
  cam:[[-6.4,3.2,9.6,-2.6,.75,0,35],[-2,2.6,10,-2.3,.75,0,35],[3,1.8,6.6,.1,.1,0,34]],
  act(s,f){s.plant(.5);s.spin.rotation.x=f.T*7;s.bolts.forEach(b=>b.show(false))},
  draw(h,f){h.title('One short circuit','Why a power plant has only an instant to react')}},
 {say:['Green is the grid, and orange is the rotor.','The rotor runs a little ahead, and the magnetic pull between them acts like a spring.','That pull is what sends power out.'],show:'dial',size:4,
  cam:[[-2,1.4,10.6,-.2,.05,0,34],[1,.9,9.9,-.35,.05,0,34],[2.4,1.2,9.6,-.45,.05,0,34]],
  act(s,f){s.pose(25+.7*Math.sin(f.t*2.2)*Math.exp(-f.t*.2),false)},
  draw(h,f){h.tag('Grid',[2.7,0,.55],{on:0,off:.1,dx:90,dy:130,col:h.C.good});h.tag('Rotor',[2.55,1.18,.66],{on:0,off:1.2,dx:90,dy:-120,col:h.C.power});h.tag('Magnetic pull',[2.42,.5,.6],{on:1,off:1.8,dx:210,dy:0});h.big(h.fmt(25)+'°','rotor angle',{on:1,x:110,y:220});
   h.bars([{label:'Steam power in',value:.9,max:1.1,text:'90%',col:h.C.water},{label:'Electric power out',value:.9,max:1.1,text:'90%',col:h.C.good}],{on:2,x:110,y:660,w:470})}},
 {say:['Then lightning strikes, and the wires short out.','Electric power drops to zero. But the steam keeps pushing.'],show:'plant',size:5,fx:[['boom',0,.75],['spark',0,.8]],
  cam:[[4.6,3.2,5.6,.3,1,-.4,34],[3.4,2.9,4.6,.3,1.3,-.5,32],[2.6,2.6,4.5,.2,1.1,-.5,34]],
  act(s,f){s.plant(.5);s.spin.rotation.x=f.T*7;const on=f.t>f.at[0]+.75;s.bolts.forEach((b,i)=>{b.show(on);if(on){const j=.65*i-.05;b.make([j,2.02,-.6],[j+.65,2.02,-.6],f.T+i*3,.24,.024)}});if(on){const e=f.t-f.at[0]-.75;s.fl.intensity=(26*Math.exp(-e*3)+7)*(.7+.3*Math.sin(f.T*61))}},
  draw(h,f){const c=h.ctx,e=f.t-f.at[0]-.75;if(e>0&&e<.35){c.globalAlpha=.55*(1-e/.35);c.fillStyle='#fff3da';c.fillRect(0,0,h.W,h.H);c.globalAlpha=1}
   const z=1-f.smooth((e-.1)/.4);h.bars([{label:'Steam power in',value:.9,max:1.1,text:'90%',col:h.C.water},{label:'Electric power out',value:.9*z,max:1.1,text:h.fmt(90*z)+'%',col:z>.5?h.C.good:h.C.danger}],{x:110,y:170,w:520})}},
 {say:['With nothing holding it back, the rotor pulls ahead.','Breakers cut out the fault after {90 milliseconds|ninety milliseconds}.','By then, the angle has grown from {25° to 35°|twenty five to thirty five}.'],show:'dial',size:4,fx:[['rise',0,0],['click',1,.9]],
  cam:[[2.4,1.2,9.6,-.45,.05,0,34],[.8,1.4,8.4,-.5,.15,0,34],[-.2,1.2,8.1,-.5,.2,0,34]],
  act(s,f){const q=.09*f.clamp((f.t-.3)/(f.at[1]+.9-.3));s.q=q;s.pose(s.ang(q),true);if(q<.09)s.dl.intensity=5+3*Math.sin(f.T*40)},
  draw(h,f,s){const done=s.q>=.0899;h.big(h.fmt(s.ang(s.q),1)+'°','rotor angle',{x:110,y:220});h.big(h.fmt(s.q*1000)+' ms',done?'fault cleared':'since the fault began',{x:110,y:430,size:80,col:done?h.C.good:h.C.danger});if(done)h.tag('10° gained',[2.2,1.22,.6],{on:2,dx:150,dy:-150,col:h.C.power})}},
 {say:['Wait twice as long, and the angle grows four times as much.'],show:'dial',size:4,hold:.5,
  cam:[[.2,1.3,10.6,.95,.2,0,34],[1.6,1.6,11.2,1,.2,0,34]],
  act(s,f){s.q2=f.mix(.09,.18,f.smooth((f.t-.5)/2.6));s.pose(s.ang(s.q2),true)},
  draw(h,f,s){h.big(h.fmt(s.ang(s.q2),1)+'°','rotor angle',{x:110,y:220});h.big(h.fmt(s.q2*1000)+' ms','fault time',{x:110,y:430,size:80,col:h.C.danger});h.chart({x:1290,y:90,w:570,h:430,fn:x=>s.ang(x/1000)-25,x0:0,x1:200,y0:0,y1:50,yl:'Angle gained (°)',xl:'fault time (ms)',xt:[0,90,180],yt:[0,10,41],upto:s.q2*1000})}},
 {say:['Wait too long, and the generator falls out of step with the grid.'],show:'dial',size:4,fx:[['boom',0,1.6]],hold:.2,
  cam:[[1.6,1.4,12,-.1,-.2,0,34],[-.9,1.8,11.4,-.1,-.2,0,34]],
  act(s,f){const d=66+(f.t**2.3)*26;s.d=d;const a=d*s.RAD;s.rotor.rotation.z=a;s.spring.mesh.visible=false;s.wedge.make(.45,2.3,0,Math.min(a,2*Math.PI-.001),.53);s.dl.intensity=9*f.smooth(f.t-1)},
  draw(h,f){h.note('Out of step',{on:0,off:1.6,col:h.C.danger,x:110,y:200,align:'left',size:64})}},
 {say:['Fast protection keeps the lights on.'],show:'plant',size:5,hold:1.8,
  cam:[[2.4,1.9,6.4,.4,0,0,34],[-3.6,3.4,9,-.4,0,0,34]],
  act(s,f){s.plant(.5);s.spin.rotation.x=f.T*7;s.bolts.forEach(b=>b.show(false))},
  draw(h){h.end('The angle grows with the square of the fault time.')}}
]};
