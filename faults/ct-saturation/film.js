window.FILM={title:'The ring that ran out of iron',music:'tension',mood:'studio',
build(k,u){const {PI,mix,clamp}=u,TAU=2*PI,s={};
 // ---------- the fault: current with full DC offset, X/R = 12, angle th in radians ----------
 s.p=th=>th<=0?0:Math.exp(-th/12)-Math.cos(th);
 s.qp=th=>th<=0?0:12*(1-Math.exp(-th/12))-Math.sin(th);
 // flux (limit 20), highest flux so far, and copied current for a core with saturation number Ns
 const sim=Ns=>{const kf=Ns/13,N=6000,end=12*TAU,dt=end/N,L=[0],I=[0],P=[0];let lam=0,top=0;
  for(let i=1;i<=N;i++){const nx=Math.max(-20,Math.min(20,lam+kf*s.p((i-.5)*dt)*dt));I.push((nx-lam)/(kf*dt));L.push(nx);lam=nx;top=Math.max(top,Math.abs(nx));P.push(top)}
  const at=(A,th)=>{if(th<=0)return 0;const x=Math.min(N-1.001,th/dt),i=Math.floor(x);return mix(A[i],A[i+1],x-i)};
  return {kf,l:th=>at(L,th),i:th=>at(I,th),m:th=>at(P,th)}};
 s.small=sim(65);s.large=sim(8.125);
 // ---------- one current transformer: core, field lines, winding, copper bar ----------
 const ct=c=>{const o={n:c.n},x=c.x||0,ro=c.ro,ri=c.ri,d=c.d,rm=(ro+ri)/2,a=(ro-ri)/2+.1,b=d/2+.1;
  // the same iron twice: bare steel, and red for the moments when it is full
  o.iron=k.pipe(ro,ri,d,'metal:#7d8994:.4',x,0,0,'z');
  o.hot=k.pipe(ro,ri,d,'paint:#e03a22:.4',x,0,0,'z');o.hot.visible=false;
  // field lines, drawn counterclockwise: right for a current that comes towards the camera
  o.lines=[];for(let i=0;i<c.n;i++){const r=mix(ri,ro,(i+.5)/c.n),pts=[];for(let j=0;j<=72;j++){const w=PI*.5+j*TAU/72;pts.push([x+r*Math.cos(w),r*Math.sin(w),d/2+.015])}
   o.lines.push(k.pulse(pts,c.lr||.018,'#6fd2ff',{n:7,gain:5,base:.4,len:.5,seg:170}))}
  // one wire: lead, winding round the iron, lead
  const pw=v=>Math.sign(v)*Math.sqrt(Math.abs(v)),pts=c.lead0.map(q=>q.slice()),M=c.turns*16;
  for(let i=0;i<=M;i++){const w=mix(c.a0,c.a1,i/M),f=i/16*TAU,r=rm+a*pw(Math.cos(f));pts.push([x+r*Math.cos(w),r*Math.sin(w),b*pw(Math.sin(f))])}
  c.lead1.forEach(q=>pts.push(q.slice()));
  o.sec=k.pulse(pts,c.wr,'#ffd24a',{n:16,gain:5,base:.4,len:.45,seg:640});
  // the copper bar, with a light on its end that grows with the current
  k.cyl(c.bar,4.4,'copper',x,0,-.9,'z');
  o.end=k.cyl(c.bar*.8,.03,'neon:#ff8a2a:2',x,0,1.31,'z');
  o.prim=[];for(let i=0;i<10;i++){const w=i*TAU/10,r=c.bar+.015;o.prim.push(k.pulse([[x+r*Math.cos(w),r*Math.sin(w),-3],[x+r*Math.cos(w),r*Math.sin(w),-1],[x+r*Math.cos(w),r*Math.sin(w),1.28]],.018,'#ff8a2a',{n:3,gain:6,base:.3}))}
  return o};
 // frac: how full the iron is, ph: movement of the field lines, ip and is: the two currents, qp and qs: how far the charge has moved
 s.pose=(o,q)=>{const fr=Math.abs(q.frac),full=fr>.97;
  o.lines.forEach((l,i)=>{const a=clamp(fr*o.n-i);l.run(q.ph,a);l.color(full?'#ffb09a':'#6fd2ff',.05+.55*a)});
  o.iron.visible=!full;o.hot.visible=full;
  const a=Math.min(1,Math.abs(q.is)),b=Math.min(1,Math.abs(q.ip));
  o.sec.run(20+q.qs*.35,a);o.prim.forEach(w=>w.run(20+q.qp*.3,.15+.85*b));o.end.scale.setScalar(.15+.85*b);
  if(o.meter)o.meter.scale.x=Math.max(.03,a)};
 // a fault at angle th, for one of the two cores
 s.fault=(o,sm,th,T)=>{const l=sm.l(th);s.pose(o,{frac:l/20,ph:20+T*.35,ip:s.p(th),is:sm.i(th),qp:s.qp(th),qs:l/sm.kf})};
 // the same, but the iron shows the highest level that the field has reached so far
 s.peak=(o,sm,th,T)=>s.pose(o,{frac:sm.m(th)/20,ph:20+T*.35,ip:s.p(th),is:sm.i(th),qp:s.qp(th),qs:sm.l(th)/sm.kf});

 // ---------- 1. the page's own model ----------
 k.set('page',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.bar=[];for(let i=0;i<8;i++){const w=i*TAU/8+.2,x=-1.4+.415*Math.cos(w),y=.25+.415*Math.sin(w);s.bar.push(k.pulse([[x,y,-1.8],[x,y,0],[x,y,1.8]],.016,'#ff8a2a',{n:3,gain:7,base:.35}))}
  s.wire=[-.15,.15].map(z=>{const p=[];for(let i=0;i<=14;i++){const q=i/14;p.push([.5+1.37*q,-.1-.2*q-1.2*q*(1-q),z])}return k.pulse(p,.046,'#ffd24a',{n:3,gain:6,base:.35})})});
 s.stage=(T,a)=>{s.plant(T);const c=Math.cos(2*T),v=Math.abs(Math.sin(2*T));
  s.bar.forEach(w=>w.run(20+.5*c,a*(.35+.65*v)));s.wire.forEach((w,j)=>w.run(20+(j?1:-1)*.45*c,a*(.35+.65*v)))};

 // ---------- 2. close-up along the bar, with the relay ----------
 k.set('ring',()=>{const o=s.ring=ct({ri:1.35,ro:2.15,d:.8,n:6,turns:11,a0:62*PI/180,a1:-32*PI/180,wr:.036,bar:.62,
   lead0:[[3.25,-.86,0],[2.95,-.2,.05],[2.8,.8,.05],[2.25,1.75,.05]],lead1:[[2.45,-1.45,.05],[2.82,-1.55,0]]});
  for(const x of [-1.1,1.1])k.round(.5,.96,.7,.05,'paint:#2b3742:.5',x,-2.3,0);
  k.round(4.2,.16,1.8,.04,'concrete',0,-2.86,0);
  // the relay: the green bar on its screen shows the size of the current it receives
  k.round(1.6,1.15,.6,.07,'paint:#2b3742:.45',3.6,-1.45,0);k.box(.3,.76,.3,'darkSteel',3.6,-2.4,0);k.round(1.8,.16,1.4,.04,'concrete',3.6,-2.86,0);
  k.box(1.24,.5,.03,'black',3.6,-1.27,.3);
  k.box(1.12,.38,.03,'matte:#123626:.4',3.6,-1.27,.315);
  o.meter=k.box(1,.2,.03,'neon:#4be07a:2',3.6,-1.27,.335);
  k.face(1.1,.26,(c,W,H)=>{c.fillStyle='#1a232c';c.fillRect(0,0,W,H);c.fillStyle='#dfe7ee';c.font='600 '+Math.round(H*.62)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('RELAY',W/2,H/2)},{px:512,glow:.6,x:3.6,y:-1.76,z:.315});
  for(const q of [[3.25,-.87],[2.8,-1.55]])k.sphere(.07,'brass',q[0],q[1],0)});

 // ---------- 3. two cores, the large one has eight times the cross-section ----------
 k.set('two',()=>{const make=(x,ro,d,n)=>{const R=ro+.45,A=w=>[x+R*Math.cos(w),R*Math.sin(w),.05];
   const o=ct({x,ri:.95,ro,d,n,turns:10,a0:60*PI/180,a1:-25*PI/180,wr:.028,lr:.017,bar:.45,
    lead0:[[x+1.85,-1.75,.05],A(-.5),A(-.05),A(.4),A(.85)],lead1:[[x+1.65,-1.35,.05],[x+1.62,-1.75,.05]]});
   const e=ro*.42,yb=-Math.sqrt(ro*ro-e*e)+.05,h=yb+2.12;
   for(const q of [-1,1])k.round(.34,h,Math.max(.34,d*.7),.04,'paint:#2b3742:.5',x+q*e,-2.12+h/2,0);
   k.round(4.3,.2,1.9,.05,'concrete',x,-2.2,0);k.round(.56,.36,.42,.04,'black',x+1.74,-1.93,.05);
   for(const q of [1.62,1.85])k.sphere(.05,'brass',x+q,-1.75,.05);
   return o};
  s.a=make(-2.5,1.25,.35,3);s.b=make(2.5,1.8,1,8)});
 return s},
