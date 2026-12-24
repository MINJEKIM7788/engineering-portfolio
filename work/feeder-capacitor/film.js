// Film: where a capacitor helps a long power line the most.
window.FILM={/*world*/moods:{plant:'dusk',bare:'dusk',map:'dusk',wire:'lab'},place:{plant:'hills',bare:'hills',map:'hills',wire:'lamps'},
title:'The best spot for a capacitor',
build(k,u){const {PI,mix,clamp}=u,s={};
 const Q=4.2*Math.tan(Math.acos(.82)),q=1.8,B=7/121;s.Q=Q;s.q=q;
 // power saved in kW for a position from 0 to 1, the same formula as the page
 s.save=a=>1000*.25*B*(2*Q*q*(a-a*a/2)-a*q*q);
 // heat at the substation end of the wire, compared with no capacitor
 s.heatPart=w=>(4.2*4.2+w*w)/(4.2*4.2+Q*Q);
 const px=(h,a)=>{const r=h.p(a);return r.x===undefined?[r[0],r[1]]:[r.x,r.y]};
 // chart of the saving, with a dot that always sits at the capacitor position a
 s.chart=(h,al,a,full,xt,yt,col)=>{if(al<=.01)return;
  const c=h.ctx,x=1290,y=90,w=560,H=340,L=x+76,R=x+w-36,T=y+72,D=y+H-84;
  const X=p=>L+(R-L)*p,Y=z=>D-(D-T)*z/42;
  c.save();c.globalAlpha=al;c.fillStyle=h.C.glass;c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,H,16);else c.rect(x,y,w,H);
  c.fill();
  c.font='500 24px Inter, system-ui, sans-serif';c.textBaseline='middle';c.fillStyle=h.C.ink;
  c.textAlign='left';c.fillText('Loss saved (kW)',x+26,y+34);
  c.textAlign='center';c.fillText('position (% of length)',(L+R)/2,y+H-24);
  c.lineWidth=1.5;c.strokeStyle=h.C.dim;
  for(const z of yt){c.globalAlpha=al*.4;c.beginPath();c.moveTo(L,Y(z));c.lineTo(R,Y(z));c.stroke();c.globalAlpha=al;c.textAlign='right';c.fillText(String(z),L-14,Y(z))}
  for(const p of xt){c.beginPath();c.moveTo(X(p/100),D);c.lineTo(X(p/100),D+8);c.stroke();c.textAlign='center';c.fillText(String(p),X(p/100),D+27)}
  const curve=(to,color,lw)=>{c.beginPath();for(let i=0;i<=80;i++){const p=to*i/80;if(i)c.lineTo(X(p),Y(s.save(p)));else c.moveTo(X(p),Y(s.save(p)))}c.strokeStyle=color;c.lineWidth=lw;c.lineJoin='round';c.stroke()};
  curve(1,h.C.dim,3);curve(full?1:a,h.C.water,5);
  c.setLineDash([6,6]);c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(X(a),Y(s.save(a)));c.lineTo(X(a),D);c.stroke();c.setLineDash([]);
  c.fillStyle=col;c.beginPath();c.arc(X(a),Y(s.save(a)),11,0,2*PI);c.fill();
  c.restore()};
 // heat: a red glow and shimmer that sits on the wire. e: 0 without, 1 with the capacitor
 s.glow=(h,T,e,al)=>{if(al<=.01)return;
  const c=h.ctx,P=(x,y,z)=>px(h,[x,y,z]),U=Math.abs(P(1,1.57,0)[0]-P(0,1.57,0)[0]);
  const I=x=>x<.6?mix(1,.32,e):1,red=a=>'rgba(255,45,70,'+a.toFixed(3)+')';
  c.save();c.lineCap='butt';
  // the two copper strips turn red
  for(const y of [1.53,.87])for(const g of [[-3.2,.6],[.6,2.35]]){const a=P(g[0],y,.23),b=P(g[1],y,.23);
   c.strokeStyle=red(.75*al*I(g[0]));c.lineWidth=.075*U;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // the glow starts at the top face of the wire
  const a=P(-3.2,1.57,.2),b=P(2.35,1.57,.2);
  c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(b[0],b[1]-U);c.lineTo(a[0],a[1]-U);c.closePath();c.clip();
  for(let i=0;i<40;i++){const x=-3.2+5.55*(i+.5)/40,m=I(x),o=P(x,1.57,0),r=U*.5*(.4+.6*m),v=.2*al*m*(.85+.15*Math.sin(T*4+i*1.7));
   const g=c.createRadialGradient(o[0],o[1],0,o[0],o[1],r);g.addColorStop(0,red(v));g.addColorStop(1,red(0));
   c.fillStyle=g;c.fillRect(o[0]-r,o[1]-r,2*r,2*r)}
  // shimmer lines that rise from the wire
  c.lineWidth=3.5;c.lineJoin='round';
  for(let i=0;i<14;i++){const x=-3+i*.4,m=I(x),o=P(x,1.57,0),H=U*.46*m;
   c.strokeStyle=red(.85*al*m);c.beginPath();
   for(let n=0;n<=14;n++){const X=o[0]+U*.035*Math.sin(n*.75-T*5+i),Y=o[1]-H*n/14;if(n)c.lineTo(X,Y);else c.moveTo(X,Y)}
   c.stroke()}
  c.restore()};
 // small panel: the voltage falls along the wire on its way to the motor
 s.volt=(h,al,v)=>{if(al<=.01)return;
  const c=h.ctx,x=1470,y=64,w=390,H=190,top=y+78,low=top+(100-v)*10,e=px(h,[3.1,2.18,.4]);
  c.save();c.globalAlpha=al;
  c.strokeStyle=h.C.danger;c.lineWidth=2;c.beginPath();c.moveTo(x+150,y+H);c.lineTo(e[0],e[1]);c.stroke();
  c.fillStyle=h.C.danger;c.beginPath();c.arc(e[0],e[1],6,0,2*PI);c.fill();
  c.fillStyle=h.C.glass;c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,H,16);else c.rect(x,y,w,H);
  c.fill();
  c.font='500 24px Inter, system-ui, sans-serif';c.textBaseline='middle';c.textAlign='left';c.fillStyle=h.C.ink;
  c.fillText('Voltage at the far end',x+24,y+32);
  c.setLineDash([7,6]);c.strokeStyle=h.C.dim;c.lineWidth=2.5;c.beginPath();c.moveTo(x+24,top);c.lineTo(x+225,top);c.stroke();c.setLineDash([]);
  c.fillText('100% sent',x+240,top);
  c.strokeStyle=h.C.danger;c.lineWidth=5;c.beginPath();c.moveTo(x+24,top);c.lineTo(x+225,low);c.stroke();
  c.font='700 36px Inter, system-ui, sans-serif';c.fillStyle=h.C.danger;c.fillText(h.fmt(v,1)+'%',x+240,top+62);
  c.restore()};
 // one more house, fed from the last pole
 s.house=()=>{const x=3.42;
  k.box(.72,.55,.6,'yellow',x,.275,-1.1);k.plate([[-.45,-.16],[.45,-.16],[0,.16]],.72,'red',x,.71,-1.1);
  k.box(.14,.32,.03,'wood',x-.18,.16,-.79);k.box(.18,.16,.03,'glass',x+.15,.32,-.79);
  k.tube([[3.1,1.95,.1],[3.25,1.2,-.4],[x,.8,-.85]],.01,'black')};
 // the feeder without a capacitor
 k.set('bare',g=>{s.pb=u.page({Qc:0,a:50});s.bare=s.pb.build();s.bare(0);
  g.traverse(o=>{if(!s.hid&&o.children&&o.children.length>20&&Math.abs(o.position.x-.7)<.02)s.hid=o});
  if(s.hid)s.hid.visible=false;
  s.house()});
 // the feeder with the capacitor at the best place, on its own pole
 k.set('plant',g=>{s.pg=u.page({a:69});s.plant=s.pg.build();s.plant(0);
  g.traverse(o=>{if(!s.capg&&o.children&&o.children.length>20&&Math.abs(o.position.x-1.9)<.02)s.capg=o});
  s.house();
  const p=k.group(1.25,-.09,0);
  k.cyl(.075,3,'wood',0,1.5,0,'y',p);k.box(.1,.1,1.35,'wood',0,2.78,0,p);
  for(const j of [-1,0,1]){const b=(j===0?3.24:3.07)-.22;
   k.cyl(.02,.22,'steel',0,b+.1,j*.55,'y',p);k.cone(.075,.045,.06,'white',0,b+.09,j*.55,'y',p);k.cone(.06,.035,.06,'white',0,b+.16,j*.55,'y',p)}});
 // 1.25 is 69% of the way from the substation to the last pole
 s.pl=T=>{s.plant(T);if(s.capg)s.capg.position.set(1.25,-.09,0)};
 // one wire cut open, between the substation and a motor
 k.set('wire',()=>{
  k.box(9.8,.14,2.4,'concrete',0,-1.05,0);
  k.box(1.2,2.7,1.1,'green',-3.85,.38,0);k.box(1.32,.1,1.22,'darkSteel',-3.85,1.78,0);
  for(let i=0;i<7;i++)k.box(.06,2,.16,'green',-4.3+i*.15,.35,.62);
  for(const j of [-1,0,1]){k.cyl(.05,.5,'grey',-3.85+j*.35,2.05,0,'y');for(let i=0;i<4;i++)k.cone(.11,.07,.06,'white',-3.85+j*.35,1.9+i*.1,0,'y')}
  k.box(5.7,.6,.08,'darkSteel',-.42,1.2,-.22);
  k.box(5.7,.07,.5,'copper',-.42,1.53,-.02);k.box(5.7,.07,.5,'copper',-.42,.87,-.02);
  // motor, seen from its open end
  k.pipe(1.02,.9,1.1,'grey',3.5,1.2,0,'z');k.pipe(.9,.56,.95,'steel',3.5,1.2,0,'z');
  for(let i=0;i<18;i++){const a=i*2*PI/18;k.cyl(.065,1.06,'copper',3.5+.68*Math.cos(a),1.2+.68*Math.sin(a),0,'z')}
  k.box(.3,.72,.62,'darkSteel',2.5,1.2,-.02);
  k.box(1.7,1.15,1,'concrete',3.5,-.42,0);k.box(1.3,.12,1.05,'darkSteel',3.5,.2,0);
  s.rot=k.group(3.5,1.2,0);k.cyl(.5,.96,'darkSteel',0,0,0,'z',s.rot);k.cyl(.13,1.5,'steel',0,0,.1,'z',s.rot);
  for(let i=0;i<4;i++){const a=i*PI/2;k.box(.3,.09,.06,'white',.3*Math.cos(a),.3*Math.sin(a),.5,s.rot).rotation.z=a}
  // capacitor with its front removed
  const c=s.cap=k.group(.6,0,0);
  k.box(1.5,1.15,.08,'blue',0,-.38,-.35,c);k.box(1.5,.08,.75,'blue',0,-.93,0,c);k.box(1.5,.08,.75,'blue',0,.17,0,c);
  for(const x of [-.72,.72])k.box(.08,1.15,.75,'blue',x,-.38,0,c);
  for(let i=0;i<8;i++)k.box(.05,.78,.55,i%2?'copper':'steel',-.49+i*.14,-.38+(i%2?.05:-.05),0,c);
  k.box(.98,.05,.3,'copper',.07,.07,0,c);k.box(.98,.05,.3,'steel',-.07,-.84,0,c);
  k.box(.18,.68,.06,'darkSteel',0,.53,-.12,c);
  for(const x of [-.11,.11])k.box(.04,.68,.22,'copper',x,.53,-.02,c);
  s.or=k.dots(16,.09,'glow:#ff9a2e');s.bl=k.dots(16,.09,'glow:#3f9dff');s.cb=k.dots(3,.08,'glow:#3f9dff',c)});
 // e: 0 without, 1 with the capacitor
 s.flow=(T,e)=>{
  const w=.55*Math.sin(T*3),up=mix(1,(Q-q)/Q,e);
  s.rot.rotation.z=-T*5;
  s.or.forEach((d,i)=>d.position.set(-3.2+((T*.13+i/16)%1)*5.55,1.36,.03));
  s.bl.forEach((d,i)=>{const h=-3.5+i*.4,m=h<.6?up:1,x=h+w*m,z=.6+.4*m;d.position.set(x,1.04,.03);d.scale.set(z,z,z);d.visible=x>-3.2&&x<2.35});
  s.cap.visible=e>.01;const z=Math.max(.01,e);s.cap.scale.set(z,z,z);
  s.cb.forEach((d,i)=>{const y=.35+i*.24+w*(1-(Q-q)/Q);d.position.set(0,y,.03);d.visible=e>.5&&y>.24&&y<.9})};
 // blue power carried by each piece of the line
 k.set('map',()=>{
  k.box(10,.12,2.2,'concrete',0,-1.75,0);
  k.box(.75,1.5,.9,'green',-4.15,-.2,0);k.box(.85,.08,1,'darkSteel',-4.15,.58,0);
  for(let i=0;i<5;i++)k.box(.05,1.1,.12,'green',-4.4+i*.125,-.2,.5);
  k.box(.6,.74,.6,'steel',-4.15,-1.32,0);
  k.box(7.7,.07,.5,'darkSteel',.2,0,0);
  k.cyl(.06,1.7,'steel',4.12,-.85,0,'y');k.box(.5,.4,.5,'yellow',4.36,.2,0);k.plate([[-.34,-.13],[.34,-.13],[0,.16]],.56,'red',4.36,.53,0);
  // steel rail that carries the capacitor, below the line
  k.box(7.8,.06,.08,'steel',.2,-.82,.58);for(const x of [-3.6,4])k.box(.07,.9,.07,'steel',x,-1.24,.58);
  s.pos=[];s.neg=[];
  for(let i=0;i<24;i++){const x=-3.6+7.6*(i+.5)/24;s.pos.push(k.box(.23,1,.32,'glow:#3f9dff',x,0,0));s.neg.push(k.box(.23,1,.32,'glow:#ff5a4a',x,0,0))}
  k.tube([[-3.6,Q*.8,0],[.2,Q*.4,0],[4,0,0]],.025,'white');
  const c=s.mc=k.group(0,-.6,.62);k.box(.38,.46,.26,'blue',0,0,0,c);k.box(.42,.05,.3,'steel',0,.25,0,c);
  for(const x of [-.1,.1]){k.cyl(.035,.16,'white',x,.34,0,'y',c);k.cyl(.02,.06,'copper',x,.45,0,'y',c)}
  // one lead goes up to the line and ends in a clamp, the other goes down to the steel rail
  k.tube([[-.1,.45,0],[-.08,.6,-.05],[-.03,.72,-.22],[0,.75,-.44]],.045,'copper',c);
  k.box(.2,.17,.12,'copper',0,.75,-.46,c);
  k.tube([[.1,.46,0],[.26,.42,0],[.27,.1,0],[.27,-.25,0]],.022,'copper',c);
  c.scale.set(.8,.8,.8)});
 s.map=a=>{s.a=a;s.mc.position.x=-3.6+7.6*a;
  for(let i=0;i<24;i++){const p=(i+.5)/24,w=Q*(1-p)-q*clamp((a-p)/.04+.5),h=Math.max(.01,Math.abs(w)*.8);
   s.pos[i].visible=w>=0;s.neg[i].visible=w<0;for(const b of [s.pos[i],s.neg[i]]){b.scale.y=h;b.position.y=w*.4}}};
 // names for the bars and the white line, the same in both shots
 s.names=(h,o1,o2)=>{
  h.tag('Blue power in the line',[-2.6,.3,.17],{on:0,off:o1,dx:60,dy:-370,col:h.C.water});
  h.tag('Without capacitor',[1.72,.7,0],{on:0,off:o2,dx:40,dy:-110,col:h.C.ink})};
 return s},
