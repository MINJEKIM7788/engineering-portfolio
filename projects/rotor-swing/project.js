window.PROJECT={
 "title": "Rotor swing during a fault",
 "summary": "A short circuit at a generator's terminals stops it from sending out power, but the turbine keeps pushing. This page shows how far the rotor moves ahead of the grid before the fault is cleared.",
 "hero": {
  "title": "The machine",
  "text": "A steam turbine on the left drives the generator, which is cut open to show the slotted rotor inside the stator core and its copper windings. On the dial, the green pointer is the grid and the orange pointer is the rotor. The dial moves in step with the grid, so the green pointer stands still."
 },
 "drawing": {
  "title": "Measuring the rotor angle",
  "text": "This is a cross-section of a two-pole generator. The rotor angle is measured from the green grid axis, and the thick orange arc is the angle gained during the fault."
 },
 "motion": {
  "title": "What happens during the fault",
  "text": "Power out drops to zero while power in stays the same, so the rotor speeds up. The angle rises slowly at first and then faster. The time is slowed down, and each loop stops at the moment of clearing."
 },
 "graph": {
  "title": "Why fast clearing matters",
  "text": "The angle gained grows with the square of the fault time. A fault that lasts twice as long moves the rotor four times as far. The value at the marker is in degrees."
 },
 "inputs": [
  {
   "key": "H",
   "label": "Inertia constant",
   "unit": "s",
   "min": 2.5,
   "max": 8,
   "step": 0.1,
   "value": 3.2
  },
  {
   "key": "Pm",
   "label": "Turbine power",
   "unit": "pu",
   "min": 0.4,
   "max": 1.1,
   "step": 0.01,
   "value": 0.9
  },
  {
   "key": "f",
   "label": "Grid frequency",
   "unit": "Hz",
   "min": 50,
   "max": 60,
   "step": 10,
   "value": 50
  },
  {
   "key": "cyc",
   "label": "Fault time",
   "unit": "cycles",
   "min": 1,
   "max": 15,
   "step": 0.5,
   "value": 4.5
  },
  {
   "key": "d0",
   "label": "Rotor angle before the fault",
   "unit": "°",
   "min": 10,
   "max": 40,
   "step": 1,
   "value": 25
  }
 ],
 "outputs": [
  {
   "key": "tf",
   "label": "Fault duration",
   "unit": "s",
   "digits": 3
  },
  {
   "key": "acc",
   "label": "Rotor acceleration",
   "unit": "rad/s²",
   "digits": 1
  },
  {
   "key": "dw",
   "label": "Speed gained",
   "unit": "%",
   "digits": 2
  },
  {
   "key": "dd",
   "label": "Angle gained",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "d1",
   "label": "Rotor angle at clearing",
   "unit": "°",
   "digits": 1
  }
 ],
 "assumptions": "The fault is a three-phase short circuit at the generator terminals, so the electrical power is 0 pu while it lasts. Turbine power stays constant, damping is zero, and the rotor starts at grid speed. Angles are electrical angles, and power and H use the generator rating as their base.",
 "steps": [
  {
   "title": "Fault duration",
   "text": "One cycle lasts 1/f seconds, so the number of cycles gives the time.",
   "tex": "t_f=\\frac{n_{cycles}}{f}",
   "key": "tf"
  },
  {
   "title": "Rotor acceleration",
   "text": "The unused turbine power speeds up the rotor. A larger inertia constant makes this slower.",
   "tex": "\\alpha=\\frac{\\pi f}{H}(P_m-P_e),\\quad P_e=0",
   "key": "acc"
  },
  {
   "title": "Speed gained",
   "text": "This is the extra speed at clearing, compared with grid speed.",
   "tex": "\\Delta\\omega=\\frac{\\alpha t_f}{2\\pi f}\\times 100",
   "key": "dw"
  },
  {
   "title": "Angle gained",
   "text": "The acceleration is constant, so the angle grows with time squared. The last factor changes radians to degrees.",
   "tex": "\\Delta\\delta=\\frac{1}{2}\\alpha t_f^2\\times\\frac{180}{\\pi}",
   "key": "dd"
  },
  {
   "title": "Angle at clearing",
   "text": "Add the angle gained to the angle before the fault.",
   "tex": "\\delta_1=\\delta_0+\\Delta\\delta",
   "key": "d1"
  }
 ],
 "plot": {
  "x": "cyc",
  "y": "dd"
 },
 "limits": "The calculation stops when the fault is cleared. The rotor is still faster than the grid at that point, so the angle keeps rising for a while. Checking whether the generator stays in step also needs the network voltages and reactances.",
 "cases": [
  {
   "name": "Fast breaker",
   "set": {
    "cyc": 3
   },
   "text": "Modern protection acts within a few cycles."
  },
  {
   "name": "Slow breaker",
   "set": {
    "cyc": 12
   },
   "text": "The fault lasts much longer."
  },
  {
   "name": "Heavy rotor",
   "set": {
    "H": 8
   },
   "text": "A heavy rotor speeds up slowly."
  }
 ],
 "verdict": [
  {
   "when": [
    "d1",
    ">",
    90
   ],
   "text": "The rotor is past 90°. There is a real danger that the generator falls out of step.",
   "tone": "bad"
  },
  {
   "when": [
    "cyc",
    ">",
    9
   ],
   "text": "This is slow. At 60 Hz, 9 cycles is 150 ms, which some grid operators treat as a warning level.",
   "tone": "bad"
  },
  {
   "text": "The breaker opens while the rotor has moved only a little.",
   "tone": "ok"
  }
 ],
 "real": [
  "Engineers calculate the longest fault a generator can survive. It is called the critical clearing time.",
  "One European study gives special attention to generators that must be cleared in less than 150 ms."
 ],
 "mistakes": [
  "Doubling the time and expecting double the angle. The angle grows with the square of the time."
 ],
 "sources": [
  [
   "University of Strathclyde, critical clearing time",
   "https://strathprints.strath.ac.uk/54100/1/Roberts_etal_IEEE_ESTCS_2015_Analytical_approximations_of_critical_clearing_time_for_parametric.pdf",
   "how the time limit is found"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const tf=v.cyc/v.f;
const acc=Math.PI*v.f*v.Pm/v.H;
const dw=acc*tf/(2*Math.PI*v.f)*100;
const dd=0.5*acc*tf*tf*180/Math.PI;
const d1=v.d0+dd;
return {tf,acc,dw,dd,d1};
};

window.PROJECT.model=function(k,v,o){
k.view(0.8,0.5,1.45);
const PI=Math.PI;
k.box(7.9,0.25,3.5,'concrete',-0.1,-1.75,-0.25);
k.box(7.5,0.08,3.1,'darkSteel',-0.1,-1.59,-0.25);
const M=k.group(-0.4,0,0);
const cring=(ro,ri)=>{
  const pts=[], n=36;
  for(let i=0;i<=n;i++){const a=PI/2+i*1.5*PI/n; pts.push([ro*Math.cos(a),ro*Math.sin(a)]);}
  for(let i=n;i>=0;i--){const a=PI/2+i*1.5*PI/n; pts.push([ri*Math.cos(a),ri*Math.sin(a)]);}
  return pts;
};
const cut=(pts,len,m,x)=>{const s=k.plate(pts,len,m,x,0,0,M); s.rotation.y=-PI/2; return s;};
cut(cring(1.27,1.16),2.3,'blue',0.9);
for(const x of [-0.2,0.53,1.27,2.0]) cut(cring(1.35,1.2),0.09,'blue',x);
cut(cring(1.26,0.32),0.06,'blue',-0.29);
const nS=18, pitch=1.5*PI/nS, hs=0.065;
const slotA=i=>PI/2+(i+0.5)*pitch;
const core=[];
for(let i=0;i<=40;i++){const a=PI/2+i*1.5*PI/40; core.push([1.155*Math.cos(a),1.155*Math.sin(a)]);}
for(let i=nS-1;i>=0;i--){
  const a=slotA(i);
  for(const q of [[0.7,a+pitch/2],[0.7,a+hs],[0.93,a+hs],[0.93,a-hs],[0.7,a-hs]]) core.push([q[0]*Math.cos(q[1]),q[0]*Math.sin(q[1])]);
}
core.push([0,0.7]);
for(let i=0;i<7;i++) cut(core,0.235,'steel',0.25+i*0.25);
for(let i=0;i<nS;i++){
  const b=k.group(0,0,0,M); b.rotation.x=-slotA(i);
  k.box(1.86,0.08,0.2,'copper',1,0,0.82,b);
}
const pt=(x,r,a)=>[x,r*Math.sin(a),r*Math.cos(a)];
for(let i=0;i<nS-5;i++){
  const a=slotA(i), b=slotA(i+5), mid=(a+b)/2;
  for(const e of [0,1]){
    const X=x=>e?2-x:x;
    k.tube([pt(X(1.9),0.88,a),pt(X(1.98),0.89,a+0.05),pt(X(2.12),0.95,a+(mid-a)*0.6),pt(X(2.2),0.98,mid),pt(X(2.12),0.88,b-(b-mid)*0.6),pt(X(1.98),0.78,b-0.05),pt(X(1.9),0.77,b)],0.035,'copper',M);
  }
}
for(const z of [-0.85,0.85]){
  k.box(2.1,0.55,0.36,'blue',0.95,-1.28,z,M);
  for(const x of [0.1,0.95,1.8]) k.cyl(0.05,0.1,'black',x,-1.5,z+(z>0?0.28:-0.28),'y',M);
}
const rotor=k.group(0,0,0,M);
k.cyl(0.15,6.8,'steel',0,0,0,'x',rotor);
const rp=[], hr=0.075;
for(const side of [0,PI]){
  for(let i=-3;i<=3;i++){
    const a=side+i*0.3;
    for(const q of [[0.6,a-hr],[0.45,a-hr],[0.45,a+hr],[0.6,a+hr]]) rp.push([q[0]*Math.cos(q[1]),q[0]*Math.sin(q[1])]);
    const b=k.group(0,0,0,rotor); b.rotation.x=-a;
    k.box(1.72,0.066,0.1,'copper',1,0,0.51,b);
  }
  for(let j=1;j<12;j++){const a=side+0.975+j*(PI-1.95)/12; rp.push([0.6*Math.cos(a),0.6*Math.sin(a)]);}
}
const body=k.plate(rp,1.75,'darkSteel',1,0,0,rotor); body.rotation.y=-PI/2;
for(const x of [0.05,1.95]) k.cyl(0.62,0.18,'steel',x,0,0,'x',rotor);
k.box(1.7,0.05,0.14,'orange',1,0.59,0,rotor);
for(const x of [-1.27,-1.13]) k.cyl(0.36,0.11,'steel',x,0,0,'x',rotor);
for(let i=0;i<8;i++){const a=i*PI/4; k.cyl(0.035,0.36,'black',-1.2,0.27*Math.sin(a),0.27*Math.cos(a),'x',rotor);}
for(const x of [2.98,3.14]) k.cyl(0.24,0.08,'brass',x,0,0,'x',rotor);
k.cone(0.62,0.98,1.25,'grey',-2.45,0,0,'x',M);
k.cyl(1.02,0.3,'grey',-1.7,0,0,'x',M);
k.cyl(0.66,0.2,'grey',-3.12,0,0,'x',M);
k.box(1.6,0.13,2.2,'grey',-2.35,0,0,M);
for(const z of [-1.03,1.03]) for(let i=0;i<6;i++) k.cyl(0.04,0.24,'black',-3.03+i*0.27,0,z,'y',M);
k.box(0.75,1,1.4,'grey',-1.95,-1.08,0,M);
k.box(0.4,0.95,0.8,'grey',-3.05,-1.08,0,M);
k.tube([[-2.8,0.6,0],[-2.8,1.1,0],[-2.8,1.42,-0.35],[-2.8,1.42,-1.05],[-2.8,1.1,-1.42],[-2.8,0.2,-1.45],[-2.8,-1.5,-1.45]],0.18,'steel',M);
k.cyl(0.3,0.1,'darkSteel',-2.8,-1.5,-1.45,'y',M);
k.cyl(0.3,0.09,'darkSteel',-2.8,0.95,0,'y',M);
for(let i=0;i<6;i++){const a=i*PI/3; k.cyl(0.03,0.15,'black',-2.8+0.24*Math.cos(a),0.95,0.24*Math.sin(a),'y',M);}
for(const x of [-3.4,-0.75,2.65]){
  k.box(0.26,1.45,0.7,'green',x,-0.85,0,M);
  k.cyl(0.32,0.28,'green',x,0,0,'x',M);
  k.cyl(0.2,0.32,'brass',x,0,0,'x',M);
}
k.box(0.36,1.1,0.12,'grey',3.06,-1,-0.35,M);
k.box(0.3,0.1,0.2,'black',3.06,-0.3,-0.25,M);
k.box(2,0.22,0.5,'blue',1,1.17,-0.6,M);
k.box(2.2,3.8,0.4,'grey',1,0.35,-1.68,M);
k.box(2.3,0.08,0.5,'darkSteel',1,2.29,-1.68,M);
for(let i=0;i<3;i++){
  const x=0.35+i*0.65;
  k.cyl(0.07,0.6,'white',x,1.55,-0.6,'y',M);
  for(let j=0;j<4;j++) k.cyl(0.13,0.05,'white',x,1.36+j*0.13,-0.6,'y',M);
  k.cyl(0.05,0.14,'copper',x,1.88,-0.6,'y',M);
  k.box(0.2,0.05,0.26,'copper',x,1.96,-0.62,M);
  for(const z of [-0.55,-0.69]) k.cyl(0.03,0.05,'black',x,2.0,z,'y',M);
  k.box(0.12,0.05,0.8,'copper',x,1.96,-1.1,M);
  k.cyl(0.15,0.1,'white',x,1.96,-1.44,'z',M);
  k.cyl(0.11,0.12,'white',x,1.96,-1.35,'z',M);
}
const sparks=[];
for(let i=0;i<9;i++) sparks.push(k.sphere(0.07,'glow:#ff8a2a',0.35+i*0.1625,2.06,-0.6,M));
k.cyl(0.07,2,'grey',3.2,-0.55,0,'y');
k.cyl(0.2,0.08,'darkSteel',3.2,-1.51,0,'y');
const stand=k.group(3.2,1.15,0.12); stand.rotation.y=0.504;
const face=k.group(0,0,0,stand); face.rotation.x=-0.29;
k.cyl(0.88,0.08,'white',0,0,0,'z',face);
k.ring(0.88,0.05,'darkSteel',0,0,0.03,'z',face);
for(let i=0;i<12;i++){
  const g=k.group(0,0,0,face); g.rotation.z=i*PI/6;
  k.box(i%3?0.07:0.12,0.03,0.03,'black',0.79,0,0.05,g);
}
const hand=(m,z)=>{
  const g=k.group(0,0,z,face);
  k.box(0.6,0.15,0.02,'black',0.3,0,-0.02,g);
  k.box(0.6,0.1,0.04,m,0.3,0,0,g);
  const tip=k.cone(0.12,0.005,0.2,m,0.67,0,0,'x',g); tip.scale.z=0.3;
  return g;
};
hand('green',0.09);
const rotorHand=hand('orange',0.16);
k.cyl(0.11,0.2,'darkSteel',0,0,0.12,'z',face);
const arc=k.dots(9,0.03,'orange',face);
k.label('Steam turbine',-2.8,0.8,0.3);
k.label('Generator rotor',-0.18,0.4,0.45);
k.label('Copper windings',1.8,-0.7,0.7);
const state=k.label('Terminals',0.6,1.96,-0.6);
const angle=k.label('Rotor angle',3.75,1.4,-0.1);
return (t,v,o)=>{
  const c=t%7;
  let q=0;
  if(c>=2&&c<4.5) q=Math.pow((c-2)/2.5,2);
  else if(c>=4.5&&c<6) q=1;
  else if(c>=6) q=7-c;
  const on=c>=2&&c<4.5;
  const deg=v.d0+o.dd*q, rad=deg*PI/180;
  rotorHand.rotation.z=rad;
  rotor.rotation.x=0.5+t*0.9+rad;
  arc.forEach((d,i)=>{const a=rad*(i+0.5)/arc.length; d.position.set(0.52*Math.cos(a),0.52*Math.sin(a),0.07);});
  sparks.forEach((s,i)=>{
    s.visible=on;
    s.position.y=2.06+0.08*Math.sin(t*31+i*2.3);
    s.position.z=-0.6+0.07*Math.cos(t*27+i*1.7);
  });
  state.write(on?'Fault at terminals':'Terminals');
  angle.write('Rotor angle '+fmt(deg,0)+'°');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=215, cy=225;
const a0=v.d0*Math.PI/180, a1=o.d1*Math.PI/180;
const px=(r,a)=>cx+r*Math.cos(a);
const py=(r,a)=>cy-r*Math.sin(a);
circle(cx,cy,140,C.ink,C.steel);
circle(cx,cy,99,C.ink,C.paper);
for(let i=0;i<24;i++){
  const a=(i+0.5)*Math.PI/12;
  circle(px(110,a),py(110,a),6,C.ink,C.copper);
}
circle(cx,cy,90,C.ink,'#cdd4da');
for(const side of [Math.PI/2,-Math.PI/2]) for(let i=-3;i<=3;i++){
  const a=a1+side+i*0.27;
  circle(px(78,a),py(78,a),6,C.ink,C.copper);
}
circle(cx,cy,20,C.ink,C.steel);
line(cx,cy,cx+172,cy,C.d,3);
line(cx,cy,px(172,a0),py(172,a0),C.b,3);
line(px(88,a1+Math.PI),py(88,a1+Math.PI),px(172,a1),py(172,a1),C.a,4);
ctx.save();
ctx.lineWidth=4; ctx.strokeStyle=C.b;
ctx.beginPath(); ctx.arc(cx,cy,154,0,-a0,true); ctx.stroke();
ctx.lineWidth=9; ctx.strokeStyle=C.a;
ctx.beginPath(); ctx.arc(cx,cy,154,-a0,-a1,true); ctx.stroke();
ctx.restore();
circle(cx,cy,4,C.ink,C.ink);
text('Rotor seen from the shaft end',30,34,C.ink,20);
line(410,104,440,104,C.d,3);
text('Grid axis 0°',450,110,C.d,17);
line(410,142,440,142,C.b,3);
text('Before '+fmt(v.d0,1)+'°',450,148,C.b,17);
line(410,180,440,180,C.a,4);
text('Clearing '+fmt(o.d1,1)+'°',450,186,C.a,17);
text('Angle gained',410,246,C.ink,17);
text(fmt(o.dd,1)+'°',410,280,C.a,28);
line(405,325,318,312,C.dim,1.5);
text('Stator',412,331,C.dim,17);
line(405,360,225,300,C.dim,1.5);
text('Rotor',412,366,C.dim,17);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const c=t%7;
const on=c>=1.5&&c<5;
const done=c>=5;
const q=on?(c-1.5)/3.5:(done?1:0);
const deg=v.d0+o.dd*q*q;
const cx=140, cy=195, R=88;
const rad=deg*Math.PI/180, r0=v.d0*Math.PI/180;
circle(cx,cy,R,C.ink,C.steel);
circle(cx,cy,R-10,C.dim,C.paper);
ctx.save();
ctx.globalAlpha=0.3; ctx.fillStyle=C.a;
ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,R-12,-r0,-rad,true); ctx.closePath(); ctx.fill();
ctx.restore();
line(cx,cy,cx+R,cy,C.d,3);
line(cx,cy,cx+(R-12)*Math.cos(r0),cy-(R-12)*Math.sin(r0),C.b,2);
arrow(cx,cy,cx+R*Math.cos(rad),cy-R*Math.sin(rad),C.a,5);
circle(cx,cy,9,C.ink,C.steel);
text('Rotor angle '+fmt(deg,1)+'°',cx,322,C.a,18,'center');
const x0=320, x1=370, x2=560, x3=605, yb=318, yt=92;
const top=Math.max(1,o.d1*1.12);
const ym=d=>yb-(yb-yt)*Math.min(1,d/top);
box(x1,yt,x2-x1,yb-yt,'none','#f8e3d6',0);
line(x0,yb,x3,yb,C.ink,2);
line(x0,yb,x0,yt,C.ink,2);
const full=[[x0,ym(v.d0)]], now=[[x0,ym(v.d0)]];
for(let i=0;i<=40;i++){
  const s=i/40;
  full.push([x1+(x2-x1)*s,ym(v.d0+o.dd*s*s)]);
  const s2=s*q;
  if(c>=1.5) now.push([x1+(x2-x1)*s2,ym(v.d0+o.dd*s2*s2)]);
}
path(full,C.grid,3);
let dotX=x0+(x1-x0)*Math.min(1,c/1.5);
if(c>=1.5) dotX=x1+(x2-x1)*q; else now.push([dotX,ym(v.d0)]);
path(now,C.a,4);
circle(dotX,ym(deg),7,C.ink,C.a);
text('Rotor angle over time',x0,78,C.ink,17);
text('Fault time '+fmt(o.tf,3)+' s',(x1+x2)/2,342,C.dim,17,'center');
let msg='Before the fault: power in equals power out';
if(on) msg='Fault on for '+fmt(o.tf*q,3)+' s';
if(done) msg='Fault cleared';
text(msg,320,38,on?C.c:C.ink,20,'center');
const pe=on?0:v.Pm;
const wIn=280*v.Pm/1.1, wOut=280*pe/1.1;
text('Power in',30,368,C.b,17);
box(125,355,wIn,15,'none',C.b,3);
text(fmt(v.Pm,2)+' pu',135+wIn,368,C.b,17);
text('Power out',30,396,C.d,17);
if(wOut>0) box(125,383,wOut,15,'none',C.d,3);
text(fmt(pe,2)+' pu',135+wOut,396,C.d,17);
};
