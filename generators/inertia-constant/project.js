window.PROJECT={
 "title": "Inertia constant of a turbine generator",
 "summary": "A large generator rotor stores energy because it spins. This page turns the rotor's moment of inertia into the inertia constant H, a time in seconds that lets machines of different sizes be compared. The 3D model shows the turbine, the generator rotor and the exciter on one shaft line.",
 "hero": {
  "title": "The machine",
  "text": "The turbine, the generator rotor and the exciter turn together on one shaft line. The casing and stator are cut open to show the parts that spin. Only the spinning parts store kinetic energy."
 },
 "drawing": {
  "title": "What counts in J",
  "text": "The moment of inertia J covers every part that turns with the shaft. The hatched parts stand still, so they add nothing to the stored energy."
 },
 "motion": {
  "title": "What H means in seconds",
  "text": "Imagine that the steam stops and the rotor alone feeds a real-power load in MW numerically equal to the MVA rating. The stored energy would last H seconds. The clock shows this calculated time, but very short and very long times are played at a different pace. Red and blue mark north and south poles."
 },
 "graph": {
  "title": "More inertia, more seconds",
  "text": "H grows in a straight line with J when the speed and rating stay the same. The line starts at zero, because a rotor with no inertia would store no energy. Twice the moment of inertia gives twice the time."
 },
 "inputs": [
  {
   "key": "P",
   "label": "Rated real power",
   "unit": "MW",
   "min": 200,
   "max": 900,
   "step": 10,
   "value": 400
  },
  {
   "key": "pf",
   "label": "Rated power factor",
   "unit": "",
   "min": 0.8,
   "max": 1,
   "step": 0.01,
   "value": 0.88
  },
  {
   "key": "poles",
   "label": "Number of poles",
   "unit": "",
   "min": 2,
   "max": 4,
   "step": 2,
   "value": 2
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
   "key": "J",
   "label": "Moment of inertia",
   "unit": "kg·m²",
   "min": 0,
   "max": 200000,
   "step": 1000,
   "value": 32000
  }
 ],
 "outputs": [
  {
   "key": "S",
   "label": "Rated apparent power",
   "unit": "MVA",
   "digits": 1
  },
  {
   "key": "w",
   "label": "Mechanical speed",
   "unit": "rad/s",
   "digits": 1
  },
  {
   "key": "W",
   "label": "Stored kinetic energy",
   "unit": "MJ",
   "digits": 0
  },
  {
   "key": "H",
   "label": "Inertia constant H",
   "unit": "s",
   "digits": 2
  },
  {
   "key": "M",
   "label": "Inertia coefficient M",
   "unit": "MJ·s",
   "digits": 2
  }
 ],
 "assumptions": "The rotor turns at synchronous speed. J is the total for all parts on the shaft line, and the shaft is treated as rigid. The factor 10⁶ changes joules to megajoules, and 1 MJ per MVA equals 1 s.",
 "steps": [
  {
   "title": "Rated apparent power",
   "text": "H is defined on the MVA rating, so first divide the real power by the power factor.",
   "tex": "S=\\frac{P}{\\mathrm{pf}}",
   "key": "S"
  },
  {
   "title": "Mechanical speed",
   "text": "The grid frequency and the number of poles fix how fast the rotor turns.",
   "tex": "\\omega_{sm}=\\frac{2}{p}\\,2\\pi f",
   "key": "w"
  },
  {
   "title": "Stored energy",
   "text": "This is the kinetic energy of all the spinning parts, in megajoules.",
   "tex": "W=\\frac{\\tfrac{1}{2}J\\omega_{sm}^2}{10^6}",
   "key": "W"
  },
  {
   "title": "Inertia constant",
   "text": "Divide the stored energy by the MVA rating. The result is a time in seconds.",
   "tex": "H=\\frac{W}{S}",
   "key": "H"
  },
  {
   "title": "Inertia coefficient",
   "text": "M is the angular momentum of the rotor at synchronous speed. Its unit is also written as MJ·s/rad, because the radian has no dimension.",
   "tex": "M=\\frac{J\\omega_{sm}}{10^6}",
   "key": "M"
  }
 ],
 "plot": {
  "x": "J",
  "y": "H"
 },
 "cases": [
  {
   "name": "Heavy rotor",
   "set": {
    "P": 400,
    "pf": 0.88,
    "poles": 2,
    "f": 50,
    "J": 60000
   },
   "text": "The large J stores enough energy for more than six seconds at rated load."
  },
  {
   "name": "Light rotor",
   "set": {
    "P": 400,
    "pf": 0.88,
    "poles": 2,
    "f": 50,
    "J": 12000
   },
   "text": "The stored energy lasts only a little over one second."
  },
  {
   "name": "Four poles, same J",
   "set": {
    "P": 400,
    "pf": 0.88,
    "poles": 4,
    "f": 50,
    "J": 32000
   },
   "text": "Half the speed leaves only a quarter of the energy a two-pole rotor would store."
  }
 ],
 "verdict": [
  {
   "when": [
    "H",
    "<",
    2
   ],
   "text": "H is below the usual 2 to 10 s for large turbine units, so the speed would change quickly after a power imbalance.",
   "tone": "bad"
  },
  {
   "when": [
    "H",
    ">",
    10
   ],
   "text": "H is above the usual 2 to 10 s for large turbine units, so check J, the speed and the rating.",
   "tone": "bad"
  },
  {
   "text": "H is in the usual range of 2 to 10 s for large turbine units.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the electrical speed 2πf for a four-pole machine. Its rotor turns at half that speed.",
  "Dividing the stored energy by the MW rating. H uses the MVA rating.",
  "Putting the speed in rpm into the energy formula. It must be in rad/s."
 ],
 "limits": "Shaft twist, friction and losses are left out. In a real event the turbine and grid controls act while the speed is still close to normal, so only a small part of the stored energy is used. A real rotor always has some inertia, so J = 0 is only the start of the graph."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
// Page template notes (these cannot be set from this content):
// 1. Show the five results in a 3 + 2 grid, with white-space: nowrap on number and unit.
// 2. Place the hero title and text above the 3D model.
const S=v.P/v.pf;
const w=4*Math.PI*v.f/v.poles;
const W=0.5*v.J*w*w/1e6;
const H=W/S;
const M=v.J*w/1e6;
return {S,w,W,H,M};
};

window.PROJECT.model=function(k,v,o){
k.view(0.45,0.6,1);
const gx=1.55, rad=Math.PI/180;
const rot=k.group(0,0,0);
k.cyl(0.16,7.1,'steel',-0.05,0,0,'x',rot);
const stage=(x,rd,ro,n)=>{
  k.cyl(rd,0.1,'darkSteel',x,0,0,'x',rot);
  const L=ro-rd+0.02, w=0.72*2*Math.PI*ro/n;
  for(let i=0;i<n;i++){
    const g=k.group(x,0,0,rot); g.rotation.x=i*2*Math.PI/n;
    const b=k.box(0.07,L,w,'steel',0,ro-L/2,0,g); b.rotation.y=0.3;
  }
  k.pipe(ro+0.015,ro-0.015,0.04,'steel',x,0,0,'x',rot);
};
for(let i=0;i<5;i++) stage(-3.0+0.18*i,0.3+0.02*i,0.4+0.055*i,28);
for(const s of [-1,1]) for(let i=0;i<4;i++) stage(-1.2+s*(0.12+0.15*i),0.34+0.04*i,0.48+0.1*i,36);
for(const c of [[-2.03,0.23],[-0.08,0.26]]){
  for(const s of [-1,1]) k.cyl(c[1],0.06,'darkSteel',c[0]+s*0.035,0,0,'x',rot);
  for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.022,0.18,'black',c[0],0.83*c[1]*Math.cos(a),0.83*c[1]*Math.sin(a),'x',rot);}
}
const body=k.group(gx,0,0,rot);
k.cyl(0.47,1.8,'steel',0,0,0,'x',body);
for(const s of [-1,1]) k.cyl(0.485,0.2,'darkSteel',s*0.86,0,0,'x',body);
const strips=[];
for(let i=0;i<24;i++){
  const a=i*2*Math.PI/24;
  const g=k.group(0,0,0,body); g.rotation.x=a;
  k.box(1.5,0.03,0.05,'copper',0,0.472,0,g);
  strips.push({g,a});
}
k.cyl(0.29,0.34,'copper',3.2,0,0,'x',rot);
for(const s of [-1,1]) k.cyl(0.3,0.04,'darkSteel',3.2+s*0.17,0,0,'x',rot);
const shell=(x,len,rIn,rOut,m,a0,a1,n)=>{
  const st=(a1-a0)/n, R=(rIn+rOut)/2;
  for(let i=0;i<n;i++){
    const a=(a0+st*(i+0.5))*rad;
    const b=k.box(len,rOut-rIn,2*rOut*Math.tan(st*rad/2),m,x,R*Math.cos(a),R*Math.sin(a));
    b.rotation.x=a;
  }
};
shell(-2.64,0.95,0.68,0.75,'grey',90,360,21);
shell(-1.2,1.4,0.86,0.94,'grey',90,360,24);
shell(gx,1.8,0.56,0.84,'darkSteel',100,330,18);
shell(gx,2.2,0.84,0.92,'blue',100,330,18);
for(const c of [[-2.64,0.95,0.77],[-1.2,1.4,0.96]]) for(const s of [-1,1]){
  k.box(c[1],0.07,0.15,'grey',c[0],0,s*c[2]);
  for(let i=0;i<5;i++) k.cyl(0.028,0.12,'black',c[0]+(i-2)*c[1]*0.21,0.03,s*(c[2]+0.02),'y');
}
for(const s of [-1,1]) for(const r of [0.62,0.75]) k.ring(r,0.045,'copper',gx+s*0.98,0,0,'x');
for(const x of [-3.3,-0.34,2.85]){
  k.box(0.24,0.98,0.6,'grey',x,-0.68,0);
  k.pipe(0.26,0.17,0.24,'blue',x,0,0,'x');
  for(const s of [-1,1]){k.box(0.2,0.1,0.14,'blue',x,-0.12,s*0.27); k.cyl(0.03,0.12,'black',x,-0.05,s*0.29,'y');}
}
k.pipe(0.38,0.32,0.16,'blue',3.2,0,0,'x');
k.box(0.3,0.8,0.5,'grey',3.2,-0.78,0);
k.box(0.8,0.42,0.9,'darkSteel',-2.64,-0.96,0);
k.box(1.2,0.27,1.2,'darkSteel',-1.2,-1.04,0);
k.box(1.9,0.28,1.3,'darkSteel',gx,-1.04,0);
k.box(7.4,0.25,2.6,'concrete',0,-1.3,0);
k.box(0.75,0.4,0.35,'darkSteel',-2.8,0.75,-1.05);
for(const x of [-2.95,-2.65]){
  k.cyl(0.09,1.76,'steel',x,-0.31,-1.05,'y');
  k.cyl(0.13,0.06,'darkSteel',x,-1.145,-1.05,'y');
  k.cyl(0.13,0.06,'grey',x,0.98,-1.05,'y');
  k.cyl(0.1,0.3,'grey',x,0.8,-0.28,'y');
  for(const y of [0.93,0.985]) k.cyl(0.135,0.045,'grey',x,y,-0.28,'y');
  k.tube([[x,0.95,-1.05],[x,1.2,-1.05],[x,1.38,-0.9],[x,1.38,-0.43],[x,1.2,-0.28],[x,0.95,-0.28]],0.085,'steel');
}
k.box(1.7,0.55,0.42,'blue',gx,0.725,-0.67);
k.box(1.7,2.125,0.27,'grey',gx,-0.1125,-1.15);
for(const x of [gx-0.55,gx,gx+0.55]){
  k.cyl(0.13,0.04,'darkSteel',x,1.02,-0.67,'y');
  k.cyl(0.07,0.42,'white',x,1.21,-0.67,'y');
  for(let i=0;i<4;i++) k.cyl(0.11,0.03,'white',x,1.1+0.08*i,-0.67,'y');
  k.cyl(0.055,0.08,'copper',x,1.45,-0.67,'y');
  k.cyl(0.08,0.14,'white',x,1.02,-1.15,'y');
  k.cyl(0.055,0.08,'copper',x,1.12,-1.15,'y');
  k.tube([[x,1.46,-0.67],[x,1.6,-0.78],[x,1.6,-1.02],[x,1.42,-1.15],[x,1.12,-1.15]],0.03,'copper');
}
k.label('Turbine rotor',-0.63,0.56,0.56);
k.label('Generator rotor',1.4,0.36,0.27);
k.label('Stator, stands still',2.3,-0.59,0.71);
k.label('Exciter',3.2,0.27,0.27);
const hl=k.label('',0.2,0.08,0.139);
return (t,v,o)=>{
  rot.rotation.x=t*Math.min(6,o.w/90);
  const s=0.8+0.2*Math.pow(v.J/200000,0.3);
  body.scale.set(1,s,s);
  const p=2*Math.PI/v.poles;
  strips.forEach(q=>{const m=q.a%p, d=Math.min(m,p-m); q.g.visible=d>0.17*p;});
  hl.write('Shaft line, H = '+fmt(o.H,2)+' s');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const y=210;
const r=20+35*Math.pow(Math.min(1,Math.max(0.025,v.J/200000)),0.25);
text('Cut view of the shaft line',40,46,C.ink,20);
metal(50,y-10,540,20,false,2);
for(let i=0;i<5;i++){const h=28+5*i; metal(82+i*18,y-h,9,2*h,false,1);}
metal(78,y-18,90,36,false,2);
for(const s of [-1,1]) for(let i=0;i<3;i++){const h=42+15*i; metal(250+s*(14+18*i)-5,y-h,10,2*h,false,1);}
metal(200,y-24,100,48,false,2);
metal(324,y-20,7,40,false,1); metal(333,y-20,7,40,false,1);
for(const x of [180,350,520]) for(const s of [-1,1]){
  const by=s<0?y-24:y+11;
  hatch(x,by,13,13); box(x,by,13,13,C.ink,'none',0);
}
for(const s of [-1,1]){
  const sy=s<0?y-r-6-34:y+r+6;
  hatch(378,sy,130,34); box(378,sy,130,34,C.ink,'none',0);
}
metal(374,y-r,138,2*r,false,3);
for(const s of [-1,1]) for(const q of [r-5,r-10]) line(388,y+s*q,498,y+s*q,C.copper,2.5);
metal(538,y-20,34,40,false,2);
ctx.save(); ctx.setLineDash([10,4,2,4]);
line(22,y,48,y,C.dim,1.5); line(592,y,618,y,C.dim,1.5);
ctx.restore();
text('Turbine',250,118,C.ink,17,'center');
text('Stator, not in J',443,96,C.dim,17,'center');
text('Generator rotor',443,y+6,C.ink,16,'center');
text('Exciter',555,y+48,C.ink,16,'center');
line(50,y+14,50,352,C.dim,1); line(590,y+14,590,352,C.dim,1);
dim(50,346,590,346,'All turning parts: J = '+fmt(v.J,0)+' kg·m²');
text('Speed '+fmt(o.w,1)+' rad/s, stored energy '+fmt(o.W,0)+' MJ',320,392,C.b,18,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const dur=Math.min(12,Math.max(2,o.H)), hold=1.5;
const tt=t%(dur+hold), s=o.W>0?Math.min(1,tt/dur):1;
const left=1-s, sp=Math.sqrt(left);
const ang=(o.w/90)*dur*(2/3)*(1-Math.pow(left,1.5));
const cx=165, cy=205;
text('Time '+fmt(s*o.H,2)+' s of H = '+fmt(o.H,2)+' s',320,52,C.ink,21,'center');
circle(cx,cy,110,C.ink,C.steel);
for(let i=0;i<24;i++){const a=i*Math.PI/12; circle(cx+95*Math.cos(a),cy+95*Math.sin(a),5,C.ink,C.copper);}
circle(cx,cy,84,C.ink,C.paper);
circle(cx,cy,77,C.ink,C.steel);
const n=v.poles, pitch=2*Math.PI/n;
for(let i=0;i<n;i++){
  const a=ang+i*pitch, pts=[];
  for(let j=0;j<=12;j++){const b=a+(j/12-0.5)*0.5*pitch; pts.push([cx+68*Math.cos(b),cy+68*Math.sin(b)]);}
  path(pts,i%2?C.b:C.c,11);
  for(const q of [-1,0,1]){const b=a+pitch/2+q*0.13*pitch; circle(cx+66*Math.cos(b),cy+66*Math.sin(b),5,C.ink,C.copper);}
}
circle(cx,cy,20,C.ink,C.paper);
line(cx,cy,cx+20*Math.cos(ang),cy+20*Math.sin(ang),C.ink,2);
text('Rotor, drawn slowed down',cx,348,C.dim,17,'center');
const x0=335, bw=265;
text('Energy left: '+fmt(o.W*left,0)+' MJ',x0,130,C.a,18);
box(x0,142,bw,24,'none','#e3e5e8',4);
if(left>0.005) box(x0,142,bw*left,24,'none',C.a,4);
text('Speed: '+fmt(o.w*sp,0)+' rad/s',x0,215,C.b,18);
box(x0,227,bw,24,'none','#e3e5e8',4);
if(sp>0.005) box(x0,227,bw*sp,24,'none',C.b,4);
text('Load: '+fmt(o.S,1)+' MW, constant',x0,300,C.d,18);
text('(equal in number to the MVA rating)',x0,324,C.d,16);
line(x0,350,x0+bw,350,C.d,2);
if(s<1) for(let i=0;i<7;i++){const q=(t*0.4+i/7)%1; circle(x0+bw*q,350,5,'none',C.d);}
};
