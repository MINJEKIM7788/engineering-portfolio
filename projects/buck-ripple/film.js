// Film: why the current in a buck converter never stops. Drawn by studio/film.js.
window.FILM={/*world*/mood:'lab',place:'lamps',
title:'Why the current never stops',
build(k,u){const {PI,smooth,clamp}=u,s={RAD:PI/180};
 k.set('board',()=>{s.pg=u.page();s.plant=s.pg.build()});
 // the same converter as a circuit, with the core of the coil cut open
 k.set('loop',()=>{
  const cx=1.15,cy=1.9,R=.95,a=.36,top=.4,bot=-2;
  const wx=(x0,x1,y)=>k.cyl(.05,x1-x0,'copper',(x0+x1)/2,y,0,'x');
  const wy=(x,y0,y1)=>k.cyl(.05,y1-y0,'copper',x,(y0+y1)/2,0,'y');
  wx(-3.3,-2.1,top);wx(-1.1,.55,top);wx(1.75,3.6,top);wx(-3.3,3.6,bot);
  wy(-3.3,bot,top);wy(-.5,-.3,top);wy(-.5,bot,-1.3);wy(2.75,bot,top);wy(3.6,bot,top);
  for(const c of [[-3.3,top],[-3.3,bot],[-.5,top],[-.5,bot],[2.75,top],[2.75,bot],[3.6,top],[3.6,bot]])k.sphere(.075,'copper',c[0],c[1],0);
  // input supply, plus side up
  k.cyl(.42,1.2,'blue',-3.3,-.8,0,'y');k.cyl(.43,.18,'red',-3.3,-.29,0,'y');k.cyl(.16,.14,'brass',-3.3,-.13,0,'y');k.cyl(.43,.08,'darkSteel',-3.3,-1.42,0,'y');
  k.box(.2,.05,.03,'white',-3.3,-.6,.42);k.box(.05,.2,.03,'white',-3.3,-.6,.42);
  // output capacitor and load
  k.cyl(.26,.8,'black',2.75,-.8,0,'y');k.cyl(.23,.04,'steel',2.75,-.39,0,'y');
  k.sphere(.36,'glow:#ffe2a0',3.6,-.62,0);k.cyl(.21,.34,'steel',3.6,-1.08,0,'y');k.cyl(.15,.12,'brass',3.6,-1.3,0,'y');
  // the two switches
  for(const c of [[-2.1,top],[-1.1,top],[-.5,-.3],[-.5,-1.3]])k.cyl(.12,.26,'brass',c[0],c[1],0,'z');
  s.s1=k.group(-2.1,top,0);k.box(1,.1,.14,'steel',.5,0,0,s.s1);
  s.s2=k.group(-.5,-1.3,0);k.box(.1,1,.14,'steel',0,.5,0,s.s2);
  // core, front half removed so the field can be seen
  k.pipe(R+.19,R-.19,.22,'darkSteel',cx,cy,-.11,'z');
  k.pipe(R+.22,R+.19,.24,'yellow',cx,cy,-.11,'z');k.pipe(R-.19,R-.22,.24,'yellow',cx,cy,-.11,'z');
  // two windings: 12 turns, and 7 turns for about one third of the inductance
  const measure=p=>{const len=[0];for(let i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]));return {p,len,total:len[len.length-1]}};
  const winding=n=>{const g=k.group(0,0,0),h=[],m=14;
   for(let i=0;i<=n*m;i++){const q=i/(n*m),b=(-115-310*q)*s.RAD,w=PI/2+2*PI*n*q,r=R+a*Math.sin(w);h.push([cx+r*Math.cos(b),cy+r*Math.sin(b),a*Math.cos(w)])}
   for(let j=0;j<n;j++)k.tube(h.slice(j*m,j*m+m+1),.05,'copper',g);
   k.tube([[.55,top,0],h[0]],.05,'copper',g);k.tube([h[h.length-1],[1.75,top,0]],.05,'copper',g);
   const shared=[[-.5,top,0],[.55,top,0],...h,[1.75,top,0],[3.6,top,0],[3.6,bot,0],[-.5,bot,0]];
   return {g,on:measure([...shared,[-3.3,bot,0],[-3.3,top,0],[-.5,top,0]]),off:measure([...shared,[-.5,top,0]])}};
  s.strong=winding(12);s.weak=winding(7);
  s.hot=k.dots(90,.078,'glow:#ff9a2e');s.cool=k.dots(80,.078,'glow:#3aa0ff');
  // magnetic field: closed circles in the core, direction from the right hand rule
  s.field=[-.12,0,.12].map(d=>({r:R+d,line:k.line('glow:#4dffa0')}));
  s.heads=[];for(let i=0;i<8;i++){const g=k.group(cx,cy,.05);g.rotation.z=(i+.5)*PI/4;s.heads.push(k.cone(.085,.004,.2,'glow:#4dffa0',R,0,0,'y',g))}
  s.fl=k.light(cx,cy,1.8,'#4dffa0');s.cx=cx;s.cy=cy});
 s.flow=(dots,path,T,show,size)=>{dots.forEach((d,i)=>{d.visible=show;if(!show)return;
  const {p,len,total}=path,x=(T*1.2+i*total/dots.length)%total;let j=1;
  for(let q=1;q<len.length;q++){j=q;if(len[q]>=x)break}
  const e=(x-len[j-1])/Math.max(1e-6,len[j]-len[j-1]),A=p[j-1],B=p[j];
  d.position.set(A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e,A[2]+(B[2]-A[2])*e);d.scale.set(size,size,size)})};
 // c: 1 = top switch closed, 0 = bottom switch closed. One always opens before the other closes.
 s.run=(T,c,amps,weak)=>{
  s.s1.rotation.z=35*s.RAD*(1-smooth(clamp(2*c-1)));s.s2.rotation.z=35*s.RAD*smooth(clamp(2*c));
  s.strong.g.visible=!weak;s.weak.g.visible=!!weak;
  const w=weak?s.weak:s.strong,on=c>.99,size=clamp(1+.12*(amps-8),.7,1.35);
  s.flow(s.hot,w.on,T,on,size);s.flow(s.cool,w.off,T,!on,size);
  const b=Math.max(.008,.03+.013*(amps-8));
  s.field.forEach(q=>{const p=[];for(let i=0;i<=48;i++){const t=i*PI/24;p.push([s.cx+q.r*Math.cos(t),s.cy+q.r*Math.sin(t),.04])}q.line.make(p,b)});
  const z=clamp(1+.4*(amps-8),.35,1.7);s.heads.forEach(q=>q.scale.set(z,z,z));
  s.fl.intensity=Math.max(0,2+1.6*(amps-8));s.amps=amps};
 // coil current at x microseconds, with the ripple multiplied by m
 s.per=1000/s.pg.v.fs;
 s.isOn=x=>(x/s.per)%1<s.pg.v.D/100;
 s.cur=(x,m)=>{const D=s.pg.v.D/100,p=(x/s.per)%1,r=s.pg.o.dI*m,lo=s.pg.v.Io-r/2;return p<D?lo+r*p/D:lo+r*(1-p)/(1-D)};
 return s},