shots:[
 {say:['The last house on this power line has less voltage than the first.','Only {94%|ninety four percent} is left, below the {95%|ninety five percent} limit.'],show:'bare',size:5,hold:.3,
  cam:[[-2,3,10.2,-1,2.35,0,35],[0,2.9,10,-.4,2.2,0,35],[1.6,2.8,9.6,.2,2,0,35]],
  act(s,f){s.bare(f.T);if(s.hid)s.hid.visible=false},
  draw(h,f,s){
   // the title leaves upward, before the voltage labels arrive
   const out=f.smooth(f.clamp((f.t-(f.at[1]-.85))/.65));
   if(out<.999){const c=h.ctx;c.save();c.translate(0,-800*out);h.title('The far end of the line','Where should one capacitor go?');c.restore()}
   h.tag('Substation: 100%',[-3.2,1.17,.1],{on:1,off:0,dx:40,dy:-460,col:h.C.good});
   h.tag('Last house: '+h.fmt(s.pg.o.V0,1)+'%',[3.42,.6,-.8],{on:1,off:.3,dx:40,dy:-540,col:h.C.danger})}},
 {say:['Motors draw two kinds of power.','Orange does the work, and blue just swings back and forth.','Both load the wire, causing heat and lost voltage.'],show:'wire',size:5,hold:.3,
  cam:[[2.6,1.9,10.6,.5,1.1,0,34],[.6,1.8,11.2,0,1.2,0,34],[-.9,1.9,10.8,0,1.2,0,34]],
  act(s,f){s.flow(f.T,0)},
  draw(h,f,s){s.glow(h,f.T,0,f.on(2,.8,.4));
   if(f.t<f.at[2])h.tag('Motor',[3.5,2.2,.4],{on:0,off:.2,dx:70,dy:-110});
   h.tag('Does the work',[-1.6,1.4,.05],{on:1,off:.1,dx:-90,dy:-190,col:h.C.power});
   h.tag('Swings back and forth',[-.4,1.02,.05],{on:1,off:1.3,dx:-110,dy:200,col:h.C.water});
   h.tag('Heat',[1.1,1.62,0],{on:2,off:.9,dx:40,dy:-170,col:h.C.danger});
   s.volt(h,f.on(2,.4,1.3),f.mix(100,s.pg.o.V0,f.on(2,1,1.6)))}},
 {say:['A capacitor supplies blue power from close by.','Less of it has to travel the whole line.'],show:'wire',size:5,fx:[['click',0,.9]],hold:.6,
  cam:[[-.9,1.9,10.8,0,1.2,0,34],[.5,1.7,10.7,.1,1.2,0,34],[.2,1.9,11.3,0,1.2,0,34]],
  act(s,f){s.e=f.on(0,.8,.4);s.flow(f.T,s.e)},
  draw(h,f,s){const w=s.Q-s.q*s.e,z=s.heatPart(w);
   s.glow(h,f.T,s.e,1);
   h.tag('Capacitor, cut open',[-.1,-.4,.35],{on:0,off:1.2,dx:-300,dy:20,col:h.C.water});
   h.tag('Less heat here',[-1.2,1.62,0],{on:1,off:.3,dx:60,dy:-100,col:h.C.good});
   h.bars([{label:'Blue power from substation',value:w,max:3.2,text:h.fmt(w,1)+' Mvar',col:h.C.water},{label:'Heat near substation, vs. no capacitor',value:z,max:1.09,text:h.fmt(100*z)+'%',col:h.C.danger}],{x:110,y:80,w:820,on:0})}},
 {say:['But where should it go?','Too close to the substation, it helps only a short stretch.','Too far out, it pushes too much blue power backward.'],show:'map',size:5,hold:.5,
  cam:[[-1.8,2,11.8,0,1.1,0,34],[-.4,1.9,12,0,1.1,0,34],[1.4,1.9,11.9,0,1.1,0,34]],
  act(s,f){s.map(f.mix(.12*f.on(1,1.2,.2),1,f.on(2,2,.1)))},
  draw(h,f,s){
   s.names(h,.1,.8);
   if(f.t>=f.at[1]){h.big(h.fmt(s.save(s.a),0)+' kW','line loss saved',{on:1,off:.2,x:110,y:220});
    s.chart(h,f.on(1,.4,.2),s.a,false,[0,50,100],[0,20,40],h.C.power)}
   h.tag('Too much flows backward',[1.9,-.55,.1],{on:2,off:1.9,dx:-360,dy:95,col:h.C.danger})}},
 {say:['The best spot is {69%|sixty nine percent} of the way out, saving {37 kilowatts|thirty seven kilowatts}.'],show:'map',size:5,hold:1.1,fx:[['rise',0,.1]],
  cam:[[1.4,1.9,11.9,0,1.1,0,34],[.6,1.8,11.5,0,1.1,0,34]],
  act(s,f){s.map(f.mix(1,s.pg.o.best/100,f.on(0,1.7,.1)))},
  draw(h,f,s){const col=f.t>1.8?h.C.good:h.C.ink;
   h.big(h.fmt(s.save(s.a),0)+' kW','line loss saved',{x:110,y:220,col});
   h.big(h.fmt(100*s.a,0)+'%','of the way out',{x:110,y:430,size:80,col});
   s.chart(h,1,s.a,true,[0,69,100],[0,20,37],f.t>1.8?h.C.good:h.C.power);
   s.names(h,0,0);
   h.tag('A little backflow is OK here',[.9,-.3,.17],{on:0,off:2.3,dx:-360,dy:130,col:h.C.good})}},
 {say:['Now the far end has {96.5%|ninety six point five percent}.'],show:'plant',size:5,hold:.8,
  cam:[[4,2.7,11.9,-.2,2,0,34],[4.5,2.7,11.3,-.1,2,0,34]],
  act(s,f){s.pl(f.T);s.up=f.on(0,1.4,.3)},
  draw(h,f,s){const v=f.mix(s.pg.o.V0,s.pg.o.V1,s.up),col=v>=95?h.C.good:h.C.danger;
   h.big(h.fmt(v,1)+'%','far end voltage, limit 95%',{x:110,y:200,size:100,col});
   h.tag('Last house',[3.42,.6,-.8],{on:0,off:.1,dx:150,dy:-90,col});
   h.tag('Capacitor, 69% of the way',[1.57,1.26,.34],{on:0,off:.5,dx:50,dy:-410,col:h.C.water})}},
 {say:['Put the help near the load, but not at the end.'],show:'plant',size:5,hold:1.6,
  cam:[[4.5,2.7,11.3,-.1,2,0,34],[1.5,3.2,12.6,-.3,1.7,0,34]],
  act(s,f){s.pl(f.T)},
  draw(h,f){
   // extra dark layer behind the end text, so the small line under it is easy to read
   const c=h.ctx,al=.68*f.smooth(f.clamp((f.t-.4)/.9));
   if(al>.005){c.save();c.globalAlpha=al;c.fillStyle='#05080d';c.fillRect(0,0,1920,1080);c.restore()}
   h.end('Near the load, but not at the very end.')}}
]};
