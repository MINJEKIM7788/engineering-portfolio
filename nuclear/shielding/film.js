window.FILM={title:'Weakening an invisible beam',music:'wonder',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp}=u,s={};
 // 27 rays that fill the beam. They follow the same cone as the moving dots of the page's model.
 const ray=(i,xa,xb,r,o)=>{const q=Math.sqrt((i+.5)/27),a=i*2.4,at=x=>{const R=(.05+.1*(x+2.35)/3.08)*q;return [x,.35+R*Math.sin(a),R*Math.cos(a)]};return k.pulse([at(xa),at(xb)],r,'#ff9a2e',o)};
 const rays=x1=>{const q=[];for(let i=0;i<27;i++)q.push(ray(i,-2.35,x1,.004,{n:2,gain:3.2,base:.28}));return q};
 // ---------- 1. the test bench without a shield ----------
 k.set('bare',()=>{const pg=u.page({x:0});s.plantBare=pg.build();s.raysBare=rays(.73)});
 // ---------- 2. the same bench with 10 cm of steel: 27 rays go in, 1 comes out ----------
 k.set('bench',()=>{s.pg=u.page();s.plant=s.pg.build();s.raysBench=rays(-1.1);
  s.rayOut=ray(3,-.7,.73,.008,{n:2,gain:6,base:.7});
  s.outDots=k.dots(3,.036,'neon:#ffc060:5');
  const q=Math.sqrt(3.5/27),a=7.2;
  s.benchBeam=T=>{s.raysBench.forEach(w=>w.run(T*.6,1));s.rayOut.run(T*.6,1);
   s.outDots.forEach((p,i)=>{const x=mix(-.68,.71,(T*.4+i/3)%1),R=(.05+.1*(x+2.35)/3.08)*q;p.position.set(x,.35+R*Math.sin(a),R*Math.cos(a));p.visible=true})}});
 // ---------- 3. rays that spread out with distance ----------
 k.set('spread',()=>{const sx=-3.2,cy=1.7,L=2.6,a=1.3;
  k.round(7.4,.14,1.5,.04,'paint:#2b3742:.5',-.6,.07,0);
  for(const z of [-.45,.45])k.cyl(.035,7,'steel',-.6,.18,z,'x');
  k.pipe(.46,.17,.8,'darkSteel',sx-.4,cy,0,'x');k.pipe(.5,.44,.1,'paint:#e5a823:.5',sx-.4,cy,0,'x');k.cyl(.42,.08,'steel',sx-.82,cy,0,'x');
  k.cyl(.09,1.1,'steel',sx-.4,.7,0,'y');k.round(.8,.12,.9,.03,'darkSteel',sx-.4,.2,0);
  k.sphere(.1,'neon:#ffb000:5',sx,cy,0);
  const frame=(y,z,w,m,g,t)=>{for(const e of [-1,1]){k.box(t,w,t,m,0,y,z+e*w/2,g);k.box(t,t,w,m,0,y+e*w/2,z,g)}};
  const f1=k.group(sx+L,cy,0);frame(0,0,a,'neon:#5fd0ff:2.5',f1,.035);k.cyl(.03,.85,'steel',0,-1.09,0,'y',f1);
  s.f2=k.group(sx+2*L,cy,0);for(const y of [-1,1])for(const z of [-1,1])frame(y*a/2,z*a/2,a*.985,'neon:#5fd0ff:2',s.f2,.028);
  s.tile=k.group(sx+2*L+.03,cy,0);frame(a/2,a/2,a*.93,'neon:#5dffa0:4',s.tile,.05);
  s.sr=[];s.srEnd=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++){const y=(i-1.5)/4*a*2,z=(j-1.5)/4*a*2,e=[sx+2*L,cy+y,z];s.srEnd.push(e);s.sr.push(k.pulse([[sx,cy,0],e],.009,'#ff9a2e',{n:2,gain:5,base:.4}))}
  s.sd=k.dots(80,.04,'neon:#ffb000:4');
  s.spread=T=>{s.sr.forEach(w=>w.run(T*.5,1));s.sd.forEach((p,i)=>{const e=s.srEnd[i%16],q=(T*.3+Math.floor(i/16)/5+(i%16)*.137)%1;p.position.set(mix(sx,e[0],q),mix(cy,e[1],q),mix(0,e[2],q));p.visible=true})}});
 // ---------- 4. a steel shield cut open, 16 rays, 4 half-value layers ----------
 k.set('slab',()=>{const x0=s.x0=-1.7,W=s.W=1.15,X0=-8,X1=s.X1=3.5;
  k.round(6.6,.16,2.2,.04,'paint:#2b3742:.5',1,.02,-.5);
  for(let i=0;i<4;i++){k.round(W-.03,3,1.4,.03,i%2?'metal:#7d8893:.42':'metal:#aab4bd:.36',x0+W*(i+.5),1.62,-.75);if(i)k.box(.018,3,.02,'neon:#5fd0ff:2',x0+W*i,1.62,-.04)}
  // detector behind the shield
  k.cyl(.36,.75,'steel',X1+.4,1.73,.06,'x');k.pipe(.4,.3,.14,'black',X1+.06,1.73,.06,'x');k.cyl(.3,.04,'copper',X1+.04,1.73,.06,'x');k.cyl(.07,1.3,'steel',X1+.4,.72,.06,'y');k.round(.7,.1,.8,.03,'darkSteel',X1+.4,.13,.06);
  s.ln=[];for(let r=0;r<16;r++){const row=(r*7+8)%16,y=.45+row*.16,n=Math.log2(16/(r+.5)),stop=n<4?x0+W*n:X1;const m=k.sphere(.055,'matte:#e8ecf0:.4',stop,y,.07);s.ln.push({y,stop,row,pass:n>=4,m,l:k.line('neon:#ff8a2a:3')})}
  s.pd=k.dots(80,.045,'neon:#ffc060:5');
  s.beam=(T,front)=>{s.front=front;for(const o of s.ln){const e=Math.min(o.stop,front);o.l.make([[X0,o.y,.06],[(X0+e)/2,o.y,.06],[e,o.y,.06]],.011);o.m.visible=!o.pass&&front>=o.stop}
   s.pd.forEach((p,i)=>{const o=s.ln[i%16],x=X0+(T*2.2+o.row*.73+Math.floor(i/16)*2.3)%11.5;p.position.set(x,o.y,.07);p.visible=x<Math.min(o.stop,front)})};
  s.share=(h,hot)=>{const put=(t,x,col,size)=>{const p=h.p([x,3.36,0]),X=Array.isArray(p)?p[0]:p.x,Y=Array.isArray(p)?p[1]:p.y;h.note(t,{x:X,y:Y,size,col,align:'center',on:0,off:0})};
   if(s.front>x0-.5)put('100%',x0-.75,h.C.ink,36);
   ['50%','25%','12.5%','6.25%'].forEach((t,i)=>{if(s.front>x0+W*(i+1)+.02)put(t,x0+W*(i+1),hot===i?h.C.power:h.C.ink,hot===i?46:34)})}});
 // ---------- the graph of shot 4: a dashed wrong guess against the real curve ----------
 s.graph=(h,f)=>{const c=h.ctx,L=1335,R=1805,T=250,B=550,X=n=>L+(R-L)*n/4,Y=p=>B-(B-T)*p/100,on=(a,d)=>smooth(clamp((f.t-a)/d,0,1)),font=(z,b)=>{c.font=(b?'600 ':'400 ')+z+'px system-ui, -apple-system, "Segoe UI", Arial, sans-serif'};
  const show=on(0,.4),wrong=on(.15,1),real=on(.7,1.6),mark=f.on(1,.5,.1);
  c.save();c.textBaseline='middle';c.lineCap='round';c.lineJoin='round';
  c.globalAlpha=show;c.fillStyle='rgba(8,16,28,.78)';c.fillRect(1240,130,610,520);
  c.fillStyle=h.C.ink;font(28,true);c.textAlign='left';c.fillText('Rays that get through',1270,180);
  c.lineWidth=1.5;font(22,false);
  for(const p of [0,25,50,75,100]){c.strokeStyle=p?'rgba(255,255,255,.13)':'rgba(255,255,255,.55)';c.beginPath();c.moveTo(L,Y(p));c.lineTo(R,Y(p));c.stroke();c.fillStyle=h.C.dim;c.textAlign='right';c.fillText(p+'%',L-14,Y(p))}
  c.textAlign='center';for(let n=0;n<=4;n++)c.fillText(String(n),X(n),B+28);
  c.fillText('Layers of steel, 2.1 cm each',(L+R)/2,B+68);
  // the wrong guess, dashed
  c.strokeStyle=h.C.danger;c.lineWidth=4;c.setLineDash([12,11]);
  if(wrong>.01){c.beginPath();c.moveTo(X(0),Y(100));c.lineTo(X(2*wrong),Y(100-100*wrong));c.stroke()}
  // what really happens
  c.setLineDash([]);c.strokeStyle=h.C.good;c.lineWidth=5;
  if(real>.01){c.beginPath();for(let i=0;i<=60;i++){const n=4*real*i/60,y=Y(100*Math.pow(.5,n));if(i)c.lineTo(X(n),y);else c.moveTo(X(n),y)}c.stroke()}
  // key, inside the empty upper right part of the plot
  c.textAlign='left';font(24,true);
  c.globalAlpha=show*on(.6,.4);c.strokeStyle=h.C.good;c.beginPath();c.moveTo(1492,285);c.lineTo(1536,285);c.stroke();c.fillStyle=h.C.good;c.fillText('What happens',1552,285);
  c.globalAlpha=show*on(.1,.4);c.strokeStyle=h.C.danger;c.lineWidth=4;c.setLineDash([10,9]);c.beginPath();c.moveTo(1492,330);c.lineTo(1536,330);c.stroke();c.setLineDash([]);c.fillStyle=h.C.danger;c.fillText('Wrong guess:',1552,330);c.fillText('half + half = nothing',1552,361);
  // the point at two layers
  if(mark>.01){c.globalAlpha=mark;c.fillStyle=h.C.power;c.beginPath();c.arc(X(2),Y(25),10,0,2*PI);c.fill();font(30,true);c.fillText('25%',X(2)+20,Y(25)-20)}
  c.restore()};
 return s},
