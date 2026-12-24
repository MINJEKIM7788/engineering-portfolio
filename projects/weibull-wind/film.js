// Film: why the average wind speed hides almost half of the energy in the wind.
window.FILM={/*world*/moods:{plant:'day',flow:'day',year:'studio'},place:{plant:'hills',flow:'hills',year:'lamps'},
title:'What the average wind hides',
build(k,u){const {PI}=u,s={};
 // the page's own mast, on a ground slab trimmed to just hold the anchors
 k.set('plant',g=>{s.pg=u.page();s.plant=s.pg.build();
  let slab=null;
  g.traverse(q=>{if(!slab&&Math.abs(q.position.y+2.2)<.001&&Math.abs(q.position.z+1.5)<.001&&Math.abs(q.position.x)<.001)slab=q});
  if(slab){slab.scale.x*=.76;slab.scale.z*=.72;slab.position.z=-.4}});
 const V=s.pg.v,O=s.pg.o,frac=x=>x-Math.floor(x);
 // model time that runs faster and slower: the wind changes, its mean rate stays 1
 s.rate=t=>1+.6*Math.sin(t*1.7);
 s.tau=t=>t+.6/1.7*(1-Math.cos(t*1.7));
 // a wind that runs through the page's own speed distribution, slow to fast and back
 const N=400,P=5,cum=[0];
 s.wind=t=>{const q=frac(t/P),tri=q<.5?2*q:2-2*q;return V.c*Math.pow(-Math.log(1-(.02+.96*tri)),1/V.k)};
 for(let i=0;i<N;i++)cum.push(cum[i]+s.wind((i+.5)*P/N)*P/N);
 s.run=t=>{const n=Math.floor(t/P),r=(t/P-n)*N,i=Math.min(N-1,Math.floor(r));return n*cum[N]+cum[i]+(cum[i+1]-cum[i])*(r-i)};
 // two winds, each through a window of one square metre
 const SC=.22,H=.65,M=46;
 k.set('flow',()=>{
  k.box(9,.12,2.6,'grey',.6,-2.36,0);
  for(const z of [-.76,.76]){k.box(.1,4.2,.08,'darkSteel',0,-.2,z);k.box(.5,.08,.3,'steel',0,-2.27,z)}
  s.lanes=[1.15,-1.15].map(y=>{
   for(const e of [-1,1]){k.box(.1,.1,1.5,'orange',0,y+e*.7,0);k.box(.1,1.5,.1,'orange',0,y,e*.7)}
   // the air that passed the window in one second
   const block=k.group(0,y,0);k.box(1,1.28,1.28,'glass',.5,0,0,block);
   for(const a of [-1,1])for(const b of [-1,1])k.box(1,.025,.025,'blue',.5,a*H,b*H,block);
   const end=k.group(0,y,0);
   for(const e of [-1,1]){k.box(.03,.03,1.3,'blue',0,e*H,0,end);k.box(.03,1.3,.03,'blue',0,0,e*H,end)}
   k.box(1.15,.06,1.15,'steel',4.2,y-.68,0);
   return {y,block,end,dots:k.dots(M,.04,'glow:#4aa8e0')}});
  k.cyl(.05,1.6,'darkSteel',4.2,-.3,-.62,'y');
  k.cyl(.05,.48,'darkSteel',4.2,-2.07,0,'y');
  k.box(.1,2.3,.08,'darkSteel',4.2,-.68,-.62);
  // one cube of power for the slow wind, eight for the fast wind
  s.cubes=[];
  const cube=(x,y,z)=>{const c=k.group(x,y,z);k.box(.42,.42,.42,'orange',0,0,0,c);s.cubes.push(c)};
  cube(4.2,.71,0);
  for(const j of [0,1])for(const z of [.24,-.24])for(const x of [-.24,.24])cube(4.2+x,-1.59+j*.48,z);
  // columns for the mean power of a steady and a changing wind
  s.cols=[.5,-1.8].map(y=>{const g=k.group(4.2,y,0);k.box(.62,1,.62,'orange',0,.5,0,g);return g})});
 s.lane=(i,v,dist)=>{const a=s.lanes[i],L=Math.max(.05,SC*v);a.block.scale.x=L;a.end.position.x=L;
  a.dots.forEach((d,j)=>{const q=frac(j/M+dist*SC/6.7),g=Math.max(.02,Math.min(1,12*q,12*(1-q)));
   d.position.set(-3.4+6.7*q,a.y+1.1*(frac(j*.618+.2)-.5),1.1*(frac(j*.7549+.4)-.5));
   d.scale.set(g*(1+v*.22),g,g)})};
 s.size=(g,q)=>{g.visible=q>.01;g.scale.setScalar(Math.max(.01,q))};
 s.col=(i,h)=>{const g=s.cols[i];g.visible=h>.005;g.scale.y=Math.max(.005,h)};
 // the year, sorted by wind speed; four bars end exactly at the mean speed
 const m=O.vm/V.c,B=12,w=m/4;
 const cubeArea=(a,b)=>{const n=300,h=(b-a)/n;let sum=0;for(let i=0;i<n;i++){const x=a+(i+.5)*h;sum+=Math.pow(x,V.k+2)*Math.exp(-Math.pow(x,V.k))*h}return sum};
 const all=cubeArea(0,8);
 s.hours=[];s.energy=[];
 for(let i=0;i<B;i++){s.hours.push(Math.exp(-Math.pow(i*w,V.k))-Math.exp(-Math.pow((i+1)*w,V.k)));s.energy.push(cubeArea(i*w,(i+1)*w)/all)}
 s.fastHours=100*Math.exp(-Math.pow(m,V.k));s.fastEnergy=100*cubeArea(m,8)/all;
 // place of a wind speed on the axis: the mean speed sits at x = -1.2
 s.ax=v=>-3.6+2.4*v/O.vm;s.ticks=[0,5,10,15,20];
 k.set('year',()=>{
  k.box(7.8,.12,1.9,'grey',0,-1.66,0);
  s.bars=s.hours.map((q,i)=>{const g=k.group(-3.3+.6*i,-1.6,0);k.box(.5,1,.8,i<4?'blue':'orange',0,.5,0,g);return g});
  k.box(7.2,.03,.03,'darkSteel',0,-1.59,.62);
  for(const v of s.ticks)k.box(.04,.03,.32,'darkSteel',s.ax(v),-1.59,.78);
  k.cyl(.035,3.2,'darkSteel',-1.2,0,.55,'y');k.sphere(.08,'brass',-1.2,1.62,.55)});
 // a 3D point in picture pixels
 s.px=(h,a)=>{const p=h.p(a);return p.x!==undefined?[p.x,p.y]:[p[0],p[1]]};
 return s},
shots:[
 {say:['The average wind speed hides almost half of the energy in the wind.','What does it miss?'],show:'plant',size:5,
  cam:[[-3.64,1.7,12.69,-2.24,-.3,0,35],[-2.74,1.7,12.91,-2.24,-.3,0,35],[-1.84,1.7,13.07,-2.24,-.3,0,35]],
  act(s,f){s.plant(s.tau(f.T))},
  draw(h){h.title('Hidden wind','Why strong winds matter more')}},
 {say:['These cups spin faster in stronger wind.','The average here is {6.9 m/s|six point nine meters per second}.'],show:'plant',size:4,
  cam:[[-1.2,3,6.4,-3.1,1.85,.2,34],[-1.9,2.9,5.5,-3,1.95,.2,34],[-2.5,2.8,5,-2.95,2,.2,34]],
  act(s,f){s.plant(s.tau(f.T))},
  draw(h,f,s){const vm=s.pg.o.vm,now=vm*s.rate(f.T);
   h.big(h.fmt(vm,1)+' m/s','average wind speed',{on:1,off:.3,x:110,y:220});
   h.bars([{label:'Wind now',value:now,max:12,text:h.fmt(now,1)+' m/s',col:h.C.water}],{x:110,y:640,w:470,on:0,off:.3})}},
 {say:['At double the speed, twice the air comes through each square meter.','And each kilogram carries four times the energy.','So the power is eight times bigger.'],show:'flow',size:5,fx:[['rise',1,.8]],hold:.3,
  cam:[[-5.6,1.9,10.6,-.7,-.15,0,34],[-4.6,1.7,11,-.7,-.15,0,34],[-3.4,1.5,11.3,-.6,-.15,0,34]],
  act(s,f){const vm=s.pg.o.vm;s.lane(0,vm,vm*f.T);s.lane(1,2*vm,2*vm*f.T);s.col(0,0);s.col(1,0);
   // two blocks for twice the air, then each one becomes four, then all eight swell once
   const swell=1+.11*Math.sin(Math.PI*f.on(2,.9,.5));
   s.cubes.forEach((c,i)=>s.size(c,i===0?f.on(0,.5,.2):i<3?f.on(0,.5,1.4+.15*i)*swell:f.on(1,.4,.8+.1*(i-3))*swell))},
  draw(h,f,s){const vm=s.pg.o.vm;
   h.big(h.fmt(vm,1)+' m/s','average speed',{on:0,off:.1,x:110,y:250,size:68,col:h.C.water});
   h.big(h.fmt(2*vm,1)+' m/s','double the speed',{on:0,off:.4,x:110,y:500,size:68,col:h.C.water});
   h.note('2 × the air',{on:0,off:1.4,x:110,y:640,size:36,align:'left',col:h.C.ink});
   h.note('4 × the energy per kg',{on:1,off:.6,x:110,y:695,size:36,align:'left',col:h.C.ink});
   h.note('= 8 × the power',{on:2,off:.2,x:110,y:750,size:36,align:'left',col:h.C.power});
   h.tag(h.fmt(vm,1)+' m/s',[0,1.9,0],{on:0,off:.1,dx:110,dy:-70,col:h.C.water});
   h.tag(h.fmt(2*vm,1)+' m/s',[0,-.42,0],{on:0,off:.4,dx:130,dy:-50,col:h.C.water});
   const p=s.px(h,[4.2,.95,0]);
   h.note('1 × power',{on:0,off:.4,x:p[0],y:p[1]-40,size:32,align:'center',col:h.C.power});
   h.tag(f.t<f.at[2]+.2?'Power':'8 × power',[4.62,f.t<f.at[1]+1.2?-1.4:-.92,.24],{on:0,off:1.9,dx:50,dy:-60,col:h.C.power})}},
 {say:['These two winds have the same average.','The steady one carries {199 watts|one hundred ninety nine watts}.','The changing one, like a real year, carries {363|three hundred sixty three}.'],show:'flow',size:5,fx:[['click',1,.8]],
  cam:[[-3.4,1.5,11.3,-.6,-.15,0,34],[-4.2,1.9,11,-.7,-.15,0,34],[-5,2.1,10.7,-.7,-.15,0,34]],
  act(s,f){const o=s.pg.o;s.lane(0,o.vm,o.vm*f.T);s.lane(1,s.wind(f.T),s.run(f.T));s.cubes.forEach(c=>s.size(c,0));
   s.col(0,.003*o.Pv*f.on(1,1,.5));s.col(1,.003*o.Pd*f.on(2,1.2,1.4))},
  draw(h,f,s){const o=s.pg.o;
   h.note('Same average: '+h.fmt(o.vm,1)+' m/s',{on:0,off:.5,x:110,y:130,size:36,align:'left',col:h.C.ink});
   h.big(h.fmt(o.Pv)+' W/m²','steady wind',{on:1,off:.6,x:110,y:310,size:76,col:h.C.water});
   h.big(h.fmt(o.Pd)+' W/m²','changing wind, yearly mean',{on:2,off:1.5,x:110,y:640,size:76,col:h.C.power});
   h.tag('Always '+h.fmt(o.vm,1)+' m/s',[0,1.9,0],{on:0,off:.3,dx:110,dy:-70,col:h.C.water});
   h.tag('Now '+h.fmt(s.wind(f.T),1)+' m/s',[0,-.42,0],{on:0,off:.6,dx:130,dy:-50,col:h.C.water})}},
 {say:['Sort the year by wind speed.','The fast hours are less than half.','But they bring {90%|ninety percent} of the energy.'],show:'year',size:5,fx:[['rise',2,0]],hold:.4,
  cam:[[-3.6,2.2,11.2,-1.4,-.4,0,34],[-1.6,1.9,11.4,-1.4,-.4,0,34],[.4,1.7,11.3,-1.4,-.4,0,34]],
  act(s,f){const q=f.on(2,1.6,.2);s.q=q;s.bars.forEach((b,i)=>{const up=f.on(0,.7,.1+.08*i);b.scale.y=Math.max(.01,13.5*up*f.mix(s.hours[i],s.energy[i],q))})},
  draw(h,f,s){const e=s.q>.02,c=h.ctx;
   if(e)h.big(h.fmt(f.mix(s.fastHours,s.fastEnergy,s.q))+'%',s.q>.5?'of the energy':'hours to energy',{x:110,y:220,col:h.C.power});
   else h.big(h.fmt(s.fastHours)+'%','of the hours',{on:1,off:.3,x:110,y:220,col:h.C.power});
   h.note(e?'Bar height: share of energy':'Bar height: share of hours',{on:0,off:.6,x:110,y:400,size:30,align:'left',col:h.C.dim});
   // the wind speed axis
   for(const v of s.ticks){const p=s.px(h,[s.ax(v),-1.72,.95]);h.note(String(v),{on:0,off:.2,x:p[0],y:p[1]+34,size:30,align:'center',col:h.C.ink})}
   const mid=s.px(h,[s.ax(10),-1.72,.95]);
   h.note('Wind speed (m/s)',{on:0,off:.2,x:mid[0],y:mid[1]+80,size:30,align:'center',col:h.C.ink});
   h.tag('Average, '+h.fmt(s.pg.o.vm,1)+' m/s',[-1.2,1.62,.55],{on:0,off:.8,dx:40,dy:-80});
   // one bracket over all the bars above the average
   const a=f.on(1,.5,.1);
   if(a>.01){const L=s.px(h,[-1.05,1.25,.4]),R=s.px(h,[3.55,1.25,.4]),mx=(L[0]+R[0])/2,my=(L[1]+R[1])/2;
    c.save();c.globalAlpha=a;c.strokeStyle=h.C.power;c.lineWidth=5;c.lineJoin='round';c.lineCap='round';
    c.beginPath();c.moveTo(L[0],L[1]+24);c.lineTo(L[0],L[1]);c.lineTo(R[0],R[1]);c.lineTo(R[0],R[1]+24);
    c.moveTo(mx,my);c.lineTo(mx,my-14);c.stroke();c.restore();
    h.note('Faster than average',{on:1,off:.1,x:mx,y:my-34,size:34,align:'center',col:h.C.power})}}},
 {say:['So cube every speed first, and then take the average.'],show:'flow',size:5,hold:.9,
  cam:[[-5,2.1,10.7,-.7,-.15,0,34],[-4,1.8,11.1,-.7,-.15,0,34]],
  // both columns are yearly means, so they stand still while the wind changes
  act(s,f){const o=s.pg.o;s.lane(0,o.vm,o.vm*f.T);s.lane(1,s.wind(f.T),s.run(f.T));s.cubes.forEach(c=>s.size(c,0));
   s.col(0,.003*o.Pv);s.col(1,.003*o.Pd)},
  draw(h,f,s){const o=s.pg.o,v=s.wind(f.T);
   h.big(h.fmt(o.Pv)+' W/m²','average first: too low',{x:110,y:270,size:68,col:h.C.dim});
   // the changing power stands in the left panel, far from the label of the mean
   h.note('1. Cube each speed',{on:0,off:.2,x:110,y:460,size:38,align:'left',col:h.C.ink});
   h.note('Now: '+h.fmt(.5*s.pg.v.rho*v*v*v)+' W/m²',{on:0,off:.8,x:152,y:510,size:32,align:'left',col:h.C.water});
   h.note('2. Then average',{on:0,off:1.6,x:110,y:584,size:38,align:'left',col:h.C.ink});
   h.big(h.fmt(o.Pd)+' W/m²','the true mean power',{on:0,off:2,x:110,y:700,size:76,col:h.C.power});
   h.tag('Mean '+h.fmt(o.Pd)+' W/m²',[4.2,-1.8+.003*o.Pd,0],{on:0,off:0,dx:65,dy:-75,col:h.C.power});
   // short text, so it ends well before the orange column at every wind speed
   h.tag('Now '+h.fmt(v,1)+' m/s',[0,-.42,0],{on:0,off:.4,dx:100,dy:-50,col:h.C.water})}},
 {say:['Strong winds count the most.'],show:'plant',size:5,hold:1.6,
  cam:[[1.4,2.4,12,0,1.2,0,34],[2,2.8,14.8,0,2.6,0,34],[2.4,3,16.5,0,3.1,0,34]],
  act(s,f){s.plant(s.tau(f.T))},
  draw(h,f){const c=h.ctx;
   // a dark layer between the mast and the closing text
   c.save();c.globalAlpha=.86*f.smooth((f.t-.15)/.7);c.fillStyle='#0b1218';c.fillRect(0,0,h.W,h.H);c.restore();
   h.end('Power follows the cube of the speed, so strong winds count most.')}}
]};
