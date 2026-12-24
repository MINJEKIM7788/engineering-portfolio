// Film: why a drone must set its load down before the claws open.
window.FILM={/*world*/moods:{plant:'day',claw:'studio'},place:{plant:'hills',claw:'lamps'},
title:'Set it down, then let go',
build(k,u){const {PI,mix,smooth}=u,s={};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // two blocks on the landing pad, so the fingers have room under the ladder
  for(const x of [-1.75,1.75])k.box(.3,.31,3.1,'wood',x,.235,0);
  // find the propellers, the drone and the ladder by comparing two moments
  s.plant(.6);const all=[];g.traverse(q=>all.push([q,q.rotation.y,q.position.y]));s.plant(4.1);
  s.props=all.filter(a=>Math.abs(a[0].rotation.y-a[1])>.3).map(a=>a[0]);
  const mv=all.filter(a=>Math.abs(a[0].position.y-a[2])>1&&a[0].children.length>0).map(a=>a[0]);
  s.drone=mv[0];s.ladder=mv[1];
  // the tank and the radio stand at the back, they are hidden in the first shot
  s.back=all.map(a=>a[0]).filter(q=>q.position.z<-3.9);
  // bright markers on the four rubber pads, they travel with the drone
  s.padX=[-1.3993,-.8293,.8293,1.3993];
  s.marks=s.padX.map(x=>k.box(.08,.26,.42,'glow:#ff4fa3',x,-.66,.04,s.drone))});
 // t is the moment in the release story, T turns the propellers, mark lights up the pads
 s.fly=(t,T,mark,alone)=>{s.plant(t);s.props.forEach((p,i)=>{p.rotation.y=T*(i%2?-23:23)+i});
  s.back.forEach(q=>{q.visible=!alone});
  s.ladder.position.y=t>7?.52:Math.max(.52,s.drone.position.y-.6);
  s.marks.forEach((b,i)=>{const m=mark?mark(i):0;b.visible=m>.03;b.scale.setScalar(Math.max(.03,m))})};
 // one claw, seen along the step of the ladder. The body can be lifted high above the ground
 k.set('claw',()=>{
  const B=s.body=k.group(0,0,0);
  k.box(4.4,.2,2,'steel',0,2.62,-.4,B);k.box(1.7,1.1,1,'black',0,1.95,-.6,B);k.box(2.9,1.5,.12,'darkSteel',0,1.05,-.42,B);
  for(const x of [-1.8,1.8])k.cyl(.09,.12,'brass',x,2.46,.3,'y',B);
  s.f=[-1,1].map(d=>{const q=k.group(d*.62,.9,0,B);
   const w=k.gear(.62,16,.25,'brass',0,0,.33,q);if(d>0&&w&&w.rotation)w.rotation.z=PI/16;
   k.cyl(.14,.75,'steel',0,0,.2,'z',q);
   k.plate([[-d*.2,.1],[d*.2,.2],[d*.75,-.7],[d*.75,-1.9],[d*.5,-3.1],[d*.11,-3.1],[d*.11,-1.9],[d*.35,-1.5],[d*.35,-.85]],.3,'blue',0,0,-.05,q);
   k.box(.18,1,.8,'rubber',d*.02,-2.5,0,q);return {q,d}});
  s.lad=k.group(0,-1.6,0,B);
  k.pipe(.55,.4,2.1,'yellow',0,0,-.25,'z',s.lad);k.cyl(.4,.1,'darkSteel',0,0,.45,'z',s.lad);k.box(4.8,1.43,.5,'yellow',0,0,-1.5,s.lad);
  s.floor=k.group(0,0,0);k.box(7,.2,4.4,'white',0,-2.42,-.4,s.floor);
  k.sphere(.01,'white',0,-2.5,-.4);
  // an arrow that points to +x in its own group: the shaft stretches, the head keeps its shape
  const arr=(m,x,y,z,turn,p)=>{const g=k.group(x,y,z,p),sh=k.group(0,0,0,g),hd=k.group(0,0,0,g);
   k.cyl(.08,1,m,.5,0,0,'x',sh);k.cone(.23,.004,.38,m,.19,0,0,'x',hd);g.rotation.z=turn;return {g,sh,hd}};
  s.pull=arr('glow:#ff9a2e',0,0,.95,-PI/2,s.lad);
  s.sq=[-1,1].map(d=>arr('glow:#3b9bff',d*2.42,-1.6,.1,d>0?PI:0,B));
  s.fr=[-1,1].map(d=>arr('glow:#3fbf74',d*.66,-2.05,.56,PI/2,B));
  s.flow=k.dots(20,.065,'glow:#ff9a2e',B)});
 const path=[[.92,-1.6],[1.12,-.7],[1.17,.05],[.62,.9],[.35,1.6],[.2,2.5]];
 const size=(a,L)=>{a.g.visible=L>.05;const e=Math.max(.05,Math.min(1,L/.6)),n=.38*e;
  a.hd.scale.setScalar(e);a.hd.position.x=Math.max(0,L-n);a.sh.scale.set(Math.max(.02,L-n+.02),e,e)};
 // everything in the close-up is set here on each frame
 s.pose=p=>{s.body.position.y=p.lift||0;s.f.forEach(f=>{f.q.rotation.z=f.d*(p.open||0)});
  s.lad.position.y=-1.6-(p.slide||0);s.floor.visible=!!p.floor;
  size(s.pull,p.pull||0);s.sq.forEach(g=>size(g,1.1*(p.sq||0)));s.fr.forEach(g=>size(g,.9*(p.fr||0)));
  const on=(p.flow||0)>.05;
  s.flow.forEach((b,i)=>{const d=i%2?1:-1,n=Math.floor(i/2),q=((n/10+(p.T||0)*.22)%1)*5,j=Math.min(4,Math.floor(q)),e=q-j;
   b.visible=on;b.position.set(d*mix(path[j][0],path[j+1][0],e),mix(path[j][1],path[j+1][1],e),.66)})};
 return s},
