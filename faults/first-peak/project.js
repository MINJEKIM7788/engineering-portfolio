window.PROJECT={
 "title": "The first peak of a fault current",
 "summary": "When a short circuit starts, the current can swing far above its steady value for the first few cycles. This page shows how the X/R ratio and the switching moment set that first peak, and how much of the extra is left when a breaker opens.",
 "hero": {
  "title": "Busbars under fault current",
  "text": "Cables from the source terminals feed two copper bars. A solid copper link bolted across the right-hand end is the short circuit. The current goes out in one bar and back in the other, so the bars push apart with a force that grows with the square of the current. The motion is slowed down and the bending is exaggerated."
 },
 "drawing": {
  "title": "The circuit behind the offset",
  "text": "The reactance X does not let the current jump, so a DC part appears when the fault starts. The resistance R makes it die away with time constant T. The bars compare the steady crest with the first peak."
 },
 "motion": {
  "title": "The current, cycle by cycle",
  "text": "The blue current starts at zero and swings around the orange DC part, which fades with time. The contacts part at the green line; the arc carries the current until it next passes through zero. Grey shows what would flow after that if nothing cut it."
 },
 "graph": {
  "title": "A higher X/R gives a higher peak",
  "text": "The peak factor is the first peak divided by the rms fault current. With full offset it is 2.59 at an X/R of 17, and it rises more slowly after that. With no offset the line is flat."
 },
 "inputs": [
  {
   "key": "I",
   "label": "Symmetrical fault current (rms)",
   "unit": "kA",
   "min": 5,
   "max": 63,
   "step": 1,
   "value": 28
  },
  {
   "key": "XR",
   "label": "X/R ratio",
   "unit": "",
   "min": 2,
   "max": 60,
   "step": 1,
   "value": 22
  },
  {
   "key": "n",
   "label": "Breaker opening time",
   "unit": "cycles",
   "min": 1,
   "max": 8,
   "step": 0.5,
   "value": 3
  },
  {
   "key": "s",
   "label": "Switching moment, share of full offset",
   "unit": "%",
   "min": 0,
   "max": 100,
   "step": 5,
   "value": 100
  }
 ],
 "outputs": [
  {
   "key": "Ip",
   "label": "First peak",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "kf",
   "label": "Peak factor (peak / rms)",
   "unit": "",
   "digits": 2
  },
  {
   "key": "dc",
   "label": "DC part left when contacts open",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "Itot",
   "label": "Total rms when contacts open",
   "unit": "kA",
   "digits": 1
  }
 ],
 "assumptions": "The frequency is 60 Hz, so one cycle lasts 1/60 s. The AC part keeps a constant rms value I. The largest DC offset starts at sqrt(2) times I and dies away with T = (X/R)/(2 pi 60) seconds. The first peak is taken half a cycle after the start. The switching moment scales the offset by a share s, where 100 percent is the worst moment, near zero voltage in an inductive circuit. The DC part left is given as a percentage of sqrt(2) times I. The well-known breaker factor 2.6 comes from X/R = 17 with full offset, which gives 2.59. The force between two busbars grows with the square of the current. The chart assumes that the arc goes out at the first current zero after the contacts part.",
 "steps": [
  {
   "title": "Peak factor",
   "text": "The 1 is the AC crest. The second term is the DC part still present after half a cycle, with s as a fraction from 0 to 1.",
   "tex": "k=\\sqrt{2}\\left(1+s\\,e^{-\\pi/(X/R)}\\right)",
   "key": "kf"
  },
  {
   "title": "First peak",
   "text": "Multiply the rms fault current by the peak factor.",
   "tex": "I_p=k\\,I",
   "key": "Ip"
  },
  {
   "title": "DC part left",
   "text": "The offset fades with time constant T until the contacts open at time t, in seconds.",
   "tex": "DC=100\\,s\\,e^{-t/T},\\quad T=\\frac{X/R}{2\\pi\\cdot 60}",
   "key": "dc"
  },
  {
   "title": "Total rms at opening",
   "text": "The AC part and the remaining DC part are combined as squares, not added directly.",
   "tex": "I_{tot}=I\\sqrt{1+2\\left(\\frac{DC}{100}\\right)^2}",
   "key": "Itot"
  }
 ],
 "plot": {
  "x": "XR",
  "y": "kf"
 },
 "cases": [
  {
   "name": "Low X/R",
   "set": {
    "XR": 4,
    "n": 3,
    "s": 100
   },
   "text": "The offset is almost gone before the contacts open."
  },
  {
   "name": "High X/R, fast breaker",
   "set": {
    "XR": 45,
    "n": 2,
    "s": 100
   },
   "text": "The peak is high, and most of the DC part is still there at opening."
  },
  {
   "name": "No offset",
   "set": {
    "XR": 22,
    "n": 3,
    "s": 0
   },
   "text": "The fault starts at the kindest moment, so the peak is only 1.41 times the rms value."
  }
 ],
 "verdict": [
  {
   "when": [
    "kf",
    ">",
    2.6
   ],
   "text": "The first peak is above the well-known factor of 2.6 times the rms value.",
   "tone": "bad"
  },
  {
   "when": [
    "dc",
    ">",
    20
   ],
   "text": "The first peak is not above 2.6 times the rms value, but a clear DC part is left when the contacts open.",
   "tone": "bad"
  },
  {
   "text": "The first peak is not above 2.6 times the rms value, and little DC is left when the contacts open.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Comparing a peak value with an rms value. Even with no offset, the peak is 1.41 times the rms current.",
  "Adding the DC part to the AC rms value directly. They combine as the square root of the sum of squares.",
  "Thinking a faster breaker always has an easier job. If it opens sooner, more of the DC part is still there."
 ],
 "limits": "The peak formula is an approximation, because the true peak can come slightly before half a cycle. The AC part does not fade here, although it can near generators. A real breaker may need a later current zero to clear the fault. The page does not calculate the force in newtons or check a breaker against a rating."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const s=v.s/100, T=v.XR/(2*Math.PI*60), time=v.n/60;
const kf=Math.SQRT2*(1+s*Math.exp(-Math.PI/v.XR));
const Ip=kf*v.I;
const d=s*Math.exp(-time/T);
const Itot=v.I*Math.sqrt(1+2*d*d);
return {Ip,kf,dc:d*100,Itot};
};

window.PROJECT.model=function(k,v,o){
k.view(0.75,0.69,1);
const zb=0.6, yb=0.43, xs=2.1;
k.box(6.65,0.2,2.6,'concrete',-0.375,-1.6,0);
// hidden markers that widen the framed area, so the base plate keeps a clear margin
for(const x of [-3.85,3.6]) k.sphere(0.02,'concrete',x,-1.66,2.3).visible=false;
for(const z of [-zb,zb]) k.box(5.6,0.2,0.2,'darkSteel',0,-1.4,z);
for(const x of [-xs,xs]){
  k.box(0.6,0.12,2,'steel',x,-1.24,0);
  for(const z of [-0.88,0.88]) k.cyl(0.05,0.08,'darkSteel',x,-1.15,z,'y');
  for(const z of [-zb,zb]){
    k.cyl(0.26,0.1,'darkSteel',x,-1.13,z,'y');
    for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2; k.cyl(0.032,0.05,'steel',x+0.21*Math.cos(a),-1.06,z+0.21*Math.sin(a),'y');}
    k.cyl(0.13,1.1,'grey',x,-0.53,z,'y');
    for(let i=0;i<6;i++) k.cone(0.27,0.14,0.12,'grey',x,-0.92+i*0.17,z,'y');
    k.cyl(0.17,0.1,'steel',x,0.05,z,'y');
    k.box(0.34,0.08,0.36,'steel',x,0.14,z);
    for(const s of [-1,1]) k.box(0.3,0.64,0.05,'steel',x,0.5,z+s*0.087);
    for(const s of [-1,1]) k.cyl(0.035,0.32,'darkSteel',x+s*0.08,0.755,z,'z');
  }
}
const n=28, w=2*xs/n, segs=[];
for(const side of [-1,1]){
  k.box(0.8,0.5,0.12,'copper',-2.5,yb,side*zb);
  k.box(0.5,0.5,0.12,'copper',2.35,yb,side*zb);
  for(let i=0;i<n;i++){const x=-xs+(i+0.5)*w; segs.push({m:k.box(w*1.05,0.5,0.12,'copper',x,yb,side*zb),x,side});}
  k.box(0.6,0.05,1,'steel',-3.34,-1.475,side*zb);
  k.box(0.5,0.3,0.6,'grey',-3.34,-1.3,side*zb);
  for(const s of [-1,1]) k.cyl(0.05,0.06,'darkSteel',-3.34,-1.42,side*zb+s*0.41,'y');
  for(const s of [-1,1]){
    const z=side*zb+s*0.12;
    k.box(0.34,0.2,0.08,'brass',-2.72,0.5,side*zb+s*0.1);
    k.cyl(0.04,0.04,'darkSteel',-2.68,0.5,side*zb+s*0.155,'z');
    k.tube([[-2.86,0.5,z],[-3.15,0.48,z],[-3.32,0.2,z],[-3.34,-0.6,z],[-3.34,-1.22,z]],0.07,'black');
    k.cyl(0.11,0.07,'brass',-3.34,-1.115,z,'y');
    k.cyl(0.09,0.12,'brass',-3.34,-1.02,z,'y');
  }
  // foot at the bar end, with the link bolted to it
  k.box(0.1,0.49,0.42,'copper',2.55,yb,side*0.75);
  for(const y of [0.29,0.55]){
    k.cyl(0.1,0.03,'steel',2.755,y,side*0.82,'x');
    k.cyl(0.062,0.08,'darkSteel',2.805,y,side*0.82,'x');
    k.cyl(0.062,0.08,'darkSteel',2.46,y,side*0.82,'x');
  }
}
// short-circuit link: one solid copper bar across both busbars
k.box(0.14,0.6,1.96,'copper',2.67,yb-0.05,0);
const arrows=[-1,1].map(side=>{const g=k.group(0,yb,side*zb); if(side<0) g.rotation.y=Math.PI; k.arrow(0.06,0.7,'glow:#ff8a1f',0,0,0.45,'z',g); return {g,side};});
const nd=34, dots=k.dots(nd,0.045,'glow:#ffd45a');
k.label('Copper busbar',1.2,0.68,zb);
k.label('Post insulator',-xs,-0.5,zb+0.2);
k.label('Short circuit',2.74,0.4,0);
k.label('Bars pushed apart',0,0.68,-zb);
const peak=k.label('',-2.45,0.68,-zb);
const shape=x=>Math.abs(x)>=xs?0:Math.pow(Math.sin(Math.PI*(x+xs)/(2*xs)),2);
const L1=5.56, L2=2*zb, LT=2*L1+L2;
return (t,v,o)=>{
  const s=v.s/100, ph=Math.acos(Math.min(1,s)), W2=2*Math.PI;
  const c=(t*0.7)%6.8, on=c<6, cc=Math.min(c,6);
  const f=on?s*Math.exp(-W2*cc/v.XR)-Math.cos(W2*cc+ph):0;
  const F=Math.pow(Math.SQRT2*v.I*f/174,2), A=0.8*F;
  segs.forEach(q=>{
    const slope=A*Math.PI/(2*xs)*Math.sin(Math.PI*(q.x+xs)/xs)*q.side;
    q.m.position.z=q.side*(zb+A*shape(q.x));
    q.m.rotation.y=-Math.atan(slope);
    q.m.scale.x=Math.sqrt(1+slope*slope);
  });
  arrows.forEach(a=>{
    const r=0.25+0.95*Math.min(1,F);
    a.g.position.z=a.side*(zb+A);
    a.g.scale.set(r,r,r);
    a.g.visible=F>0.0008;
  });
  const charge=s*v.XR/W2*(1-Math.exp(-W2*cc/v.XR))-(Math.sin(W2*cc+ph)-Math.sin(ph))/W2;
  dots.forEach((d,i)=>{
    let p=(i/nd*LT+3*charge)%LT; if(p<0) p+=LT;
    let x,z;
    if(p<L1){x=-2.9+p; z=zb+A*shape(x);}
    else if(p<L1+L2){x=2.66; z=zb-(p-L1);}
    else {x=2.66-(p-L1-L2); z=-(zb+A*shape(x));}
    d.position.set(x,0.71,z);
  });
  peak.write('First peak '+fmt(o.Ip,1)+' kA');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const yt=95, yb=235, xl=80, xr=560;
line(xl,139,xl,yt,C.ink,2.5); line(xl,yt,150,yt,C.ink,2.5);
line(250,yt,300,yt,C.ink,2.5); line(380,yt,445,yt,C.ink,2.5);
line(475,yt,xr,yt,C.ink,2.5); line(xr,yt,xr,140,C.ink,2.5);
line(xr,192,xr,yb,C.ink,2.5); line(xr,yb,xl,yb,C.ink,2.5); line(xl,yb,xl,191,C.ink,2.5);
circle(xl,165,26,C.ink,'none');
const sw=[]; for(let i=0;i<=24;i++) sw.push([xl-15+30*i/24,165-9*Math.sin(2*Math.PI*i/24)]);
path(sw,C.ink,2);
ctx.save(); ctx.strokeStyle=C.b; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(150,yt);
for(let i=0;i<4;i++) ctx.arc(162.5+25*i,yt,12.5,Math.PI,2*Math.PI);
ctx.stroke(); ctx.restore();
path([[300,yt],[307,83],[320,107],[333,83],[346,107],[359,83],[372,107],[380,yt]],C.a,3);
box(445,80,30,30,C.ink,'none',0);
path([[xr,140],[546,170],[572,162],[xr,192]],C.c,3.5);
text('Reactance X',200,62,C.b,17,'center');
text('Resistance R',340,62,C.a,17,'center');
text('Breaker',460,62,C.ink,17,'center');
text('Short circuit',532,172,C.c,17,'right');
text('60 Hz source',xl,262,C.dim,16,'center');
const T=v.XR/(2*Math.PI*60)*1000;
text('X/R = '+fmt(v.XR,0)+', T = '+fmt(T,1)+' ms',126,172,C.ink,20);
const crest=Math.SQRT2*v.I, full=2*crest, bw=560;
text('Steady crest '+fmt(crest,1)+' kA',40,305,C.b,18);
box(40,313,bw,16,'none','#e4e6e8',4);
box(40,313,bw*crest/full,16,'none',C.b,4);
text('First peak '+fmt(o.Ip,1)+' kA',40,360,C.c,18);
box(40,368,bw,16,'none','#e4e6e8',4);
box(40,368,bw*Math.max(0,Math.min(1,o.Ip/full)),16,'none',C.c,4);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=88, x1=610, yT=72, yB=318, y0=232, pu=76, w2=2*Math.PI;
const win=Math.max(4,v.n+1), s=v.s/100, ph=Math.acos(Math.min(1,s));
const X=c=>x0+(x1-x0)*c/win;
const dc=c=>s*Math.exp(-w2*c/v.XR);
const cur=c=>dc(c)-Math.cos(w2*c+ph);
// next current zero after the contacts part: the arc carries the current until here
let cz=win;
for(let c=v.n+0.01;c<win;c+=0.002){
  const a=cur(c), b=cur(c+0.002);
  if(a*b<=0){cz=Math.min(win,c+0.002*Math.abs(a)/Math.max(1e-9,Math.abs(a)+Math.abs(b))); break;}
}
const curve=(f,a,b)=>{const p=[], n=Math.max(2,Math.ceil((b-a)*48)); for(let i=0;i<=n;i++){const c=a+(b-a)*i/n; p.push([X(c),y0-pu*f(c)]);} return p;};
line(x0,yT,x0,yB,C.ink,1.5);
line(x0,yB,x1,yB,C.ink,1.5);
line(x0,y0,x1,y0,C.dim,1.5);
for(let c=0;c<=win;c++){line(X(c),yB,X(c),yB+5,C.ink,1.5); text(String(c),X(c),yB+21,C.dim,16,'center');}
text('Time (cycles)',(x0+x1)/2,363,C.dim,16,'center');
const perkA=pu/(Math.SQRT2*v.I);
let step=100;
for(const q of [100,50,20,10,5]) if(q*perkA>=45) step=q;
for(let q=-2;q<=5;q++){
  const y=y0-q*step*perkA;
  if(y<yT+4||y>yB-8) continue;
  line(x0-5,y,x0,y,C.ink,1.5);
  text(String(q*step),x0-9,y+6,C.dim,16,'right');
}
ctx.save(); ctx.translate(36,(yT+yB)/2); ctx.rotate(-Math.PI/2); text('Current (kA)',0,0,C.dim,16,'center'); ctx.restore();
path(curve(dc,cz,win),'#9aa1a8',1.5);
path(curve(cur,cz,win),'#9aa1a8',2.5);
path(curve(dc,0,cz),C.a,2.5);
path(curve(cur,0,cz),C.b,3.5);
const xo=X(v.n);
ctx.save(); ctx.setLineDash([7,5]); line(xo,yT,xo,yB,C.d,2); ctx.restore();
let pc=0, pv=-9;
for(let i=0;i<=120;i++){const c=0.75*i/120, q=cur(c); if(q>pv){pv=q; pc=c;}}
const px=X(pc), py=y0-pu*pv;
line(px,44,px,py-7,C.c,1.5);
circle(px,py,5,C.c,C.c);
const tau=Math.min(win,(t*0.8)%(win+0.6)), live=tau<=cz;
circle(X(tau),y0-pu*dc(tau),5,live?C.a:C.steel,live?C.a:C.steel);
circle(X(tau),y0-pu*cur(tau),7,C.ink,live?C.b:C.steel);
text('First peak '+fmt(o.Ip,1)+' kA',x0,36,C.c,19);
text('DC left at opening '+fmt(o.dc,1)+' %',x1,36,C.a,19,'right');
text('Contacts open after '+fmt(v.n,1)+' cycles',Math.max(295,Math.min(488,xo)),62,C.d,17,'center');
text('Total rms when contacts open '+fmt(o.Itot,1)+' kA',(x0+x1)/2,394,C.ink,18,'center');
};
