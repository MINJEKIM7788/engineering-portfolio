// Film: how long a fault may last before a generator falls out of step.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',dial:'lamps',area:'lamps'},
title:'How fast must a fault be cleared?',
build(k,u){const {PI,clamp}=u,s={RAD:PI/180};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // compare two moments to find the turning rotor and the moving power dots
  s.plant(.2);const all=[];g.traverse(q=>all.push([q,q.rotation.x,q.position.x]));s.plant(1.2);
  s.spin=all.filter(a=>Math.abs(a[0].rotation.x-a[1])>.3)[0][0];
  s.flow=all.filter(a=>Math.abs(a[0].position.x-a[2])>1e-4).map(a=>a[0]);
  // the fault joins the three lines on the grid side of the breaker, stepping from the front line to the back line
  s.hit=[[4.4,1.98,.15],[4.85,1.911,-.45],[5.25,1.883,-1.05]];
  s.flash=s.hit.map(p=>k.sphere(.05,'glow:#ffd27a',p[0],p[1],p[2]));
  // each gap has one bright main strand and two thin side strands
  s.arcs=[];
  for(let i=0;i<2;i++)for(let j=0;j<3;j++)s.arcs.push({i,j,L:k.line(j?'glow:#8fc4ff':'glow:#fff1cf')});
  s.fl=k.light(4.8,2.7,.6,'#ffb060')});
 s.power=on=>s.flow.forEach(d=>{d.visible=on});
 s.fault=(on,T)=>{
  const n=Math.floor(T*22),rnd=i=>{const x=Math.sin(i*12.9898+n*78.233)*43758.5453;return x-Math.floor(x)};
  s.arcs.forEach(({i,j,L})=>{const A=s.hit[i],B=s.hit[i+1],id=i*40+j*113;
   if(!on||(j&&rnd(id+7)<.35)){L.make([A,[A[0]+.005,A[1],A[2]],[A[0]+.01,A[1],A[2]]],.001);return}
   // sharp corners, new ones about 22 times each second, bowed up above the wires
   const N=9,bow=(j===0?.42:j===1?.26:.56)*(.85+.3*rnd(id+3)),c=[];
   for(let m=0;m<=N;m++){const q=m/N,e=m===0||m===N?0:1,sg=m%2?1:-1;
    c.push([A[0]+(B[0]-A[0])*q+e*.07*(rnd(id+m*5+11)-.5),
     A[1]+(B[1]-A[1])*q+bow*Math.sin(PI*q)+e*sg*(.03+.08*rnd(id+m*5+12)),
     A[2]+(B[2]-A[2])*q+e*.1*(rnd(id+m*5+13)-.5)])}
   const p=[c[0]];
   for(let m=1;m<=N;m++)for(let r=1;r<=3;r++){const q=r/3;p.push([0,1,2].map(x=>c[m-1][x]+(c[m][x]-c[m-1][x])*q))}
   L.make(p,j?.008:.014+.01*rnd(id+5))});
  s.flash.forEach((b,i)=>{b.visible=on;if(on)b.scale.setScalar(.9+.5*rnd(i+900))})};

 // end view of the generator, seen by somebody who turns with the grid
 k.set('dial',()=>{
  k.pipe(2.1,1.9,1.2,'blue',0,0,-.4,'z');k.pipe(1.9,1.28,1,'steel',0,0,-.38,'z');
  for(let i=0;i<30;i++){const a=(i+.5)*2*PI/30;k.cyl(.08,1.12,'copper',1.46*Math.cos(a),1.46*Math.sin(a),-.36,'z')}
  for(let i=0;i<12;i++){const a=(i+.5)*PI/6;k.cyl(.045,.08,'darkSteel',2*Math.cos(a),2*Math.sin(a),.22,'z')}
  for(const x of [-1.2,1.2]){k.box(.6,.6,1,'blue',x,-1.95,-.45);k.box(.9,.12,1.2,'darkSteel',x,-2.28,-.45)}
  const r=s.rotor=k.group(0,0,0);
  k.cyl(1.14,1,'darkSteel',0,0,-.4,'z',r);k.cyl(.3,1.5,'steel',0,0,-.38,'z',r);
  for(let i=0;i<20;i++){if(i%10===0)continue;const a=i*PI/10;k.box(.1,.24,1.05,'copper',-1*Math.sin(a),Math.cos(a),-.39,r).rotation.z=a}
  k.box(.3,.26,1.05,'red',0,.98,-.39,r);k.box(.3,.26,1.05,'white',0,-.98,-.39,r);
  const hand=(m,z,L,p)=>{const g=k.group(0,0,z,p);k.box(.1,L-.3,.06,m,0,(L-.3)/2,0,g);const c=k.cone(.16,.004,.34,m,0,L-.17,0,'y',g);c.scale.z=.35;return g};
  hand('glow:#3fbf74',.5,2.45);hand('glow:#ff9a2e',.64,2.45,r);k.cyl(.16,.3,'steel',0,0,.62,'z');
  s.pull=[1.25,1.5,1.75,2,2.2].map(R=>({R,L:k.line('glow:#5ab4ff')}));
  s.wedge=k.slice('#ffb44a',null,.32);
  s.hot=k.slice('#ffe08a',null,.62);
  const a=s.pg.o.dm*s.RAD;s.lim=k.box(.09,.46,.09,'glow:#ff4a3a',-2.28*Math.sin(a),2.28*Math.cos(a),.35);s.lim.rotation.z=a;
  s.dl=k.light(-1.2,1.2,2.2,'#ff6a4a')});
 // angle in degrees from the grid; the pull is drawn thicker when the torque is larger; hot 0 to 1 lights up the gap
 s.pose=(deg,joined,limit,hot)=>{const a=deg*s.RAD;s.rotor.rotation.z=a;
  const e=Math.min(a,2*PI-.001);
  s.wedge.make(.4,2.1,PI/2+Math.min(0,e),PI/2+Math.max(.001,e),.3);s.lim.visible=!!limit;
  if(hot>.01)s.hot.make(.4,.4+1.75*hot,PI/2,PI/2+Math.max(.001,e),.36);
  else s.hot.make(.4,.401,PI/2,PI/2+.001,-.4);
  const pull=joined&&Math.abs(a)<PI?Math.abs(Math.sin(a)):0;
  s.pull.forEach(({R,L})=>{const p=[];
   if(pull>.03){for(let i=0;i<=16;i++){const b=a*i/16,q=R+.07*Math.sin(PI*i/16);p.push([-q*Math.sin(b),q*Math.cos(b),.5+.14*i/16])}L.make(p,.012+.02*pull)}
   else L.make([[0,0,-.4],[0,.01,-.4],[0,.02,-.4]],.001)})};
 // the page's swing equation, solved once for a given clearing time
 s.sim=tc=>{const v=s.pg.v,kk=2*PI*60/(2*v.H),dt=.001,out=[];let d=s.pg.o.d0*s.RAD,w=0;const nc=Math.round(tc/dt);
  for(let i=0;i<=1200;i++){out.push(d/s.RAD);const pk=i<nc?0:v.P3,a0=kk*(v.Pm-pk*Math.sin(d));d+=w*dt+a0*dt*dt/2;w+=(a0+kk*(v.Pm-pk*Math.sin(d)))*dt/2}
  return out};
 s.read=(arr,q)=>{const x=clamp(q/1.2)*1200,i=Math.min(1199,Math.floor(x));return arr[i]+(arr[i+1]-arr[i])*(x-i)};
 s.good=s.sim(.18);s.bad=s.sim(.25);
 // moment of the largest angle in the safe case
 s.top=0;s.good.forEach((a,i)=>{if(a>s.good[s.top])s.top=i});s.qTop=s.top*.001;
 // extra rotor speed in percent after q seconds with no electric power, from the same swing equation
 s.extra=q=>100*s.pg.v.Pm*q/(2*s.pg.v.H);

 // energy as solid blocks: width is rotor angle, height is power
 k.set('area',()=>{const v=s.pg.v,o=s.pg.o,S=1.9,Y0=-1.6;
  s.X=d=>d/180*7-3.5;s.Y=p=>Y0+p*S;
  k.box(7.6,.16,1.5,'darkSteel',0,Y0-.09,0);
  for(let d=0;d<=180;d+=30)k.box(.035,.05,.3,'white',s.X(d),Y0+.01,.58);
  const c=[];for(let d=0;d<=180;d+=4)c.push([s.X(d),s.Y(v.P3*Math.sin(d*s.RAD)),.42]);
  k.tube(c,.035,'glow:#3fbf74');
  k.tube([[s.X(0),s.Y(v.Pm),.44],[0,s.Y(v.Pm),.44],[s.X(180),s.Y(v.Pm),.44]],.03,'glow:#5ab4ff');
  s.red=k.group(s.X(o.d0),Y0,0);k.box(1,v.Pm*S,.76,'red',.5,v.Pm*S/2,0,s.red);
  s.cols=[];for(let i=0;i<48;i++)s.cols.push(k.box(1,1,.76,'green',0,0,0));
  s.post=k.box(.05,3.3,.9,'white',0,Y0+1.65,0);
  s.gain=c=>v.Pm*(c-o.d0)*s.RAD;
  s.back=c=>v.P3*(Math.cos(c*s.RAD)-Math.cos(o.dm*s.RAD))-v.Pm*(o.dm-c)*s.RAD;
  s.split=(c,rise)=>{s.red.scale.x=Math.max(.001,s.X(c)-s.X(o.d0));s.post.position.x=s.X(c);
   const w=(o.dm-c)/48;
   s.cols.forEach((b,i)=>{const d=c+(i+.5)*w,H=(v.P3*Math.sin(d*s.RAD)-v.Pm)*S*rise;
    b.visible=rise>.01&&H>.002;b.scale.x=w/180*7;b.scale.y=Math.max(.002,H);b.position.x=s.X(d);b.position.y=s.Y(v.Pm)+H/2})}});
 return s},
