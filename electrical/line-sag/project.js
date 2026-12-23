window.PROJECT={
 "title": "Overhead line: sag, tension and ground clearance",
 "summary": "A conductor hung between two towers always hangs down in the middle. This page shows how span, weight and tension set the sag, the conductor length and the height left above the ground.",
 "hero": {
  "title": "The line",
  "text": "Two steel lattice towers hold three conductors on insulator strings, with an earth wire at the top. The orange marker is the sag and the green marker is the clearance. The span is drawn shorter than it really is, so the sag is easy to see."
 },
 "drawing": {
  "title": "Side view with dimensions",
  "text": "Both supports are at the same height, so the lowest point is in the middle of the span. Sag and clearance together add up to the support height. Heights are drawn larger than the span."
 },
 "motion": {
  "title": "Pulling the line tighter",
  "text": "The pull rises from the set value to twice that value and back again. At double pull the sag is half as big, while the conductor length hardly changes. The grey curve is the starting position."
 },
 "graph": {
  "title": "More tension, less sag",
  "text": "Sag falls as the tension rises. The curve is steep at low tension and flatter at high tension, so each extra kilonewton helps less than the one before."
 },
 "inputs": [
  {
   "key": "L",
   "label": "Span between towers",
   "unit": "m",
   "min": 150,
   "max": 400,
   "step": 10,
   "value": 300
  },
  {
   "key": "w",
   "label": "Conductor weight",
   "unit": "N/m",
   "min": 8,
   "max": 18,
   "step": 0.5,
   "value": 14
  },
  {
   "key": "T",
   "label": "Horizontal tension",
   "unit": "kN",
   "min": 20,
   "max": 60,
   "step": 1,
   "value": 35
  },
  {
   "key": "h",
   "label": "Conductor height at towers",
   "unit": "m",
   "min": 20,
   "max": 40,
   "step": 1,
   "value": 28
  }
 ],
 "outputs": [
  {
   "key": "D",
   "label": "Sag at mid-span",
   "unit": "m",
   "digits": 2
  },
  {
   "key": "S",
   "label": "Conductor length",
   "unit": "m",
   "digits": 2
  },
  {
   "key": "Ts",
   "label": "Tension at the towers",
   "unit": "kN",
   "digits": 2
  },
  {
   "key": "G",
   "label": "Clearance to ground",
   "unit": "m",
   "digits": 2
  }
 ],
 "assumptions": "Both supports are at the same height and the ground is flat. The weight is spread evenly along the span, which gives a parabola. The height is measured to the point where the conductor is clamped below the insulator string. A minimum clearance of 8 m is used as an example limit.",
 "steps": [
  {
   "title": "Sag",
   "text": "The sag grows with the weight and with the square of the span. Use the tension in newtons here.",
   "tex": "D=\\frac{wL^2}{8T}",
   "key": "D"
  },
  {
   "title": "Conductor length",
   "text": "The curved conductor is only slightly longer than the straight span.",
   "tex": "S=L+\\frac{8D^2}{3L}",
   "key": "S"
  },
  {
   "title": "Tension at the towers",
   "text": "Each tower carries half the weight as well as the horizontal pull.",
   "tex": "T_s=\\sqrt{T^2+\\left(\\frac{wL}{2}\\right)^2}",
   "key": "Ts"
  },
  {
   "title": "Clearance",
   "text": "Subtract the sag from the conductor height at the towers.",
   "tex": "G=h-D",
   "key": "G"
  }
 ],
 "plot": {
  "x": "T",
  "y": "D"
 },
 "cases": [
  {
   "name": "Tight line",
   "set": {
    "L": 300,
    "w": 14,
    "T": 55,
    "h": 28
   },
   "text": "The sag drops to about 2.9 m, but the conductor is pulled much harder."
  },
  {
   "name": "Short span",
   "set": {
    "L": 150,
    "w": 14,
    "T": 35,
    "h": 28
   },
   "text": "Half the span gives only a quarter of the sag."
  },
  {
   "name": "Long and slack",
   "set": {
    "L": 400,
    "w": 14,
    "T": 20,
    "h": 20
   },
   "text": "The sag reaches 14 m and only 6 m is left above the ground."
  }
 ],
 "verdict": [
  {
   "when": [
    "G",
    "<",
    8
   ],
   "text": "The conductor hangs below the 8 m example limit, so the line needs more tension, taller towers or a shorter span.",
   "tone": "bad"
  },
  {
   "when": [
    "T",
    ">",
    50
   ],
   "text": "The clearance is above the example limit, but the high tension must be checked against the conductor strength.",
   "tone": "bad"
  },
  {
   "text": "The clearance is above the 8 m example limit.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the conductor mass in kg/m as the weight. Multiply it by 9.81 to get N/m.",
  "Leaving the tension in kN while the weight is in N/m. This makes the sag 1000 times too large.",
  "Putting half the span into the formula with 8 in it. That formula needs the full span."
 ],
 "limits": "Wind, ice, temperature change and conductor stretch are left out. Real lines sag more on hot days, so the clearance must be checked at the highest conductor temperature. The required clearance depends on the voltage and on local rules."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const T=v.T*1000;
const D=v.w*v.L*v.L/(8*T);
const S=v.L+8*D*D/(3*v.L);
const Ts=Math.sqrt(T*T+Math.pow(v.w*v.L/2,2))/1000;
const G=v.h-D;
return {D,S,Ts,G};
};

window.PROJECT.model=function(k,v,o){
k.view(0.5,0.28,1);
const a=2.9, yG=-1.6, yA=0.9;
k.box(7.4,0.16,3.2,'green',0,yG-0.08,0);
k.box(0.9,0.02,3.2,'darkSteel',0,yG+0.01,0);
for(let i=0;i<7;i++) k.box(0.04,0.01,0.24,'white',0.12,yG+0.026,-1.35+i*0.45);
const hw=y=>y<1.05?0.42-0.29*(y+1.5)/2.55:0.13;
const cor=[[1,1],[1,-1],[-1,-1],[-1,1]];
const lev=[-1.5,-0.85,-0.3,0.2,0.65,1.05,1.35,1.65,2.0,2.3];
const bar=(p,q,r,g)=>k.tube([p,q],r,'steel',g);
const at=(c,y)=>[c[0]*hw(y),y,c[1]*hw(y)];
for(const x of [-a,a]){
  const g=k.group(x,0,0);
  for(const c of cor){
    k.cyl(0.1,0.12,'concrete',c[0]*0.42,yG+0.06,c[1]*0.42,'y',g);
    bar(at(c,-1.5),at(c,1.05),0.024,g);
    bar(at(c,1.05),at(c,2.3),0.02,g);
    bar(at(c,2.3),[0,2.6,0],0.016,g);
  }
  for(let i=0;i<lev.length-1;i++) for(let j=0;j<4;j++){
    const c=cor[j], d=cor[(j+1)%4];
    bar(at(c,lev[i]),at(d,lev[i+1]),0.01,g);
    bar(at(d,lev[i]),at(c,lev[i+1]),0.01,g);
    bar(at(c,lev[i+1]),at(d,lev[i+1]),0.01,g);
  }
  for(const arm of [[1.35,1,1.0],[1.35,-1,1.0],[2.0,1,0.75]]){
    const y=arm[0], s=arm[1], z=s*arm[2], zm=(s*0.13+z)/2;
    for(const e of [-1,1]){
      bar([e*0.13,y,s*0.13],[0,y,z],0.016,g);
      bar([e*0.13,y+0.3,s*0.13],[0,y,z],0.014,g);
      bar([e*0.065,y,zm],[e*0.065,y+0.15,zm],0.009,g);
      bar([e*0.13,y+0.3,s*0.13],[e*0.065,y,zm],0.009,g);
    }
    bar([-0.065,y,zm],[0.065,y,zm],0.009,g);
    k.cyl(0.014,0.44,'darkSteel',0,y-0.22,z,'y',g);
    for(let n=0;n<7;n++) k.cone(0.075,0.03,0.035,'grey',0,y-0.08-n*0.048,z,'y',g);
    k.box(0.16,0.05,0.05,'darkSteel',0,y-0.45,z,g);
  }
}
const xs=[-a-0.6,-a-0.3];
for(let i=0;i<=24;i++) xs.push(-a+2*a*i/24);
xs.push(a+0.3,a+0.6);
const drop=(x,s)=>{const ax=Math.abs(x), q=(ax>a?2*a-ax:ax)/a; return -s*(1-q*q);};
const wires=[];
for(const c of [[yA,1.0,0.02,1],[yA,-1.0,0.02,1],[1.55,0.75,0.02,1],[2.6,0,0.011,0.8]]){
  const g=k.group(0,c[0],c[1]), segs=[], damp=[];
  for(let i=0;i<xs.length-1;i++){
    const s=k.group(0,0,0,g);
    k.cyl(c[2],1,'steel',0,0,0,'x',s);
    segs.push(s);
  }
  if(c[3]===1) for(const x of [-a+0.32,a-0.32]){
    const d=k.group(x,0,0,g);
    k.box(0.03,0.07,0.03,'darkSteel',0,-0.03,0,d);
    k.cyl(0.006,0.2,'steel',0,-0.065,0,'x',d);
    for(const e of [-1,1]) k.cyl(0.022,0.06,'darkSteel',e*0.1,-0.065,0,'x',d);
    damp.push({d,x});
  }
  wires.push({g,segs,damp,f:c[3]});
}
for(let i=0;i<24;i++) k.box(0.12,0.01,0.01,'orange',-a+0.2+i*(2*a-0.4)/23,yA,1.0);
const sagM=k.group(0,yA,1.0); k.cyl(0.018,1,'orange',0,-0.5,0,'y',sagM);
const clrM=k.group(0,yG,1.0); k.cyl(0.018,1,'glow:#2f9d5a',0,0.5,0,'y',clrM);
k.label('Earth wire',-2.75,2.55,0);
k.label('Lattice tower',-2.9,0.2,0.27);
k.label('Insulator string',2.9,1.15,1.0);
const sagL=k.label('',0,yA,1.0);
const clrL=k.label('',0,yG+0.1,1.0);
return (t,v,o)=>{
  const H=yA-yG, s=H*Math.min(0.92,Math.max(0.005,o.D/v.h));
  wires.forEach((w,n)=>{
    const sw=s*w.f;
    for(let i=0;i<w.segs.length;i++){
      const x1=xs[i], x2=xs[i+1], y1=drop(x1,sw), y2=drop(x2,sw);
      const g=w.segs[i];
      g.position.set((x1+x2)/2,(y1+y2)/2,0);
      g.rotation.z=Math.atan2(y2-y1,x2-x1);
      g.scale.set(Math.hypot(x2-x1,y2-y1)*1.01,1,1);
    }
    w.damp.forEach(m=>{m.d.position.y=drop(m.x,sw);});
    w.g.rotation.x=0.025*Math.sin(t*1.1+n*0.5);
  });
  sagM.scale.set(1,s,1);
  clrM.scale.set(1,H-s,1);
  sagL.write('Sag '+fmt(o.D,2)+' m');
  clrL.write('Clearance '+fmt(o.G,1)+' m');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const xL=135, xR=435, xm=285, yA=90, yG=335, xd=476;
const s=(yG-yA)*Math.min(0.92,Math.max(0,o.D/v.h)), yl=yA+s;
hatch(108,yG,360,12);
line(80,yG,xd+8,yG,C.ink,2);
const tower=x=>{
  const hb=16, ht=5, top=74, n=7;
  const f=y=>ht+(hb-ht)*(y-top)/(yG-top);
  line(x-ht,top,x-hb,yG,C.ink,2); line(x+ht,top,x+hb,yG,C.ink,2);
  for(let i=0;i<n;i++){
    const y1=top+(yG-top)*i/n, y2=top+(yG-top)*(i+1)/n;
    line(x-f(y1),y1,x+f(y2),y2,C.dim,1); line(x+f(y1),y1,x-f(y2),y2,C.dim,1);
  }
  line(x-ht,top,x,60,C.ink,2); line(x+ht,top,x,60,C.ink,2);
  line(x-14,top,x+14,top,C.ink,3);
};
tower(xL); tower(xR);
ctx.save(); ctx.setLineDash([7,5]);
line(xL,yA,xd+6,yA,C.dim,1.2);
line(xm,yl,xd+6,yl,C.dim,1.2);
ctx.restore();
const pts=[];
for(let i=0;i<=60;i++){const q=i/30-1; pts.push([xm+150*q,yA+s*(1-q*q)]);}
path(pts,C.b,3.5);
for(const x of [xL,xR]){line(x,74,x,yA,C.ink,3); circle(x,yA,4,C.ink,C.paper);}
circle(xm,yl,4,C.b,C.paper);
const span=(x,y1,y2,col)=>{
  if(y2-y1>32){const m=(y1+y2)/2; arrow(x,m,x,y1,col,2); arrow(x,m,x,y2,col,2);}
  else {line(x,y1,x,y2,col,3); line(x-5,y1,x+5,y1,col,2); line(x-5,y2,x+5,y2,col,2);}
};
span(xd,yA,yl,C.a);
span(xd,yl,yG,C.d);
const ms=(yA+yl)/2, mc=(yl+yG)/2;
text('Sag',492,ms-4,C.a,17); text(fmt(o.D,2)+' m',492,ms+17,C.a,18);
text('Clearance',492,mc-4,C.d,17); text(fmt(o.G,2)+' m',492,mc+17,C.d,18);
line(88,yA,xL-8,yA,C.dim,1.2);
span(95,yA,yG,C.ink);
text('Height',84,208,C.ink,17,'right'); text(fmt(v.h,0)+' m',84,229,C.ink,18,'right');
line(xL,352,xL,388,C.dim,1.2); line(xR,352,xR,388,C.dim,1.2);
dim(xL,382,xR,382,'Span '+fmt(v.L,0)+' m');
text('Conductor length '+fmt(o.S,2)+' m',xm,42,C.b,19,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const f=1+0.5*(1-Math.cos(t*0.9));
const d=o.D/f, pull=v.T*f, len=v.L+8*d*d/(3*v.L);
const xL=90, xR=550, xm=320, yA=84, yG=268;
const sc=(yG-yA)/v.h;
const curve=s=>{const p=[]; for(let i=0;i<=60;i++){const q=i/30-1; p.push([xm+230*q,yA+s*(1-q*q)]);} return p;};
line(30,yG,610,yG,C.ink,2);
for(const x of [xL,xR]){
  const n=5, top=70, hw=y=>4+10*(y-top)/(yG-top);
  line(x-4,top,x-14,yG,C.ink,2); line(x+4,top,x+14,yG,C.ink,2);
  for(let i=0;i<n;i++){
    const y1=top+(yG-top)*i/n, y2=top+(yG-top)*(i+1)/n;
    line(x-hw(y1),y1,x+hw(y2),y2,C.dim,1); line(x+hw(y1),y1,x-hw(y2),y2,C.dim,1);
  }
  line(x-4,top,x,56,C.ink,2); line(x+4,top,x,56,C.ink,2);
}
const s0=Math.min(0.92*(yG-yA),o.D*sc), s=s0/f;
path(curve(s0),'#b9bec5',2);
path(curve(s),C.b,4);
circle(xL,yA,4,C.ink,C.paper); circle(xR,yA,4,C.ink,C.paper);
circle(xm,yA+s,5,C.b,C.paper);
const al=23*f;
arrow(xL-10,yA,xL-10-al,yA,C.a,4);
arrow(xR+10,yA,xR+10+al,yA,C.a,4);
text('Pull is '+fmt(f,2)+' times the set value',320,38,C.ink,20,'center');
const bx=110, bw=380;
text('Pull',40,316,C.a,18);
box(bx,300,bw,20,'none','#e3e5e8',4);
box(bx,300,bw*f/2,20,'none',C.a,4);
text(fmt(pull,0)+' kN',504,316,C.a,18);
text('Sag',40,352,C.b,18);
box(bx,336,bw,20,'none','#e3e5e8',4);
box(bx,336,bw/f,20,'none',C.b,4);
text(fmt(d,2)+' m',504,352,C.b,18);
text('Conductor length '+fmt(len,2)+' m',320,392,C.ink,18,'center');
};
