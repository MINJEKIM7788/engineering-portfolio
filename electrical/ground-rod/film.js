// Film: why a buried ground rod still jumps to hundreds of volts, and why depth helps more than thickness.
window.FILM={/*world*/mood:'dusk',place:{plant:['town',{cut:true,level:.02,at:-.03,back:7,size:.8,soil:'#a87848'}],soil:['hills',{cut:true,level:.02,at:-.03,soil:'#a87848'}],pair:['hills',{cut:true,level:.02,at:-.03,soil:'#a87848',seed:6}]},
title:'Ground rods: deeper beats thicker',
build(k,u){const {PI,mix,smooth}=u,s={};
 // resistance to earth, the same formula as the page (L in metres, d in millimetres)
 s.R=(L,d)=>120/(2*PI*L)*(Math.log(8*L/(d/1000))-1);
 s.R0=s.R(3,16);
 s.px=(h,p)=>{const a=h.p(p);return Array.isArray(a)?a:[a.x,a.y]};
 // path of the green conductor, from the tank to the clamp
 const W=[[-1.42,.42,-.6],[-1.22,.38,-.45],[-1.13,.2,-.15],[-1.1,0,.05],[-1.05,-.25,.13],[-.88,-.35,.14],[.45,-.35,.14]],len=[0];
 for(let i=1;i<W.length;i++)len.push(len[i-1]+Math.hypot(W[i][0]-W[i-1][0],W[i][1]-W[i-1][1],W[i][2]-W[i-1][2]));
 s.wirePt=q=>{const x=q*len[len.length-1];let i=1;for(let j=1;j<W.length-1;j++)if(x>len[j])i=j+1;const c=(x-len[i-1])/(len[i]-len[i-1]);return [0,1,2].map(n=>mix(W[i-1][n],W[i][n],c))};
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  // find the page's current dots by comparing two moments
  s.plant(0);const all=[];g.traverse(q=>all.push([q,q.position.x,q.position.y,q.position.z]));s.plant(.3);
  s.moving=all.filter(a=>Math.abs(a[0].position.x-a[1])+Math.abs(a[0].position.y-a[2])+Math.abs(a[0].position.z-a[3])>1e-4).map(a=>a[0]);
  s.moving.forEach(p=>p.scale.set(1.4,1.4,1.4));
  s.feed=s.moving.filter(q=>Math.abs(q.position.z-.2)<.01);
  // the rod and its tip, drawn a little thicker so they read well in the film
  s.rodParts=all.map(a=>a[0]).filter(q=>Math.abs(q.position.x-.9)<.001&&Math.abs(q.position.z-.14)<.001&&q.scale.x>.07&&q.scale.x<.09);
  k.tube(W,.07,'green');
  s.wire=k.dots(9,.055,'glow:#ff5210');
  s.bolt=k.bolt();s.fl=k.light(-1.5,1.7,.1,'#ffb060');s.rl=k.light(1.3,-.5,1.3,'#ff6a4a')});
 // front: 0 no fault, 0 to 1 current runs down the wire, above 1 it leaves the rod and spreads
 s.fault=(T,front)=>{s.plant(T);
  s.rodParts.forEach(q=>{q.scale.x=.0792*1.45;q.scale.z=.0792*1.45});
  const reach=(front-1)*3.2;
  s.moving.forEach(p=>{if(front<1||Math.abs(p.position.x-.9)+Math.max(0,-2.35-p.position.y)>reach+.1)p.visible=false});
  s.feed.forEach(p=>{p.visible=false});
  // the dots run just beside the wire, so the green stays visible
  s.wire.forEach((p,i)=>{const q=(T*.4+i/9)%1,a=s.wirePt(q);p.position.set(a[0]+.07,a[1]+.12,a[2]+.05);p.visible=q<front})};

 // close-up: a block of soil cut open at z=0, with the rod standing in the cut face
 const RZ=.06,H=2.1,RD=.14,LS=.5,A0=Math.asinh(3*LS/RD);
 s.H=H;s.LS=LS;
 k.set('soil',()=>{
  const arc=(r,n)=>{const p=[];for(let i=0;i<=n;i++)p.push([r*Math.cos(PI*i/n),r*Math.sin(PI*i/n)]);return p};
  k.box(6.2,3.8,3.1,'wood',0,-1.9,-1.55);
  for(let j=0;j<7;j++)for(let i=0;i<8;i++){const x=-2.75+i*.75+(j%2)*.35,y=-.3-j*.5;if(Math.abs(x)<.4||x>2.9)continue;
   for(let n=-1;n<=1;n++)k.box(.2,.014,.03,'darkSteel',x-.05*n,y+.05*n,.012).rotation.z=PI/4}
  s.rod=k.cyl(1,1,'copper',0,-.8,RZ,'y');s.tip=k.cone(.05,1,.2,'copper',0,-1.4,RZ,'y');
  // two shells around the 3 m rod with the same step outward: a U on the cut face and a half ring on top
  const l=3*LS,U=(R,n)=>{const p=[];for(let i=0;i<=n;i++){const a=-PI/2+PI*i/n;p.push([(R+RD)*Math.sin(a),-Math.sqrt(l*l+R*R)*Math.cos(a)])}return p};
  const shell=(a,b,m)=>{const q=k.group(0,0,0);
   k.plate(U(b,48).concat(U(a,48).reverse()),.03,m,0,0,.045,q);
   k.plate(arc(b+RD,48).concat(arc(a+RD,48).reverse()),.03,m,0,.03,0,q).rotation.x=-PI/2;return q};
  s.near=shell(.2,.5,'yellow');s.far=shell(2.3,2.6,'blue');
  s.top=k.dots(90,.055,'glow:#ff5210');s.cut=k.dots(110,.055,'glow:#ff5210');
  // the voltage above the ground, drawn as a hill
  s.hill=k.group(0,0,0);
  const cols=['#ff3b2a','#ff5a2a','#ff7d2a','#ffa52e','#ffd04a','#b8d05a','#6fc0a0','#4a9ad8'];
  s.rs=[.34,.5,.75,1.1,1.55,2.05,2.55,2.95];
  s.arcs=s.rs.map((r,i)=>k.tube(arc(r,28).map(p=>[p[0],0,-p[1]]),.028,'glow:'+cols[i],s.hill));
  s.rays=[];for(let i=0;i<9;i++)s.rays.push(k.line('glow:#ffb060',s.hill));
  s.pole=k.cyl(.045,1,'glow:#ff3b2a',0,1,0,'y',s.hill);
  // dashed outline of the first voltage curve (3 m, 16 mm, peak 603 V)
  s.old=k.group(0,0,0);
  const O=[],ol=[0],oy=x=>.05+H*Math.asinh(l/x)/A0,ox=i=>RD*Math.pow(2.95/RD,i/60);
  for(let i=60;i>=0;i--)O.push([-ox(i),oy(ox(i))]);
  for(let i=0;i<=60;i++)O.push([ox(i),oy(ox(i))]);
  for(let i=1;i<O.length;i++)ol.push(ol[i-1]+Math.hypot(O[i][0]-O[i-1][0],O[i][1]-O[i-1][1]));
  const total=ol[ol.length-1],on=e=>{const x=Math.min(e,total-1e-6);let i=1;for(let j=1;j<O.length-1;j++)if(x>ol[j])i=j+1;const c=(x-ol[i-1])/(ol[i]-ol[i-1]);return [mix(O[i-1][0],O[i][0],c),mix(O[i-1][1],O[i][1],c),.07]};
  const count=Math.floor(total/.22);
  for(let n=0;n<count;n++){const a=(n+.2)*total/count;k.tube([on(a),on(a+.065),on(a+.13)],.02,'glow:#aebccb',s.old)}
  // where the 3 m rod ended
  s.mark=k.box(.9,.05,.05,'white',.59,-l,.07)});
 const paths=[[0,1]];for(const a of [-1,1])for(let j=0;j<5;j++)paths.push([a,.1+.2*j]);
 s.soil=(T,L,d,hill,old,mark)=>{
  const l=LS*L,r=RD*d/16,body=.25+l-.2;
  s.rod.scale.set(r,body,r);s.rod.position.y=.25-body/2;s.tip.scale.set(r,1,r);s.tip.position.y=-l+.1;
  // the same current crosses more soil further out, so the dots slow down
  s.top.forEach((p,i)=>{const n=Math.floor(i/10),a=PI*(.06+.11*n),q=(T*.13+(i%10)/10+n*.37)%1,x=Math.sqrt(r*r+(8.7-r*r)*q);p.position.set(x*Math.cos(a),.1,-x*Math.sin(a))});
  s.cut.forEach((p,i)=>{const a=paths[Math.floor(i/10)],c=a[1],R=3*Math.sqrt((T*.13+(i%10)/10+c*.4)%1);
   const x=a[0]*(r+R)*Math.sqrt(Math.max(0,1-c*c)),y=-Math.sqrt(l*l+R*R)*c;p.position.set(x,y,.12);p.visible=Math.abs(x)<3&&y>-3.7});
  s.near.visible=false;s.far.visible=false;s.old.visible=!!old;s.mark.visible=!!mark;
  s.hill.visible=hill>.01;
  const peak=H*s.R(L,d)/s.R0,at=x=>Math.min(peak,H*(3/L)*Math.asinh(l/x)/A0),x0=l/Math.sinh(peak*L*A0/(3*H));
  s.peak=peak*hill+.05;
  if(hill>.01){
   s.arcs.forEach((q,i)=>{q.position.y=.05+hill*at(s.rs[i])});
   s.rays.forEach((q,i)=>{const a=PI*i/8,p=[[.04*Math.cos(a),s.peak,-.04*Math.sin(a)],[x0*Math.cos(a),s.peak,-x0*Math.sin(a)]];s.rs.forEach(x=>p.push([x*Math.cos(a),.05+hill*at(x),-x*Math.sin(a)]));q.make(p,.016)});
   s.pole.scale.y=Math.max(.01,s.peak);s.pole.position.y=s.peak/2}
 };

 // the answer: a long thin rod beside a short thick one, each in its own block of the same soil
 s.pairs=[{x:-2.05,l:3.3,r:.11},{x:2.05,l:1.65,r:.22}];
 k.set('pair',()=>{
  s.pairs.forEach(q=>{const x=q.x;
   k.box(3.6,4.1,2.2,'wood',x,-2.05,-1.1);k.box(3.6,.06,2.2,'grass',x,.03,-1.1);
   for(let j=0;j<7;j++)for(let i=0;i<5;i++){const a=-1.45+i*.65+(j%2)*.3,y=-.4-j*.55;if(Math.abs(a)<.42||a>1.6)continue;
    for(let n=-1;n<=1;n++)k.box(.2,.014,.03,'darkSteel',x+a-.05*n,y+.05*n,.012).rotation.z=PI/4}
   const body=.4+q.l-.2;
   k.cyl(q.r,body,'copper',x,.4-body/2,.08,'y');k.cone(.05*q.r,q.r,.2,'copper',x,-q.l+.1,.08,'y');
   k.pipe(q.r+.1,q.r,.18,'brass',x,.22,.08,'y');
   k.tube([[x+q.r+.06,.22,.08],[x+.6,.22,-.05],[x+1,.2,-.5],[x+1.2,.02,-1]],.055,'green');
   q.dots=k.dots(88,.05,'glow:#ff5210')});
  s.pl=k.light(0,1.5,4,'#ffe2c0')});
 s.pair=T=>{s.pairs.forEach(q=>q.dots.forEach((p,i)=>{const a=paths[Math.floor(i/8)],c=a[1],R=2.4*Math.sqrt((T*.13+(i%8)/8+c*.4)%1);
  const x=a[0]*(q.r+R)*Math.sqrt(Math.max(0,1-c*c)),y=-Math.sqrt(q.l*q.l+R*R)*c;p.position.set(q.x+x,y,.12);p.visible=Math.abs(x)<1.72&&y>-4}))};
 return s},