shots:[
 {say:['If a short circuit lasts a quarter of a second, this generator is lost.','So how fast must we stop it?'],show:'plant',size:5.5,
  cam:[[-6.2,3.4,10.4,-1.4,.5,0,35],[-1.8,3,12.2,-.6,.45,0,35],[1.2,2.7,12.6,-.3,.45,0,35]],
  act(s,f){s.plant(f.T);s.power(true);s.spin.rotation.x=f.T*7;s.fault(false,f.T)},
  draw(h){h.title('A quarter of a second','How fast must a short circuit be cut out?')}},

 // the pull label comes down from above, inside the gap between the two arrows, while that gap lights up
 {say:['The rotor leads the grid by {21°|twenty one degrees}.','The magnetic pull between them carries the power out.'],show:'dial',size:4,
  cam:[[-2.4,1.3,11.6,-1.2,.1,0,34],[-.6,1,11.9,-1.2,.1,0,34],[.5,1,11.9,-1.2,.1,0,34]],
  act(s,f){s.pose(s.pg.o.d0+.6*Math.sin(f.t*2.2)*Math.exp(-f.t*.25),f.t>f.at[1]-.1,false,f.on(1,.7,.2))},
  draw(h,f,s){const a=s.pg.o.d0*s.RAD;
   h.big(h.fmt(s.pg.o.d0)+'°','rotor ahead of grid',{on:0,off:.6,x:110,y:220});
   h.tag('Rotor',[-2.4*Math.sin(a),2.4*Math.cos(a),.64],{on:0,off:.1,dx:-190,dy:5,col:h.C.power});
   h.tag('Grid',[0,2.4,.5],{on:0,off:.7,dx:170,dy:10,col:h.C.good});
   h.tag('Magnetic pull',[-1.62*Math.sin(a/2),1.62*Math.cos(a/2),.57],{on:1,off:.3,dx:-41,dy:-220,col:h.C.water})}},

 // the whole machine stays on the right, the left column shows power and the climbing speed
 {say:['Now a short circuit blocks that power.','But the steam keeps pushing, so the rotor speeds up.'],show:'plant',size:5.5,fx:[['boom',0,.5],['spark',0,.55]],
  cam:[[2.6,2.8,13.8,-.7,-.15,-.2,34],[1.2,2.6,14,-.7,-.15,-.2,34],[-.2,2.4,14.2,-.7,-.15,-.2,34]],
  act(s,f){const tf=f.at[0]+.5,e=f.t-tf,on=e>0;
   s.q3=on?e*.035:0;
   s.plant(on?f.T-e:f.T);s.power(!on);s.spin.rotation.x=f.T*7+(on?.8*e*e:0);
   s.fault(on,f.T);
   if(on)s.fl.intensity=(26*Math.exp(-e*3)+9)*(.7+.3*Math.sin(f.T*61))},
  draw(h,f,s){const c=h.ctx,e=f.t-f.at[0]-.5,p=s.pg.v.Pm;
   if(e>0&&e<.35){c.globalAlpha=.5*(1-e/.35);c.fillStyle='#fff3da';c.fillRect(0,0,h.W,h.H);c.globalAlpha=1}
   const z=1-f.smooth((e-.05)/.35);
   h.bars([{label:'Steam power in',value:p,max:1,text:h.fmt(p*100)+'%',col:h.C.water},{label:'Electric power out',value:p*z,max:1,text:h.fmt(p*100*z)+'%',col:z>.5?h.C.good:h.C.danger}],{x:110,y:110,w:430});
   h.big('+'+h.fmt(s.extra(s.q3),1)+'%','extra rotor speed, slow motion',{on:0,off:.6,x:110,y:470,size:90,col:h.C.power});
   h.chart({x:110,y:590,w:420,h:240,fn:x=>s.extra(x/1000),x0:0,x1:250,y0:0,y1:2.5,xl:'fault time (ms)',yl:'Extra speed (%)',xt:[0,100,200],yt:[0,1,2],on:1,off:0,upto:Math.min(250,s.q3*1000),col:h.C.power});
   h.tag('Short circuit',s.hit[1],{on:0,off:.8,dx:-30,dy:-165,col:h.C.danger})}},

 {say:['Red is the extra energy it gains.','Green is the most the grid can take back.','They match at {75°|seventy five degrees}, just {223 ms|two hundred twenty three milliseconds} into the fault.'],show:'area',size:4.5,hold:.4,
  cam:[[-3.4,2.2,11.2,-1.6,-.1,0,34],[-1.2,1.9,11.5,-1.6,-.1,0,34],[.6,1.7,11.4,-1.6,-.1,0,34]],
  act(s,f){const o=s.pg.o;s.c=f.mix(f.mix(o.d0,50,f.on(0,1.8,.2)),o.dcr,f.on(2,1.5,0));s.rise=f.on(1,1.1,.1);s.split(s.c,s.rise)},
  draw(h,f,s){const v=s.pg.v,o=s.pg.o,done=f.t>f.at[2]+1.5,r=s.gain(s.c),g=s.back(s.c);
   h.big(h.fmt(s.c)+'°','rotor angle at the cut',{x:110,y:220});
   // the green row appears only together with the green blocks, and always shows the true value
   const rows=[{label:'Energy gained',value:r,max:1.2,text:h.fmt(r,2),col:h.C.danger}];
   if(s.rise>.02)rows.push({label:'Most it can give back',value:g,max:1.2,text:h.fmt(g,2),col:h.C.good});
   h.bars(rows,{x:110,y:400,w:430});
   if(done)h.big(h.fmt(o.tcr*1000)+' ms','longest safe fault',{on:2,off:1.5,x:110,y:720,size:80,col:h.C.power});
   h.tag('Steam power',[s.X(170),s.Y(v.Pm),.44],{on:0,off:.3,dx:10,dy:-140,col:h.C.water});
   h.tag('Rotor angle, 0 to 180°',[s.X(150),-1.69,.75],{on:0,off:.6,dx:-60,dy:75,col:h.C.dim});
   h.tag('Grid pull after the cut',[0,s.Y(v.P3),.42],{on:1,off:.2,dx:170,dy:-95,col:h.C.good})}},

 {say:['Cut the fault at {180 ms|one hundred eighty milliseconds}, and the rotor swings back.'],show:'dial',size:4,hold:1.4,fx:[['click',0,1.77]],
  cam:[[.8,.9,11.3,-1.2,-.2,0,34],[-.4,1,11.5,-1.2,-.2,0,34],[-1.4,1.1,11.3,-1.2,-.2,0,34]],
  act(s,f){s.q=Math.max(0,f.t-f.at[0]-.2)*.115;s.a=s.read(s.good,s.q);s.pose(s.a,s.q>=.18,true,0);if(s.q>0&&s.q<.18)s.dl.intensity=5+2*Math.sin(f.T*30)},
  draw(h,f,s){const done=s.q>=.18,o=s.pg.o;
   h.big(h.fmt(s.a)+'°','rotor angle, slow motion',{x:110,y:220});
   h.big(h.fmt(Math.min(s.q,.18)*1000)+' ms',done?'cut with '+h.fmt(o.margin)+' ms to spare':'fault time',{x:110,y:430,size:80,col:done?h.C.good:h.C.danger});
   if(s.q>s.qTop+.015)h.note('Swings back',{x:110,y:640,size:60,align:'left',col:h.C.good});
   h.tag('Limit '+h.fmt(o.dm)+'°',[-2.28*Math.sin(o.dm*s.RAD),2.28*Math.cos(o.dm*s.RAD),.35],{on:0,off:.3,dx:-190,dy:10,col:h.C.danger})}},

 {say:['Wait until {250 ms|two hundred fifty milliseconds}, and it falls out of step.'],show:'dial',size:4,hold:1.2,fx:[['boom',0,3.9]],
  cam:[[-1.4,1.1,11.3,-1.2,-.2,0,34],[0,1,11.6,-1.2,-.2,0,34],[1.2,1.2,11.4,-1.2,-.2,0,34]],
  act(s,f){s.q=Math.max(0,f.t-f.at[0]-.3)*.11;s.a=s.read(s.bad,s.q);s.pose(s.a,s.q>=.25,true,0);
   s.dl.intensity=s.a>s.pg.o.dm?9:(s.q>0&&s.q<.25?5+2*Math.sin(f.T*30):0)},
  draw(h,f,s){const o=s.pg.o,lost=s.a>o.dm;
   h.big(h.fmt(s.a)+'°','rotor angle, slow motion',{x:110,y:220,col:lost?h.C.danger:h.C.ink});
   h.big(h.fmt(Math.min(s.q,.25)*1000)+' ms',s.q>=.25?'cut too late':'fault time',{x:110,y:430,size:80,col:h.C.danger});
   if(lost)h.note('Out of step',{x:110,y:640,size:60,align:'left',col:h.C.danger});
   h.tag('Limit '+h.fmt(o.dm)+'°',[-2.28*Math.sin(o.dm*s.RAD),2.28*Math.cos(o.dm*s.RAD),.35],{on:0,off:.1,dx:-190,dy:10,col:h.C.danger})}},

 // the balanced graph stays clear while the line is spoken, then it fades to the end card
 {say:['Cut the fault before red outgrows green.'],show:'area',size:4.5,hold:3,
  cam:[[.6,1.7,11.4,-1.6,-.1,0,34],[-.8,1.9,11.2,-1.6,-.1,0,34]],
  act(s,f){s.split(s.pg.o.dcr,1)},
  draw(h,f,s){const o=s.pg.o,c=h.ctx,E=Math.max(f.at[0]+2.9,f.d-2.7),e=f.t-E,r=s.gain(o.dcr),g=s.back(o.dcr);
   if(e<.45){
    h.big(h.fmt(o.dcr)+'°','red and green are equal',{x:110,y:220});
    h.bars([{label:'Energy gained',value:r,max:1.2,text:h.fmt(r,2),col:h.C.danger},{label:'Most it can give back',value:g,max:1.2,text:h.fmt(g,2),col:h.C.good}],{x:110,y:400,w:430})}
   const dark=e<.45?.8*f.smooth(e/.45):.8*(1-f.smooth((e-.45)/.5));
   if(e>0&&dark>.003){c.save();c.globalAlpha=dark;c.fillStyle='#0b1118';c.fillRect(0,0,h.W,h.H);c.restore()}
   if(e>=.45)h.end('Cut within '+h.fmt(o.tcr*1000)+' ms and the rotor stays in step.')}}
]};
