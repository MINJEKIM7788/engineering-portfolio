window.PROJECT={
 "title": "AI glasses: battery life and arm temperature",
 "summary": "AI glasses hide a battery and a small computer in a thin arm. This page estimates how long the battery lasts and how warm the arm gets during long active use.",
 "hero": {
  "title": "The glasses",
  "text": "The near arm is cut open along its straight part, and orange edges mark the cut. From the hinge back you see the circuit board with its chip, the touch pad on a piece of the cover, the battery cell and the flat speaker with its slots and sound port. Each blue dot sits on the part that its label names. The camera is the round lens with the white ring in the near front corner, and the small green frame in the other lens is the display area."
 },
 "drawing": {
  "title": "Where the heat goes",
  "text": "This is a cut through the arm at the chip. The heat passes through the thin shell and into the air, and the side near the head cools less. The arrows get thicker when the active power goes up."
 },
 "motion": {
  "title": "How the battery empties",
  "text": "The line falls steeply while the glasses are active and slowly while they wait. The picture splits the run time into four equal rounds of active use and standby."
 },
 "graph": {
  "title": "Active share decides the run time",
  "text": "At 2 % the glasses mostly wait, which gives about 15 hours with the starting values. The run time drops quickly when the active share starts to rise. After that the curve flattens, because active use already takes most of the energy."
 },
 "inputs": [
  {
   "key": "cap",
   "label": "Battery capacity",
   "unit": "mAh",
   "min": 100,
   "max": 400,
   "step": 5,
   "value": 210
  },
  {
   "key": "Pa",
   "label": "Active power",
   "unit": "W",
   "min": 0.3,
   "max": 2.5,
   "step": 0.05,
   "value": 0.9
  },
  {
   "key": "Ps",
   "label": "Standby power",
   "unit": "mW",
   "min": 10,
   "max": 80,
   "step": 1,
   "value": 30
  },
  {
   "key": "duty",
   "label": "Active share of the time",
   "unit": "%",
   "min": 2,
   "max": 100,
   "step": 1,
   "value": 15
  },
  {
   "key": "A",
   "label": "Outside surface of the arm",
   "unit": "cm²",
   "min": 25,
   "max": 80,
   "step": 1,
   "value": 55
  }
 ],
 "outputs": [
  {
   "key": "E",
   "label": "Battery energy",
   "unit": "Wh",
   "digits": 2
  },
  {
   "key": "Pavg",
   "label": "Average power",
   "unit": "W",
   "digits": 3
  },
  {
   "key": "trun",
   "label": "Run time",
   "unit": "h",
   "digits": 1
  },
  {
   "key": "Ts",
   "label": "Arm surface in long active use",
   "unit": "°C",
   "digits": 1
  }
 ],
 "assumptions": "The cell voltage is 3.85 V and 90 percent of the battery energy is usable. The air is still and stays at 25 °C. All the active power becomes heat that leaves evenly through the outside surface of one arm. The heat transfer coefficient h is 10 W/(m²·K), which is an estimate: radiation gives about 6, natural convection on such a small part gives about 5 to 7, and the side near the head cools less. Published papers on smart glasses give about 40 °C as a comfort target and 43 °C as the usual limit for long skin contact. The input values are examples, not data of a real product.",
 "steps": [
  {
   "title": "Battery energy",
   "text": "Capacity in mAh times the cell voltage gives the stored energy.",
   "tex": "E=\\frac{C}{1000}\\times 3.85",
   "key": "E"
  },
  {
   "title": "Average power",
   "text": "Weigh active and standby power by their share of the time. Here d is the active share as a fraction, and both powers are in W.",
   "tex": "P_{avg}=d\\,P_a+(1-d)\\,P_s",
   "key": "Pavg"
  },
  {
   "title": "Run time",
   "text": "Divide the usable energy by the average power.",
   "tex": "t=\\frac{0.9\\,E}{P_{avg}}",
   "key": "trun"
  },
  {
   "title": "Arm temperature",
   "text": "The arm warms up until it gives off as much heat as it receives. The surface A is in m².",
   "tex": "T_s=25+\\frac{P_a}{h\\,A}",
   "key": "Ts"
  }
 ],
 "plot": {
  "x": "duty",
  "y": "trun"
 },
 "cases": [
  {
   "name": "Short voice questions",
   "set": {
    "cap": 210,
    "Pa": 0.6,
    "Ps": 30,
    "duty": 5,
    "A": 55
   },
   "text": "The glasses mostly wait, so the battery lasts about 12 hours and the arm stays below 40 °C."
  },
  {
   "name": "Nonstop video call",
   "set": {
    "cap": 210,
    "Pa": 1.8,
    "Ps": 30,
    "duty": 100,
    "A": 55
   },
   "text": "The battery is empty in under half an hour, and the steady arm temperature is far above 43 °C."
  },
  {
   "name": "Larger arm surface",
   "set": {
    "cap": 210,
    "Pa": 0.9,
    "Ps": 30,
    "duty": 15,
    "A": 75
   },
   "text": "The same 0.9 W spreads over more surface, so the arm settles at 37 °C."
  }
 ],
 "verdict": [
  {
   "when": [
    "Ts",
    ">",
    43
   ],
   "text": "The arm gets warmer than 43 °C, the usual limit for long skin contact.",
   "tone": "bad"
  },
  {
   "when": [
    "Ts",
    ">",
    40
   ],
   "text": "The arm is above the 40 °C comfort target, but not above the 43 °C limit.",
   "tone": "bad"
  },
  {
   "text": "The arm stays within the 40 °C comfort target.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the average power for the arm temperature. In long active use the arm must give off the full active power.",
  "Forgetting to change standby power from mW to W before adding it to the active power.",
  "Leaving the surface in cm². One cm² is 0.0001 m²."
 ],
 "limits": "The temperature is a steady value, so a short task or a battery that empties early may not reach it. A real arm also has a hot spot near the chip, which this even-surface estimate does not show. A published test of an early pair of smart glasses measured more than 50 °C on the surface after ten minutes of video calling in a 23 °C room. Very high results mean the device would have to cut its power."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const h=10, Tair=25, U=3.85, usable=0.9;
const d=v.duty/100;
const E=v.cap/1000*U;
const Pavg=d*v.Pa+(1-d)*v.Ps/1000;
const trun=usable*E/Pavg;
const Ts=Tair+v.Pa/(h*v.A*1e-4);
return {E,Pavg,trun,Ts};
};

window.PROJECT.model=function(k,v,o){
k.view(1.5,0.55,0.85);
const root=k.group(0,0,0);
const near=k.group(-0.22,0,0,root), far=k.group(0.22,0,0,root);
const outline=(a,b,n)=>{const q=[];for(let i=0;i<n;i++){const w=i*2*Math.PI/n,c=Math.cos(w),s=Math.sin(w);q.push([a*Math.sign(c)*Math.pow(Math.abs(c),0.64),b*Math.sign(s)*Math.pow(Math.abs(s),0.64)]);}return q;};
const rim=outline(0.92,0.78,48), lens=outline(0.88,0.74,48);
const ya=0.42, z0=-0.5, zj=-4.05, tipY=-0.4, tipZ=-4.85;
for(const s of [-1,1]){
  const side=s>0?near:far;
  for(const z of [-0.045,0.045]){
    const pts=rim.map(q=>[s*1.12+q[0],q[1],z]); pts.push(pts[0].slice());
    k.tube(pts,0.075,'black',root);
  }
  k.plate(lens,0.04,'glass',s*1.12,0,0,root);
  k.box(0.5,0.66,0.22,'black',s*2.42,ya,0,side);
  k.tube([[s*0.25,-0.1,-0.08],[s*0.2,-0.16,-0.2],[s*0.22,-0.25,-0.26]],0.022,'steel',root);
  const pad=k.sphere(1,'rubber',s*0.22,-0.28,-0.28,root); pad.scale.set(0.05,0.17,0.1);
  for(let i=0;i<3;i++) k.cyl(0.08,0.19,i===1?'darkSteel':'steel',s*2.49,ya-0.2+i*0.2,-0.33,'y',side);
  k.cyl(0.035,0.66,'steel',s*2.49,ya,-0.33,'y',side);
  k.box(0.12,0.38,0.2,'steel',s*2.49,ya,-0.2,side);
  k.box(0.12,0.38,0.16,'steel',s*2.49,ya,-0.44,side);
}
k.tube([[-0.3,0.24,0],[-0.14,0.36,0.03],[0.14,0.36,0.03],[0.3,0.24,0]],0.1,'black',root);
const arm=(x,h0,h1,w1,cut,side)=>{
  const p=[], n=12, m=20;
  for(let i=0;i<=n;i++){const u=i/n; p.push([z0+(zj-z0)*u,ya,h0+(h1-h0)*u,0,w1]);}
  for(let i=1;i<=m;i++){
    const u=i/m,q=1-u,pz=-4.5;
    const z=q*q*zj+2*q*u*pz+u*u*tipZ, y=(1-u*u)*ya+u*u*tipY;
    const dz=2*q*(pz-zj)+2*u*(tipZ-pz), dy=2*u*(tipY-ya);
    p.push([z,y,0.17+(h1-0.17)*Math.pow(q,1.3),Math.atan2(dy,-dz),0.2+(w1-0.2)*q]);
  }
  const shown=p.slice(cut?n:0);
  for(let i=0;i<shown.length-1;i++){
    const a=shown[i],b=shown[i+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const c=k.box((a[4]+b[4])/2,a[2]+b[2],len*1.7,'black',x,(a[1]+b[1])/2,(a[0]+b[0])/2,side);
    c.rotation.x=(a[3]+b[3])/2;
  }
  for(const e of [-1,1]) k.tube(shown.map(a=>[x+a[4]/2,a[1]+e*a[2]*Math.cos(a[3]),a[0]+e*a[2]*Math.sin(a[3])]),0.02,'grey',side);
  const end=k.sphere(1,'black',x,tipY,tipZ,side); end.scale.set(0.115,0.18,0.18);
};
arm(-2.49,0.3,0.2,0.2,false,far);
arm(2.49,0.45,0.45,0.38,true,near);
const lx=2.42, ly=ya+0.03;
k.cyl(0.225,0.08,'steel',lx,ly,0.14,'z',near);
k.ring(0.2,0.03,'white',lx,ly,0.185,'z',near);
k.cyl(0.17,0.03,'black',lx,ly,0.185,'z',near);
k.ring(0.115,0.012,'steel',lx,ly,0.203,'z',near);
const eye=k.sphere(1,'glass',lx,ly,0.2,near); eye.scale.set(0.1,0.1,0.045);
k.cyl(0.045,0.03,'glow:#ffffff',-2.44,ya+0.03,0.12,'z',far);
const show=[], dx=-1.15, dy=0.02;
for(const s of [-1,1]){
  k.box(0.81,0.03,0.03,'glow:#19c46b',dx,dy+s*0.23,0.05,root);
  k.box(0.03,0.49,0.03,'glow:#19c46b',dx+s*0.39,dy,0.05,root);
}
[0.56,0.42,0.5].forEach((w,i)=>show.push(k.box(w,0.045,0.02,'glow:#19c46b',dx-0.29+w/2,dy+0.12-i*0.12,0.05,root)));
const zm=(z0+zj)/2, zl=z0-zj;
k.box(0.05,0.9,zl,'grey',2.355,ya,zm,near);
for(const s of [-1,1]){
  k.box(0.32,0.05,zl,'black',2.49,ya+s*0.425,zm,near);
  k.box(0.012,0.035,zl,'orange',2.654,ya+s*0.407,zm,near);
}
for(const z of [z0-0.03,zj+0.03]){
  k.box(0.3,0.86,0.06,'black',2.5,ya,z,near);
  k.box(0.012,0.84,0.035,'orange',2.654,ya,z,near);
}
k.box(0.035,0.74,1.2,'green',2.43,ya,-1.17,near);
k.box(0.07,0.5,0.5,'black',2.48,ya+0.02,-0.92,near);
k.box(0.012,0.42,0.42,'darkSteel',2.52,ya+0.02,-0.92,near);
const hot=k.box(0.012,0.12,0.12,'glow:#ff7a30',2.53,ya+0.02,-0.92,near);
k.box(0.06,0.34,0.3,'steel',2.475,ya+0.1,-1.37,near);
k.box(0.07,0.28,0.12,'white',2.48,ya+0.05,-1.65,near);
for(let i=0;i<7;i++){
  k.box(0.03,0.025,0.03,'gold',2.46,ya+0.3,-0.71-i*0.07,near);
  k.box(0.03,0.025,0.03,'gold',2.46,ya-0.26,-0.71-i*0.07,near);
}
for(let i=0;i<6;i++) k.box(0.045,0.07,0.06,i%2?'copper':'white',2.465,ya-0.22,-1.27-i*0.085,near);
for(const y of [-0.32,0.32]) k.cyl(0.035,0.04,'steel',2.46,ya+y,-0.63,'x',near);
k.box(0.05,0.94,0.66,'black',2.652,ya,-2.1,near);
k.box(0.02,0.74,0.54,'grey',2.682,ya,-2.1,near);
k.box(0.012,0.66,0.46,'black',2.692,ya,-2.1,near);
for(const z of [-1.76,-2.44]) k.box(0.055,0.92,0.02,'orange',2.652,ya,z,near);
k.box(0.2,0.72,0.98,'steel',2.5,ya,-3.01,near);
k.box(0.21,0.73,0.13,'yellow',2.5,ya,-2.59,near);
k.box(0.205,0.725,0.03,'blue',2.5,ya,-3.38,near);
for(const y of [-0.18,0.18]) k.box(0.05,0.08,0.07,'copper',2.52,ya+y,-2.49,near);
k.tube([[2.52,ya+0.18,-2.47],[2.54,ya+0.2,-2.2],[2.54,ya+0.16,-1.9],[2.5,ya+0.11,-1.68]],0.024,'red',near);
k.tube([[2.52,ya-0.18,-2.47],[2.54,ya-0.17,-2.2],[2.54,ya-0.08,-1.9],[2.5,ya,-1.68]],0.024,'black',near);
const zs=-3.76, ys=ya+0.04;
const body=k.plate(outline(0.2,0.32,40),0.14,'darkSteel',2.49,ys,zs,near); body.rotation.y=Math.PI/2;
const grille=k.plate(outline(0.17,0.29,40),0.03,'grey',2.57,ys,zs,near); grille.rotation.y=Math.PI/2;
for(let i=0;i<8;i++){
  const e=Math.abs(i-3.5)>3?0.2:0.27;
  k.box(0.012,0.03,e,'black',2.587,ys-0.224+i*0.064,zs,near);
}
k.box(0.14,0.12,0.24,'steel',2.5,ya-0.345,zs,near);
k.box(0.012,0.06,0.17,'black',2.573,ya-0.35,zs,near);
k.box(0.03,0.055,0.2,'black',2.652,ya-0.42,zs,near);
const mark='glow:#2f7df6';
const tag=(text,x,y,z,p)=>{
  k.sphere(0.058,mark,x,y,z,p);
  return k.label(text,x,y,z,undefined,p);
};
tag('Display area',dx-0.39,dy,0.07,root);
tag('Camera',lx-0.145,ly+0.145,0.21,near);
tag('Board with chip',2.47,ya-0.31,-0.8,near);
tag('Touch pad',2.71,ya-0.24,-2.1,near);
const cell=tag('Battery',2.62,ya-0.2,-3,near);
tag('Speaker',2.59,ys+0.2,zs,near);
return (t,v,o)=>{
  const z=t>0?1.12:1;
  root.scale.set(z,z,z);
  root.position.set(0,-0.86*(1-z),-2.4*(1-z));
  const on=((t/6)%1)<v.duty/100;
  hot.visible=on;
  show.forEach(b=>{b.visible=on;});
  cell.write('Battery '+fmt(o.E,2)+' Wh');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x=235,y=90,w=170,h=240,s=16;
const heat=2+4*Math.max(0,Math.min(1,(v.Pa-0.3)/2.2));
text('Cut through the arm at the chip',320,45,C.ink,20,'center');
box(60,115,40,190,C.dim,'#f0cdb4',12);
text('Head side',80,102,C.dim,16,'center');
box(x,y,w,h,C.ink,'#e6eaef',0);
hatch(x,y,w,s); hatch(x,y+h-s,w,s);
hatch(x,y+s,s,h-2*s); hatch(x+w-s,y+s,s,h-2*s);
box(x+s,y+s,w-2*s,h-2*s,C.ink,C.paper,0);
box(300,130,8,170,C.ink,C.d,0);
box(308,185,28,60,C.ink,'#4a5058',2);
arrow(342,215,384,215,C.c,heat);
arrow(296,215,256,215,C.c,heat*0.7);
for(const q of [160,215,270]) arrow(412,q,480,q,C.a,heat);
for(const q of [180,250]) arrow(228,q,172,q,C.a,heat*0.6);
line(436,100,406,112,C.dim,1.5);
text('Surface '+fmt(o.Ts,1)+' °C',442,105,C.c,18);
text('Air 25 °C',502,221,C.b,18);
line(436,308,330,240,C.dim,1.5);
text('Chip',442,315,C.ink,17);
line(196,308,301,286,C.dim,1.5);
text('Board',190,315,C.ink,17,'right');
text('Heat in active use: '+fmt(v.Pa,2)+' W',320,366,C.a,18,'center');
text('Outside surface of the arm: '+fmt(v.A,0)+' cm²',320,394,C.ink,18,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=95,x1=600,y0=110,y1=315,N=4;
const d=Math.max(0,Math.min(1,v.duty/100));
const part=Math.min(1,d*v.Pa/o.Pavg);
const used=f=>{
  if(f>=1) return 1;
  const c=f*N,n=Math.floor(c),r=c-n;
  const q=r<d?r/d*part:part+(r-d)/Math.max(0.0001,1-d)*(1-part);
  return (n+q)/N;
};
const X=f=>x0+(x1-x0)*f, Y=f=>y0+(y1-y0)*used(f);
const p=Math.min(1,(t%14)/12);
const r=(p*N)%1, on=r<d, empty=p>=1;
const left=1-used(p);
if(d>0) for(let i=0;i<N;i++) box(X(i/N),y0,(x1-x0)*d/N,y1-y0,'none','rgba(230,135,45,0.16)',0);
line(x0,y0,x0,y1,C.ink,2); line(x0,y1,x1,y1,C.ink,2);
for(let i=0;i<N;i++){
  const a=i/N,b=(i+d)/N,c=(i+1)/N;
  const ya=y0+(y1-y0)*i/N, yb=y0+(y1-y0)*(i+part)/N, yc=y0+(y1-y0)*(i+1)/N;
  if(d>0) line(X(a),ya,X(b),yb,C.a,4);
  if(d<1) line(X(b),yb,X(c),yc,C.b,4);
}
line(X(p),Y(p),X(p),y1,C.dim,1.5);
circle(X(p),Y(p),8,C.ink,empty?C.c:(on?C.a:C.b));
const status=empty?'Battery is empty':(on?'Active, using '+fmt(v.Pa,2)+' W':'Standby, using '+fmt(v.Ps,0)+' mW');
text(status,40,50,empty?C.c:(on?C.a:C.b),20);
box(470,28,120,32,C.ink,'#e4e7ea',5);
box(591,37,8,14,C.ink,C.ink,2);
if(left>0.01) box(474,32,112*left,24,'none',left<0.2?C.c:C.d,2);
text(fmt(left*100,0)+' %',458,51,C.ink,20,'right');
text('Usable charge left',x0,96,C.dim,17);
text('100 %',x0-10,y0+10,C.dim,16,'right');
text('0 %',x0-10,y1+5,C.dim,16,'right');
const total=o.trun, show=q=>total<3?fmt(q*60,0)+' min':fmt(q,1)+' h';
text('Time '+show(p*total)+' of '+show(total),(x0+x1)/2,348,C.ink,18,'center');
text('Orange: active use. Blue: standby.',(x0+x1)/2,385,C.dim,17,'center');
};