shots:[
 {say:['This holder lets out something you cannot see, hear or feel.','It is gamma radiation, shown in orange.','How do you make it weaker?'],show:'bare',mood:'studio',size:5,blur:.007,hold:.4,exposure:1.15,
  cam:[[.2,1.6,6.9,-1.4,.78,0,34],[1.6,1.9,7.9,-1,.68,0,34],[2.8,2.2,9.6,-.4,.4,0,34]],
  act(s,f){s.plantBare(f.T);s.raysBare.forEach(w=>w.run(f.T*.6,1))},
  draw(h,f){h.title('Weakening an invisible beam','How distance and thickness cut gamma radiation')}},
 {say:['First, step back, because rays spread out as they travel.','Twice as far away, they cover four times the area, so you get a quarter of the dose.'],show:'spread',mood:'deep',size:5,blur:.006,hold:.6,exposure:1.15,fx:[['ping',1,3]],
  cam:[[-1.2,2.5,7.4,-1.9,1.7,0,34],[4,3,9.2,-.6,1.75,0,34],[6.4,3.2,8.2,-.3,1.8,0,34]],
  act(s,f){s.spread(f.T);const q=Math.max(.001,f.on(1,1,-.2));s.f2.scale.set(q,q,q);s.f2.visible=q>.01;s.tile.visible=f.on(1,.4,2.8)>.02},
  draw(h,f){h.tag('1 m away',[-.6,2.35,0],{on:0,off:1.4,dx:-130,dy:-170,col:h.C.water,sub:'10,000 µSv/h'});h.tag('2 m away',[2,3,0],{on:1,off:.8,dx:130,dy:-90,col:h.C.good,sub:'2,500 µSv/h'})}},
 {say:['Next, put steel in the way.','Every {2.1 cm|two point one centimeters} stops half of the rays that reach it.','Then half again, and again.'],show:'slab',mood:'deep',size:5.5,blur:.006,hold:.8,exposure:1.15,fx:[['click',1,2.2]],
  cam:[[-1.8,2.6,11.4,.6,1.75,0,34],[-.5,2.6,11.2,.5,1.8,0,34],[.8,2.6,10.9,.4,1.8,0,34]],
  act(s,f){const F=-6+(s.x0+6)*f.on(0,Math.max(1,f.at[1]),0)+s.W*f.on(1,1.8,.7)+(s.X1-s.x0-s.W)*f.on(2,2.1,0);s.beam(f.T,F)},
  draw(h,f,s){s.share(h,-1);h.tag('One layer: 2.1 cm of steel',[s.x0+s.W*.5,.3,.02],{on:1,off:.3,dx:-330,dy:55,col:h.C.water,sub:'for a cobalt-60 source'})}},
 {say:['Two layers do not stop everything.','A quarter still gets through.'],show:'slab',mood:'deep',size:6,blur:.006,hold:1.4,exposure:1.15,
  cam:[[1.9,2.6,13.7,3.1,1.7,0,34],[2.5,2.7,14,3.2,1.7,0,34]],
  act(s,f){s.beam(f.T,s.X1)},
  draw(h,f,s){s.share(h,1);s.graph(h,f);h.note('Simple model: scattered rays are left out',{x:1545,y:695,size:26,col:h.C.dim,align:'center',on:1,off:0})}},
 {say:['With no shield, this spot gives you the yearly public limit in {24|twenty four} minutes.'],show:'bare',mood:'studio',size:5,blur:.007,hold:1,exposure:1.15,
  cam:[[4.8,2.1,8.8,-.6,.6,0,34],[3.3,1.9,8.5,-.7,.6,0,34]],
  act(s,f){s.plantBare(f.T);s.raysBare.forEach(w=>w.run(f.T*.6,1))},
  draw(h,f){h.tag('2,500 µSv/h',[1.18,1.19,.1],{on:0,off:.5,dx:130,dy:-120,col:h.C.danger,sub:'2 m away, no shield'});h.big('24 min','to reach 1 mSv, the yearly public limit in Canada',{on:0,off:2.4,x:110,y:220,col:h.C.danger})}},
 {say:['With {10 cm|ten centimeters} of steel, the same dose takes almost {11|eleven} hours.'],show:'bench',mood:'studio',size:5,blur:.007,hold:1.2,exposure:1.15,fx:[['clunk',0,.1]],
  cam:[[3.3,1.9,8.5,-.7,.6,0,34],[1.9,1.9,8.3,-.8,.6,0,34]],
  act(s,f){s.plant(f.T);s.benchBeam(f.T)},
  draw(h,f){h.tag('10 cm of steel',[-.9,1.4,0],{on:0,off:.3,dx:20,dy:-160,col:h.C.water,sub:'1 ray in 27 gets through'});h.tag('92 µSv/h',[1.18,1.19,.1],{on:0,off:1.2,dx:190,dy:-90,col:h.C.good,sub:'2 m away, with shield'});h.big('10.9 h','to reach the same 1 mSv',{on:0,off:2.4,x:110,y:220,col:h.C.good})}},
 {say:['Distance spreads the rays, and steel stops them, half at a time.'],show:'bench',mood:'studio',size:5,blur:.007,hold:1.6,exposure:1.15,fx:[['good',0,2.6]],
  cam:[[-3.2,1.9,6.6,-1,.3,0,34],[-.6,2.2,8.6,-.4,.2,0,34],[1.6,2.4,10,-.1,.1,0,34]],
  act(s,f){s.plant(f.T);s.benchBeam(f.T)},
  draw(h,f){h.end('Twice the distance leaves a quarter. Every layer leaves half.')}}
]};
