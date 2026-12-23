// Film: why the loss of one line limits how much power a grid can carry.
window.FILM={title:'The voltage cliff',
build(k,u){const {PI}=u,s={};
 // stage 1: the page's model in three states: all lines, one city line lost, one middle line lost
 k.set('plant',g=>{s.M=[];
  const add=pg=>{const old=new Set(g.children),run=pg.build(),list=[];for(const c of g.children)if(!old.has(c))list.push([c,c.visible]);s.M.push({run,list});return run};
  s.pg=u.page();s.plant=add(s.pg);add(u.page({out:0}));add(u.page({out:1,extra:0}));
  s.bolt=k.bolt();s.fl=k.light(2.6,2.4,1.8,'#ffb060')});
 s.go=(n,t)=>{s.M.forEach((m,i)=>{for(const c of m.list)c[0].visible=i===n&&c[1]});s.M[n].run(t)};
 // short electric arc at a point, e seconds after the line is lost
 s.arc=(x,y,z,e,T)=>{const on=e>0&&e<.5;s.bolt.show(on);if(on){s.bolt.make([x-.35,y+.1,z],[x+.35,y-.02,z],T,.22,.024);s.fl.position.set(x,y+.8,z+.8);s.fl.intensity=22*(1-e/.5)}};
 // the voltage curve after one city line is lost, solved by the page
 const nose=s.pg.o.nose,pts=[];
 for(let i=0;i<=60;i++){const q=1-i/60,p=u.page({extra:nose*(1-q*q)}),x=p.v.extra,y=p.o.Vb;if(Number.isFinite(y)&&(!pts.length||x>pts[pts.length-1][0]))pts.push([x,y])}
 s.nose=pts[pts.length-1][0];
 s.V=x=>{if(x<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(x<=pts[i][0]){const a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return pts[pts.length-1][1]};
 const v0=pts[0][1],vn=pts[pts.length-1][1];
 s.P=x=>[-3+6*x/s.nose,-.5+1.8*(s.V(x)-vn)/(v0-vn)];
 k.set('close',()=>{
  // two lines side by side between two copper bars; the lower one has a switch at each end
  const W=s.W=k.group(0,0,0);s.blades=[];
  for(const e of [-1,1]){const x=3.2*e;
   k.cyl(.13,2.2,'copper',x,0,0,'y',W);k.box(1.9,.2,1.2,'concrete',2.75*e,-2.2,0,W);
   k.cyl(.1,1,'white',x,-1.6,0,'y',W);for(let i=0;i<4;i++)k.cyl(.2,.07,'white',x,-1.95+i*.22,0,'y',W);
   for(const y of [-.9,.9])k.sphere(.2,'steel',x,y,0,W);
   // fixed contact on the copper bar
   k.cyl(.09,.35,'copper',3.05*e,-.9,0,'x',W);k.box(.14,.32,.32,'steel',2.92*e,-.9,0,W);
   // insulator that holds the end of the lower line
   k.cyl(.08,1.1,'white',2*e,-1.55,0,'y',W);for(let i=0;i<4;i++)k.cyl(.17,.07,'white',2*e,-1.95+i*.22,0,'y',W);
   k.sphere(.17,'steel',2*e,-.9,0,W);
   // moving blade, hinged at the end of the line
   const b=k.group(2*e,-.9,0,W);k.box(.92,.14,.18,'brass',.46*e,0,0,b);s.blades.push([b,e])}
  k.cyl(.09,6.4,'copper',0,.9,0,'x',W);
  s.live=k.cyl(.09,4,'copper',0,-.9,0,'x',W);s.dead=k.cyl(.095,4,'glow:#d92b20',0,-.9,0,'x',W);
  s.top=k.dots(8,.16,'glow:#ff9a2e',W);s.low=k.dots(4,.16,'glow:#ff9a2e',W);
  s.r1=[];s.r2=[];s.r3=[];
  for(const x of [-2.1,-.7,.7,2.1]){s.r1.push(k.ring(.38,.025,'glow:#4aa8ff',x,.9,0,'x',W));s.r2.push(k.ring(.74,.03,'glow:#4aa8ff',x,.9,0,'x',W))}
  for(const x of [-1.5,-.5,.5,1.5])s.r3.push(k.ring(.38,.025,'glow:#4aa8ff',x,-.9,0,'x',W));
  // the cliff: its height is the city voltage, its length is the extra power
  const C=s.C=k.group(0,0,0),edge=pts.map(p=>s.P(p[0]));
  k.plate([...edge,[3,-2.4],[-3,-2.4]],1.6,'blue',0,0,0,C);
  k.tube(edge.map(p=>[p[0],p[1]+.01,.82]),.05,'glow:#ff9a2e',C);
  const a=s.P(s.pg.o.safe);s.flag=[a[0],a[1]+.8,-.45];
  k.cyl(.035,.8,'steel',a[0],a[1]+.4,-.45,'y',C);k.box(.5,.28,.04,'glow:#3fbf74',a[0]+.26,a[1]+.65,-.45,C);
  s.ball=k.sphere(.24,'yellow',0,0,.4,C);s.red=k.light(4.2,-.4,2.4,'#ff5a3a')});
 s.close=n=>{s.W.visible=n==='wires';s.C.visible=n==='cliff'};
 return s},
shots:[
 {say:['A power line can fail while its wires are still cool.','How much more can these lines carry?'],show:'plant',size:6,
  cam:[[-7,3.4,11.5,-1.8,.8,0,36],[-3,4.4,13.2,-1.6,.7,0,36],[0,4.8,14,-.6,.7,0,36]],
  act(s,f){s.go(1,f.T*1.5);s.bolt.show(false)},
  draw(h){h.title('The voltage cliff','How much more power can this grid carry?')}},
 {say:['With every line working, the city gets {529 kV|five hundred twenty nine thousand volts}.','Then one city line is lost.'],show:'plant',size:6,hold:.6,fx:[['spark',1,.9]],
  cam:[[0,4.8,14,-.6,.9,0,36],[3.4,4.4,13.1,-.1,.85,0,34],[6,4,11.6,.3,.75,0,34]],
  act(s,f){const e=f.t-f.at[1]-.9;s.go(e>0?0:1,f.T*1.5);s.arc(2.2,1.43,1.05,e,f.T)},
  draw(h,f,s){if(f.t<f.at[1]+.9)h.big(h.fmt(s.pg.o.Va)+' kV','city voltage, all lines working',{on:0,off:1.5,x:110,y:220,col:h.C.water});
   h.tag('Lost line',[2.2,1.42,1.05],{on:1,off:1,dx:-60,dy:-250,col:h.C.danger})}},
 {say:['The other line must now carry everything.','With more current, the magnetic field gets stronger, and that uses up voltage.'],show:'close',size:4.5,hold:.6,
  cam:[[-6,2,9.6,-2,0,0,34],[-5.5,1.9,9.6,-2,0,0,34],[-5,1.7,9.6,-2,0,0,34]],
  act(s,f){s.close('wires');const e=f.t-f.at[0]-.9,lost=e>0,n=lost?8:4,g=f.smooth(f.clamp(e/.8)),beat=1+.05*Math.sin(f.T*5);
   // both switches swing open, so the lost line has a clear gap at each end
   const open=1.05*f.smooth(f.clamp(e/.5));s.blades.forEach(b=>{b[0].rotation.z=b[1]*open});
   s.live.visible=!lost;s.dead.visible=lost;
   s.top.forEach((d,i)=>{d.visible=i<n;d.position.set(-3.1+6.2*((i/n+f.T*.15)%1),.9,0)});
   s.low.forEach((d,i)=>{d.visible=!lost;d.position.set(-3.1+6.2*((i/4+f.T*.15)%1),-.9,0)});
   s.r1.forEach(r=>r.scale.set(beat,beat,beat));s.r3.forEach(r=>{r.visible=!lost;r.scale.set(beat,beat,beat)});
   s.r2.forEach(r=>{r.visible=lost;const q=(.5+.5*g)*beat;r.scale.set(q,q,q)})},
  draw(h,f,s){const g=f.smooth(f.clamp((f.t-f.at[0]-.9)/.8)),all=1510+s.pg.v.extra,p=f.mix(all/2,all,g);
   h.bars([{label:'Top line',value:p,max:1700,text:h.fmt(p)+' MW',col:h.C.power}],{x:110,y:150,w:480,on:0});
   // voltage card: it appears already filled at 529 kV, then shrinks to 503 kV on a scale from 490 to 530 kV
   const Va=s.pg.o.Va,v=f.mix(Va,s.pg.o.Vb,f.on(1,1.4,2.4)),c=h.ctx,x=110,y=330,w=480,bx=x+24,bw=w-48,X=q=>bx+bw*(q-490)/40;
   c.save();c.globalAlpha=f.on(1,.3,.1);c.textBaseline='alphabetic';
   c.fillStyle='rgba(8,14,22,.78)';c.fillRect(x,y,w,172);
   c.font='600 28px system-ui, sans-serif';c.fillStyle='#f2f5f8';c.textAlign='left';c.fillText('City voltage',bx,y+46);
   c.textAlign='right';c.fillText(h.fmt(v)+' kV',bx+bw,y+46);
   c.fillStyle='rgba(255,255,255,.16)';c.fillRect(bx,y+66,bw,30);
   c.fillStyle=h.C.water;c.fillRect(bx,y+66,X(v)-bx,30);
   c.fillStyle='#ffffff';c.fillRect(X(Va)-1.5,y+60,3,42);
   c.font='500 21px system-ui, sans-serif';c.fillStyle='#b4c0cc';
   c.textAlign='left';c.fillText('490 kV',bx,y+130);c.textAlign='right';c.fillText('530 kV',bx+bw,y+130);
   c.textAlign='center';c.fillText('Scale starts at 490 kV',bx+bw/2,y+156);c.restore();
   h.tag('Lost line',[.9,-.98,0],{on:0,off:1.1,dx:40,dy:130,col:h.C.danger});
   h.tag('Magnetic field',[.7,1.62,0],{on:1,off:.8,dx:130,dy:-130,col:h.C.water})}},
 {say:['The city falls to {503 kV|five hundred three thousand volts}, almost {5%|five percent} lower.','{5%|Five percent} is the limit, so only {55 MW|fifty five megawatts} extra is safe.'],show:'plant',size:6,hold:.3,
  cam:[[4.2,4,12.9,.8,2.15,0,34],[3.4,4.05,12.9,.8,2.15,0,34],[2.6,4.1,12.9,.8,2.15,0,34]],
  act(s,f){s.go(0,f.T*1.5);s.bolt.show(false)},
  draw(h,f,s){
   // dark backing behind the readouts; the camera also keeps the model below them
   const c=h.ctx,b=c.createLinearGradient(60,0,700,0);b.addColorStop(0,'rgba(8,14,22,.72)');b.addColorStop(.75,'rgba(8,14,22,.66)');b.addColorStop(1,'rgba(8,14,22,0)');
   c.save();c.globalAlpha=f.on(0,.4,.4);c.fillStyle=b;c.fillRect(60,80,640,400);c.restore();
   h.big(h.fmt(s.pg.o.Vb)+' kV','city voltage, one line lost',{on:0,off:.6,x:110,y:220,col:h.C.power});
   if(f.t<f.at[1]+1.6)h.big(h.fmt(s.pg.o.drop,2)+'%','voltage drop, limit 5%',{on:0,off:2.6,x:110,y:400,size:80,col:h.C.danger});
   else h.big('+'+h.fmt(s.pg.o.safe)+' MW','safe extra power, this outage',{on:1,off:1.6,x:110,y:400,size:80,col:h.C.good});
   h.tag('City',[5.05,2.5,-1],{on:0,off:.2,dx:-90,dy:-130})}},
 {say:['Why so careful?','Keep adding power, and the voltage slides slowly, then fast.','Past {555 MW|five hundred fifty five megawatts} extra, it falls off a cliff.'],show:'close',size:4.5,hold:1,fx:[['boom',2,3.4]],
  cam:[[-2.6,2.3,11.2,-1.4,-.35,0,34],[0,2.2,11.2,-1.3,-.45,0,34],[3,2.1,11,-.9,-.6,0,34]],
  act(s,f){s.close('cliff');const a=f.at[1]+.1,b=f.at[2]+2.4,x=f.mix(s.pg.v.extra,s.nose,f.clamp((f.t-a)/(b-a)));s.x=x;
   const p=s.P(x),l=s.P(Math.max(0,x-4)),r=s.P(Math.min(s.nose,x+4)),tx=r[0]-l[0],ty=r[1]-l[1],m=Math.hypot(tx,ty)||1,e=Math.max(0,f.t-b);
   // slow motion: the ball goes over the edge, drops beside the cliff face and stays in view
   s.fall=e;const go=Math.min(e,1.2),X=p[0]-ty/m*.28+.42*go,Y=Math.max(-2.16,p[1]+tx/m*.28-.28*e*e);
   s.ball.position.set(X,Y,.4+.4*f.smooth(f.clamp(e/.8)));s.ball.rotation.z=-(p[0]+3+.42*go)/.24;s.ball.visible=true;
   s.red.intensity=e>1?9*Math.exp(-(e-1)*.8):0},
  draw(h,f,s){const gone=s.fall>1;
   h.big('+'+h.fmt(s.x)+' MW','extra power to the city',{x:110,y:220});
   h.big(gone?'Collapse':h.fmt(s.V(s.x))+' kV',gone?'no stable voltage left':'city voltage, one line lost',{x:110,y:430,size:80,col:gone?h.C.danger:h.C.power});
   h.tag('Safe limit',s.flag,{on:0,off:.2,dx:150,dy:-40,col:h.C.good});
   const c=s.P(s.nose*.55);h.tag('Height = city voltage',[c[0],c[1],.82],{on:0,off:.6,dx:60,dy:-170,col:h.C.power});
   h.tag('The edge',[3,-.5,.8],{on:2,off:.8,dx:20,dy:-240,col:h.C.danger})}},
 {say:['Lose a middle line instead, and the city goes dark, even with no extra power.'],show:'plant',size:6,hold:.5,fx:[['boom',0,1.5]],
  cam:[[2,4.2,13.8,-.2,.9,0,34],[4.2,4.1,12.9,.05,.85,0,34],[6,4,11.7,.3,.75,0,34]],
  act(s,f){const e=f.t-f.at[0]-1.5;s.go(e>0?2:1,f.T*1.5);s.arc(.5,1.42,1.4,e,f.T)},
  draw(h,f,s){h.tag('Middle line lost',[.5,1.41,1.4],{on:0,off:1.6,dx:190,dy:-210,col:h.C.danger});
   h.big(h.fmt(s.pg.o.worst)+' MW','safe extra power, this outage',{on:0,off:3,x:110,y:220,col:h.C.danger})}},
 {say:['The weakest line sets the limit.'],show:'plant',size:6,hold:1.6,
  cam:[[5,4.1,12.6,.2,.8,0,34],[-2.5,4.6,14.4,0,.6,0,35]],
  act(s,f){s.go(1,f.T*1.5);s.bolt.show(false)},
  draw(h){h.end('One outage leaves 55 MW to spare. The other leaves none.')}}
]};
