window.PROJECT={
 "title": "Wind statistics: from wind speed to yearly power density",
 "summary": "Wind speed changes all the time, and the power in the wind grows with the cube of the speed. This page turns two site numbers into the mean speed, the mean power and the yearly energy through one square metre.",
 "hero": {
  "title": "The measuring mast",
  "text": "The spinning cups measure wind speed and the vane lines up with the wind, shown by the blue streaks. Cables carry both signals to the logger box, which runs on a small solar panel. The mast is drawn shorter than a real one."
 },
 "drawing": {
  "title": "Air through one square metre",
  "text": "The block is the air that passes a 1 m by 1 m window in one second at the mean speed. Its length uses a smaller scale than the window. The two results show why the mean speed alone gives too little power."
 },
 "motion": {
  "title": "A year of wind, dot by dot",
  "text": "The 300 dots are one year, stacked by wind speed, and the grey band shows the wind changing. Orange dots are faster than the mean speed: about half of the hours, but most of the energy."
 },
 "graph": {
  "title": "Windier sites gain quickly",
  "text": "The curve gets steeper because power follows the cube of the wind speed. If the scale speed doubles, the mean power density becomes eight times larger."
 },
 "inputs": [
  {
   "key": "k",
   "label": "Weibull shape k",
   "unit": "",
   "min": 1.5,
   "max": 3.5,
   "step": 0.05,
   "value": 2.1
  },
  {
   "key": "c",
   "label": "Weibull scale speed c",
   "unit": "m/s",
   "min": 4,
   "max": 12,
   "step": 0.1,
   "value": 7.8
  },
  {
   "key": "rho",
   "label": "Air density",
   "unit": "kg/m³",
   "min": 1,
   "max": 1.3,
   "step": 0.01,
   "value": 1.21
  }
 ],
 "outputs": [
  {
   "key": "vm",
   "label": "Mean wind speed",
   "unit": "m/s",
   "digits": 2
  },
  {
   "key": "Pd",
   "label": "Mean power density",
   "unit": "W/m²",
   "digits": 0
  },
  {
   "key": "E",
   "label": "Yearly wind energy",
   "unit": "kWh/m²",
   "digits": 0
  },
  {
   "key": "Pv",
   "label": "Power density at the mean speed",
   "unit": "W/m²",
   "digits": 0
  },
  {
   "key": "epf",
   "label": "Energy pattern factor",
   "unit": "",
   "digits": 2
  }
 ],
 "assumptions": "Wind speeds follow a Weibull distribution over the whole year. Air density is constant and a year has 8760 hours. The area faces the wind at all times.",
 "steps": [
  {
   "title": "Mean wind speed",
   "text": "The scale speed and the shape set the average speed. The gamma function gives the average of the distribution.",
   "tex": "\\bar{v}=c\\,\\Gamma\\left(1+\\frac{1}{k}\\right)",
   "key": "vm"
  },
  {
   "title": "Mean power density",
   "text": "This averages the cube of every wind speed in the year, so strong winds count much more.",
   "tex": "\\frac{P}{A}=\\frac{1}{2}\\rho c^3\\,\\Gamma\\left(1+\\frac{3}{k}\\right)",
   "key": "Pd"
  },
  {
   "title": "Yearly energy",
   "text": "Multiply the mean power by the hours in a year. Dividing by 1000 changes Wh to kWh.",
   "tex": "E=\\frac{P}{A}\\cdot\\frac{8760}{1000}",
   "key": "E"
  },
  {
   "title": "Power at the mean speed",
   "text": "This is the power if the wind always blew at its mean speed. It is too low for a real year.",
   "tex": "P_{\\bar{v}}=\\frac{1}{2}\\rho\\bar{v}^3",
   "key": "Pv"
  },
  {
   "title": "Energy pattern factor",
   "text": "This ratio shows how much the changing wind adds. A smaller k means more spread and a larger factor.",
   "tex": "\\mathrm{EPF}=\\frac{P/A}{P_{\\bar{v}}}",
   "key": "epf"
  }
 ],
 "plot": {
  "x": "c",
  "y": "Pd"
 },
 "limits": "The result is the power in the wind, not the output of a turbine. An ideal open rotor can take at most 59.3% of it, and real turbines take less. A real site may not fit a Weibull curve exactly, and its wind changes with height and from year to year.",
 "cases": [
  {
   "name": "Calm site",
   "set": {
    "c": 5
   },
   "text": "Low wind most of the year."
  },
  {
   "name": "Windy coast",
   "set": {
    "c": 10,
    "k": 2.3
   },
   "text": "Stronger and steadier wind."
  }
 ],
 "verdict": [
  {
   "when": [
    "epf",
    ">",
    2
   ],
   "text": "Most of the energy comes from fewer, stronger winds.",
   "tone": "ok"
  },
  {
   "text": "Even here, using only the mean speed gives too little power.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the mean speed in the power formula. This gives too little energy."
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const co=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
const gam=x=>{const z=x-1; let a=co[0]; for(let i=1;i<9;i++) a+=co[i]/(z+i); const q=z+7.5; return Math.sqrt(2*Math.PI)*Math.pow(q,z+0.5)*Math.exp(-q)*a;};
const vm=v.c*gam(1+1/v.k);
const Pd=0.5*v.rho*Math.pow(v.c,3)*gam(1+3/v.k);
const E=Pd*8760/1000;
const Pv=0.5*v.rho*Math.pow(vm,3);
const epf=Pd/Pv;
return {vm,Pd,E,Pv,epf};
};

window.PROJECT.model=function(k,v,o){
k.view(0.45,0.42,1.25);
// ground slab, deep enough to catch the shadows, and mast foundation
k.box(8.8,0.08,7,'grey',0,-2.2,-1.5);
k.box(1.2,0.24,1.2,'concrete',0,-2.04,0);
k.box(0.75,0.05,0.75,'steel',0,-1.9,0);
for(const x of [-0.3,0.3]) for(const z of [-0.3,0.3]) k.cyl(0.035,0.1,'darkSteel',x,-1.84,z,'y');
// lattice mast
const R=0.24, legs=[];
for(let i=0;i<3;i++){const a=i*2*Math.PI/3-Math.PI/2; legs.push([R*Math.cos(a),R*Math.sin(a)]);}
for(const p of legs) k.cyl(0.032,3.8,'steel',p[0],0.02,p[1],'y');
const bays=9, y0=-1.8, dy=0.41;
for(let j=0;j<=bays;j++) for(let i=0;i<3;i++){
  const a=legs[i], b=legs[(i+1)%3], ya=y0+j*dy;
  k.tube([[a[0],ya,a[1]],[b[0],ya,b[1]]],0.014,'steel');
  if(j<bays){const s=j%2?a:b, e=j%2?b:a; k.tube([[s[0],ya,s[1]],[e[0],ya+dy,e[1]]],0.014,'steel');}
}
// lightning rod
k.cyl(0.2,0.04,'steel',0,1.93,0,'y');
k.cyl(0.018,0.6,'copper',0,2.24,0,'y');
k.cone(0.018,0.002,0.08,'copper',0,2.58,0,'y');
// boom, clamps and braces
const by=1.2, bz=0.2, sx=2;
k.cyl(0.05,4.3,'steel',0,by,bz,'x');
for(const s of [-1,1]){
  k.box(0.1,0.18,0.14,'darkSteel',s*0.208,by,0.17);
  for(const d of [-0.07,0.07]) k.cyl(0.014,0.06,'brass',s*0.208,by+d,0.26,'z');
  k.tube([[s*0.208,0.55,0.13],[s*1.15,by-0.04,bz]],0.024,'steel');
  k.box(0.12,0.12,0.12,'darkSteel',s*1.15,by,bz);
  k.cyl(0.058,0.05,'black',s*2.17,by,bz,'x');
  for(let i=0;i<4;i++) k.ring(0.062,0.01,'black',s*(0.55+i*0.4),by,bz,'x');
}
// sensor posts and bodies
for(const s of [-1,1]){
  k.box(0.16,0.15,0.15,'darkSteel',s*sx,by,bz);
  k.cyl(0.035,0.45,'steel',s*sx,1.46,bz,'y');
  k.cyl(0.1,0.3,'black',s*sx,1.8,bz,'y');
  k.cone(0.1,0.04,0.09,'black',s*sx,1.995,bz,'y');
  k.cyl(0.018,0.14,'steel',s*sx,2.08,bz,'y');
  k.tube([[s*sx,1.66,bz+0.09],[s*(sx-0.12),1.36,bz+0.08],[s*(sx-0.3),by+0.03,bz+0.06],[s*0.4,by+0.03,bz+0.06],[s*0.1,by-0.15,bz+0.02],[s*0.07,0.4,0.15],[s*0.07,-0.75,0.15]],0.014,'black');
}
// cup rotor: three open cups on arms 120 degrees apart
const rest=1.916;
const rotor=k.group(-sx,2.15,bz);
rotor.rotation.y=rest;
k.cyl(0.07,0.09,'black',0,0,0,'y',rotor);
k.sphere(0.055,'black',0,0.05,0,rotor);
for(let i=0;i<3;i++){
  const a=k.group(0,0,0,rotor); a.rotation.y=i*2*Math.PI/3;
  k.cyl(0.02,0.4,'steel',0.25,0,0,'x',a);
  const outer=k.bowl(0.19,'red',0.63,0,0,a); outer.rotation.x=-Math.PI/2;
  const inner=k.bowl(0.175,'black',0.63,0,0,a); inner.rotation.x=-Math.PI/2;
  k.ring(0.185,0.012,'steel',0.63,0,0,'z',a);
}
// wind vane
const vane=k.group(sx,2.15,bz);
k.cyl(0.06,0.09,'black',0,0,0,'y',vane);
k.cyl(0.016,0.95,'steel',0.07,0,0,'x',vane);
k.sphere(0.055,'brass',-0.4,0,0,vane);
k.plate([[0.3,-0.03],[0.5,-0.17],[0.74,-0.17],[0.74,0.17],[0.5,0.17],[0.3,0.03]],0.02,'red',0,0,0,vane);
// solar panel
k.box(0.42,0.06,0.06,'darkSteel',0,0,0.15);
k.box(0.06,0.06,0.45,'darkSteel',0,0,0.36);
const sp=k.group(0,0,0.62); sp.rotation.x=-0.6;
k.box(1.06,0.7,0.03,'panel',0,0,0,sp);
for(const s of [-1,1]){k.box(1.12,0.035,0.05,'steel',0,s*0.36,0,sp); k.box(0.035,0.74,0.05,'steel',s*0.545,0,0,sp);}
// logger cabinet
k.box(0.56,0.68,0.24,'white',0,-1.1,0.3);
k.box(0.48,0.6,0.03,'grey',0,-1.1,0.43);
k.box(0.03,0.13,0.04,'black',0.18,-1.1,0.46);
for(const y of [-1.3,-0.9]) k.cyl(0.018,0.09,'darkSteel',-0.25,y,0.44,'y');
for(const x of [-0.15,0,0.15]) k.cyl(0.028,0.08,'black',x,-1.48,0.3,'y');
k.tube([[0,-0.05,0.55],[0.16,-0.35,0.42],[0.16,-0.76,0.3]],0.014,'black');
// guy wires, turnbuckles and anchors
const anchors=[[0,-2.25],[2.75,1.5],[-2.75,1.5]];
anchors.forEach((an,i)=>{
  const a=[legs[i][0],0.72,legs[i][1]], b=[an[0],-1.86,an[1]];
  const at=q=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];
  k.tube([a,b],0.012,'darkSteel');
  k.tube([at(0.88),at(0.95)],0.032,'steel');
  k.box(0.42,0.24,0.42,'concrete',an[0],-2.05,an[1]);
  k.ring(0.06,0.015,'steel',an[0],-1.88,an[1],'z');
});
// moving air: streaks stretched along the wind direction, behind the sensors
const air=k.dots(15,0.022,'blue');
const cup=k.label('Cup anemometer',-sx,2.2,bz);
k.label('Wind vane',sx+0.55,2.2,bz);
k.label('Solar panel',0.4,0.05,0.65);
k.label('Data logger',0.2,-1.2,0.45);
k.label('Guy wire',1.48,-0.57,0.81);
return (t,v,o)=>{
  rotor.rotation.y=rest+t*o.vm*0.5;
  vane.rotation.y=0.16*Math.sin(t*0.9)+0.07*Math.sin(t*2.3);
  air.forEach((d,i)=>{
    const lane=i%5, s=(t*o.vm*0.03+Math.floor(i/5)/3+lane*0.137)%1;
    const grow=Math.min(1,8*s,8*(1-s));
    d.position.set(-2.8+5.6*s,1.5+0.27*lane,-0.75);
    d.scale.set(0.5+11*grow,0.55,0.55);
  });
  cup.write('Cup anemometer, '+fmt(o.vm,1)+' m/s');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const L=Math.max(100,Math.min(330,o.vm*30));
const x1=430, x0=x1-L, y1=150, y2=260, dx=45, dy=-35;
text('Air that passes in one second',30,44,C.ink,20);
// block of air: top face, front face, window face
path([[x0,y1],[x0+dx,y1+dy],[x1+dx,y1+dy],[x1,y1],[x0,y1]],C.ink,1.5,'#e3f0f8');
path([[x0,y1],[x1,y1],[x1,y2],[x0,y2],[x0,y1]],C.ink,1.5,'#cfe4f1');
path([[x1,y1],[x1+dx,y1+dy],[x1+dx,y2+dy],[x1,y2],[x1,y1]],C.a,4,'#f8e2cd');
text('Air '+fmt(v.rho*o.vm,1)+' kg',(x0+x1)/2,211,C.ink,16,'center');
text('Window 1 m × 1 m',x1+dx/2,96,C.a,17,'center');
// wind direction
arrow(30,205,x0-12,205,C.b,4);
text('Wind',30,188,C.b,17);
// dimensions
line(x0,y2+6,x0,308,C.dim,1); line(x1,y2+6,x1,308,C.dim,1);
dim(x0,302,x1,302,fmt(o.vm,1)+' m');
line(x1+dx+6,y1+dy,x1+dx+46,y1+dy,C.dim,1); line(x1+dx+6,y2+dy,x1+dx+46,y2+dy,C.dim,1);
dim(x1+dx+40,y1+dy,x1+dx+40,y2+dy,'1 m');
text('Steady wind at the mean speed: '+fmt(o.Pv,0)+' W/m²',30,358,C.b,18);
text('Real year with changing wind: '+fmt(o.Pd,0)+' W/m²',30,388,C.a,18);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const X0=50, WW=540, base=345, bins=15, N=300;
const bw=WW/bins, count=new Array(bins).fill(0);
const speedAt=u=>Math.pow(-Math.log(1-u),1/v.k);
// wind right now: a grey band that moves along the speed axis
const now=speedAt(0.5+0.3*Math.sin(t*0.7)+0.17*Math.sin(t*1.9+1));
const xn=Math.max(X0+bw/2,Math.min(X0+WW-bw/2,X0+WW*now/3));
box(xn-bw/2,100,bw,base-100,'none','#dddcd3',4);
// the full year: 300 equal shares of the Weibull distribution, always stacked
for(let i=0;i<N;i++){
  const s=speedAt((i+0.5)/N);
  const b=Math.min(bins-1,Math.floor(s*5));
  const slot=count[b]++;
  const x=X0+bw*(b+0.5)+((slot%3)-1)*9.5;
  const y=base-6-Math.floor(slot/3)*8.2;
  circle(x,y,3.8,'none',s*v.c>o.vm?C.a:C.b);
}
line(X0,base,X0+WW,base,C.ink,2);
for(let i=0;i<=bins;i++) line(X0+i*bw,base,X0+i*bw,base+5,C.ink,1);
const xm=X0+WW*o.vm/(3*v.c);
line(xm,base,xm,base+11,C.d,4);
// shares from the Weibull formula, not from the dots
const m=o.vm/v.c;
const hours=100*Math.exp(-Math.pow(m,v.k));
const cubeArea=(a,b)=>{const n=200, h=(b-a)/n; let sum=0; for(let i=0;i<n;i++){const s=a+(i+0.5)*h; sum+=Math.pow(s,v.k+2)*Math.exp(-Math.pow(s,v.k))*h;} return sum;};
const low=cubeArea(0,m), high=cubeArea(m,8);
text('Hours above the mean speed: '+fmt(hours,0)+'%',40,40,C.ink,18);
text('Energy from those hours: '+fmt(100*high/(low+high),0)+'%',40,66,C.a,18);
text('Wind now: '+fmt(now*v.c,1)+' m/s',X0+WW,40,C.dim,18,'right');
text('0',X0,374,C.dim,16,'center');
text('Mean '+fmt(o.vm,1)+' m/s',xm,374,C.d,16,'center');
text('Wind speed',400,374,C.dim,16,'center');
text(fmt(3*v.c,0)+' m/s',X0+WW,374,C.dim,16,'right');
text('One dot stands for about 29 hours of the year',320,399,C.dim,16,'center');
};
