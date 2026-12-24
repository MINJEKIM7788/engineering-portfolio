window.PROJECT={
 "title": "Why a reactor can be controlled: delayed neutrons",
 "summary": "A small share of the neutrons in a reactor appears seconds late. This page shows how that small share slows the power rise enough for machines and people to act.",
 "hero": {
  "title": "The reactor core",
  "text": "The front of the vessel is cut away to show the brass-coloured fuel rods and one red control rod in its clear guide tube. When the drive lifts the control rod a little, more neutrons stay in play and the power rises. Blue dots are prompt neutrons, and the few orange dots are delayed ones."
 },
 "drawing": {
  "title": "Two paths to the next fission",
  "text": "Most neutrons appear at once, but 0.65 percent wait about 13 seconds on average. The bar compares the added reactivity with this delayed share. As long as some margin is left, the chain reaction still needs the slow neutrons to grow."
 },
 "motion": {
  "title": "Ten seconds after the rod moves",
  "text": "Both curves start from the same power and get the same reactivity. The red curve has no delayed neutrons and climbs much faster. The blue curve makes a small jump and then rises slowly."
 },
 "graph": {
  "title": "More reactivity, faster growth",
  "text": "The curve shows the power after the chosen time for each reactivity. It bends upward because more reactivity gives both a bigger jump and a shorter period."
 },
 "inputs": [
  {
   "key": "rho",
   "label": "Added reactivity",
   "unit": "mk",
   "min": 0.1,
   "max": 3,
   "step": 0.1,
   "value": 1
  },
  {
   "key": "L",
   "label": "Prompt neutron lifetime",
   "unit": "ms",
   "min": 0.05,
   "max": 1,
   "step": 0.05,
   "value": 0.9
  },
  {
   "key": "time",
   "label": "Time after the change",
   "unit": "s",
   "min": 0,
   "max": 60,
   "step": 1,
   "value": 20
  }
 ],
 "outputs": [
  {
   "key": "jump",
   "label": "Prompt jump",
   "unit": "times",
   "digits": 2
  },
  {
   "key": "T",
   "label": "Period with delayed neutrons",
   "unit": "s",
   "digits": 1
  },
  {
   "key": "T0",
   "label": "Period without delayed neutrons",
   "unit": "s",
   "digits": 3
  },
  {
   "key": "P",
   "label": "Power compared with the start",
   "unit": "%",
   "digits": 0
  }
 ],
 "assumptions": "The fuel is uranium-235 with a delayed neutron share beta of 0.0065. All delayed neutrons are treated as one group with a decay constant lambda of 0.077 per second, which gives an average wait of about 13 s. One mk is a reactivity of 0.001. The formulas hold for a reactivity above zero and below beta. A prompt neutron lifetime of 0.9 ms is usual for heavy water reactors. The reactivity is added in one step and then stays constant.",
 "steps": [
  {
   "title": "Prompt jump",
   "text": "The power first makes a quick, small jump. Its size depends on how close the reactivity is to beta.",
   "tex": "\\frac{P_1}{P_0}=\\frac{\\beta}{\\beta-\\rho}",
   "key": "jump"
  },
  {
   "title": "Period with delayed neutrons",
   "text": "The period is the time the power needs to grow by a factor e, about 2.72.",
   "tex": "T=\\frac{\\beta-\\rho}{\\lambda\\,\\rho}",
   "key": "T"
  },
  {
   "title": "Period without delayed neutrons",
   "text": "If every neutron were prompt, only the short neutron lifetime would slow the growth.",
   "tex": "T_0=\\frac{L}{\\rho}",
   "key": "T0"
  },
  {
   "title": "Power after the chosen time",
   "text": "Multiply the jump by the slow growth that follows it. The start power counts as 100 percent.",
   "tex": "P=100\\,\\frac{\\beta}{\\beta-\\rho}\\,e^{t/T}",
   "key": "P"
  }
 ],
 "plot": {
  "x": "rho",
  "y": "P"
 },
 "cases": [
  {
   "name": "Tiny step",
   "set": {
    "rho": 0.1,
    "L": 0.9,
    "time": 60
   },
   "text": "After a full minute the power is only about 9 percent higher."
  },
  {
   "name": "Large step",
   "set": {
    "rho": 3,
    "L": 0.9,
    "time": 20
   },
   "text": "The period drops to about 15 s, and the power reaches about seven times its start value."
  },
  {
   "name": "Short neutron lifetime",
   "set": {
    "rho": 1,
    "L": 0.05,
    "time": 20
   },
   "text": "Without delayed neutrons the period would be 0.05 s, but with them it stays at about 71 s."
  }
 ],
 "verdict": [
  {
   "when": [
    "T",
    "<",
    30
   ],
   "text": "The power grows by a factor e in less than half a minute, so there is less time to act.",
   "tone": "bad"
  },
  {
   "when": [
    "P",
    ">",
    200
   ],
   "text": "The power has more than doubled in the chosen time.",
   "tone": "bad"
  },
  {
   "text": "The power rises slowly, so there is time to move the rod back.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Forgetting to change mk into a plain number. One mk is 0.001.",
  "Reading the period as the doubling time. In one period the power grows by about 2.72 times, not 2.",
  "Leaving out the prompt jump, which makes the calculated power too low."
 ],
 "limits": "The model uses one group of delayed neutrons, no temperature feedback and no control system. Real reactors have control and shutdown systems that act long before the power gets high, so large values here only show the trend."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const beta=0.0065, lam=0.077;
const rho=v.rho/1000;
const jump=beta/(beta-rho);
const T=(beta-rho)/(lam*rho);
const T0=(v.L/1000)/rho;
const P=100*jump*Math.exp(v.time/T);
return {jump,T,T0,P};
};

window.PROJECT.model=function(k,v,o){
k.view(0.3,0.32,1);
const rnd=(i,n)=>{const s=Math.sin(i*127.1+n*311.7)*43758.5453; return s-Math.floor(s);};
// hidden points that give the camera a margin on the sides and below
for(const q of [[-3.5,0,0],[3.5,0,0],[0,-2.25,0]]){const h=k.sphere(0.01,'grey',q[0],q[1],q[2]); h.visible=false;}
// foundation: round pad under the vessel, strip under the pipes
k.cyl(2.2,0.25,'concrete',0,-1.725,0,'y');
k.box(6.2,0.2,1.3,'concrete',0,-1.75,-0.4);
// vessel floor on legs that stand on the pad
k.cyl(1.98,0.12,'steel',0,-1.3,0,'y');
for(let i=0;i<8;i++){
  const a=i*Math.PI/4+0.2, x=1.65*Math.cos(a), z=1.65*Math.sin(a);
  k.cyl(0.08,0.24,'darkSteel',x,-1.48,z,'y');
  k.cyl(0.15,0.05,'darkSteel',x,-1.575,z,'y');
}
// vessel wall and top flange, front sector removed
const seg=24, a0=Math.PI-0.15, da=(Math.PI+0.3)/(seg-1);
for(let i=0;i<seg;i++){
  const a=a0+i*da, c=Math.cos(a), s=Math.sin(a);
  const w=k.box(0.16,2.4,1.98*da*1.03,'darkSteel',1.9*c,-0.04,1.9*s); w.rotation.y=-a;
  const f=k.box(0.34,0.14,2.12*da*1.03,'steel',1.95*c,1.23,1.95*s); f.rotation.y=-a;
  k.cyl(0.05,0.09,'black',2.02*c,1.34,2.02*s,'y');
}
// two tube sheets, held by posts below and brackets at the back wall
k.cyl(1.45,0.08,'steel',0,-0.95,0,'y');
k.cyl(1.45,0.08,'steel',0,0.75,0,'y');
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.06,0.25,'darkSteel',1.25*Math.cos(a),-1.115,1.25*Math.sin(a),'y');}
for(let i=0;i<5;i++){
  const a=Math.PI+0.3+i*(Math.PI-0.6)/4;
  for(const y of [-0.95,0.75]){const b=k.box(0.46,0.07,0.14,'steel',1.63*Math.cos(a),y,1.63*Math.sin(a)); b.rotation.y=-a;}
}
// full-length fuel rods, with a clear view to the control rod
for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){
  const x=i*0.4, z=j*0.4;
  if(Math.hypot(x,z)>1.28) continue;
  if(i===0&&j===0) continue;
  if(z>0.1&&Math.abs(x-0.3*z)<0.5) continue;
  k.cyl(0.08,1.62,'brass',x,-0.1,z,'y');
  k.cyl(0.095,0.06,'steel',x,-0.88,z,'y');
  k.cyl(0.06,0.1,'darkSteel',x,0.84,z,'y');
}
// water pipes: through the wall, bolted flange, elbow, floor flange
for(const s of [-1,1]){
  const y=s<0?-0.75:0.7, z=-0.4;
  const pts=[[s*1.7,y,z],[s*2.0,y,z]];
  for(let i=0;i<=4;i++){const a=i*Math.PI/8; pts.push([s*(2.3+0.35*Math.sin(a)),y-0.35+0.35*Math.cos(a),z]);}
  pts.push([s*2.65,(y-0.35-1.6)/2,z]); pts.push([s*2.65,-1.6,z]);
  k.tube(pts,0.2,'steel');
  k.cyl(0.32,0.07,'darkSteel',s*2.09,y,z,'x');
  k.cyl(0.32,0.07,'darkSteel',s*2.18,y,z,'x');
  k.cyl(0.32,0.07,'darkSteel',s*2.65,-1.615,z,'y');
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3, c=0.26*Math.cos(a), d=0.26*Math.sin(a);
    k.cyl(0.03,0.24,'black',s*2.135,y+c,z+d,'x');
    k.cyl(0.03,0.08,'black',s*2.65+c,-1.56,z+d,'y');
  }
}
// bridge on the vessel flange, carrying the rod drive
k.box(4.2,0.16,0.4,'darkSteel',0,1.38,0);
for(const x of [-1.95,1.95]) for(const z of [-0.12,0.12]) k.cyl(0.045,0.08,'black',x,1.49,z,'y');
k.cyl(0.32,0.06,'steel',0,1.49,0,'y');
for(let i=0;i<6;i++){const a=i*Math.PI/3+0.3; k.cyl(0.025,0.05,'black',0.27*Math.cos(a),1.54,0.27*Math.sin(a),'y');}
k.cyl(0.22,0.5,'blue',0,1.77,0,'y');
k.cyl(0.25,0.06,'steel',0,2.05,0,'y');
k.cyl(0.14,0.45,'grey',0.42,1.78,0,'x');
k.cyl(0.155,0.05,'darkSteel',0.66,1.78,0,'x');
// guide tube between the tube sheets
k.pipe(0.24,0.21,1.62,'glass',0,-0.1,0,'y');
k.pipe(0.28,0.2,0.08,'steel',0,-0.87,0,'y');
k.pipe(0.28,0.2,0.08,'steel',0,0.67,0,'y');
k.pipe(0.28,0.17,0.1,'steel',0,0.84,0,'y');
// control rod with its shaft up into the drive
const rod=k.group(0,0.1,0);
k.cyl(0.16,1.2,'red',0,0,0,'y',rod);
k.cone(0.06,0.16,0.1,'red',0,-0.65,0,'y',rod);
k.cyl(0.06,0.95,'steel',0,1.075,0,'y',rod);
const prompt=k.dots(72,0.035,'glow:#6fdcff');
const late=k.dots(6,0.065,'glow:#ff8a1f');
k.label('Fuel rods',0.8,-0.3,0.88);
k.label('Control rod in guide tube',0,-0.05,0.16);
k.label('Rod drive',-0.1,1.8,0.2);
k.label('Water in',-2.65,-1.3,-0.2);
k.label('Water out',2.65,-0.2,-0.2);
const place=(d,i,n,s)=>{
  const pt=q=>{const a=2*Math.PI*rnd(i,n*2+q), r=1.3*Math.sqrt(rnd(i+0.5,n*2+q)); return [r*Math.cos(a),-0.85+1.45*rnd(i+0.25,n*2+q),r*Math.sin(a)];};
  const p=pt(0), e=pt(1);
  d.position.set(p[0]+(e[0]-p[0])*s,p[1]+(e[1]-p[1])*s,p[2]+(e[2]-p[2])*s);
};
return (t,v,o)=>{
  const s=t%10, sm=x=>{const q=Math.max(0,Math.min(1,x)); return q*q*(3-2*q);};
  const out=sm(s/1.2)*(1-sm((s-7)/1.2));
  rod.position.y=0.1+(0.06+0.1*v.rho)*out;
  const grow=sm(s/6)*(1-sm((s-7)/2));
  const count=18*(1+(Math.min(4,o.P/100)-1)*grow);
  prompt.forEach((d,i)=>{const q=t*1.1+i*0.37, n=Math.floor(q)%40; d.visible=i<count; place(d,i+1,n,q-Math.floor(q));});
  late.forEach((d,i)=>{const q=t*0.16+i/6, n=Math.floor(q)%40, f=q-Math.floor(q); place(d,i+101,n,Math.max(0,(f-0.75)/0.25));});
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const nucleus=(x,y)=>{
  circle(x,y,30,C.ink,'#f3ead8');
  for(let i=0;i<6;i++){const a=i*Math.PI/3; circle(x+17*Math.cos(a),y+17*Math.sin(a),8,C.ink,i%2?C.a:C.steel);}
  circle(x,y,8,C.ink,C.steel);
};
path([[106,126],[140,105],[500,105]],C.b,3); arrow(500,105,534,126,C.b,3);
path([[106,164],[140,185],[298,185]],C.a,3);
line(342,185,500,185,C.a,3); arrow(500,185,534,164,C.a,3);
nucleus(80,145); nucleus(560,145);
circle(320,185,21,C.ink,'#ffffff');
for(let i=0;i<12;i++){const a=i*Math.PI/6; line(320+16*Math.cos(a),185+16*Math.sin(a),320+19*Math.cos(a),185+19*Math.sin(a),C.dim,1);}
const h=t*2*Math.PI/13;
line(320,185,320+14*Math.sin(h),185-14*Math.cos(h),C.a,2.5);
circle(320,185,2.5,C.ink,C.ink);
text('Fission',80,208,C.ink,17,'center');
text('Next fission',560,208,C.ink,17,'center');
text('99.35% prompt neutrons, live '+fmt(v.L,2)+' ms',320,84,C.b,18,'center');
text('0.65% delayed neutrons, wait about 13 s',320,236,C.a,18,'center');
const x0=60, x1=580, xr=x0+(x1-x0)*Math.max(0,Math.min(1,v.rho/6.5));
box(x0,302,x1-x0,24,C.dim,'#e4e6e8',3);
box(x0,302,xr-x0,24,'none',C.b,3);
line(xr,328,xr,370,C.dim,1); line(x1,328,x1,370,C.dim,1);
text('Added reactivity '+fmt(v.rho,1)+' mk',x0,288,C.b,17,'left');
text('Delayed share 6.5 mk',x1,288,C.a,17,'right');
dim(xr,364,x1,364,'Margin '+fmt(6.5-v.rho,1)+' mk');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const X=s=>90+(s+1)*500/11, Y=p=>350-50*p;
const now=Math.min(10,(t%13)-1), s=Math.max(0,now);
for(let p=1;p<=5;p++) line(90,Y(p),590,Y(p),C.grid,1);
for(let q=0;q<=10;q+=2) line(X(q),350,X(q),356,C.ink,1.5);
line(X(0),100,X(0),350,C.grid,1.5);
line(90,350,590,350,C.ink,2); line(90,100,90,350,C.ink,2);
const fast=q=>Math.exp(Math.min(50,q/o.T0)), slow=q=>o.jump*Math.exp(q/o.T);
const red=[[X(-1),Y(1)]], blue=[[X(-1),Y(1)]];
if(now<0){red.push([X(now),Y(1)]); blue.push([X(now),Y(1)]);}
else{
  red.push([X(0),Y(1)]); blue.push([X(0),Y(1)]);
  const top=o.T0*Math.log(5), end=Math.min(s,top);
  for(let i=1;i<=50;i++){const q=end*i/50; red.push([X(q),Y(Math.min(5,fast(q)))]);}
  for(let i=0;i<=50;i++){const q=s*i/50; blue.push([X(q),Y(Math.min(5,slow(q)))]);}
}
path(red,C.c,3.5); path(blue,C.b,3.5);
const r=red[red.length-1], b=blue[blue.length-1];
circle(r[0],r[1],6,C.ink,C.c); circle(b[0],b[1],6,C.ink,C.b);
const pr=now<0?1:fast(s), pb=now<0?1:slow(s);
text('Without delayed neutrons: '+(pr>=5?'more than 5 times':fmt(pr,2)+' times'),90,42,C.c,19,'left');
text('With delayed neutrons: '+fmt(pb,2)+' times the start power',90,72,C.b,19,'left');
text('5×',78,Y(5)+6,C.dim,17,'right');
text('1×',78,Y(1)+6,C.dim,17,'right');
text('0 s',X(0),378,C.dim,17,'center');
text('10 s',X(10),378,C.dim,17,'center');
text('Time '+fmt(s,1)+' s',340,390,C.ink,19,'center');
};