shots:[
 {say:['If this drone lets go too early, a ladder falls out of the sky.','Only four small rubber pads are holding it.'],show:'plant',size:6,
  cam:[[-5.6,3.4,11.2,-2.8,3.5,0,36],[-3.6,1.9,10.9,-2.4,3.5,0,35],[.3,1.2,7.8,0,3.35,0,34]],
  act(s,f){s.fly(.72+.18*Math.sin(f.t*.8),f.T,i=>f.on(1,.3,.2+i*.25)*(1+.06*Math.sin(f.t*6)),true)},
  draw(h,f,s){h.title('A gentle release','How a drone sets a ladder down');
   // count the pads: one number under each of them
   const c=h.ctx,y=s.drone.position.y;
   s.padX.forEach((x,i)=>{const a=f.on(1,.3,.3+i*.25);if(a<.02)return;
    const q=h.p([x,y-1,.25]),X=Array.isArray(q)?q[0]:q.x,Y=(Array.isArray(q)?q[1]:q.y)+38;
    c.save();c.globalAlpha=a;c.fillStyle='#c42a78';c.beginPath();c.arc(X,Y,25,0,2*Math.PI);c.fill();
    c.fillStyle='#ffffff';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(i+1),X,Y+1);c.restore()});
   h.tag('Rubber pads',[1.44,y-.66,.25],{on:1,off:1.2,dx:230,dy:150})}},
 {say:['Here is one claw up close.','A motor turns two gears.','The fingers close on one step of the ladder.'],show:'claw',size:4,fx:[['click',2,1.5]],
  cam:[[3.4,1.5,12.8,-.1,-.1,0,34],[1.2,.8,11.6,-.1,-.2,0,34]],
  act(s,f){s.pose({open:.5*(1-.3*f.on(1,1.2,.4)-.7*f.on(2,1.5,.05)),floor:true,T:f.T})},
  draw(h,f){h.tag('Motor',[.7,2,-.1],{on:1,off:.1,dx:330,dy:-40});
   h.tag('Gears',[1.2,.9,.47],{on:1,off:.8,dx:300,dy:20});
   h.tag('Rubber pad',[-.66,-1.25,.4],{on:2,off:1.5,dx:-400,dy:-110})}},
 {say:['When the drone climbs gently, the whole ladder pulls down with {44 N|forty four newtons}.','To hold it, each pad must press with at least {18 N|eighteen newtons}.','Friction turns that squeeze into grip.'],show:'claw',size:7,
  cam:[[1.2,4.7,11.6,-1.1,3.65,0,34],[.2,4.6,11.2,-1.2,3.55,0,34],[-.6,4.5,11,-1.2,3.5,0,34]],
  act(s,f){s.pose({lift:4,pull:.85*f.on(0,.8,1.6),sq:f.on(1,.8,.5),fr:f.on(2,.8,.1),flow:f.on(2,.5,.6),T:f.T})},
  draw(h,f,s){const o=s.pg.o;
   h.big(h.fmt(o.W,1)+' N','pull of the ladder, on two claws',{on:0,off:1.8,x:110,y:220,col:h.C.power});
   h.big(h.fmt(o.N,1)+' N','squeeze needed at each pad',{on:1,off:1,x:110,y:430,size:80,col:h.C.water});
   h.tag('Squeeze',[2.1,2.4,.1],{on:1,off:.7,dx:150,dy:-190,col:h.C.water});
   h.tag('Friction',[-.66,2.75,.56],{on:2,off:.3,dx:-420,dy:-60,col:h.C.good})}},
 {say:['Now climb hard, and the pull doubles to {88 N|eighty eight newtons}.','The pads can only hold {67 N|sixty seven}, so the ladder slips.'],show:'claw',size:7,hold:.9,fx:[['rise',0,1]],
  cam:[[-.6,4.3,12.4,-1.3,3.1,0,34],[.6,4,14.8,-1.5,2.6,0,34]],
  act(s,f){const o=s.pg.o,p=f.mix(o.W,2*o.W,f.smooth((f.t-f.at[0]-1.3)/2));s.p=p;
   // the slip starts when the pull passes the grip limit: first a slow creep, then the step slides out, in slow motion.
   // the claw hangs high above the ground here, so the whole ladder drops clear of it
   const t0=f.at[0]+2.35,t1=Math.max(t0+.5,f.at[1]+1.5),e=f.clamp((f.t-t1)/Math.max(.8,f.d-t1-.4));
   const slide=.25*f.smooth((f.t-t0)/(t1-t0))+1.9*Math.pow(e,1.3);s.slide=slide;
   // the pads follow the round step as it leaves, then the motor stops with a clear gap between them
   const low=f.clamp((slide-.5)/.55),gap=Math.max(.3,.55*Math.sqrt(Math.max(0,1-low*low)));
   const hold=1-f.smooth((slide-.5)/.5);
   s.pose({lift:4,open:-(.55-gap)/3,slide,pull:.85*p/o.W*hold,sq:hold,fr:hold,flow:hold,T:f.T})},
  draw(h,f,s){const o=s.pg.o,cap=o.W*o.SF,over=s.p>cap;
   h.bars([{label:'Pull of the ladder',value:s.p,max:100,text:h.fmt(s.p)+' N',col:over?h.C.danger:h.C.power},{label:'Most the pads can hold',value:cap,max:100,text:h.fmt(cap)+' N',col:h.C.good}],{x:110,y:170,w:480});
   h.note('Slow motion',{on:1,x:110,y:440,align:'left',size:30,col:h.C.dim});
   if(s.slide>.3)h.note('It slips',{x:110,y:540,align:'left',size:64,col:h.C.danger})}},
 {say:['So come down slowly, and let the ground take the weight.','Now the claws carry nothing.'],show:'plant',size:6,hold:.3,fx:[['click',1,0]],
  cam:[[-3.2,3.4,11.6,-1.7,2.4,0,36],[-2.8,2.5,10.8,-1.7,1.6,0,35],[-2.2,1.9,10,-1.6,1.2,0,35]],
  act(s,f){s.fly(f.mix(.9,4.1,f.smooth(f.t/f.at[1])),f.T)},
  draw(h,f,s){const w=s.pg.v.m*9.81,z=f.on(1,1.1,0);
   h.bars([{label:'Weight on the claws',value:w*(1-z),max:35,text:h.fmt(w*(1-z))+' N',col:h.C.power},{label:'Weight on the ground',value:w*z,max:35,text:h.fmt(w*z)+' N',col:h.C.good}],{x:110,y:130,w:450});
   h.note(h.fmt(w)+' N: slow, steady descent',{x:110,y:400,align:'left',size:30,col:h.C.ink});
   h.note(h.fmt(s.pg.o.W)+' N was in a gentle climb',{x:110,y:446,align:'left',size:28,col:h.C.dim})}},
 {say:['Only then do the fingers open.'],show:'claw',size:4,hold:.6,
  cam:[[-.4,.9,11.8,-1,-.35,0,34],[1.4,1.2,12.4,-1,-.35,0,34]],
  act(s,f){s.pose({open:.5*f.on(0,1.5,.7),floor:true,T:f.T})},
  draw(h,f){h.big('0 N','weight on the claws',{x:110,y:220,col:h.C.good});
   h.tag('Ground',[2.95,-2.32,.6],{on:0,off:.2,dx:60,dy:-230,col:h.C.good})}},
 {say:['Set it down first, then let go.'],show:'plant',size:6,hold:4.2,
  cam:[[-3,2.9,9.2,-.2,1.6,0,35],[-4,3.1,12.4,-.2,2.5,0,35],[-4.4,3.2,13,-.2,2.6,0,35]],
  // the claws open, the drone lifts clear, everything stays bright for a second, and only then the end card comes
  act(s,f){s.card=Math.max(3.6,f.d-2.1);const up=s.card-.5-1.1;
   s.fly(f.t<1.3?f.mix(5.76,7.2,f.clamp((f.t-.2)/1)):f.mix(7.68,10.32,f.clamp((f.t-1.3)/(up-1.3))),f.T)},
  draw(h,f,s){const e=f.t-s.card;
   if(e<0){h.tag('Claws open',[-1.25,s.drone.position.y-.6,.1],{on:0,off:1.2,dx:-340,dy:70,col:h.C.good});
    h.tag('Ladder on the ground',[2.6,.62,1.4],{on:0,off:1.8,dx:190,dy:-150,col:h.C.good})}
   if(e>-.5){const c=h.ctx;c.save();c.globalAlpha=.8*f.smooth((e+.5)/.5);c.fillStyle='#0b1016';c.fillRect(0,0,1920,1080);c.restore()}
   if(e>=0)h.end('Open the claws only when the ground carries the load.')}}
]};
