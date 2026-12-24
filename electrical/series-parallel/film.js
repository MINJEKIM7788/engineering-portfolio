// Film: why pulling one lamp out makes the other one brighter.
window.FILM={/*world*/mood:'night',place:'lamps',
title:'Why one lamp changes the other',
build(k,u){const {PI}=u,s={};
 // the page's board twice on one stage: both lamps in, and lamp 2 pulled out
 k.set('plant',g=>{
  s.pg=u.page();s.plantA=s.pg.build();s.A=g.children.slice();
  s.pgB=u.page({R2:1e9});s.plantB=s.pgB.build();s.B=g.children.slice(s.A.length);
  s.plantA(.5);s.plantB(.5);s.lift=[];const taken=new Set();
  for(const n of s.B)n.traverse(q=>{
   if(taken.has(q.parent)){taken.add(q);return}
   let x=q.position.x,y=q.position.y,z=q.position.z;
   if(Math.abs(x-2.15)<.01&&Math.abs(y-.24)<.002){q.visible=false;return}
   if(q.geometry&&q.geometry.computeBoundingBox){q.geometry.computeBoundingBox();const b=q.geometry.boundingBox;
    if(b){x+=(b.min.x+b.max.x)/2;y+=(b.min.y+b.max.y)/2;z+=(b.min.z+b.max.z)/2}}
   if(Math.abs(x-2.15)<.5&&Math.abs(z-.35)<.5&&y>.42&&y<2){
    s.lift.push([q,q.position.y]);taken.add(q);
    if(q.scale.x<.3&&Math.abs(q.scale.x-q.scale.y)<1e-6)q.visible=false}
  })});
 s.board=(T,open,up)=>{s.plantA(T);s.plantB(T);
  s.A.forEach(q=>{q.visible=!open});s.B.forEach(q=>{if(!s.lift.some(a=>a[0]===q))q.visible=open&&!s.dead.includes(q)});
  s.lift.forEach(a=>{a[0].position.y=a[1]+up;if(s.B.includes(a[0]))a[0].visible=open&&!s.dead.includes(a[0])})};
 s.dead=[];for(const n of s.B)n.traverse(q=>{if(!q.visible)s.dead.push(q)});

 // the series resistor, large, with the current of both lamps on its winding
 const hx=(p,r)=>{const a=p*9*2*PI;return [-2.2+4.4*p,r*Math.cos(a),r*Math.sin(a)]};
 k.set('wire',()=>{
  k.cyl(.96,5.4,'white',0,0,0,'x');
  const p=[];for(let i=0;i<=216;i++)p.push(hx(i/216,1.05));k.tube(p,.1,'copper');
  for(const e of [-1,1]){k.pipe(1.16,.96,.36,'steel',e*2.45,0,0,'x');k.cyl(.2,.7,'brass',e*3.0,0,0,'x');
   k.box(.24,1,.9,'darkSteel',e*2.45,-1.55,0);k.box(.8,.14,1.3,'darkSteel',e*2.45,-2.08,0)}
  k.box(7.2,.16,2.6,'wood',0,-2.23,0);
  s.o1=k.dots(36,.13,'glow:#ff9a2e');s.o2=k.dots(24,.13,'glow:#4aa8ff');s.heat=k.light(0,1.8,2.2,'#ff8a3a')});
 s.wind=T=>{let a=0,b=0;for(let i=0;i<60;i++){const c=hx((i/60+T*.02)%1,1.2),d=i%5%2===0?s.o1[a++]:s.o2[b++];d.position.set(c[0],c[1],c[2])}};

 // voltage drawn as height: 0.4 units for each volt
 const Y=V=>-1.7+.4*V,X={b:-3.1,r0:-2.1,r1:-.5,a:.8,c:2.5};s.Y=Y;
 k.set('hill',()=>{
  k.box(8,.15,2.6,'grey',-.1,-2,-.2);
  k.cyl(.5,2.6,'black',X.b,-.6,-.65,'y');k.cyl(.5,.95,'yellow',X.b,1.175,-.65,'y');k.cyl(.18,.2,'brass',X.b,1.75,-.65,'y');
  k.cyl(.04,X.c-X.b,'copper',(X.c+X.b)/2,Y(0),0,'x');
  k.cyl(.04,3.6,'copper',X.b,.1,0,'y');
  k.cyl(.04,X.r0-X.b,'copper',(X.r0+X.b)/2,Y(9),0,'x');
  s.shelf=k.group(0,0,0);
  k.cyl(.04,X.c-X.r1,'copper',(X.c+X.r1)/2,0,0,'x',s.shelf);
  k.box(X.c-X.r1+.4,.08,.75,'blue',(X.c+X.r1)/2,-.1,-.55,s.shelf);
  s.mark=k.box(X.c-X.r1+.4,.03,.05,'orange',(X.c+X.r1)/2,Y(6.353),-.1);
  s.res=k.line('copper');s.ln=[0,1,2,3].map(()=>k.line('copper'));
  s.bulb=[0,1].map(()=>{const g=k.group(0,0,0),b={g,rays:[]};
   k.sphere(.36,'glass',0,0,0,g);b.core=k.sphere(.3,'glow:#ffc04d',0,0,0,g);
   for(const e of [-1,1])k.cyl(.13,.16,'brass',0,e*.38,0,'y',g);
   k.cyl(.02,.7,'steel',0,0,0,'y',g);
   for(const a of [50,90,130,-50,-90,-130]){const r=k.group(0,0,0,g);r.rotation.z=a*PI/180;b.rays.push(k.cyl(.03,.4,'glow:#ff9d1e',0,.6,0,'y',r))}
   return b});
  s.dm=k.dots(22,.085,'glow:#ffd34d');s.d1=k.dots(5,.085,'glow:#ffd34d');s.d2=k.dots(11,.085,'glow:#ffd34d')});
 const flow=(dots,p,dist)=>{const L=[];let sum=0;
  for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L.push(d);sum+=d}
  dots.forEach((q,i)=>{let r=(dist+i*sum/dots.length)%sum,j=0;
   for(;j<L.length-1&&r>L[j];j++)r-=L[j];
   const e=Math.min(1,r/L[j]);q.position.set(p[j][0]+(p[j+1][0]-p[j][0])*e,p[j][1]+(p[j+1][1]-p[j][1])*e,0)})};
 // VL lamp voltage, plain: wire in place of the resistor, out: 0..1 lamp 2 pulled away, dm d1 d2: distance moved by the dots
 s.pose=(VL,plain,out,dm,d1,d2)=>{const y0=Y(0),yL=Y(VL),y9=Y(9),mid=(y0+yL)/2,gone=out>0;
  s.shelf.position.y=yL;s.mark.visible=false;
  const p=[];
  if(plain)p.push([X.r0,y9,0],[(X.r0+X.r1)/2,(y9+yL)/2,0],[X.r1,yL,0]);
  else{const dx=X.r1-X.r0,dy=yL-y9,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
   for(let i=0;i<=160;i++){const e=i/160,a=e*10*2*PI,r=.2*Math.min(1,e*12,(1-e)*12);p.push([X.r0+dx*e+nx*r*Math.cos(a),y9+dy*e+ny*r*Math.cos(a),r*Math.sin(a)])}}
  s.res.make(p,plain?.04:.032);
  [X.a,X.c].forEach((x,j)=>{s.ln[j*2].make([[x,yL,0],[x,mid+.42,0]],.04);s.ln[j*2+1].make([[x,mid-.42,0],[x,y0,0]],.04);
   const b=s.bulb[j],o=j?out:0,P=VL*VL/(j?18:12),q=Math.pow(P,2.5),f=q/(q+13),lit=!(j&&gone);
   b.g.position.set(x+.6*o,mid,1.2*o);b.core.visible=lit;const c=(.05+.24*f)/.3;b.core.scale.set(c,c,c);
   b.rays.forEach(r=>{r.visible=lit;r.scale.set(1,f,1);r.position.set(0,.44+.2*f,0)})});
  flow(s.dm,[[X.a,y0],[X.b,y0],[X.b,y9],[X.r0,y9],[X.r1,yL],[X.a,yL]],dm);
  flow(s.d1,[[X.a,yL],[X.a,y0]],d1);
  flow(s.d2,[[X.a,yL],[X.c,yL],[X.c,y0],[X.a,y0]],d2);
  s.d2.forEach(q=>{q.visible=!gone})};
 s.V0=s.pg.o.VL;s.V1=7.2;s.K=1.6;
 return s},
