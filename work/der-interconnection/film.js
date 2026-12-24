// Film: why sending solar power out lifts the voltage at the site.
window.FILM={/*world*/moods:{plant:'day',wire:'lab',cable:'lab'},place:{plant:'hills',wire:'lamps',cable:'lamps'},
title:'Why solar lifts your voltage',
build(k,u){const {PI,mix,smooth}=u,s={};
 k.set('plant',()=>{s.pg=u.page();s.plant=s.pg.build()});
 const v=s.pg.v,tan=Math.tan(Math.acos(v.pf));
 // voltage rise in volts for solar power P (kW) and cable length L (m), the same formula as the page
 s.dv=(P,L)=>{const a=P+v.Pb;return((a-v.PL)*2*.64*L-a*tan*2*.08*L)/240};

 // a window cut into the cable: copper atoms and moving charge
 k.set('wire',()=>{
  for(const q of [-1,1]){
   k.pipe(1.85,1.55,1.7,'black',q*4.45,0,0,'x');
   k.cyl(1.5,2,'copper',q*4.55,0,0,'x');
   k.ring(1.7,.05,'darkSteel',q*3.6,0,0,'x')}
  k.cyl(1.5,7.1,'glass',0,0,0,'x');
  s.atoms=[];
  for(let i=-3;i<=3;i++)for(let j=0;j<7;j++){
   const a=PI/2+j*PI/3,r=j===6?0:.85,p=[i*1.1,r*Math.sin(a),r*Math.cos(a)];
   s.atoms.push([k.sphere(.24,'copper',p[0],p[1],p[2]),p])}
  s.el=k.dots(72,.075,'glow:#ffb02e');
  s.heat=k.light(0,.4,2.4,'#ff7a3a')});
 s.wire=T=>{
  s.atoms.forEach((q,i)=>{const p=q[1];q[0].position.set(p[0]+.03*Math.sin(T*23+i*1.7),p[1]+.03*Math.sin(T*27+i*2.3),p[2]+.03*Math.sin(T*25+i*3.1))});
  const swing=.5*Math.sin(T*2.6);
  s.el.forEach((d,i)=>{const lane=i%12,n=Math.floor(i/12),a=PI/2+PI/6+(lane%6)*PI/3,r=lane<6?.5:1.2;
   d.position.set(-2.75+n*1.02+(lane%4)*.13+swing,r*Math.sin(a),r*Math.cos(a))});
  // heating follows the square of the current
  s.heat.intensity=3+9*Math.pow(Math.cos(T*2.6),2)};

 // site on the left, transformer on the right, voltage drawn as height above the cable
 k.set('cable',()=>{
  s.Y0=-.45;s.K=.25;s.XT=3.4;s.roof=-.85;
  const cab=s.cab=k.group(s.XT,-1.4,0);
  k.cyl(.27,1,'glass',-.5,0,0,'x',cab);
  for(const y of [-.15,.15])k.cyl(.05,1,'copper',-.5,y,0,'x',cab);
  k.cyl(.42,1.1,'grey',s.XT+.1,-1.35,0,'y');
  k.cyl(.45,.07,'darkSteel',s.XT+.1,-.79,0,'y');
  k.cyl(.45,.07,'darkSteel',s.XT+.1,-1.9,0,'y');
  k.box(.05,.38,.05,'steel',s.XT,-.66,-.04);
  k.sphere(.11,'glow:#3f9fff',s.XT,s.Y0,0);
  k.box(7.2,.03,.03,'glow:#3f9fff',0,s.Y0,-.05);
  const h=s.house=k.group(0,0,0);
  k.box(1,.95,.8,'white',0,-1.45,0,h);
  k.box(1.1,.06,.9,'darkSteel',0,-1.95,0,h);
  k.box(.24,.3,.03,'darkSteel',-.2,-1.45,.41,h);
  // the rod is one unit tall and is scaled to end inside the orange point
  s.rod=k.box(.05,1,.05,'steel',0,0,-.04,h);
  s.pan=[-.27,.27].map(x=>{const g=k.group(x,-.8,.12,h);g.rotation.x=.5;
   k.box(.5,.04,.8,'steel',0,0,0,g);k.box(.45,.02,.75,'panel',0,.025,0,g);return g});
  s.mark=k.sphere(.13,'glow:#ff9a2e',0,0,0);
  s.cols=[];for(let i=0;i<16;i++)s.cols.push(k.box(.1,1,.1,'orange',0,0,0));
  s.vl=k.line('glow:#ff9a2e');s.vr=k.line('glow:#ff4a3a');
  s.lim=k.group(0,s.Y0+12*s.K,0);
  for(let i=0;i<19;i++)k.box(.22,.04,.04,'glow:#ff4a3a',-3.6+i*.4,0,0,s.lim);
  s.flow=k.dots(17,.085,'glow:#ffb02e')});
 // P solar power, L cable length, g how much of the power is flowing (0 to 1)
 s.pose=(P,L,g,T,lim)=>{
  const len=3.4*L/60,x0=s.XT-len,dv=s.dv(P,L)*g,top=s.Y0+dv*s.K,over=dv>12;
  s.now=dv;s.top=top;s.x0=x0;
  s.cab.scale.x=len;s.house.position.x=x0;s.lim.visible=lim;
  s.rod.scale.y=top-s.roof;s.rod.position.y=(top+s.roof)/2;
  const e=Math.max(.001,u.clamp((P-10)/10));s.pan[1].scale.set(e,e,e);
  s.mark.position.set(x0,top,0);
  s.cols.forEach((c,i)=>{const x=s.XT-.4-i*.4,q=(s.XT-x)/len,on=x>x0+.15;c.visible=on;
   if(on){const h=Math.max(.002,dv*s.K*q);c.scale.y=h;c.position.set(x,s.Y0+h/2,0)}});
  const pts=[[x0,top,0],[(x0+s.XT)/2,(top+s.Y0)/2,0],[s.XT,s.Y0,0]];
  s.vl.make(pts,over?.03:.05);s.vr.make(pts,over?.055:.0005);
  const z=Math.max(.001,g*mix(.85,1.25,u.clamp((P-10)/10)));
  s.flow.forEach((d,i)=>{const x=s.XT-6.8+((T*.9+i*.4)%6.8);d.position.set(x,-1.4,0);d.scale.set(z,z,z);d.visible=x>x0+.5&&x<s.XT-.3&&g>.02})};
 return s},
shots:[
 {say:['Send solar power to the grid, and the voltage at your end goes up.','So what is lifting it?'],show:'plant',size:5,
  cam:[[3.6,3.2,13.6,-1.3,2.9,0,36],[1.2,3,13.2,-1.1,2.9,0,36],[-.8,2.8,12.6,-.7,2.65,0,36]],
  act(s,f){s.plant(f.T)},
  draw(h,f,s){
   // soft dark backing, so the title stays clear of the scene
   const c=h.ctx,g=c.createLinearGradient(0,0,0,440);
   g.addColorStop(0,'rgba(7,11,18,.85)');g.addColorStop(.65,'rgba(7,11,18,.6)');g.addColorStop(1,'rgba(7,11,18,0)');
   c.save();c.globalAlpha=f.smooth(f.t/.4);c.fillStyle=g;c.fillRect(0,0,h.W,440);c.restore();
   h.title('Voltage rise','Why sending power out lifts the voltage at your end');
   h.tag('Site '+h.fmt(s.pg.o.V,1)+' V',[-1.75,1.76,-.27],{on:0,off:2.6,dx:-330,dy:-185,col:h.C.power})}},
 {say:['The panels and battery give {14 kW|fourteen kilowatts}.','The site uses {two|two}, so {12 kW|twelve kilowatts} leave through the cable.'],show:'plant',size:5,
  cam:[[1.4,2.9,12.4,-1,2.2,0,36],[0,2.7,12.1,-1,2.2,0,36],[-1,2.6,12,-1,2.2,0,36]],
  act(s,f){s.plant(f.T)},
  draw(h,f,s){
   h.tag('Solar 10 kW',[2.55,1.25,0],{on:0,off:.3,dx:30,dy:-250,col:h.C.power});
   h.tag('Battery 4 kW',[-3.6,.4,-.1],{on:0,off:1,dx:-200,dy:-60,col:h.C.good});
   h.tag('Service cable',[-.6,2.54,-.25],{on:1,off:1.8,dx:-20,dy:-275});
   h.big(h.fmt(s.pg.o.Pnet)+' kW','14 made, 2 used on site',{on:1,off:1,x:110,y:220,col:h.C.power})}},
 {say:['Inside the cable, the current swings back and forth, and the copper holds it back.'],show:'wire',size:5,hold:.4,
  cam:[[-2.6,2,12.6,0,.5,0,34],[0,1.7,12.4,0,.5,0,34],[2,1.5,12.2,0,.5,0,34]],
  act(s,f){s.wire(f.T)},
  draw(h,f,s){
   h.tag('Current, slowed down',[2.3,1.05,.6],{on:0,off:.9,dx:40,dy:-270,col:h.C.power});
   h.tag('Copper atoms',[0,.85,0],{on:0,off:2.8,dx:-50,dy:-290});
   h.big(h.fmt(2*.64*s.pg.v.L/1000,3)+' Ω','cable resistance, out and back',{on:0,off:3.2,x:110,y:200,size:80})}},
 {say:['So the site needs extra voltage to push power out.','The transformer holds {240 V|two hundred forty volts}, and the site rises {3.7 V|three point seven volts} above it.'],show:'cable',size:4.5,fx:[['rise',0,.6]],
  cam:[[-.6,1.3,8.6,.9,-.42,0,34],[.6,1.1,8,1,-.48,0,34],[1.4,.9,7.7,1,-.5,0,34]],
  act(s,f){s.pose(10,60,f.on(0,2.2,.6),f.T,false)},
  draw(h,f,s){
   h.big('+'+h.fmt(s.now,1)+' V','voltage rise at the site',{on:0,off:.6,x:110,y:220,col:h.C.power});
   h.tag('Transformer 240 V',[3.4,-.45,0],{on:1,off:.2,dx:20,dy:-240,col:h.C.water});
   h.tag('Site '+h.fmt(240+s.now,1)+' V',[s.x0,s.top,0],{on:1,off:2.2,dx:70,dy:-180,col:h.C.power})}},
 // starts from the framing of the shot before and pulls back, so the scale stays clear
 {say:['Now double the solar and double the cable.','The site climbs past the {252 V|two hundred fifty two volt} limit.'],show:'cable',size:5,fx:[['boom',1,.5]],hold:.4,
  cam:[[1.4,.9,7.7,1,-.5,0,34],[-.4,1.3,13.4,-1.6,.45,0,34],[-1.4,1.4,13.2,-1.7,.5,0,34]],
  act(s,f){const P=f.mix(10,20,f.smooth((f.t-.3)/1));
   s.L=f.mix(60,120,f.smooth((f.t-1.4)/Math.max(.8,f.at[1])));s.P=P;s.pose(P,s.L,1,f.T,true)},
  draw(h,f,s){const over=s.now>12;
   h.big(h.fmt(240+s.now,1)+' V','voltage at the site',{x:110,y:220,col:over?h.C.danger:h.C.power});
   h.big(h.fmt(s.P)+' kW','solar power',{x:110,y:430,size:70});
   h.big(h.fmt(s.L)+' m','cable length',{x:110,y:610,size:70});
   h.tag('252 V limit',[3.5,2.55,0],{on:0,off:2.4,dx:-40,dy:-110,col:h.C.danger})}},
 {say:['Cut the cable in half, and the rise drops by half.'],show:'cable',size:5,fx:[['click',0,.5]],hold:.7,
  cam:[[-1.4,1.4,13.2,-1.7,.5,0,34],[.4,1.4,13,-1.5,.5,0,34]],
  act(s,f){s.L=f.mix(120,60,f.on(0,2,.5));s.pose(20,s.L,1,f.T,true)},
  draw(h,f,s){const over=s.now>12,a=s.dv(20,120),b=s.dv(20,60);
   h.big(h.fmt(240+s.now,1)+' V','voltage at the site',{x:110,y:220,col:over?h.C.danger:h.C.good});
   h.bars([{label:'Rise with 120 m',value:a,max:15,text:h.fmt(a,1)+' V',col:h.C.danger},{label:'Rise with 60 m',value:b*f.on(0,.8,2),max:15,text:h.fmt(b,1)+' V',col:h.C.good}],{x:110,y:500,w:440,on:0,off:1.6});
   h.tag('252 V limit',[3.5,2.55,0],{dx:-40,dy:-110,col:h.C.danger})}},
 {say:['Longer cable, more power, higher voltage.'],show:'plant',size:5,hold:1.6,
  cam:[[-1.2,2.6,11.8,-.3,1.9,0,36],[.4,2.9,13.8,0,2.9,0,36],[1.2,3.2,15.5,0,3.7,0,36]],
  act(s,f){s.plant(f.T)},
  draw(h,f){const c=h.ctx,a=f.smooth((f.t-(f.d-3))/.8);
   // a dark layer over the model, then the end card drawn larger and brighter
   c.save();c.globalAlpha=.84*a;c.fillStyle='#070b12';c.fillRect(0,0,h.W,h.H);c.restore();
   c.save();c.translate(h.W/2,h.H/2);c.scale(1.16,1.16);c.translate(-h.W/2,-h.H/2);c.filter='brightness(1.5)';
   h.end('Power sent through a cable lifts the voltage.');
   c.restore()}}
]};