shots:[
 {say:['When a power line fails, {12,000 amps|twelve thousand amps} can rush through.','This iron ring must warn the relay.','Can it get that wrong?'],show:'page',mood:'hall',size:5,blur:.008,hold:.3,fx:[['boom',0,.5]],
  cam:[[-8.2,2.7,10,-1,1,0,34],[-4.6,2.5,11.5,-.6,1,0,34],[-1.4,2.2,10.6,-.4,.75,0,34]],
  act(s,f){s.stage(f.T,f.mix(.12,1,f.on(0,.5,.5)))},
  draw(h){h.title('The ring that ran out of iron','Why a current transformer can show too little current')}},

 {say:['The current makes a magnetic field in the iron.','As it changes, it drives a small copy through the winding, just {50 amps|fifty amps}.'],show:'ring',size:4.5,blur:.006,hold:.3,
  cam:[[-3.2,1.9,9.8,1.5,-.15,0,34],[-1.6,1.5,10.4,1.8,-.15,0,34],[-.6,1.2,10.5,1.85,-.15,0,34]],
  act(s,f){const w=f.T*2.6,a=f.on(0,1,.5),b=f.on(1,.8,.2);
   s.pose(s.ring,{frac:.6*a*Math.sin(w),ph:20-.35*Math.cos(w),ip:Math.cos(w),is:b*Math.cos(w),qp:Math.sin(w),qs:Math.sin(w)})},
  draw(h){h.big('12,000 A','in the copper bar',{on:0,off:.2,x:1180,y:220,col:'#ff8a2a',size:104});
   h.big('50 A','in the winding',{on:1,off:1.6,x:1180,y:440,col:'#ffd24a',size:104});
   h.tag('Magnetic field',[-1.35,1.1,.42],{on:0,off:.9,dx:-150,dy:-170,col:'#6fd2ff'})}},

 {say:['A fault often starts off balance, pushed to one side.','So the field in the iron keeps building.'],show:'ring',size:4.5,blur:.006,hold:.3,fx:[['rise',1,.1]],
  cam:[[-.6,1.2,10.5,1.85,-.15,0,34],[-1.6,1,10.2,1.85,-.15,0,34]],
  act(s,f){const th=3*f.clamp((f.t-f.at[1]+.3)/Math.max(1,f.d-f.at[1]+.3));s.fault(s.ring,s.small,th,f.T)},
  draw(h,f,s){h.chart({x:1150,y:120,w:680,h:380,fn:c=>s.p(c*2*Math.PI),x0:0,x1:4,y0:-1.2,y1:2,xl:'cycles',yl:'Fault current',xt:[0,1,2,3,4],yt:[[0,'0']],upto:4*f.clamp((f.t-.3)/2.8),col:'#ff8a2a',fill:false,on:0,off:0});
   h.tag('Field builds up',[-1.35,1.1,.42],{on:1,off:.3,dx:-150,dy:-170,col:'#6fd2ff'});
   h.note('Slowed down',{on:1,off:.2,x:1640,y:760,size:28,col:h.C.dim})}},

 {say:['After about {10 ms|ten milliseconds}, this small core is full.','The copy collapses, but the fault keeps flowing.'],show:'ring',size:4.5,blur:.006,hold:.9,fx:[['off',1,0]],
  cam:[[-1.6,1,10.2,1.85,-.15,0,34],[-.4,.9,10.1,1.85,-.15,0,34],[.8,.9,10.3,1.85,-.15,0,34]],
  act(s,f){const a=f.at[1];s.th=f.t<a?f.mix(3,4,f.clamp(f.t/a)):4+(f.t-a)*3;s.fault(s.ring,s.small,s.th,f.T)},
  draw(h,f,s){h.scope({x:1150,y:110,w:680,h:420,title:'The fault and its copy',now:s.th,span:14,max:2,on:0,off:0,series:[{fn:x=>s.p(x),col:'#ff8a2a',label:'Fault, scaled'},{fn:x=>s.small.i(x),col:'#ffd24a',label:'Copy to relay'}]});
   h.big('10 ms','until the iron is full',{on:0,off:.6,x:1480,y:720,col:h.C.danger,size:88})}},

 {say:['Engineers use one number, and the limit is {20|twenty}.','The small core gets {65|sixty five}.','One with eight times the capacity gets about {8|eight}.'],show:'two',size:5.5,blur:.006,hold:.4,
  cam:[[-2.6,2.2,12.6,-.2,.72,0,34],[0,2,12.9,0,.72,0,34],[1.6,1.9,12.8,.1,.72,0,34]],
  // the small core stays just below full until its number is spoken, then it fills and stays marked as full
  act(s,f){const a=f.at[1]+.3,th=f.t<a?3.7*f.clamp(f.t/a):3.7+(f.t-a)*3.6;s.peak(s.a,s.small,th,f.T);s.peak(s.b,s.large,th,f.T)},
  draw(h,f){const show=f.on(0,.5,.1),a=f.on(0,.8,.9),b=f.on(1,1,.2),e=f.on(2,1,1);
   numberPanel(h,show,a,[{label:'Limit',value:20,q:a,digits:0,col:'#f4f8fb'},{label:'Small core, C100',value:65,q:b,digits:0,col:'#ff5a45'},{label:'Large core, C800',value:8.125,q:e,digits:1,col:'#4be07a'}]);
   h.tag('Full',[-3.5,.45,.2],{on:1,off:.4,dx:-150,dy:-110,col:h.C.danger});
   h.tag('41% of the limit',[2.75,1.7,.5],{on:2,off:1.2,dx:215,dy:-60,col:h.C.good});
   h.note('Field lines show',{on:0,off:.6,x:165,y:760,size:26,col:h.C.dim});
   h.note('the peak so far',{on:0,off:.6,x:165,y:796,size:26,col:h.C.dim})}},

 {say:['Same fault, but now the copy stays whole.'],show:'two',size:5.5,blur:.006,hold:1.2,fx:[['good',0,1]],
  cam:[[1.6,1.9,12.8,.1,.72,0,34],[.6,1.9,12.9,0,.72,0,34]],
  act(s,f){s.th=7+f.t*3.6;s.fault(s.a,s.small,s.th,f.T);s.fault(s.b,s.large,s.th,f.T)},
  draw(h,f,s){const w={y:60,w:580,h:270,now:s.th,span:15,max:2,on:0,off:0};
   h.scope({...w,x:330,title:'Copy from the small core',series:[{fn:x=>s.small.i(x),col:h.C.danger,label:'C100'}]});
   h.scope({...w,x:1010,title:'Copy from the large core',series:[{fn:x=>s.large.i(x),col:h.C.good,label:'C800'}]})}},

 {say:['The ring tells the truth only until it is full.'],show:'page',mood:'hall',size:5,blur:.008,hold:1.6,
  cam:[[-3.6,1.5,5.6,-.7,-.1,0,34],[-1.6,1.9,7.8,-.1,-.15,0,34],[-.4,2.3,9.6,.2,-.2,0,34]],
  act(s,f){s.stage(f.T,1)},
  draw(h){h.end('Size the iron for the worst fault, and the relay sees all of it.')}}
]};
// The saturation number of each core as a bar, with a line at the limit that runs down through all rows.
function numberPanel(h,show,mark,rows){
 if(show<=0)return;
 const c=h.ctx,X=470,Y=40,W=930,H=268,x0=800,full=460,y0=134,step=58,font='px "Helvetica Neue", Arial, sans-serif';
 c.save();c.globalAlpha=show;c.shadowBlur=0;
 c.fillStyle='rgba(9,15,21,0.82)';c.fillRect(X,Y,W,H);
 c.strokeStyle='rgba(255,255,255,0.16)';c.lineWidth=1.5;c.strokeRect(X,Y,W,H);
 c.textBaseline='middle';
 c.textAlign='left';c.fillStyle='#ffffff';c.font='700 36'+font;c.fillText('Saturation number',X+32,Y+42);
 c.textAlign='right';c.fillStyle='#b4c1cc';c.font='500 26'+font;c.fillText('above 20, the iron fills up',X+W-32,Y+43);
 rows.forEach((r,i)=>{const y=y0+i*step;
  c.globalAlpha=show;
  c.textAlign='left';c.fillStyle='#e6edf3';c.font='500 29'+font;c.fillText(r.label,X+32,y);
  c.fillStyle='rgba(255,255,255,0.10)';c.fillRect(x0,y-13,full,26);
  if(r.q>.02){c.fillStyle=r.col;c.fillRect(x0,y-13,full*r.value*r.q/65,26);
   c.globalAlpha=show*Math.min(1,r.q*3);c.textAlign='right';c.font='700 38'+font;c.fillText(h.fmt(r.value*r.q,r.digits),X+W-32,y)}});
 if(mark>.02){const x=x0+full*20/65,top=y0-20,bottom=y0+2*step+22;
  c.globalAlpha=show*mark;c.lineCap='butt';
  c.strokeStyle='rgba(9,15,21,0.9)';c.lineWidth=9;c.beginPath();c.moveTo(x,top);c.lineTo(x,top+(bottom-top)*mark);c.stroke();
  c.strokeStyle='#ffffff';c.lineWidth=4;c.beginPath();c.moveTo(x,top);c.lineTo(x,top+(bottom-top)*mark);c.stroke()}
 c.restore();
}
