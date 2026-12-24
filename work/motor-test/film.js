// Film: why the rotor of a motor must run behind its magnetic field, and why star makes it slip more.
window.FILM={/*world*/mood:'hall',place:{plant:'hall',cut:'lamps',wires:'lamps',pair:'lamps'},
title:'Why a motor must fall behind',
build(k,u){const {PI,mix,smooth}=u,s={RAD:PI/180};
 const BARS=16,pol=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
 // one motor cut across its shaft. The field pattern has four poles.
 const motor=(x,sc,strong)=>{
  const g=k.group(x,0,0),m={g};g.scale.setScalar(sc);
  k.pipe(2.4,2.22,1.2,'blue',0,0,0,'z',g);k.pipe(2.22,1.5,1,'steel',0,0,0,'z',g);
  m.st=[];
  for(let i=0;i<12;i++){const b=(i+.5)*PI/6,p=pol(1.76,b);k.cyl(.14,1.08,'copper',p[0],p[1],0,'z',g);m.st.push([k.sphere(.13,'glow:#ffb02e',p[0],p[1],.54,g),b])}
  const r=m.rot=k.group(0,0,0,g);
  k.cyl(1.4,1,'darkSteel',0,0,0,'z',r);k.cyl(.33,1.3,'steel',0,0,0,'z',r);
  k.box(.95,.1,.06,'yellow',.86,0,.54,r);
  m.bars=[];
  for(let i=0;i<BARS;i++){const b=(i+.5)*2*PI/BARS,p=pol(1.2,b);k.cyl(.1,1.04,'brass',p[0],p[1],0,'z',r);
   const cur=k.sphere(.15,'glow:#ff9a2e',p[0],p[1],.56,r),h=k.group(0,0,0,r);h.rotation.z=b;
   const ar=k.group(.97,0,.78,h);k.arrow(.045,.55,'glow:#3fbf74',0,0,0,'y',ar);m.bars.push({b,cur,ar})}
  m.wedge=k.slice('#ffb44a',r,.42);
  const F=m.fld=k.group(0,0,0,g);
  // closed field loops, each one joins two neighbouring poles
  const loop=(c,w,ro,ri)=>{const p=[];for(let j=-4;j<=4;j++){const q=pol(ro,c+w*j/4);p.push([q[0],q[1],.62])}for(let j=4;j>=-4;j--){const q=pol(ri+(1.3-ri)*Math.pow(Math.abs(j)/4,2),c+w*j/4);p.push([q[0],q[1],.62])}p.push(p[0].slice());k.tube(p,.022,'glow:#5ab4ff',F)};
  for(let i=0;i<4;i++){const c=PI/4+i*PI/2;loop(c,36*s.RAD,2.06,.62);if(strong)loop(c,21*s.RAD,1.88,.95)}
  k.box(.98,.07,.04,'glow:#5ab4ff',.87,0,.7,F);
  m.poles=[0,1,2,3].map(i=>({o:k.slice(i%2?'#4a8dff':'#ff5a4a',F,strong?.75:.4),a:i*PI/2}));
  return m};
 // th: field angle, lag: how far the rotor is behind, cur: current in the bars, pull: size of the force arrows
 s.pose=(m,q)=>{m.fld.rotation.z=q.th;m.rot.rotation.z=q.th-q.lag;
  m.wedge.make(.42,1.34,0,Math.min(Math.max(q.lag,.004),2*PI-.01),.6);
  m.poles.forEach(p=>p.o.make(1.4,1.56,p.a-.56,p.a+.56,.58));
  m.bars.forEach(b=>{const c=Math.cos(2*(b.b-q.lag)),i=Math.abs(c)*(q.cur||0),w=c*c*(q.pull||0);
   b.cur.visible=i>.04;b.cur.scale.setScalar(Math.max(i,.01));b.ar.visible=w>.12;b.ar.scale.setScalar(Math.max(w,.01))});
  m.st.forEach(e=>{const i=Math.abs(Math.sin(2*(e[1]-q.th)))*(q.stat||0);e[0].visible=i>.04;e[0].scale.setScalar(Math.max(i*1.25,.01))})};

 k.set('plant',()=>{s.pg=u.page({con:1,T:.9});s.plant=s.pg.build();s.fl=k.light(-1.75,2.1,1.2,'#5ab4ff')});
 k.set('cut',()=>{s.one=motor(0,1,true);for(const x of [-1.4,1.4])k.box(.8,.5,1,'blue',x,-2.2,-.1)});
 k.set('pair',()=>{s.delta=motor(-2.35,.85,true);s.star=motor(2.35,.85,false)});
 // the three coils: one end stays on its supply wire, the other end moves
 k.set('wires',()=>{
  k.box(5.6,4.9,.15,'grey',0,.5,-.75);
  s.P=[90,210,330].map(a=>pol(2,a*s.RAD));
  s.P.forEach(p=>{k.sphere(.15,'steel',p[0],p[1],0);k.tube([[p[0],p[1],0],[p[0]*1.18,p[1]*1.18,0],[p[0]*1.3,p[1]*1.3,-.3],[p[0]*1.3,p[1]*1.3,-.7]],.06,'black')});
  s.mid=k.sphere(.17,'steel',0,0,0);
  s.coils=['red','orange','copper'].map(m=>{const g=k.group(0,0,0);k.coil(.24,1.15,9,.045,m,0,0,0,'x',g);return {g,a:k.line(m),b:k.line(m),dots:k.dots(6,.075,'glow:#ffd23e')}})});
 s.wire=(m,amp,T)=>{s.mid.visible=m>.97;
  s.coils.forEach((c,i)=>{const A=s.P[i],N=s.P[(i+1)%3],B=[mix(N[0],0,m),mix(N[1],0,m)];
   const L=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[(B[0]-A[0])/L,(B[1]-A[1])/L],M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
   c.g.position.set(M[0],M[1],0);c.g.rotation.z=Math.atan2(e[1],e[0]);
   const h=.575;
   c.a.make([[A[0],A[1],0],[M[0]-e[0]*h,M[1]-e[1]*h,0]],.045);c.b.make([[M[0]+e[0]*h,M[1]+e[1]*h,0],[B[0],B[1],0]],.045);
   c.dots.forEach((d,j)=>{const x=(j+.5)/6*L+.16*amp*Math.sin(T*5-i*2*PI/3);d.position.set(A[0]+e[0]*x,A[1]+e[1]*x,.3);d.visible=amp>.05;d.scale.setScalar(Math.max(.01,.4+.6*amp))})})};
 return s},
shots:[
 {say:['This motor only works because it is losing a race.','It chases something you cannot see.'],show:'plant',size:5,
  cam:[[-4.6,3.6,10.6,-1.5,1,0,35],[-4.4,3.1,8,-2.2,1.1,0,34],[-3.9,2.7,5.4,-2.2,1.15,0,34]],
  act(s,f){s.plant(f.T*2.2);s.fl.intensity=f.on(1,.8,.2)*(9+3*Math.sin(f.T*5))},
  draw(h){h.title('Losing the race','Why a motor never catches its own field')}},
 {say:['The coils make a magnetic field that turns {1,800 times|eighteen hundred times} a minute.','It drags the rotor along behind it.'],show:'cut',size:4,
  cam:[[-2.6,1.5,10.6,-1.6,-.4,0,34],[-1.2,.9,10.8,-1.6,-.4,0,34],[-.4,.6,10.7,-1.6,-.4,0,34]],
  act(s,f){s.pose(s.one,{th:f.t*1.3,lag:.3+.09*f.t,cur:.35,stat:1-f.on(1,.8)})},
  draw(h,f){h.big('1,800 rpm','magnetic field',{on:0,off:1.6,x:110,y:220,col:h.C.water});
   h.tag('Coils',[1.24,1.24,.55],{on:0,off:.2,dx:250,dy:-90,until:1});
   h.tag('Rotor',[.95,-.55,.55],{on:1,off:.3,dx:310,dy:60,col:h.C.power});
   h.note('Slowed down, gap exaggerated',{on:0,off:.6,x:110,y:860,size:26,align:'left',col:h.C.dim})}},
 {say:['What if the rotor caught up?','The field would stop sweeping past its metal bars.','No current, and no pull.'],show:'cut',size:4,
  cam:[[-.4,.6,10.7,-1.6,-.4,0,34],[.2,.7,9.9,-1.5,-.35,0,34],[.4,.8,9.8,-1.5,-.35,0,34]],
  act(s,f){const c=f.smooth(f.t/Math.max(.5,f.at[1]));s.pose(s.one,{th:1.2+f.t*1.1,lag:.85*(1-c),cur:.35*(1-c)})},
  draw(h){h.note('Same speed',{on:1,off:.1,x:110,y:220,size:64,align:'left',col:h.C.ink});
   h.note('No current',{on:2,off:0,x:110,y:340,size:64,align:'left',col:h.C.danger});
   h.note('No pull',{on:2,off:.8,x:110,y:440,size:64,align:'left',col:h.C.danger});
   h.tag('Metal bars',[1.0,-.67,.55],{on:1,off:.6,dx:290,dy:90})}},
 {say:['So it has to fall behind.','Now the field sweeps across the bars and drives current in them.','The field pulls on that current.'],show:'cut',size:4,fx:[['rise',2,0]],hold:.3,
  cam:[[.4,.8,9.8,-1.5,-.35,0,34],[-.4,1,10,-1.5,-.35,0,34],[-1.2,1.1,10.2,-1.55,-.35,0,34]],
  act(s,f){const r=1.4,sl=Math.min(1,f.t/r),lag=.26*(f.t<r?f.t*f.t/(2*r):f.t-r/2);
   s.pose(s.one,{th:.6+f.t*1.1,lag,cur:sl*f.mix(.25,1,f.on(1,1,.8)),pull:f.on(2,.7,.1)})},
  draw(h){h.big('60 rpm','behind the field',{on:0,off:.7,x:110,y:220,col:h.C.power});
   h.big('1,740 rpm','rotor speed in delta, load 0.9 Nm',{on:1,off:.4,x:110,y:430,size:80});
   h.tag('Current in the bars',[1.0,-.67,.6],{on:1,off:1.4,dx:240,dy:120,col:h.C.power});
   h.tag('Pull',[.72,.65,.78],{on:2,off:.3,dx:370,dy:-120,col:h.C.good});
   h.note('Slowed down, gap exaggerated',{on:0,off:.6,x:110,y:860,size:26,align:'left',col:h.C.dim})}},
 {say:['Now join the same coils in a star.','Each coil gets {58%|fifty eight percent} of the voltage, so the field is weaker.'],show:'wires',size:4,fx:[['click',0,2.1]],
  cam:[[-3,1.6,10.6,-1.7,.25,0,34],[-1.4,1.2,10.9,-1.7,.25,0,34],[.2,1.1,10.7,-1.7,.25,0,34]],
  act(s,f){const m=f.on(0,1.3,.8);s.m=m;s.amp=(1-f.smooth(m*6))+.58*f.smooth((m-.9)*10);s.wire(m,s.amp,f.T)},
  draw(h,f,s){const star=s.m>.5;h.note(star?'Star':'Delta',{on:0,off:0,x:110,y:190,size:72,align:'left',col:h.C.ink});
   if(s.m>.97)h.tag('Joined in the middle',[0,0,.15],{on:0,off:2.1,dx:330,dy:-150});
   h.big('58%','of the line voltage on each coil',{on:1,off:.3,x:110,y:400,col:h.C.power});
   const w=f.on(1,1,2);h.bars([{label:'Magnetic field',value:f.mix(1,.58,w),max:1.1,text:w>.5?'weaker':'full',col:h.C.water}],{on:1,off:1.4,x:110,y:660,w:470})}},
 {say:['With the same load, the rotor slips back about five times as far.'],show:'pair',size:5.5,hold:.9,
  cam:[[-1.2,1.2,12.8,0,.4,0,34],[0,.9,12.8,0,.4,0,34],[.8,.9,12.6,0,.4,0,34]],
  // true ratio here: 60 and 296 rpm behind a field of 1,800 rpm, only slowed down
  act(s,f){const th=f.t*3.6;s.pose(s.delta,{th,lag:th*60/1800,cur:.45});s.pose(s.star,{th,lag:th*296/1800,cur:.85})},
  draw(h){h.big('60 rpm','Delta: behind the field',{on:0,off:.3,x:430,y:130,size:80,col:h.C.good});
   h.big('296 rpm','Star: behind the field',{on:0,off:1.2,x:1130,y:130,size:80,col:h.C.danger});
   h.note('Both at 0.9 Nm',{on:0,off:.5,x:960,y:860,size:28,align:'center',col:h.C.dim})}},
 {say:['To pull harder, it must fall further behind.'],show:'plant',size:5,hold:1.6,
  cam:[[-3.4,2.6,6.2,-1.3,1.1,0,34],[-1,3.2,9.6,0,1,0,35],[1.2,3.6,11,0,.9,0,35]],
  act(s,f){s.plant(f.T*2.2);s.fl.intensity=8+3*Math.sin(f.T*5)},
  draw(h){h.end('No slip, no current, no pull.')}}
]};
