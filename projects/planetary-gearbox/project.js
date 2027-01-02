window.PROJECT={
 "title": "Planetary gearbox of a wind turbine",
 "summary": "A wind turbine rotor turns slowly but with a very large torque. This page shows how one planetary gear stage raises the speed, lowers the torque and shares the load between several planet gears.",
 "hero": {
  "title": "The machine",
  "text": "The rotor shaft turns the planet carrier at the back. The planets roll inside the fixed ring gear and drive the small sun gear in the middle. The housing is cut open, the sun is brass coloured so it is easy to find, and the motion is five times slower than real."
 },
 "drawing": {
  "title": "Cut through the gear stage",
  "text": "The rotor shaft and carrier are on the left, and the sun shaft leaves on the right. Two planets are drawn in the cut plane so that both tooth contacts of a planet can be seen."
 },
 "motion": {
  "title": "Gears rolling together",
  "text": "The planets roll along the fixed ring while they turn the sun. The dots show that the sun turns the same way as the carrier, but much faster."
 },
 "graph": {
  "title": "A small sun gives a high ratio",
  "text": "The curve falls as the sun gets more teeth while the ring stays the same. Each added tooth matters most when the sun is small."
 },
 "inputs": [
  {
   "key": "Zs",
   "label": "Sun teeth",
   "unit": "teeth",
   "min": 18,
   "max": 40,
   "step": 2,
   "value": 20
  },
  {
   "key": "Zr",
   "label": "Ring teeth",
   "unit": "teeth",
   "min": 80,
   "max": 140,
   "step": 2,
   "value": 100
  },
  {
   "key": "np",
   "label": "Number of planets",
   "unit": "planets",
   "min": 3,
   "max": 5,
   "step": 1,
   "value": 3
  },
  {
   "key": "P",
   "label": "Rotor power",
   "unit": "kW",
   "min": 500,
   "max": 5000,
   "step": 100,
   "value": 2000
  },
  {
   "key": "n",
   "label": "Rotor speed",
   "unit": "rpm",
   "min": 8,
   "max": 25,
   "step": 0.5,
   "value": 16
  }
 ],
 "outputs": [
  {
   "key": "ratio",
   "label": "Gear ratio",
   "unit": "",
   "digits": 2
  },
  {
   "key": "ns",
   "label": "Sun speed",
   "unit": "rpm",
   "digits": 1
  },
  {
   "key": "Tin",
   "label": "Input torque",
   "unit": "kNm",
   "digits": 0
  },
  {
   "key": "Tout",
   "label": "Output torque",
   "unit": "kNm",
   "digits": 0
  },
  {
   "key": "F",
   "label": "Tooth force of one planet",
   "unit": "kN",
   "digits": 0
  }
 ],
 "assumptions": "The ring gear is fixed, the carrier is the input and the sun is the output. The gear module is 16 mm, and each planet has (Zr - Zs)/2 teeth. The factor 9.549 converts kW and rpm to kNm. Losses are zero and all planets share the load equally. The marks of ratio 4 and 600 kN only sort the results on this page and are not strength limits.",
 "steps": [
  {
   "title": "Gear ratio",
   "text": "The tooth counts of the ring and the sun set the ratio.",
   "tex": "i=1+\\frac{Z_r}{Z_s}",
   "key": "ratio"
  },
  {
   "title": "Sun speed",
   "text": "The sun turns faster than the carrier by the gear ratio.",
   "tex": "n_s=i\\,n",
   "key": "ns"
  },
  {
   "title": "Input torque",
   "text": "At the same power, a slower rotor needs a larger torque.",
   "tex": "T_{in}=\\frac{9.549\\,P}{n}",
   "key": "Tin"
  },
  {
   "title": "Output torque",
   "text": "Without losses, the torque falls by the same ratio that the speed rises.",
   "tex": "T_{out}=\\frac{T_{in}}{i}",
   "key": "Tout"
  },
  {
   "title": "Tooth force",
   "text": "The planets share the sun torque, which acts at the sun radius. The module m is in metres here.",
   "tex": "F=\\frac{T_{out}}{n_p\\,r_s},\\quad r_s=\\frac{m Z_s}{2}",
   "key": "F"
  }
 ],
 "plot": {
  "x": "Zs",
  "y": "ratio"
 },
 "cases": [
  {
   "name": "High ratio",
   "set": {
    "Zs": 18,
    "Zr": 138,
    "np": 3,
    "P": 2000,
    "n": 16
   },
   "text": "A small sun in a large ring turns almost nine times as fast as the rotor."
  },
  {
   "name": "Five planets",
   "set": {
    "Zs": 40,
    "Zr": 100,
    "np": 5,
    "P": 2000,
    "n": 16
   },
   "text": "Five planets share the load, but the large sun they need gives a low ratio."
  },
  {
   "name": "Strong, slow rotor",
   "set": {
    "Zs": 20,
    "Zr": 100,
    "np": 3,
    "P": 5000,
    "n": 10
   },
   "text": "High power at low speed gives a very large torque and tooth force."
  }
 ],
 "verdict": [
  {
   "when": [
    "ratio",
    "<",
    4
   ],
   "text": "The sun turns less than 4 times per rotor turn, so the speed gain is small.",
   "tone": "bad"
  },
  {
   "when": [
    "F",
    ">",
    600
   ],
   "text": "Each planet pushes on the sun with more than 600 kN, so the teeth carry a heavy load.",
   "tone": "bad"
  },
  {
   "text": "The sun turns at least 4 times per rotor turn, and each planet carries 600 kN or less.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using Zr/Zs as the ratio. With a fixed ring and a turning carrier, 1 must be added.",
  "Using module times teeth as the sun radius. That is the diameter, so it must be halved.",
  "Forgetting to divide the sun torque between the planets."
 ],
 "limits": "Friction, uneven load sharing, bearings and tooth strength are left out. The calculation does not check whether the planets fit side by side, but the moving picture shows a warning when they overlap. If the planets cannot be spaced evenly, the pictures shift them slightly so that the teeth fit."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const m=0.016;
const ratio=1+v.Zr/v.Zs;
const ns=ratio*v.n;
const Tin=9.549*v.P/v.n;
const Tout=Tin/ratio;
const rs=m*v.Zs/2;
const F=Tout/(v.np*rs);
return {ratio,ns,Tin,Tout,F};
};

window.PROJECT.model=function(k,v,o){
k.view(1,0.4,0.92);
const TAU=Math.PI*2;
const G=k.group(0,0,0); G.rotation.y=Math.PI/2;
const prof=[[-1.2,-1.25],[-0.76,0],[-0.4,1],[0.4,1],[0.76,0],[1.2,-1.25]];
const outer=(Z)=>{const r=Z/2,p=[]; for(let i=0;i<Z;i++) for(const [w,q] of prof){const a=i*TAU/Z+w/r; p.push([(r+q)*Math.cos(a),(r+q)*Math.sin(a)]);} return p;};
const inner=(Z)=>{
  const r=Z/2,p=[],R=1.85*Z/3,s=Math.PI/Z,e=0.0004;
  for(let i=0;i<=120;i++){const a=s+e+(TAU-2*e)*i/120; p.push([R*Math.cos(a),R*Math.sin(a)]);}
  const root=r+1.25;
  p.push([root*Math.cos(s-e),root*Math.sin(s-e)]);
  for(let i=Z;i>=1;i--) for(let j=5;j>=0;j--){const a=i*TAU/Z+prof[j][0]/r, q=r-prof[j][1]; p.push([q*Math.cos(a),q*Math.sin(a)]);}
  p.push([root*Math.cos(s+e),root*Math.sin(s+e)]);
  return p;
};
const slot=(parent,fn,mat)=>{const made={}; return (Z)=>{for(const q in made) made[q].visible=false; if(!made[Z]) made[Z]=k.plate(fn(Z),0.7,mat,0,0,0,parent); made[Z].visible=true;};};

const ringG=k.group(0,0,0,G), setRing=slot(ringG,inner,'darkSteel');
for(let i=0;i<24;i++){const a=(i+0.5)*TAU/24; k.cyl(0.05,0.07,'black',1.72*Math.cos(a),1.72*Math.sin(a),0.38,'z',G);}

const sunG=k.group(0,0,0,G), sunTeeth=k.group(0,0,0,sunG), sunShaft=k.group(0,0,0,sunG), setSun=slot(sunTeeth,outer,'brass');
k.cyl(0.7,1.0,'steel',0,0,0.8,'z',sunShaft);
k.cyl(0.55,0.14,'darkSteel',0,0,1.35,'z',sunG);
for(let i=0;i<6;i++){const a=i*TAU/6; k.cyl(0.045,0.08,'black',0.42*Math.cos(a),0.42*Math.sin(a),1.44,'z',sunG);}
k.cyl(0.2,1.9,'steel',0,0,2.3,'z',sunG);
k.cyl(0.6,0.14,'steel',0,0,2.95,'z',sunG);
k.cyl(0.32,0.3,'darkSteel',0,0,3.12,'z',sunG);
for(let i=0;i<8;i++){const a=i*TAU/8; k.cyl(0.05,0.08,'black',0.46*Math.cos(a),0.46*Math.sin(a),3.04,'z',sunG);}
k.box(0.07,0.05,0.4,'black',0,0.2,2.5,sunG);

const carrier=k.group(0,0,0,G);
k.cyl(1.32,0.24,'steel',0,0,-0.6,'z',carrier);
k.cyl(0.5,3.1,'steel',0,0,-2.2,'z',carrier);
k.cyl(0.88,0.2,'darkSteel',0,0,-3.7,'z',carrier);
for(let i=0;i<12;i++){const a=i*TAU/12; k.cyl(0.055,0.32,'black',0.72*Math.cos(a),0.72*Math.sin(a),-3.7,'z',carrier);}

const planets=[];
for(let i=0;i<5;i++){
  const g=k.group(0,0,0,G), spin=k.group(0,0,0,g), teeth=k.group(0,0,0,spin), face=k.group(0,0,0,spin), pin=k.group(0,0,0,g);
  k.pipe(0.6,0.38,0.05,'darkSteel',0,0,0.365,'z',face);
  for(let j=0;j<6;j++){const a=j*TAU/6; k.cyl(0.055,0.04,'black',0.73*Math.cos(a),0.73*Math.sin(a),0.355,'z',face);}
  k.cyl(0.35,1.1,'darkSteel',0,0,-0.05,'z',pin);
  k.cyl(0.42,0.05,'steel',0,0,0.52,'z',pin);
  planets.push({g,spin,teeth,face,pin,set:slot(teeth,outer,'steel')});
}

k.pipe(2.05,1.86,0.75,'blue',0,0,-0.725,'z',G);
k.cone(0.85,2.05,0.8,'blue',0,0,-1.5,'z',G);
k.cyl(0.8,0.4,'blue',0,0,-2.08,'z',G);
k.pipe(2.17,1.9,0.12,'blue',0,0,-0.41,'z',G);
const a0=-1.75, a1=1.3, ns=26;
for(let i=0;i<ns;i++){
  const s=k.group(0,0,0,G); s.rotation.z=a0+(i+0.5)*(a1-a0)/ns;
  k.box(0.16,0.25,1.35,'blue',1.96,0,0.33,s);
  k.box(0.62,0.25,0.12,'blue',1.85,0,1.05,s);
  if(i%2===0) k.cyl(0.055,0.1,'black',2.06,0,1.14,'z',s);
}
for(const a of [a0,a1]){
  const s=k.group(0,0,0,G); s.rotation.z=a; const d=a===a0?-0.015:0.015;
  k.box(0.16,0.03,1.35,'red',1.96,d,0.33,s); k.box(0.62,0.03,0.12,'red',1.85,d,1.05,s);
}
for(const x of [-2.35,2.35]){
  k.box(0.75,0.4,0.55,'blue',x,-0.3,-0.75,G);
  k.cyl(0.25,0.24,'rubber',x,-0.62,-0.75,'y',G);
  k.box(0.6,1.66,0.55,'grey',x,-1.57,-0.75,G);
  k.cyl(0.09,0.12,'black',x,-0.05,-0.75,'y',G);
}
k.cyl(0.76,0.44,'blue',0,0,-2.9,'z',G);
k.box(1.3,1.8,0.42,'grey',0,-1.5,-2.9,G);
k.cyl(0.42,0.34,'blue',0,0,2.0,'z',G);
k.box(0.5,2.1,0.3,'grey',0,-1.35,2.0,G);
for(const z of [-2.9,2.0]) for(const x of [-0.95,0.95]){k.box(0.75,0.12,0.4,'grey',x*0.75,-2.34,z,G); k.cyl(0.06,0.12,'black',x,-2.24,z,'y',G);}
k.box(5.5,0.2,7.5,'concrete',0,-2.5,-0.25,G);

k.label('Ring gear (fixed)',0.36,1.62,0.5);
k.label('Planet gear',0,0,0.55,undefined,planets[0].g);
k.label('Housing, cut open',1.05,1.8,-0.5);
const rotorL=k.label('',-2.5,0.3,0.4);
const sunL=k.label('',2.6,0.1,0.17);

let ph=0,last=null;
const update=(t,v,o)=>{
  if(last!==null) ph+=Math.min(0.1,Math.max(0,t-last))*v.n*TAU/60/5;
  last=t;
  const Zs=Math.round(v.Zs), Zr=Math.round(v.Zr), Zp=Math.round((Zr-Zs)/2), np=Math.round(v.np), S=Zs+Zr;
  const m=3/Zr, Rs=m*Zs/2, Rp=m*Zp/2, A=Rs+Rp;
  setRing(Zr); ringG.scale.set(m,m,1); ringG.rotation.z=Math.PI*Zp/Zr;
  setSun(Zs); sunTeeth.scale.set(m,m,1); sunShaft.scale.set(Rs,Rs,1);
  const ps=ph*(1+Zr/Zs);
  sunG.rotation.z=ps; carrier.rotation.z=ph;
  planets.forEach((p,i)=>{
    p.g.visible=i<np; if(i>=np) return;
    const th=ph+TAU*Math.round(i*S/np)/S;
    p.set(Zp); p.teeth.scale.set(m,m,1); p.face.scale.set(Rp,Rp,1); p.pin.scale.set(Rp,Rp,1);
    p.g.position.set(A*Math.cos(th),A*Math.sin(th),0);
    p.spin.rotation.z=th+Math.PI+(Zs*(th-ps)-Math.PI)/Zp;
  });
  rotorL.write('Rotor shaft '+fmt(v.n,1)+' rpm');
  sunL.write('Sun shaft '+fmt(o.ns,1)+' rpm');
};
update(0,v,o);
return update;
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const y0=215, R=110, q=v.Zs/v.Zr, rs=R*q, rp=R*(1-q)/2, a=rs+rp;
const Zp=(v.Zr-v.Zs)/2;
// shafts
metal(60,y0-34,178,68);
metal(358,y0-rs*0.6,202,rs*1.2);
// carrier plate, cut
const ch=a+rp*0.55;
box(236,y0-ch,28,2*ch,C.ink,C.paper);
hatch(236,y0-ch,28,2*ch);
for(const s of [-1,1]){
  const yc=y0+s*a;
  metal(280,yc-rp,80,2*rp);
  metal(240,yc-rp*0.3,126,rp*0.6);
  const yr=s<0?y0-R-26:y0+R;
  box(280,yr,80,26,C.ink,C.paper);
  hatch(280,yr,80,26);
}
// sun gear
box(280,y0-rs,80,2*rs,C.ink,C.a);
// centre line
ctx.save(); ctx.setLineDash([14,4,3,4]); line(40,y0,578,y0,C.dim,1.5); ctx.restore();
// ring pitch diameter
ctx.save(); ctx.setLineDash([5,4]); line(364,y0-R,612,y0-R,C.dim,1); line(364,y0+R,612,y0+R,C.dim,1); ctx.restore();
arrow(605,y0,605,y0-R,C.dim,1.5);
arrow(605,y0,605,y0+R,C.dim,1.5);
text('Ring pitch diameter '+fmt(16*v.Zr,0)+' mm',620,352,C.dim,16,'right');
// labels
text('Ring gear, fixed, '+fmt(v.Zr,0)+' teeth',320,58,C.ink,17,'center');
text('Rotor shaft, carrier',30,143,C.d,16);
text('Input torque '+fmt(o.Tin,0)+' kNm',30,168,C.d,16);
text('Sun shaft, '+fmt(v.Zs,0)+' teeth',400,143,C.a,16);
text('Output torque '+fmt(o.Tout,0)+' kNm',400,168,C.a,16);
line(404,285,357,y0+a+rp*0.65,C.dim,1.5);
text(fmt(v.np,0)+' planets, '+fmt(Zp,0)+' teeth',410,290,C.b,16);
text('Cut view along the shaft axis',30,395,C.ink,17);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const TAU=Math.PI*2, cx=185, cy=200;
const Zs=Math.round(v.Zs), Zr=Math.round(v.Zr), Zp=Math.round((Zr-Zs)/2), np=Math.round(v.np), S=Zs+Zr;
const m=276/Zr, Rs=m*Zs/2, Rp=m*Zp/2, A=Rs+Rp;
const ph=t*v.n*TAU/60/5, ps=ph*(1+Zr/Zs);
const prof=[[-1.2,-1.25],[-0.76,0],[-0.4,1],[0.4,1],[0.76,0],[1.2,-1.25]];
const gear=(x,y,Z,rot,sg)=>{
  const r=Z/2,p=[];
  for(let i=0;i<Z;i++) for(const [w,h] of prof){const b=rot+i*TAU/Z+w/r, d=m*(r+sg*h); p.push([x+d*Math.cos(b),y-d*Math.sin(b)]);}
  p.push(p[0]); return p;
};
// fixed ring gear
circle(cx,cy,160,C.ink,C.steel);
path(gear(cx,cy,Zr,Math.PI*Zp/Zr,-1),C.ink,1,C.paper);
for(let i=0;i<12;i++){const b=(i+0.5)*TAU/12; circle(cx+151*Math.cos(b),cy-151*Math.sin(b),3,C.ink,C.paper);}
// planet positions
const th=[];
for(let i=0;i<np;i++) th.push(ph+TAU*Math.round(i*S/np)/S);
let gap=1e9;
for(let i=0;i<np;i++){const d=i<np-1?th[i+1]-th[i]:th[0]+TAU-th[i]; gap=Math.min(gap,2*A*Math.sin(d/2)-m*(Zp+2));}
const clash=gap<0;
// planets
for(const b of th){
  const x=cx+A*Math.cos(b), y=cy-A*Math.sin(b), rot=b+Math.PI+(Zs*(b-ps)-Math.PI)/Zp;
  path(gear(x,y,Zp,rot,1),clash?C.c:C.ink,1,'#b9cfe4');
  circle(x+Rp*0.7*Math.cos(rot),y-Rp*0.7*Math.sin(rot),4,'none',C.b);
}
// sun
path(gear(cx,cy,Zs,ps,1),C.ink,1,C.a);
// carrier arms and pins
for(const b of th){
  const x=cx+A*Math.cos(b), y=cy-A*Math.sin(b);
  line(cx,cy,x,y,C.d,4);
  circle(x,y,Rp*0.28,C.ink,C.d);
}
circle(cx,cy,6,C.ink,C.d);
circle(cx+Rs*0.68*Math.cos(ps),cy-Rs*0.68*Math.sin(ps),3.5,C.ink,'#ffffff');
// speeds
const bw=250, full=220;
text('Carrier',370,75,C.d,18); text(fmt(v.n,1)+' rpm',620,75,C.d,18,'right');
box(370,87,bw,18,'none',C.grid,4); box(370,87,Math.min(bw,bw*v.n/full),18,'none',C.d,4);
text('Sun',370,150,C.a,18); text(fmt(o.ns,1)+' rpm',620,150,C.a,18,'right');
box(370,162,bw,18,'none',C.grid,4); box(370,162,Math.min(bw,bw*o.ns/full),18,'none',C.a,4);
text('Tooth force of one planet',370,235,C.ink,17);
text(fmt(o.F,0)+' kN',370,268,C.ink,24);
if(clash) text('These planets would overlap',370,325,C.c,16);
text('Shown five times slower than real',320,395,C.dim,16,'center');
};