shots:[
 {say:['Pull out one lamp, and the other gets brighter.','Nothing else was changed, so why?'],show:'plant',size:5,fx:[['click',0,.9]],
  cam:[[-1.2,4.6,9.8,-1.9,.6,0,35],[.2,4.2,8.8,-.9,.8,0,35],[1,3.8,7.8,-.3,.9,0,35]],
  act(s,f){const t=f.t-f.at[0]-.9;s.board(f.T,t>0,1.05*f.smooth(f.clamp(t/1.3)))},
  draw(h,f){h.title('Two lamps, one resistor','Why removing one lamp changes the other')}},
 {say:['Current leaves the battery, passes one resistor, then splits between the lamps.','Lamp one takes {0.53 amps|zero point five three amps}, and lamp two takes {0.35|zero point three five}.'],show:'plant',size:5,
  cam:[[-2.2,4.4,8.8,-.8,.5,0,34],[-.8,4.8,8.8,-.5,.5,0,34],[.4,4.8,8.7,-.3,.5,0,34]],
  act(s,f){s.board(f.T,false,0)},
  draw(h,f){h.big('0.88 A','from the battery',{on:0,off:.3,x:110,y:220});
   h.tag('Series resistor',[-1.45,1.05,-1.05],{on:0,off:1.6,dx:20,dy:-150,until:1});
   h.tag('Lamp 1: 0.53 A',[.45,1.54,-.35],{on:1,off:.3,dx:-60,dy:-170,col:h.C.power});
   h.tag('Lamp 2: 0.35 A',[2.4,1.4,.35],{on:1,off:2.2,dx:130,dy:-130,col:h.C.water})}},
 {say:['The resistor has to carry the current for both.','More current means it uses up more voltage.'],show:'wire',size:4.5,
  cam:[[-3.6,2.4,10.6,-2,-.4,0,34],[-1.4,2.2,10.9,-2,-.4,0,34],[.2,2,10.7,-2,-.4,0,34]],
  act(s,f){s.wind(f.T);s.heat.intensity=7*f.on(1,1.2)},
  draw(h,f){h.big('0.88 A','through the resistor',{on:0,off:.4,x:110,y:220});
   h.big('2.65 V','used by the resistor',{on:1,off:.6,x:110,y:430,size:80,col:h.C.danger});
   h.note('Orange: lamp 1 current',{on:0,off:1,x:110,y:620,align:'left',size:30,col:h.C.power});
   h.note('Blue: lamp 2 current',{on:0,off:1.4,x:110,y:670,align:'left',size:30,col:h.C.water})}},
 {say:['Think of voltage as height.','The battery lifts to {9 volts|nine volts}, the resistor drops some, and each lamp gets {6.35|six point three five}.'],show:'hill',size:4.5,
  cam:[[-2.6,1.8,11.8,-.3,-.3,0,34],[-.6,1.5,12,-.3,-.3,0,34],[.8,1.4,12,-.3,-.3,0,34]],
  act(s,f){const o=s.pg.o,d=s.K*f.T;s.pose(s.V0,false,0,d*o.I,d*o.I1,d*o.I2)},
  draw(h,f,s){h.tag('9 V',[-3.1,s.Y(9),0],{on:1,off:.5,dx:-120,dy:-70,col:h.C.good});
   h.tag('Resistor drops 2.65 V',[-1.3,s.Y(7.7),0],{on:1,off:2,dx:120,dy:-150,col:h.C.danger});
   h.tag('6.35 V for each lamp',[2.2,s.Y(s.V0),0],{on:1,off:3.8,dx:110,dy:-110,col:h.C.power})}},
 {say:['Now take lamp two away.','Less current flows, the resistor drops less, and lamp one rises to {7.2 volts|seven point two volts}.'],show:'hill',size:4.5,hold:.4,fx:[['click',0,.8],['rise',1,.2]],
  cam:[[.6,1.4,12,-1.5,-.3,0,34],[-.4,1.5,11.9,-1.6,-.3,0,34],[-1,1.6,11.8,-1.6,-.3,0,34]],
  act(s,f){const a=f.at[0]+.8,D=f.at[1]+2.4-a,w=f.clamp((f.t-a)/D),W=D*w*w/2+Math.max(0,f.t-a-D);
   s.w=w;s.vl=f.mix(s.V0,s.V1,w);s.i=(9-s.vl)/3;
   const o=s.pg.o,d=s.K;
   s.pose(s.vl,false,f.smooth(f.clamp((f.t-a)/1.2)),d*(o.I*f.t+(.6-o.I)*W),d*(o.I1*f.t+(.6-o.I1)*W),d*o.I2*f.t);
   s.mark.visible=w>0},
  draw(h,f,s){h.big(h.fmt(s.vl,2)+' V','lamp 1 voltage',{x:110,y:220,col:h.C.power});
   h.big(h.fmt(s.i,2)+' A','battery current',{x:110,y:430,size:80});
   h.big(h.fmt(9-s.vl,2)+' V','used by the resistor',{x:110,y:620,size:80,col:h.C.danger});
   if(s.w>=1)h.tag('Was 6.35 V',[2.6,s.Y(s.V0),-.1],{on:1,off:2.4,dx:90,dy:110})}},
 {say:['With no resistor, lamp one would get {9 volts|nine volts} either way.'],show:'hill',size:4.5,hold:.5,
  cam:[[-.6,1.6,11.9,-1.6,-.3,0,34],[.8,1.5,12,-1.6,-.3,0,34]],
  act(s,f){const a=f.d*.5,e=Math.max(0,f.t-a),b=Math.min(f.t,a),d=s.K;
   s.pose(9,true,f.smooth(f.clamp(e/1.1)),d*(1.25*b+.75*e),d*.75*f.t,d*.5*f.t)},
  draw(h,f,s){h.big('9 V','lamp 1 voltage',{x:110,y:220,col:h.C.good});
   h.note(f.t<f.d*.5?'Lamp 2 in':'Lamp 2 out',{x:110,y:420,align:'left',size:44});
   h.tag('No resistor',[-1.3,s.Y(9),0],{on:0,off:.3,dx:70,dy:-90})}},
 {say:['Lamps that share a resistor affect each other.'],show:'plant',size:5,hold:1.6,fx:[['click',0,1.4]],
  cam:[[1.6,3.8,7.6,.4,.8,0,34],[-.6,4.8,9.4,0,.5,0,34]],
  act(s,f){s.board(f.T,f.t<1.4,1.05*(1-f.smooth(f.clamp(f.t/1.4))))},
  draw(h){h.end('Lose one lamp, and the other gets more voltage.')}}
]};
