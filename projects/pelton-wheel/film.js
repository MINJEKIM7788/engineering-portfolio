// Film: how a Pelton wheel works. Drawn by studio/film.js.
window.FILM={/*world*/moods:{plant:'hall',mountain:'day',nozzle:'deep',bucket:'deep',lanes:'deep'},place:{plant:'hall'},
title:'How a Pelton wheel works',
build(k,u){const {PI,mix,smooth,clamp}=u,s={};
 // stage 1: the page's own machine
 k.set('plant',()=>{s.pg=u.page({ratio:2});s.plant=s.pg.build()});
 // stage 2: the mountain
 k.set('mountain',()=>{
  const lake=[-6.6,-1.2],top=4.7;
  const line=x=>mix(top+.15,.12,smooth((x+4.6)/9.4));
  s.ground=(x,z)=>{const n=Math.sin(x*1.7+z*2.3)*.16+Math.sin(x*3.9-z*3.1)*.1+Math.sin(z*5.3+x*.7)*.07+Math.sin(x*7.7+z*6.1)*.04;
   const base=mix(top+.45,0,smooth((x+4.6)/9.4)),ridge=1.7*Math.exp(-((z+4.6)**2)/3.2)*smooth((5-x)/8)*(1+.35*Math.sin(x*1.9)),calm=smooth(Math.abs(z-1.1)/1.1);
   let y=base+ridge+n*mix(.15,1.5,calm)*smooth((6.5-x)/4);const d=Math.hypot((x-lake[0])/2.5,(z-lake[1])/2.1);if(d<1.25)y=mix(top-1,y,smooth((d-.8)/.45));return x>5.2?Math.min(y,.02):y};
  k.land(24,13,s.ground,(x,z,y)=>{const rock=smooth((y-2.6+Math.sin(x*3+z*2)*.5)/2),snow=smooth((y-6)/.8);return [mix(mix(.13,.34,rock),.9,snow),mix(mix(.24,.33,rock),.92,snow),mix(mix(.12,.33,rock),.96,snow)]});
  const w=k.cyl(1,.05,'water',lake[0],top-.1,lake[1],'y');w.scale.set(2.55,1,2.15);
  s.pipe=[];for(let i=0;i<=24;i++){const x=mix(-4.45,5.2,i/24);s.pipe.push([x,line(x)+.22,1.1])}
  k.tube([[-5.2,top-.35,.2],[-4.8,top-.1,.75],...s.pipe],.13,'steel');
  s.pipe.forEach((p,i)=>{if(i%3===1)k.box(.18,.5,.42,'concrete',p[0],p[1]-.2,p[2])});
  k.box(1.8,1,1.5,'white',6,.5,1.1);k.box(2,.1,1.7,'darkSteel',6,1.05,1.1);for(let i=0;i<4;i++)k.box(.24,.36,.02,'glow:#ffcf7a',5.4+i*.4,.55,1.86);
  k.box(.5,.75,.02,'darkSteel',6.65,.4,1.86);
  for(const x of [7.6,9.4]){k.cyl(.05,2.2,'steel',x,1.1,.4,'y');for(const y of [1.9,2.1])k.box(.06,.05,1,'steel',x,y,.4)}
  for(const z of [-.05,.4,.85])k.tube([[6.4,1.1,1],[7.6,2.15,z],[8.5,1.95,z],[9.4,2.15,z],[12,1.8,z]],.014,'black');
  s.flow=k.drops(60,.05,'glow:#5fc4ff')});
 // stage 3: nozzle, cut open
 k.set('nozzle',()=>{
  s.rad=x=>x<-1.6?.92:x>.9?.27:mix(.92,.27,smooth((x+1.6)/2.5));
  const out=[],pts=[];for(let i=0;i<=40;i++){const x=mix(-4.6,1.15,i/40);pts.push([s.rad(x),x]);out.push([s.rad(x)+.17,x])}
  k.lathe([...pts,...out.reverse(),pts[0]],'steel',0,0,0,'x',null,PI*.5,PI*1.18);
  k.lathe([[.27,0],[.52,0],[.52,.14],[.27,.14],[.27,0]],'brass',1.15,0,0,'x',null,PI*.5,PI*1.18);
  k.lathe([[1.09,0],[1.42,0],[1.42,.2],[1.09,.2],[1.09,0]],'blue',-3.1,0,0,'x',null,PI*.5,PI*1.18);k.lathe([[1.09,0],[1.42,0],[1.42,.2],[1.09,.2],[1.09,0]],'blue',-2.88,0,0,'x',null,PI*.5,PI*1.18);
  for(let i=0;i<8;i++){const a=i*PI/4+.3;if(Math.sin(a)*.4+Math.cos(a)<.55)k.cyl(.06,.66,'darkSteel',-2.88,1.26*Math.sin(a),1.26*Math.cos(a),'x')}
  k.cyl(.25,5.4,'water',3.85,0,0,'x');
  for(const x of [-3.9,-.9]){k.box(.5,1.1,.7,'grey',x,-1.62,-.1);k.box(.9,.12,1,'darkSteel',x,-2.15,-.1)}
  // time a drop needs to reach x: speed grows as the pipe narrows
  s.path=[[0,-4.6]];let t=0;for(let i=1;i<=400;i++){const x=mix(-4.6,6.5,i/400),v=.62*(.92/s.rad(x))**2;t+=11.1/400/v;s.path.push([t,x])}s.tEnd=t;
  s.where=q=>{let a=0,b=400;for(let i=0;i<9;i++){const m=(a+b)>>1;s.path[m][0]<q?a=m:b=m}return s.path[a][1]};
  s.nd=k.drops(900,.034,'glow:#5fc4ff')});
 // one bucket, sliced open so the water path is visible
 const r=.42,TH=168*PI/180;
 const bucket=(p,lane)=>{const g=k.group(0,0,lane,p);
  for(const q of [-1,1]){for(const [R0,m] of [[.5,'brass'],[.44,'gold']])k.shell(R0,m,0,0,q*.455,g,[PI/2,PI,PI/2,PI/2]);
   const a=[];for(let i=0;i<=24;i++){const w=-PI/2+PI*i/24;a.push([.5*Math.cos(w),.5*Math.sin(w)])}for(let i=24;i>=0;i--){const w=-PI/2+PI*i/24;a.push([.44*Math.cos(w),.44*Math.sin(w)])}const c=k.plate(a,.012,'orange',0,0,q*.455,g);c.rotation.x=PI/2}
  k.box(.24,.62,.34,'steel',.42,-.72,0,g);k.box(.5,.2,.5,'darkSteel',.42,-1.1,0,g);return g};
 // water drops: jet speed V, bucket speed U. Returns drops in the ground frame.
 const spray=(d,lane,V,U,x0,t,from,ride)=>{const w=V-U,span=7,per=span/V;for(let i=0;i<d.n;i++){const j=Math.sin(i*12.9898)*43758.5453,a=(j-Math.floor(j))*2-1,b=Math.sin(i*78.233)*.5,side=i%2?1:-1;
   const age=((t/per+i/d.n)%1)*per,e=t-age,hit=w>.02?(x0-from+V*e)/w:1e9;let x=from+V*age,z=side*.022+.03*b,y=.05*a-.03;
   if(t>hit&&e<hit){const q=w*(t-hit),an=q/r,X=x0+U*t;if(an<TH){x=X+r*Math.sin(an);z=side*(.035+r*(1-Math.cos(an)));y*=1.6}else{const l=q-r*TH,T=l/w;x=X+r*Math.sin(TH)+l*Math.cos(TH);z=side*(.035+r*(1-Math.cos(TH))+l*Math.sin(TH));y=y*1.6-.16*T*T}}
   if(x>7.5||y<-1.3)d.hide(i);else d.put(i,ride?x-U*t:x,y,lane+z,1.25,.95,.95)}};
 k.set('bucket',g=>{bucket(g,0);s.bd=k.drops(1500,.036,'glow:#5fc4ff',g);s.jet=k.cyl(.075,5.5,'water',-2.78,-.03,0,'x',g);s.push=k.arrow(.05,1,'orange',.75,0,0,'x',g)});
 k.set('lanes',g=>{s.lane=[0,1,2].map(i=>{const z=(i-1)*2.7,b=bucket(g,z);k.box(9.4,.03,2.3,'darkSteel',.6,-1.28,z,g);k.pipe(.17,.1,.8,'steel',-3.75,-.03,z,'x',g);return {b,z,d:k.drops(700,.036,'glow:#5fc4ff',g),jet:k.cyl(.07,1,'water',0,-.03,z,'x',g)}})});
 s.spray=spray;return s},

shots:[
 {say:['This is a {Pelton|pelt on} wheel.','It turns falling water into electricity, using one very fast jet.'],show:'plant',size:5,fx:[['water',0,0]],
  cam:[[6.2,2.8,8.2,-2,-.5,-1.2,36],[1.4,1.5,8.6,-2.3,-.6,-.6,36],[-3.6,.4,6.6,-1.4,-.9,0,34]],
  act(s,f){s.plant(f.T*1.35)},
  draw(h,f){h.title('The Pelton wheel','How one jet of water makes power')}},
 {say:['It starts high on a mountain.','Water drops {270 metres|two hundred and seventy meters} through a pipe, so it comes out under huge pressure.'],show:'mountain',size:10,fog:[24,70],hold:.3,
  cam:[[-11,9.5,12.5,-4,3.6,0,34],[2,7.6,15.5,0,2.3,0,36],[11,4.2,12.5,1.2,1.9,0,36]],
  act(s,f){for(let i=0;i<60;i++){const q=((i/60+f.T*.13)%1),z=q*24,j=Math.min(23,Math.floor(z)),a=s.pipe[j],b=s.pipe[j+1];s.flow.put(i,f.mix(a[0],b[0],z-j),f.mix(a[1],b[1],z-j)+.14,1.12,1.5,1,1)}},
  draw(h,f){h.tag('Lake',[-6.6,4.65,-1.2],{on:0,off:.3,dx:-60,dy:-170,col:h.C.water});h.tag('Power house',[6,1.1,1.1],{on:1,off:1.6,dx:60,dy:-150});
   const u=f.on(1,1.1,.2);if(u>0){const c=h.ctx,a=h.p([-4.4,4.75,2.4]),b=h.p([-4.4,.1,2.4]);c.globalAlpha=u;c.strokeStyle=h.C.power;c.lineWidth=5;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[0],f.mix(a[1],b[1],u));c.stroke();for(const y of [a[1],f.mix(a[1],b[1],u)]){c.beginPath();c.moveTo(a[0]-22,y);c.lineTo(a[0]+22,y);c.stroke()}c.globalAlpha=1;h.big(h.fmt(h.count(0,271,{on:1,off:.2}))+' m','of falling height',{on:1,off:.2,x:1260,y:220,size:120})}}},
 {say:['A nozzle squeezes the water into one thin jet.','It leaves at {71 metres per second|seventy one meters per second}.','That is about {250 km/h|two hundred and fifty kilometers an hour}.'],show:'nozzle',size:5,fx:[['water',0,.5]],
  cam:[[-3.2,1.9,7.6,-1.6,0,0,34],[1.2,1.5,8.2,.3,0,0,34],[5.6,1.1,6.6,1.2,0,0,34]],
  act(s,f){const n=900;for(let i=0;i<n;i++){const q=((f.t+9)/s.tEnd+i/n)%1,x=s.where(q*s.tEnd),v=(.92/s.rad(x))**2,a=i*2.399,b=Math.sqrt(((i*7919)%997)/997)*(s.rad(x)-.05);s.nd.put(i,x,b*Math.sin(a),b*Math.cos(a),1+v*.13,1,1)}},
  draw(h,f){h.tag('Wide pipe: slow',[-3.6,.5,.5],{on:0,dx:-40,dy:-210,col:h.C.water});h.tag('Narrow tip: fast',[1.2,.3,.1],{on:0,off:1.1,dx:60,dy:-200,col:h.C.water});
   h.big(h.fmt(h.count(0,70.7,{on:1}),0)+' m/s','jet speed',{on:1,x:1290,y:760,size:120,col:h.C.water})}},
 {say:['Slow time down, and ride along with one bucket.','A sharp ridge splits the jet, and the curved cups turn the water almost all the way around.','That is what pushes the bucket.'],show:'bucket',size:3,fx:[['rise',0,.2]],
  cam:[[-4.6,1.4,3.4,-.6,-.1,0,32],[-3,2.6,2.6,-.1,-.05,0,30],[-1.4,4.3,1.9,-.25,0,0,30],[.6,3.9,3,0,0,0,32]],
  act(s,f){s.spray(s.bd,0,1.9,0,.03,f.t+20,-5.5,true);const p=f.on(2,.7);s.push.visible=p>.01;s.push.scale.set(Math.max(.01,p*(1+.06*Math.sin(f.t*6))),Math.max(.01,p),Math.max(.01,p))},
  draw(h,f){h.tag('Ridge',[0,0,0],{on:1,off:.3,dx:-190,dy:-190,until:f.at[2]});h.tag('Water turns 168°',[-.1,0,.95],{on:1,off:2.6,dx:-190,dy:150,col:h.C.water,until:f.at[2]+1.8});h.tag('Push on the bucket',[1.55,0,0],{on:2,off:.4,dx:70,dy:-150,col:h.C.power})}},
 {say:['How fast should the bucket move?','Standing still, it takes no energy.','As fast as the jet, the water can never reach it.','But at half the jet speed, the water almost stops. Nearly all its energy is in the wheel.'],show:'lanes',size:6,hold:.9,
  cam:[[-.6,10.5,8.8,1.9,-.4,.75,40],[1.8,11.8,6.6,2.3,-.4,.6,41],[2.5,11.8,6.1,2.6,-.4,.55,41]],
  act(s,f){const V=2.1,T=5.2;s.lane.forEach((l,i)=>{const U=[0,V/2,V][i],loop=i===0?f.t+20:i===1?(f.t%T)+.6:(f.t%3.4)+.2,x0=[1.4,-1.7,-1.9][i];const x=x0+U*loop;l.b.position.x=x;
    if(i===2){const n=l.d.n;for(let j=0;j<n;j++){const X=-3.4+((loop*V+j*.0105)%7.4);X<Math.min(x-.05,-3.4+V*loop+.8)?l.d.put(j,X,-.03+.04*Math.sin(j*5.1),l.z+.04*Math.cos(j*3.3),1.25,.95,.95):l.d.hide(j)}}else s.spray(l.d,l.z,V,U,x0,loop,-3.4,false);
    const a=-3.4,b=x-.02;l.jet.scale.y=1;l.jet.scale.x=Math.max(.01,b-a);l.jet.position.x=(a+b)/2;l.jet.visible=i<2})},
  draw(h,f){const L=[['Standing still','0% of the energy',h.C.danger,-2.7,1],['Half the jet speed','up to 98% of the energy',h.C.good,0,3],['As fast as the jet','0% of the energy',h.C.danger,2.7,2]];
   L.forEach(l=>{const u=f.on(l[4],.5);if(u<=0)return;const p=h.p([-3.9,-.6,l[3]+.75]),c=h.ctx;c.save();c.globalAlpha=u;c.fillStyle=h.C.glass;c.beginPath();c.roundRect(70,p[1]-58,390,98,16);c.fill();c.fillStyle=l[2];c.fillRect(70,p[1]-44,7,70);c.font='600 34px "Avenir Next"';c.fillStyle=h.C.ink;c.fillText(l[0],98,p[1]-18);c.font='500 27px "Avenir Next"';c.fillStyle=l[2];c.fillText(l[1],98,p[1]+20);c.restore()});
   h.chart({x:1350,y:70,w:520,h:380,fn:x=>4*x*(1-x)*98.9,x0:0,x1:1,y0:0,y1:100,yl:'Energy taken (%)',xl:'bucket speed ÷ jet speed',xt:[0,.5,1],yt:[0,50,100],on:3,dur:2.2,mark:.5,col:h.C.good})}},
 {say:['This wheel spins at {450 rpm|four hundred and fifty turns a minute}, and sends {1.2 megawatts|one point two megawatts} to the generator.','Turn the water around, and take its energy.'],show:'plant',size:5,hold:1.6,
  cam:[[-3.4,-.9,3.6,-.4,-1.2,0,32],[-1.5,1.4,6.6,-.2,-.5,-.6,32],[4.6,2.8,6.8,0,-.6,-1.4,34],[7.6,3.2,5.4,0,-.6,-1.5,34]],
  act(s,f){s.plant(f.T*1.35)},
  draw(h,f){if(f.t<f.at[1]){h.big('1.2 MW','shaft power',{on:0,off:1.9,x:110,y:220});h.tag('Generator',[.3,.6,-3.1],{on:0,off:2,dx:110,dy:-120})}h.end('Turn the water around, and take its energy.')}}
]};