shots:[
 {say:['This board cuts off its own power {300,000 times|three hundred thousand times} every second.','So why does the current never stop?'],show:'board',size:5,
  cam:[[-5,4.6,10.8,-2.1,.4,0,35],[-1.6,4.2,10,-1.6,.4,0,35],[1.6,3.6,8,-.5,.35,0,34]],
  act(s,f){s.plant(f.T)},
  draw(h,f){h.title('The current that never stops','How a coil carries power through the gaps')}},
 {say:['When the top switch closes, {36 V|thirty six volts} drives current along the orange path.','Through this coil, the current climbs.'],show:'loop',size:4.5,fx:[['click',0,.7]],
  cam:[[-2,1.6,12,-.6,.3,0,34],[-.8,1.3,11.8,-.6,.3,0,34],[.2,1.2,11.4,-.5,.35,0,34]],
  act(s,f){const t0=f.at[0]+.7,o=s.pg.o,c=f.clamp((f.t-t0+.15)/.3),e=f.clamp((f.t-t0-.15)/(f.d-t0-.15));
   s.run(f.T,c,f.t<t0+.15?o.Imin+.12*(1-f.clamp(f.t/(t0+.15))):o.Imin+.45*o.dI*e,false)},
  draw(h,f,s){h.tag('Input '+h.fmt(s.pg.v.Vin)+' V',[-3.7,-.9,0],{on:0,off:1.2,dx:-190,dy:70,col:h.C.power});h.tag('Top switch',[-1.6,.48,0],{on:0,off:.3,dx:-70,dy:-150,col:h.C.power});h.tag('Load',[3.95,-.6,0],{on:0,off:2.4,dx:100,dy:-110});
   h.big(h.fmt(s.amps,2)+' A','current in the coil',{on:1,x:110,y:220,col:h.C.power})}},
 {say:['Inside the coil, the rising current builds a magnetic field.','That field is stored energy.'],show:'loop',size:3,fx:[['rise',0,.6]],
  cam:[[-.6,2.5,7.4,.2,1.7,0,34],[.2,2.4,6.6,.3,1.75,0,34],[1.4,2.3,6.3,.35,1.75,0,34]],
  act(s,f){const o=s.pg.o;s.run(f.T,1,o.Imin+o.dI*(.45+.55*f.clamp(f.q)),false)},
  draw(h,f,s){h.big(h.fmt(s.amps,2)+' A','current in the coil',{x:110,y:220,col:h.C.power});
   h.tag('Current in the wire',[-.08,1.45,0],{on:0,off:.3,dx:-300,dy:130,col:h.C.power});
   h.tag(f.t<f.at[1]?'Magnetic field':'Stored energy',[.48,2.57,.05],{on:0,off:1.8,dx:-240,dy:-60,col:h.C.good})}},
 {say:['Now the switch opens, and the input is cut off.','The field shrinks, and its energy keeps pushing current around the blue path.'],show:'loop',size:4.5,fx:[['click',0,.7]],
  cam:[[-1.6,1.4,11.4,-.6,.3,0,34],[-.4,1.3,11.8,-.5,.3,0,34],[.8,1.2,11.8,-.4,.3,0,34]],
  act(s,f){const t0=f.at[0]+.7,o=s.pg.o,c=1-f.clamp((f.t-t0)/.3);s.run(f.T,c,o.Ipk-o.dI*f.clamp((f.t-t0)/(f.d-t0)),false)},
  draw(h,f,s){h.big(h.fmt(s.amps,2)+' A','current in the coil',{x:110,y:220,col:f.t>f.at[0]+.8?h.C.water:h.C.power});
   h.tag('Input cut off',[-1.7,.72,0],{on:0,off:1,dx:-70,dy:-130,col:h.C.danger});
   h.tag('Field shrinks',[2,2.4,.05],{on:1,off:.2,dx:170,dy:-70,col:h.C.good});
   h.tag('Bottom switch',[-.55,-.8,0],{on:1,off:1.6,dx:-170,dy:50,col:h.C.water})}},
 {say:['So the current never stops.','It only ripples, by {1.82 A|one point eight two amps}.'],show:'loop',size:4.5,hold:.5,
  cam:[[1,1.2,12.8,2.2,.3,0,34],[2.4,1.3,13,2.2,.3,0,34]],
  act(s,f){s.x=Math.min(2*s.per-.01,2*s.per*f.clamp((f.t-.2)/Math.max(1,f.d-.8)));s.run(f.T,s.isOn(s.x)?1:0,s.cur(s.x,1),false)},
  draw(h,f,s){h.chart({x:1290,y:90,w:570,h:430,fn:x=>s.cur(Math.min(x,2*s.per-.001),1),x0:0,x1:2*s.per,y0:0,y1:12,yl:'Coil current (A)',xl:'time (µs)',xt:[0,3.33,6.67],yt:[0,4,8,12],upto:s.x,col:h.C.good});
   h.big(h.fmt(s.pg.o.dI,2)+' A','ripple, valley to peak',{on:1,x:110,y:220,col:h.C.good})}},
 {say:['Swap in a coil three times weaker, and the ripple grows three times bigger.','The switches and the coil must then carry higher peaks.'],show:'loop',size:4.5,fx:[['click',0,.8]],hold:.4,
  cam:[[2.4,1.3,13,2.2,.3,0,34],[1.2,1.5,13,2.2,.3,0,34]],
  act(s,f){const t0=f.at[0]+.8;s.w=f.t>t0;s.x=s.w?Math.min(2*s.per-.01,2*s.per*f.clamp((f.t-t0)/Math.max(1,f.d-t0-.5))):0;s.run(f.T,s.isOn(s.x)?1:0,s.cur(s.x,s.w?3:1),s.w)},
  draw(h,f,s){const r=s.pg.o.dI,g=f.on(0,1.4,1.6);
   h.bars([{label:'Ripple, 15 µH coil',value:r,max:6,text:h.fmt(r,2)+' A',col:h.C.good},{label:'Ripple, 5 µH coil',value:3*r*g,max:6,text:h.fmt(3*r*g,2)+' A',col:h.C.danger}],{x:110,y:130,w:430});
   if(s.w){h.chart({x:1290,y:90,w:570,h:430,fn:x=>s.cur(Math.min(x,2*s.per-.001),3),x0:0,x1:2*s.per,y0:0,y1:12,yl:'Coil current (A)',xl:'time (µs)',xt:[0,3.33,6.67],yt:[0,4,8,12],upto:s.x,col:h.C.danger});
    h.tag('Weaker coil',[2.35,2.4,0],{on:0,off:.9,dx:50,dy:-130,col:h.C.danger})}
   h.big(h.fmt(s.pg.v.Io+1.5*r,2)+' A','peak, up from '+h.fmt(s.pg.o.Ipk,2)+' A',{on:1,off:.4,x:1330,y:720,size:90,col:h.C.danger})}},
 {say:['The switches chop the power, and the coil keeps it flowing.'],show:'board',size:5,hold:1.6,
  cam:[[2.6,3,6.8,.7,.3,0,34],[.4,3.8,8.8,.3,.3,0,34],[-2.4,4.4,10.8,0,.3,0,35]],
  act(s,f){s.plant(f.T)},
  draw(h){h.end('A stronger coil means a smaller ripple.')}}
]};
