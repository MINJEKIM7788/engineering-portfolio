// Film: why an overhead line must sag. Pull along a sloping wire has a small upward part, and that part carries the weight.
window.FILM={/*world*/mood:'day',place:'hills',
title:'Why power lines sag',
build(k,u){const {PI}=u,s={};
 // arrow that starts at a point and can change its length and direction
 const arrow=(m,r,p)=>{const g=k.group(0,0,0,p),a=k.group(0,0,0,g),b=k.group(0,0,0,g),hl=r*5;
  k.cyl(r,1,m,.5,0,0,'x',a);k.cone(r*2.6,.004,hl,m,hl/2,0,0,'x',b);
  return (x,y,z,ang,L)=>{g.visible=L>.03;if(L<=.03)return;const q=Math.min(1,L/(hl*1.7)),h=hl*q;
   g.position.set(x,y,z);g.rotation.z=ang;a.scale.set(L-h*.9,q,q);b.scale.set(q,q,q);b.position.x=L-h}};
 k.set('line',()=>{s.pg=u.page();s.plant=s.pg.build()});
 // one wire between two supports, with the forces on it
 k.set('wire',()=>{
  k.box(9.4,.14,3.4,'grass',0,-1.87,-.4);
  for(const x of [-3,3]){
   const w=y=>.34-.22*(y+1.8)/3.9,c=[[1,1],[1,-1],[-1,-1],[-1,1]],P=(q,y)=>[x+q[0]*w(y),y,-1.05+q[1]*w(y)];
   const lev=[-1.8,-1.05,-.35,.3,.9,1.45,2.0];
   for(const q of c){k.tube([P(q,-1.8),P(q,2)],.03,'steel');k.cyl(.1,.1,'concrete',x+q[0]*.34,-1.77,-1.05+q[1]*.34,'y')}
   for(let i=0;i<lev.length-1;i++)for(let j=0;j<4;j++){const a=c[j],b=c[(j+1)%4];
    k.tube([P(a,lev[i]),P(b,lev[i+1])],.013,'steel');k.tube([P(b,lev[i]),P(a,lev[i+1])],.013,'steel');k.tube([P(a,lev[i+1]),P(b,lev[i+1])],.013,'steel')}
   k.box(.12,.09,1.1,'steel',x,1.86,-.48);
   k.cyl(.02,.8,'darkSteel',x,1.44,0,'y');
   for(let i=0;i<6;i++)k.cone(.13,.05,.06,'grey',x,1.72-i*.095,0,'y');
   k.box(.26,.1,.12,'darkSteel',x,1.02,0)}
  s.wire=k.line('steel');s.oldG=k.group(0,0,0);s.old=k.line('grey',s.oldG);
  s.down=[];for(let i=0;i<9;i++)s.down.push(arrow('glow:#4aa3ff',.032));
  s.pull=[-1,1].map(()=>arrow('glow:#ff9a2e',.045));s.up=[-1,1].map(()=>arrow('glow:#3fbf74',.045))});
 const curve=sag=>{const p=[];for(let i=0;i<=40;i++){const q=i/20-1;p.push([3*q,1-sag*(1-q*q),0])}return p};
 // sag in scene units, sideways pull in scene units, weight arrows as a function of their number
 s.pose=(sag,H,weight,ghost,T)=>{
  s.wire.make(curve(sag),.045);s.oldG.visible=!!ghost;s.old.make(curve(.8),.018);
  s.down.forEach((a,i)=>{const q=(i-4)/4.6;a(3*q,1-sag*(1-q*q)-.09-.03*(1+Math.sin(T*3)),0,-PI/2,.62*weight(i))});
  const sl=2*sag/3,th=Math.atan(sl);
  [-1,1].forEach((d,i)=>{s.pull[i](d*3,1,.16,d>0?th:PI-th,H*Math.hypot(1,sl));s.up[i](d*(3+H),1,.16,PI/2,H*sl)})};
 // close-up of the wire at its support, almost straight near the clamp so that the pull lies along it
 k.set('end',()=>{
  const f=x=>-.45*Math.abs(x)+.01*x*x;
  for(let j=0;j<7;j++){const p=[];for(let i=0;i<=170;i++){const x=-9+10.1*i/170,sl=(x<0?.45:-.45)+.02*x,n=Math.hypot(1,sl),a=j*PI/3+x*2.6,r=j<6?.135:0;
    p.push([x-sl/n*r*Math.cos(a),f(x)+r*Math.cos(a)/n,r*Math.sin(a)])}
   k.tube(p,.07,'steel')}
  k.box(.75,.26,.5,'darkSteel',0,-.04,0);k.box(.5,.16,.36,'darkSteel',0,.15,0);
  for(const x of [-.24,.24])k.cyl(.05,.12,'brass',x,-.02,.29,'z');
  k.cyl(.06,.6,'steel',0,.45,0,'y');
  for(let i=0;i<5;i++){const y=.82+i*.42;k.cone(.5,.17,.17,'grey',0,y,0,'y');k.cyl(.15,.17,'darkSteel',0,y+.16,0,'y');k.cyl(.05,.2,'steel',0,y-.12,0,'y')}
  k.box(.4,.2,3.2,'steel',0,2.98,-1.35);
  for(const x of [-.8,.8]){k.tube([[x,-4,-2.9],[x,4.2,-2.9]],.09,'steel');for(let i=0;i<5;i++)k.tube([[x,-4+i*1.6,-2.9],[-x,-2.4+i*1.6,-2.9]],.045,'steel')}
  s.runG=k.group(0,0,0);s.run=k.line('glow:#ff9a2e',s.runG);
  s.eP=arrow('glow:#ff9a2e',.06);s.eS=arrow('glow:#ffd27a',.05);s.eU=arrow('glow:#3fbf74',.07);
  s.gl=k.light(2.6,.8,1.2,'#3fbf74')});
 return s},
shots:[
 {say:['This power line hangs loose on purpose.','So why not just pull it flat?'],show:'line',size:5,hold:.3,
  cam:[[-6.4,2.6,11.2,-2.7,1,0,35],[-4.4,2.2,13.2,-2.6,1,0,35],[-2.4,1.9,13.8,-2.5,1,0,35]],
  act(s,f){s.plant(f.T)},
  draw(h){const c=h.ctx,g=c.createLinearGradient(0,0,820,0);
   g.addColorStop(0,'rgba(8,12,18,.55)');g.addColorStop(.6,'rgba(8,12,18,.4)');g.addColorStop(1,'rgba(8,12,18,0)');
   c.save();c.fillStyle=g;c.fillRect(0,0,820,h.H);c.restore();
   h.title('Why power lines sag','What holds up the wire?')}},
 {say:['Gravity pulls down on every part of this wire.','Something must hold all that weight up.'],show:'wire',size:5,
  cam:[[-2.4,1.6,12.6,0,.8,0,34],[.6,1.3,11.6,0,.8,0,34]],
  act(s,f){s.pose(.8,0,i=>f.on(0,.5,.3+i*.13),false,f.T)},
  draw(h){h.tag('Weight of the wire',[0,-.3,0],{on:0,off:1.4,dx:190,dy:120,col:h.C.water});h.big('4.2 kN','weight of one wire, tower to tower',{on:1,x:110,y:220,col:h.C.water})}},
 {say:['Look at the end, where the wire slopes.','Its pull is mostly sideways, but a small part points up.','That small part carries the weight.'],show:'end',size:4,
  cam:[[-3,.9,11.5,-1,.6,0,34],[-.4,1,9.6,.1,.6,0,34],[1.3,1,8.8,.5,.6,0,34]],
  act(s,f){const th=Math.atan(.45),H=2.2,z=.4,r=f.on(1,.4,0);
   // the pull runs along the wire first, then leaves the clamp in the same straight line
   s.runG.visible=r>.02;const e=-2.6*(1-Math.max(.02,r));s.run.make([[-2.6,-2.6*.45,z],[e,e*.45,z]],.035);
   s.eP(0,0,z,th,H*Math.hypot(1,.45)*f.on(1,.5,.35));
   s.eS(0,0,z,0,H*f.on(1,.6,.8));
   s.eU(H,0,z,Math.PI/2,H*.45*f.on(1,.6,1.7));
   s.gl.intensity=f.on(2,.5,0)*(5+3*Math.sin(f.t*5))},
  draw(h){h.tag('Pull along the wire',[1.1,.495,.4],{on:1,off:.6,dx:60,dy:-230,col:h.C.power});
   h.tag('Sideways: 35 kN',[1.2,0,.4],{on:1,off:1.1,dx:70,dy:170,col:h.C.power});
   h.tag('Up: 2.1 kN',[2.2,.6,.4],{on:1,off:2.1,dx:130,dy:-60,col:h.C.good});
   h.note('Slope drawn steeper than it really is',{x:110,y:120,size:28,align:'left',col:h.C.dim,on:1})}},
 {say:['Now imagine the wire perfectly flat.','The pull is only sideways, and nothing holds the weight up.','So the wire must drop.'],show:'wire',size:5.5,hold:1.4,fx:[['boom',2,.7]],
  cam:[[1.8,1.5,13.4,0,1.2,0,34],[0,1.2,12.6,0,1.2,0,34],[-1.2,1.4,12.8,0,1.2,0,34]],
  act(s,f){const e=f.t-f.at[2]-.15;
   s.sag=e>0?.8*f.smooth(e/.7):.8*(1-f.on(0,1.5,.4));
   s.pose(s.sag,1.2,()=>1,false,f.T)},
  draw(h,f,s){const up=4.2*Math.max(0,s.sag)/.8,ok=up>4.1;
   h.bars([{label:'Weight of the wire',value:4.2,max:5.4,text:'4.2 kN',col:h.C.water},{label:'Upward pull from both ends',value:up,max:5.4,text:h.fmt(up,1)+' kN',col:ok?h.C.good:h.C.danger}],{x:110,y:130,w:520});
   h.tag('Sideways only',[3.9,1,.16],{on:1,off:.2,until:2,dx:60,dy:-170,col:h.C.power})}},
 {say:['Pull twice as hard, and the sag is cut in half.','But it never reaches zero.'],show:'wire',size:6,hold:.8,fx:[['rise',0,.2]],
  cam:[[-.7,1.6,14.4,.5,1.5,0,34],[1.3,1.7,14.8,.5,1.5,0,34]],
  act(s,f){s.kn=35+35*f.on(0,2.2,.3)+35*f.on(1,1.8,.1);const q=s.kn/35;
   s.pose(.8/q,.6*q,()=>0,true,f.T)},
  draw(h,f,s){const D=157.5/s.kn;
   h.big(h.fmt(D,2)+' m','sag',{x:110,y:220});h.big(h.fmt(s.kn)+' kN','sideways pull',{x:620,y:220,col:h.C.power});
   h.tag('Sag at the start',[0,.2,0],{on:0,off:1.2,dx:170,dy:130,col:h.C.dim});
   // graph of sag against pull, drawn here so that every tick has its exact value
   const c=h.ctx,X=1370,Y=60,W=490,H=465,xa=X+92,xb=X+W-30,ya=Y+H-88,yb=Y+68;
   const px=v=>xa+(v-30)/80*(xb-xa),py=v=>ya-v/5*(ya-yb),font='px Inter, Helvetica, Arial, sans-serif';
   const trace=(a,b,col,w)=>{c.beginPath();for(let i=0;i<=60;i++){const v=a+(b-a)*i/60;if(i)c.lineTo(px(v),py(157.5/v));else c.moveTo(px(v),py(157.5/v))}c.strokeStyle=col;c.lineWidth=w;c.stroke()};
   const seg=(x1,y1,x2,y2,w)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=h.C.dim;c.lineWidth=w;c.stroke()};
   const al=f.on(0,.5,0);
   c.save();c.globalAlpha=al;c.fillStyle=h.C.glass;c.fillRect(X,Y,W,H);
   c.textBaseline='middle';c.font='600 26'+font;c.fillStyle=h.C.ink;c.textAlign='left';c.fillText('Sag (m)',X+24,Y+34);
   c.textAlign='center';c.fillText('Sideways pull (kN)',(xa+xb)/2,Y+H-26);
   c.font='500 24'+font;
   for(const y of [[0,'0'],[1.5,'1.5'],[2.25,'2.25'],[4.5,'4.5']]){c.globalAlpha=al*.35;seg(xa,py(y[0]),xb,py(y[0]),1.5);c.globalAlpha=al;c.fillStyle=h.C.ink;c.textAlign='right';c.fillText(y[1],xa-14,py(y[0]))}
   for(const v of [35,70,105]){seg(px(v),ya,px(v),ya+8,2);c.fillStyle=h.C.ink;c.textAlign='center';c.fillText(String(v),px(v),ya+27)}
   seg(xa,ya,xb,ya,2);seg(xa,ya,xa,yb,2);
   c.globalAlpha=al*.45;trace(32,110,h.C.dim,3);c.globalAlpha=al;
   if(s.kn>35.05)trace(35,s.kn,h.C.power,6);
   c.beginPath();c.arc(px(s.kn),py(D),10,0,2*Math.PI);c.fillStyle=h.C.power;c.fill();
   c.restore()}},
 {say:['Here, the wire sags {4.5 m|four and a half meters}.','That still leaves {23.5 m|twenty three and a half meters} above the ground.'],show:'line',size:5,
  cam:[[-2.6,1.7,12.6,0,.5,0,34],[-.6,1.4,11.9,0,.45,0,34],[.8,1.2,11.4,0,.4,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h){h.tag('Sag 4.5 m',[0,.7,1],{on:0,off:.7,dx:200,dy:-165,col:h.C.power});
   h.tag('Clearance 23.5 m',[0,-.6,1],{on:1,off:.6,dx:210,dy:50,col:h.C.good});
   h.note('Span not drawn to scale',{x:110,y:110,size:28,align:'left',col:h.C.dim,on:0})}},
 {say:['The sag is what holds the wire up.'],show:'line',size:5,hold:1.6,
  cam:[[.8,1.2,11.4,0,.4,0,34],[3.2,2,12.2,0,.5,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h){h.end('Without a slope, the pull cannot lift the weight.')}}
]};
