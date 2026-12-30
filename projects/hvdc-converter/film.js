window.FILM={title:'One-way gates',music:'wonder',mood:'dusk',
build(k,u){const {PI,mix,smooth,clamp}=u,s={},rad=PI/180,mod=(a,b)=>((a%b)+b)%b,OR='#ff8a2a';
 // ---------- physics of one six-valve bridge, angles in degrees ----------
 const ov=al=>Math.acos(Math.cos(al*rad)-2*10*1.5/(Math.SQRT2*210))/rad-al;
 const e=(i,th)=>Math.sin((th-120*i)*rad);
 const rail=(ph,first,th,w)=>{const n=Math.floor(ph/120),c=mod(n+first,3),p=mod(n+first-1,3);return (ph-120*n)<w?(e(c,th)+e(p,th))/2:e(c,th)};
 // DC voltage of one bridge in kV
 s.v1=(th,al)=>{const w=ov(al),ph=th-30-al;return Math.SQRT2*210*(rail(ph,0,th,w)-rail(ph-60,2,th,w))/Math.sqrt(3)};
 s.v2=(th,al)=>s.v1(th-30,al);
 // average, lowest and highest value of a DC voltage, and its swing as a share of the average
 const stat=fn=>{let a=0,lo=1e9,hi=-1e9;const n=1200;for(let i=0;i<n;i++){const v=fn(i*60/n);a+=v/n;lo=Math.min(lo,v);hi=Math.max(hi,v)}return {avg:a,lo:100*lo/a,hi:100*hi/a,pct:Math.round(100*(hi-lo)/a)}};
 s.r1=stat(x=>s.v1(x,15));s.r2=stat(x=>s.v1(x,15)+s.v2(x,15));
 // current in valve n, from 0 to 1
 const cur=(n,th,al)=>{const w=ov(al),ph=mod(th-30-al-(n-1)*60,360);return ph<w?ph/w:ph<120?1:ph<120+w?1-(ph-120)/w:0};

 // ---------- 1. the valve hall ----------
 k.set('hall',()=>{s.pg=u.page();s.plant=s.pg.build();
  s.hac=[];for(const tx of [-3.45,-2.4])[.3,-.2,-.7].forEach((z,i)=>s.hac.push({i,w:k.pulse([[tx-.2,1.33,z],[tx-.2,.8,z],[tx-.2,.2,z],[tx-.2,-.34,z]],.026,'#58b4ff',{n:2,gain:6,base:.4})}));
  const zv=[.1,-.4,-.9],yS=[.5,.65,.8],yD=[-.8,-.65,-.5];
  for(let i=0;i<3;i++){const z=zv[i];
   s.hac.push({i,w:k.pulse([[-3.25,-.34,z],[-3.02,0,z],[-2.55,yS[i]-.14,z],[-1.97,yS[i],z]],.033,'#58b4ff',{n:2,gain:6,base:.4})});
   s.hac.push({i,w:k.pulse([[-2.2,-.34,z],[-2.07,-.42,z],[-1.97,yD[i],z]],.033,'#58b4ff',{n:1,gain:6,base:.4})})}
  s.hdc=[k.pulse([[-.7,-1.45,0],[.5,-1.45,0],[1.7,-1.45,0],[2.96,-1.45,0]],.05,OR,{n:4,gain:6,base:.4}),
   k.pulse([[2.96,-1.45,0],[3.08,-1.28,.06],[3.14,-.7,.3],[3.5,-.2,.5],[3.9,-.2,.5]],.05,OR,{n:2.4,gain:6,base:.4})]});
 s.hall=(T,ac,dc)=>{s.plant(T);for(const a of s.hac){const p=T*3.2-a.i*2*PI/3;a.w.run(10-.6*Math.cos(p),ac*(.25+.75*Math.abs(Math.sin(p))))}for(const w of s.hdc)w.run(T*.9,dc)};

 // ---------- 2. one thyristor, opened up ----------
 k.set('valve',()=>{
  k.cyl(1,.7,'copper',0,-.75,0,'y');k.cyl(.55,.55,'copper',0,-1.36,0,'y');
  const prof=[[1.04,-1.04],[1.26,-1.04]];for(let i=0;i<4;i++){const y=-.98+i*.14;prof.push([1.26,y],[1.4,y+.04],[1.4,y+.07],[1.26,y+.11])}prof.push([1.26,-.41],[1.04,-.41],[1.04,-1.04]);
  k.lathe(prof,'porcelain',0,0,0,'y');
  k.pipe(1.48,1,.06,'metal:#aab4bd:.3',0,-1.08,0,'y');k.pipe(1.3,1.03,.03,'metal:#aab4bd:.3',0,-.4,0,'y');
  // silicon wafer with its gate in the middle
  const w=s.wafer=k.group(0,-.37,0);k.cyl(1,.05,'metal:#46566b:.18',0,0,0,'y',w);k.pipe(1.03,.97,.07,'metal:#c3ccd4:.3',0,0,0,'y',w);
  k.cyl(.09,.03,'gold',0,.035,0,'y',w);k.ring(.17,.012,'gold',0,.03,0,'y',w);k.ring(.55,.008,'gold',0,.03,0,'y',w);
  for(let i=0;i<6;i++){const g=k.group(0,.03,0,w);g.rotation.y=i*PI/3;k.box(.62,.012,.02,'gold',.5,0,0,g)}
  s.ringOn=k.ring(1.06,.02,'neon:#5dff9a:3',0,0,0,'y',w);s.ringOff=k.ring(1.06,.024,'neon:#ff4030:4',0,0,0,'y',w);
  s.gwG=k.group(0,0,0,w);s.gw=k.pulse([[2.8,.3,.5],[1.6,.22,.35],[.8,.1,.15],[0,.06,0]],.022,'#7dffb0',{n:2,gain:8,base:.35,in:s.gwG});
  // upper copper contact
  const c=s.cap=k.group(0,-.34,0);k.cyl(.95,.5,'copper',0,.25,0,'y',c);k.pipe(1.42,.94,.06,'metal:#aab4bd:.3',0,.14,0,'y',c);k.cyl(.55,.45,'copper',0,.7,0,'y',c);
  for(let i=0;i<8;i++){const a=i*PI/4;k.cyl(.045,.05,'steel',1.2*Math.cos(a),.19,1.2*Math.sin(a),'y',c)}
  s.flow=k.drops(120,.034,'neon:'+OR+':4');s.back=k.drops(80,.034,'neon:#ff4030:3')});

 // ---------- 3. the bridge as a real circuit ----------
 k.set('bridge',()=>{const X=[-1.3,.3,1.9],M=[.3,0,-.3];
  const valve=(x,y,p)=>{const g=k.group(x,y,0,p),lit=k.group(0,0,0,g);
   for(const d of [-1,1])k.cyl(.43,.06,'metal:#7c8792:.35',0,d*.43,0,'y',g);
   for(let j=0;j<4;j++){const h=-.27+j*.18;k.cyl(.3,.1,'aluminium',0,h,0,'y',g);k.ring(.32,.02,'neon:'+OR+':4',0,h,0,'y',lit)}
   for(let j=0;j<5;j++)k.cyl(.23,.08,'porcelain',0,-.36+j*.18,0,'y',g);
   for(let j=0;j<3;j++){const a=PI/2+PI/3+j*2*PI/3;k.cyl(.022,.84,'orange',.385*Math.cos(a),0,.385*Math.sin(a),'y',g)}
   k.cone(.09,.004,.22,'neon:'+OR+':4',.6,0,0,'y',lit);return lit};
  const mk=(y0,col)=>{const g=k.group(0,y0,0),o={g,ac:[],up:[],lo:[],lu:[],ll:[]},P=(pts,r,c,n)=>k.pulse(pts,r,c,{n,gain:6,base:.32,in:g});
   k.round(.12,3.9,2.3,.04,'paint:#2b3742:.5',-3.4,0,-.7,g);k.round(.12,3.9,1.5,.04,'paint:#2b3742:.5',3.5,0,-.35,g);
   const ac=[[[-4.4,.3,0],[-3.4,.3,0],[-2.3,.3,0],[-1.3,.3,0]],
    [[-4.4,0,-.7],[-3,0,-.7],[-1.6,0,-.7],[-.5,0,-.66],[.3,0,0]],
    [[-4.4,-.3,-1.4],[-2.5,-.3,-1.4],[-.6,-.3,-1.4],[.9,-.3,-1.3],[1.9,-.3,0]]];
   for(let i=0;i<3;i++){const x=X[i],z=-.7*i;
    k.box(.08,3.8,.08,'darkSteel',x,0,-.52,g);for(const y of [-1.75,1.75])k.cyl(.05,.46,'porcelain',x,y,-.27,'z',g);
    for(let j=0;j<4;j++)k.cyl(.12-.012*j,.045,'porcelain',-3.28+j*.09,M[i],z,'x',g);
    o.ac.push(P(ac[i],.035,col,2+i));
    o.up.push(P([[x,M[i],0],[x,(M[i]+1.75)/2,0],[x,1.75,0]],.04,OR,1.2));
    o.lo.push(P([[x,-1.75,0],[x,(M[i]-1.75)/2,0],[x,M[i],0]],.04,OR,1.2));
    o.lu.push(valve(x,1,g));o.ll.push(valve(x,-1,g));k.sphere(.075,'copper',x,M[i],0,g)}
   const seg=(a,b,y)=>P([[a,y,0],[(a+b)/2,y,0],[b,y,0]],.045,OR,1);
   o.t0=seg(X[0],X[1],1.75);o.t1=seg(X[1],X[2],1.75);o.b1=seg(X[2],X[1],-1.75);o.b0=seg(X[1],X[0],-1.75);return o};
  s.br=[mk(0,'#58b4ff'),mk(-4,'#5fe08a')];
  const bush=(y,p)=>{for(let j=0;j<4;j++)k.cyl(.13-.014*j,.045,'porcelain',3.39-j*.09,y,0,'x',p)};
  const L=(pts,n,p)=>k.pulse(pts,.045,OR,{n,gain:6,base:.32,in:p});
  s.one=k.group(0,0,0);s.two=k.group(0,0,0);const all=k.group(0,0,0);
  bush(1.75,all);bush(-1.75,s.one);bush(-5.75,s.two);
  s.out=L([[1.9,1.75,0],[2.7,1.75,0],[3.5,1.75,0]],1,all);
  s.ret1=L([[3.5,-1.75,0],[2.7,-1.75,0],[1.9,-1.75,0]],1,s.one);
  s.ret2=L([[3.5,-5.75,0],[2.7,-5.75,0],[1.9,-5.75,0]],1,s.two);
  s.link=L([[1.9,-2.25,0],[2.4,-2.22,0],[2.55,-2,0],[2.4,-1.78,0],[1.9,-1.75,0]],1,s.two)});
 const UP=[1,3,5],LO=[4,6,2];
 s.pose=(T,al,both)=>{const run=T*1.1;s.br[1].g.visible=both;s.two.visible=both;s.one.visible=!both;
  s.br.forEach((o,b)=>{const th=T*70-b*30,a=UP.map(n=>cur(n,th,al)),c=LO.map(n=>cur(n,th,al));
   for(let i=0;i<3;i++){o.lu[i].visible=a[i]>.03;o.ll[i].visible=c[i]>.03;o.up[i].run(run,a[i]);o.lo[i].run(run,c[i]);
    const d=a[i]-c[i];o.ac[i].run(d>=0?run:200-run,Math.abs(d))}
   o.t0.run(run,a[0]);o.t1.run(run,clamp(a[0]+a[1],0,1));o.b1.run(run,clamp(c[0]+c[1],0,1));o.b0.run(run,c[0])});
  s.out.run(run,1);s.ret1.run(run,1);s.ret2.run(run,1);s.link.run(run,1)};

 // ---------- motion of the opened thyristor ----------
 s.open=(f)=>{const q=f.on(0,1.5,.3),tg=f.at[1]+.7,ts=f.at[2]+.6;
  s.wafer.position.y=mix(-.37,.1,q);s.cap.position.y=mix(-.34,.6,q);s.gwG.visible=q>.6;
  const live=f.t>=tg&&f.t<ts;s.ringOn.visible=live;s.ringOff.visible=f.t>=ts;
  s.gw.run(f.t*1.3,f.on(1,.25,.1)*(1-f.on(1,.6,1.4)));
  // no charge is visible until the gate signal has arrived; then the charges rise from the lower contact
  const fl=Math.max(0,Math.min(f.t,ts)-tg)*.85,sc=f.t<=tg?0:1-f.on(2,.45,.45),sb=f.on(2,.5,.6);
  for(let i=0;i<120;i++){const p=(i*.618034)%1-1+fl,r=.86*Math.sqrt((i+.5)/120),a=i*2.39996;
   if(p<0||sc<.02)s.flow.hide(i);else s.flow.put(i,r*Math.cos(a),mix(-.36,.58,p%1),r*Math.sin(a),sc,sc,sc)}
  for(let i=0;i<80;i++){const p=(i*.618034)%1,r=.86*Math.sqrt((i+.5)/80),a=i*2.39996+.7;
   if(sb<.02)s.back.hide(i);else s.back.put(i,r*Math.cos(a),mix(.57,.17+.38*p,sb),r*Math.sin(a),sb,sb,sb)}};
 return s},
shots:[
 {say:['These hanging towers work at more than half a million volts.','AC comes in, swinging back and forth.','How does it leave as steady DC?'],show:'hall',mood:'dusk',size:5,blur:.007,exposure:1.2,hold:.3,fx:[['hum',0,.3]],
  cam:[[1.2,1,13.4,-2.7,.35,0,36],[0,.9,12.8,-2.4,.3,0,36],[1.8,.9,10.6,.1,-.1,0,36]],
  act(s,f){s.hall(f.T,.15+.85*f.on(1,.7,-.1),f.on(2,.8,.2))},
  draw(h,f){titleShade(h,1-f.on(1,1,1.1));
   h.title('One-way gates','How a converter turns AC into high-voltage DC');
   h.tag('AC in',[-3.65,.2,.3],{on:1,off:1.3,dx:-130,dy:130,col:h.C.water});
   h.tag('DC out',[3.5,-.2,.5],{on:2,off:.5,dx:70,dy:-190,col:h.C.power})}},
 {say:['The towers are full of one-way gates.','A small signal opens a gate, and current flows.','When the current tries to turn back, the gate shuts.'],show:'valve',mood:'deep',size:2.6,blur:.006,exposure:1.15,cut:true,hold:.5,fx:[['click',1,.6],['clunk',2,.6]],
  cam:[[-3.2,1.7,7.2,-.1,-.25,0,34],[-.6,2.1,7.3,.15,-.2,0,34],[2.1,1.7,6.9,.2,-.2,0,34]],
  act(s,f){s.open(f)},
  draw(h,f){if(f.t<f.at[2])h.tag('Thyristor',[-1,.1,.25],{on:0,off:1.4,dx:-330,dy:-130,col:h.C.ink,sub:'opened up to show the silicon'});
   if(f.t<f.at[2])h.tag('Gate signal',[1.9,.34,.4],{on:1,off:.1,dx:130,dy:-150,col:h.C.good});
   h.tag('Shut',[-1,.1,.25],{on:2,off:.8,dx:-300,dy:-130,col:h.C.danger,sub:'no current flows back'})}},
 {say:['Six gates open in turn.','The AC wires still swing, but the DC side only flows one way.'],show:'bridge',mood:'studio',size:4.6,blur:.006,nofloor:true,cut:true,hold:.9,
  cam:[[-3,1.5,9.8,-.4,-.25,-.2,34],[.2,1.5,10.3,-.35,-.25,-.1,34],[2.6,1.2,10.3,-.3,-.25,0,34]],
  act(s,f){s.pose(f.T,15,false)},
  draw(h,f){h.tag('AC wires',[-2.4,.3,0],{on:1,off:.1,dx:-150,dy:-210,col:h.C.water,sub:'back and forth'});
   h.tag('DC side',[2.75,1.75,0],{on:1,off:1.6,dx:110,dy:-90,col:h.C.power,sub:'always the same way'})}},
 {say:['One group of six leaves bumps in the voltage.','A second group, working a little later, smooths them out.'],show:'bridge',mood:'studio',size:6.5,blur:.005,nofloor:true,hold:1.4,
  cam:[[1.6,-.2,16.2,3.7,-.9,0,36],[2.2,-1.2,16.4,4,-2.7,0,36],[2.8,-1.4,16.9,4.1,-2.8,0,36]],
  act(s,f){s.pose(f.T,15,f.t>f.at[1]-.5)},
  draw(h,f,s){const C=h.C,a0=f.on(0,.5,.2),a1=f.on(1,.5,.1),z=f.on(1,.5,.9),zb=f.on(1,.5,1.4);
   const one=x=>s.v1(x,15),two=x=>s.v2(x,15),sum=x=>s.v1(x,15)+s.v2(x,15);
   plotPanel(h,{x:1110,y:70,w:720,h:400,a:a0,title:'DC voltage (kV)',y0:0,y1:640,yt:[0,200,400,600],
    lines:[{fn:one,col:C.water,a:1},{fn:two,col:C.good,a:a1},{fn:sum,col:C.power,a:a1}],
    keys:[{text:'First bridge',col:C.water,a:1,dx:24,v:130},{text:'Second, 30° later',col:C.good,a:a1,dx:300,v:130},{text:'Both in series',col:C.power,a:a1,dx:24,v:50}]});
   plotPanel(h,{x:1110,y:490,w:720,h:390,a:z,title:'Zoomed in: % of its own average',y0:60,y1:125,yt:[80,100,120],
    bands:[{lo:s.r1.lo,hi:s.r1.hi,col:C.water,a:1},{lo:s.r2.lo,hi:s.r2.hi,col:C.power,a:zb}],
    lines:[{fn:x=>100*one(x)/s.r1.avg,col:C.water,a:1},{fn:x=>100*sum(x)/s.r2.avg,col:C.power,a:zb}],
    keys:[{text:'One bridge: swings '+s.r1.pct+'%',col:C.water,a:1,dx:24,v:68},{text:'Both: swings '+s.r2.pct+'%',col:C.power,a:zb,dx:345,v:68}]})}},
 {say:['Open the gates late, and we get only {436|four hundred thirty six} kilovolts.','Open them earlier, and we get {519|five hundred nineteen}.'],show:'bridge',mood:'studio',size:6.5,blur:.005,nofloor:true,hold:1,fx:[['rise',1,.3]],
  cam:[[2.8,-1.4,16.9,4.1,-2.8,0,36],[1.6,-1.1,16.3,4,-2.7,0,36]],
  act(s,f){s.pose(f.T,f.t>f.at[1]?15:35,true)},
  draw(h,f,s){const C=h.C,sum=al=>x=>s.v1(x,al)+s.v2(x,al),a1=f.on(1,.5,.1);
   plotPanel(h,{x:1110,y:70,w:720,h:470,a:1,title:'DC voltage, both bridges (kV)',y0:0,y1:640,yt:[0,200,400,600],
    lines:[{fn:sum(35),col:C.danger,a:1},{fn:sum(15),col:C.good,a:a1}],
    keys:[{text:'Fired at 15°',col:C.good,a:a1,dx:24,v:145},{text:'Fired at 35°',col:C.danger,a:1,dx:24,v:65}]});
   h.bars([{label:'Late, 35°',value:435.8,max:600,text:'436 kV',col:C.danger}],{x:1170,y:650,w:620,on:0,off:.8});
   h.bars([{label:'Earlier, 15°',value:519,max:600,text:'519 kV',col:C.good}],{x:1170,y:770,w:620,on:1,off:.3})}},
 {say:['Now the line carries {779 MW|seven hundred seventy nine megawatts}.','The timing of the gates sets the voltage.'],show:'hall',mood:'dusk',size:5,blur:.006,exposure:1.25,bloom:1.15,cut:true,hold:1.6,
  cam:[[3.6,.6,7.6,1.2,-.15,0,36],[1.2,.9,9.6,.3,-.15,0,36],[-1.4,1.1,10.6,0,-.15,0,36]],
  act(s,f){s.hall(f.T,1,1)},
  draw(h,f){if(f.t<f.at[1])h.tag('779 MW',[3.5,-.2,.5],{on:0,off:.4,dx:60,dy:-220,col:h.C.power,sub:'DC power out'});
   h.end('One-way gates turn AC into DC. Their timing sets the voltage.')}}
]};
// A soft dark shade on the left side, so that the title and its thin subtitle stay easy to read.
function titleShade(h,a){
 if(a<.01)return;
 const c=h.ctx;c.save();c.globalAlpha=c.globalAlpha*a;
 const g=c.createLinearGradient(0,0,1000,0);
 g.addColorStop(0,'rgba(5,10,18,.86)');g.addColorStop(.6,'rgba(5,10,18,.7)');g.addColorStop(1,'rgba(5,10,18,0)');
 c.fillStyle=g;c.fillRect(0,0,1000,1080);c.restore();
}
// A chart panel over one AC cycle. The legend sits inside the plot, in the empty band under the curves.
function plotPanel(h,o){
 if(o.a<.01)return;
 const c=h.ctx,L=o.x+84,R=o.x+o.w-30,T=o.y+62,B=o.y+o.h-72,X=d=>L+(R-L)*d/360,Y=v=>B-(B-T)*(v-o.y0)/(o.y1-o.y0),F='Inter, "Helvetica Neue", Arial, sans-serif';
 c.save();
 const A=c.globalAlpha*o.a;
 c.shadowBlur=0;c.setLineDash([]);c.lineJoin='round';c.lineCap='round';c.textBaseline='middle';
 // panel and title
 c.globalAlpha=A;c.fillStyle='rgba(8,15,25,.78)';c.beginPath();c.roundRect(o.x,o.y,o.w,o.h,18);c.fill();
 c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1.5;c.stroke();
 c.fillStyle=h.C.ink;c.font='600 25px '+F;c.textAlign='left';c.fillText(o.title,o.x+28,o.y+33);
 // grid and ticks
 c.font='500 21px '+F;c.lineWidth=1;
 for(const v of o.yt){c.strokeStyle='rgba(255,255,255,.15)';c.beginPath();c.moveTo(L,Y(v));c.lineTo(R,Y(v));c.stroke();c.fillStyle=h.C.dim;c.textAlign='right';c.fillText(String(v),L-12,Y(v))}
 c.textAlign='center';c.fillStyle=h.C.dim;
 for(const d of [0,90,180,270,360])c.fillText(String(d),X(d),B+20);
 c.fillText('one AC cycle (degrees)',(L+R)/2,B+48);
 // shaded height of the bumps
 for(const b of o.bands||[]){c.globalAlpha=A*b.a*.15;c.fillStyle=b.col;c.fillRect(L,Y(b.hi),R-L,Y(b.lo)-Y(b.hi))}
 // curves
 for(const l of o.lines){if(l.a<.01)continue;c.globalAlpha=A*l.a;c.strokeStyle=l.col;c.lineWidth=3.5;c.beginPath();
  for(let i=0;i<=720;i++){const x=X(i/2),y=Y(l.fn(i/2));if(i)c.lineTo(x,y);else c.moveTo(x,y)}
  c.stroke()}
 // legend
 c.textAlign='left';c.font='600 22px '+F;
 for(const q of o.keys){if(q.a<.01)continue;const x=L+q.dx,y=Y(q.v);c.globalAlpha=A*q.a;c.strokeStyle=q.col;c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x+26,y);c.stroke();c.fillStyle=q.col;c.fillText(q.text,x+38,y)}
 c.restore();
}