shots:[
 {say:['This rod is buried in the ground, yet it can jump to {603 V|six hundred and three volts}.','Why?'],show:'plant',size:5,hold:.4,
  cam:[[-3,2.6,10.6,-2.7,-.4,0,35],[-2.2,2.4,10.4,-2.5,-.4,0,35],[1.6,2,8.7,.2,-.45,0,35]],
  act(s,f){s.fault(f.T,0);s.bolt.show(false);s.rl.intensity=3+6*f.on(0,.6,2.2)},
  draw(h,f,s){h.title('The jumping rod','What sets its voltage?');
   const p=s.px(h,[.9,0,.14]),a=f.on(0,.3,2.1),c=h.ctx;
   h.big('603 V','rod voltage',{on:0,off:2.1,x:p[0]-190,y:200,size:150,col:h.C.danger});
   if(a>.01){const y0=295,y1=Math.max(y0+20,p[1]-6);c.save();c.globalAlpha=1;c.strokeStyle=h.C.danger;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(p[0],y0);c.lineTo(p[0],y0+(y1-y0)*a);c.stroke();c.restore()}}},
 {say:['When a fault hits, {15 A|fifteen amps} rush down the green wire and into the rod.'],show:'plant',size:5,hold:.7,fx:[['boom',0,.7],['spark',0,.75]],
  cam:[[-2.6,2.1,6.6,-1.4,.1,-.4,34],[-.2,1.8,8.4,-.4,-.6,0,35],[1.4,1.6,9.6,.1,-.7,0,35]],
  act(s,f){const e=f.t-f.at[0]-.7,on=e>0;s.fault(f.T,on?1.15*e/1.8:0);s.bolt.show(on);
   if(on){s.bolt.make([-1.75,1.36,-.7],[-1.58,.99,-.45],f.T,.1,.018);s.fl.intensity=(6*Math.exp(-e*4)+3)*(.75+.25*Math.sin(f.T*61))}},
  draw(h,f){h.big('15 A','fault current',{on:0,off:1.4,x:1500,y:180,col:h.C.power})}},
 {say:['The current spreads out into the soil.','Close to the rod, it squeezes through very little soil.','Further out, it has more room.'],show:'soil',size:4.5,hold:.5,
  cam:[[-1,4.2,11.2,0,-1.4,-.6,34],[.4,4.6,10.7,0,-1.35,-.6,34],[1.2,4.8,10.4,0,-1.35,-.6,34]],
  act(s,f){s.soil(f.T,3,16,0,false,false);
   s.near.visible=f.on(1,.3,.2)>.01;s.far.visible=f.on(2,.3,.1)>.01},
  draw(h,f){h.tag('Little soil',[.42,-.77,.07],{on:1,off:.4,dx:480,dy:-130,col:h.C.power});
   h.tag('Much more soil',[-2.24,-1.44,.07],{on:2,off:.3,dx:-260,dy:-60,col:h.C.water})}},
 {say:['So the voltage is highest at the rod, and drops fast as you move away.','{15 A|Fifteen amps} through {40.2 Ω|forty point two ohms} of soil give {603 V|six hundred and three volts}.'],show:'soil',size:4.5,hold:.4,fx:[['rise',0,.1]],
  cam:[[1.2,4.8,10.8,-.6,-1,-.6,35],[.6,3.6,12.2,-1.6,-.9,-.5,35],[-.2,3.1,12.6,-1.7,-.9,-.5,35]],
  act(s,f){s.soil(f.T,3,16,f.on(0,1.5,.2),false,false)},
  draw(h,f,s){h.tag('Highest at the rod',[0,s.peak,0],{on:0,off:1.4,dx:-220,dy:-20,col:h.C.danger});
   h.tag('Lower far away',[2.75,.41,0],{on:0,off:3,dx:60,dy:-160,col:h.C.water});
   h.big('15 A × 40.2 Ω','current × soil resistance',{on:1,off:.2,x:110,y:220,size:60,col:h.C.power});
   h.big(h.fmt(603*f.on(1,1,2.4))+' V','rod voltage',{on:1,off:2.4,x:110,y:430,col:h.C.danger})}},
 {say:['A rod twice as thick cuts the resistance by only {11%|eleven percent}.'],show:'soil',size:4.5,hold:.8,
  cam:[[-.2,2.8,11.4,-1.7,-.5,-.4,35],[0,1.9,9,-1.6,0,-.3,35],[.3,1.8,8.8,-1.6,0,-.3,35]],
  act(s,f){s.d=16+16*f.on(0,1.5,.6);s.soil(f.T,3,s.d,1,true,false)},
  draw(h,f,s){const R=s.R(3,s.d);
   h.big('−'+h.fmt(100*(1-R/s.R0))+'%','resistance to earth',{on:0,off:.4,x:110,y:220,col:h.C.danger});
   h.bars([{label:'16 mm rod',value:s.R0,max:45,text:h.fmt(s.R0,1)+' Ω',col:h.C.power},{label:'Twice as thick',value:R,max:45,text:h.fmt(R,1)+' Ω',col:h.C.danger}],{on:0,off:.4,x:110,y:430,w:470});
   h.tag(h.fmt(s.d)+' mm rod',[.8*.14*s.d/16,-.8,.2],{on:0,off:.1,dx:440,dy:-20,col:h.C.power});
   h.tag('603 V before',[.14,s.H+.05,.07],{on:0,off:.5,dx:260,dy:-20,col:h.C.ink});
   h.tag(h.fmt(15*R)+' V now',[-.12,s.peak,0],{on:0,off:1.9,dx:-250,dy:40,col:h.C.danger})}},
 {say:['A rod twice as long cuts it by about {45%|forty five percent}.','Now the same fault gives about {335 V|three hundred and thirty five volts}.'],show:'soil',size:4.5,hold:.5,
  cam:[[.3,2,10.6,-1.7,-.4,-.4,35],[.6,2.2,11.6,-1.7,-.6,-.5,35],[1,2.2,11.6,-1.7,-.6,-.5,35]],
  act(s,f){s.d=32-16*f.smooth(f.t/.5);s.L=3+3*f.on(0,1.7,.6);s.soil(f.T,s.L,s.d,1,true,s.L>3.05)},
  draw(h,f,s){const R=s.R(s.L,s.d);
   h.big('−'+h.fmt(100*(1-R/s.R0))+'%','resistance to earth',{on:0,off:.6,x:110,y:220,col:h.C.good});
   h.bars([{label:'3 m rod',value:s.R0,max:45,text:h.fmt(s.R0,1)+' Ω',col:h.C.power},{label:'Twice as long',value:R,max:45,text:h.fmt(R,1)+' Ω',col:h.C.good}],{on:0,off:.6,x:110,y:430,w:470});
   h.tag(h.fmt(s.L,1)+' m rod',[.06,-s.LS*s.L+.12,.15],{on:0,off:.1,dx:450,dy:-10,col:h.C.good});
   h.tag('3 m before',[1.02,-1.5,.1],{on:0,off:1.7,dx:320,dy:-30,col:h.C.power});
   h.tag('603 V before',[.14,s.H+.05,.07],{on:0,off:.1,dx:250,dy:-20,col:h.C.ink});
   h.big('335 V','was 603 V',{on:1,off:.8,x:110,y:790,size:80,col:h.C.good})}},
 {say:['To lower the voltage, go deeper, not thicker.'],show:'pair',size:5,hold:2.4,
  cam:[[1.2,1.6,11.6,0,-1.1,0,35],[-.8,1.5,11.2,0,-1.1,0,35]],
  act(s,f){s.pair(f.T);s.pl.intensity=8},
  draw(h,f,s){const c=h.ctx,t1=f.d-2.25,e=f.smooth((f.t-t1)/.5);
   // the two rods stay bright while the line is spoken, then the picture fades to the title card
   if(e<.999){const a=s.px(h,[-2.05,0,0]),b=s.px(h,[2.05,0,0]);
    h.big('22.3 Ω','6 m long, 16 mm thick',{on:0,off:.2,x:a[0]-160,y:160,size:100,col:h.C.good});
    h.big('35.8 Ω','3 m long, 32 mm thick',{on:0,off:.5,x:b[0]-160,y:160,size:100,col:h.C.danger})}
   if(e>0){c.save();c.globalAlpha=.72*e;c.fillStyle='#0a0f14';c.fillRect(0,0,h.W,h.H);c.restore()}
   const w=f.smooth((f.t-t1-.4)/.5);
   if(w>0){c.save();c.beginPath();c.rect(0,0,h.W*w,h.H);c.clip();h.end('Twice the length helps far more than twice the thickness.');c.restore()}}}
]};
