window.PROJECT={
 "title": "Forced vibration: when a mass on springs resonates",
 "summary": "A steady back-and-forth force shakes a mass that sits on springs and a damper. This page shows how the driving frequency decides how far the mass moves.",
 "hero": {
  "title": "The test rig",
  "text": "The shaker on top pushes and pulls the mass through the orange rod. Four springs carry the mass, and the yellow damper in the middle takes energy out of the motion. The movement is enlarged and slowed down so it can be seen."
 },
 "drawing": {
  "title": "The simplified model",
  "text": "The four springs are drawn as one spring with the total stiffness k. The spring pushes the mass back to its rest position, and the damper resists its speed."
 },
 "motion": {
  "title": "Force and motion over time",
  "text": "The mass does not follow the force at once. The lag is small at low frequency, 90 degrees at the natural frequency and close to 180 degrees far above it."
 },
 "graph": {
  "title": "The resonance peak",
  "text": "With light damping, the motion rises to a sharp peak close to the natural frequency. A stronger damper makes the peak lower and wider."
 },
 "inputs": [
  {
   "key": "m",
   "label": "Moving mass",
   "unit": "kg",
   "min": 5,
   "max": 40,
   "step": 1,
   "value": 20
  },
  {
   "key": "k",
   "label": "Total spring stiffness",
   "unit": "kN/m",
   "min": 10,
   "max": 100,
   "step": 1,
   "value": 40
  },
  {
   "key": "c",
   "label": "Damping coefficient",
   "unit": "N·s/m",
   "min": 100,
   "max": 1000,
   "step": 10,
   "value": 180
  },
  {
   "key": "F0",
   "label": "Force amplitude",
   "unit": "N",
   "min": 10,
   "max": 100,
   "step": 5,
   "value": 60
  },
  {
   "key": "f",
   "label": "Driving frequency",
   "unit": "Hz",
   "min": 1,
   "max": 25,
   "step": 0.1,
   "value": 6.5
  }
 ],
 "outputs": [
  {
   "key": "fn",
   "label": "Natural frequency",
   "unit": "Hz",
   "digits": 2
  },
  {
   "key": "zeta",
   "label": "Damping ratio",
   "unit": "",
   "digits": 3
  },
  {
   "key": "M",
   "label": "Magnification",
   "unit": "times",
   "digits": 2
  },
  {
   "key": "X",
   "label": "Motion amplitude",
   "unit": "mm",
   "digits": 2
  },
  {
   "key": "phi",
   "label": "Lag behind the force",
   "unit": "°",
   "digits": 0
  }
 ],
 "assumptions": "The spring is linear, the damper force is proportional to speed, and the mass moves only up and down. The force is a sine wave with constant amplitude, and the starting motion has died out. Stiffness is changed from kN/m to N/m before use, with 1 kN/m = 1000 N/m. No other fixed constants are needed.",
 "steps": [
  {
   "title": "Natural frequency",
   "text": "This is how fast the mass would bounce on its springs with no damper and no driving force.",
   "tex": "f_n=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}",
   "key": "fn"
  },
  {
   "title": "Damping ratio",
   "text": "This compares the damper with the one that would just stop free bouncing.",
   "tex": "\\zeta=\\frac{c}{2\\sqrt{k m}}",
   "key": "zeta"
  },
  {
   "title": "Magnification",
   "text": "This compares the motion with the deflection under a steady force of the same size. Here r is the driving frequency divided by the natural frequency.",
   "tex": "M=\\frac{1}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}},\\quad r=\\frac{f}{f_n}",
   "key": "M"
  },
  {
   "title": "Motion amplitude",
   "text": "Multiply the steady deflection by the magnification. The result is the distance from rest to the highest point.",
   "tex": "X=\\frac{F_0}{k}\\,M",
   "key": "X"
  },
  {
   "title": "Lag behind the force",
   "text": "The angle runs from 0 to 180 degrees and shows how late the motion is.",
   "tex": "\\varphi=\\operatorname{atan2}\\left(2\\zeta r,\\;1-r^2\\right)\\times\\frac{180}{\\pi}",
   "key": "phi"
  }
 ],
 "plot": {
  "x": "f",
  "y": "X"
 },
 "cases": [
  {
   "name": "At resonance",
   "set": {
    "m": 20,
    "k": 40,
    "c": 180,
    "F0": 60,
    "f": 7.1
   },
   "text": "The mass moves about five times as far as under a steady 60 N push."
  },
  {
   "name": "Strong damper",
   "set": {
    "m": 20,
    "k": 40,
    "c": 800,
    "F0": 60,
    "f": 7.1
   },
   "text": "The frequency is the same, but the damper keeps the motion small."
  },
  {
   "name": "Fast shaking",
   "set": {
    "m": 20,
    "k": 40,
    "c": 180,
    "F0": 60,
    "f": 20
   },
   "text": "The force changes direction so quickly that the mass hardly moves."
  }
 ],
 "verdict": [
  {
   "when": [
    "M",
    ">",
    3
   ],
   "text": "The rig is close to resonance, so a small force causes a large motion.",
   "tone": "bad"
  },
  {
   "when": [
    "M",
    "<",
    1
   ],
   "text": "The mass moves less than it would under a steady force of the same size.",
   "tone": "ok"
  },
  {
   "text": "The mass moves one to three times as far as under a steady force of the same size.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Mixing up Hz and rad/s. The square root of k/m gives rad/s, so divide by 2π to get Hz.",
  "Leaving the stiffness in kN/m. It must be in N/m when the mass is in kg.",
  "Reading the amplitude as the full travel. The mass moves this distance both up and down, so the full travel is twice as large."
 ],
 "limits": "Real springs have some mass and can become stiffer at large deflections, and guides add friction. The results describe steady shaking only, not the first few cycles after the force starts."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const ks=v.k*1000;
const fn=Math.sqrt(ks/v.m)/(2*Math.PI);
const zeta=v.c/(2*Math.sqrt(ks*v.m));
const r=v.f/fn;
const a=1-r*r, b=2*zeta*r;
const M=1/Math.sqrt(a*a+b*b);
const X=v.F0/ks*M*1000;
const phi=Math.atan2(b,a)*180/Math.PI;
return {fn,zeta,M,X,phi};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.26,1);
const cx=-1.2;
k.box(6.4,0.25,2.6,'concrete',-0.15,-2.1,0);
const margin=k.box(7.8,0.2,2.6,'concrete',-0.15,-2.1,0);
margin.visible=false;
k.box(4,0.12,2.3,'darkSteel',cx,-1.915,0);
for(const x of [-1.85,-0.6,0.6,1.85]) for(const z of [-1.06,1.06]) k.cyl(0.06,0.08,'steel',cx+x,-1.82,z,'y');
for(const x of [-1.6,1.6]){
  for(const z of [-0.9,0.9]){
    k.cyl(0.08,3.2,'steel',cx+x,-0.25,z,'y');
    k.cyl(0.17,0.12,'darkSteel',cx+x,-1.8,z,'y');
    k.cyl(0.09,0.1,'black',cx+x,1.6,z,'y');
  }
  k.box(0.34,0.2,2.2,'blue',cx+x,1.45,0);
}
for(const z of [-0.55,0.55]) k.box(2.9,0.2,0.22,'blue',cx,1.45,z);
k.cyl(0.66,0.1,'steel',cx,1.6,0,'y');
for(let i=0;i<8;i++){const a=(i+0.5)*Math.PI/4; k.cyl(0.035,0.06,'black',cx+0.6*Math.cos(a),1.67,0.6*Math.sin(a),'y');}
k.cyl(0.5,0.6,'darkSteel',cx,1.95,0,'y');
for(let i=0;i<5;i++) k.cyl(0.55,0.045,'grey',cx,1.73+i*0.11,0,'y');
k.cyl(0.42,0.08,'black',cx,2.28,0,'y');
const y0=-0.445;
const mass=k.group(cx,y0,0);
k.box(2.4,0.5,1.5,'steel',0,0,0,mass);
k.box(1.7,0.12,1.1,'darkSteel',0,0.31,0,mass);
k.box(1.7,0.12,1.1,'steel',0,0.43,0,mass);
for(const x of [-0.7,0.7]) for(const z of [-0.42,0.42]) k.cyl(0.06,0.08,'black',x,0.53,z,'y',mass);
for(const x of [-1,1]) for(const z of [-1,1]){
  k.box(0.35,0.14,0.3,'darkSteel',x*1.32,0,z*0.75,mass);
  k.pipe(0.16,0.09,0.4,'brass',x*1.6,0,z*0.9,'y',mass);
}
k.cyl(0.2,0.1,'black',0,0.54,0,'y',mass);
k.cyl(0.12,0.12,'black',0,0.65,0,'y',mass);
k.cyl(0.06,0.84,'orange',0,0.995,0,'y',mass);
k.cyl(0.15,0.13,'black',0,1.395,0,'y',mass);
k.cyl(0.1,0.9,'steel',0,1.895,0,'y',mass);
k.box(0.4,0.05,0.25,'white',-1.38,0,0,mass);
const springs=[];
for(const x of [-0.85,0.85]) for(const z of [-0.5,0.5]){
  k.cyl(0.32,0.08,'black',cx+x,-1.815,z,'y');
  k.cyl(0.32,0.08,'black',x,-0.29,z,'y',mass);
  const g=k.group(cx+x,-1.775,z);
  k.coil(0.24,1,7,0.045,'red',0,0.5,0,'y',g);
  springs.push(g);
}
k.cyl(0.28,0.08,'darkSteel',cx,-1.815,0,'y');
k.box(0.3,0.07,0.95,'yellow',cx,-1.82,0.575);
for(const z of [0.5,0.8]) k.cyl(0.05,0.05,'black',cx,-1.765,z,'y');
k.cyl(0.2,0.62,'yellow',cx,-1.5,0,'y');
k.cyl(0.22,0.07,'black',cx,-1.18,0,'y');
k.cyl(0.07,0.755,'steel',0,-0.6275,0,'y',mass);
k.cyl(0.15,0.08,'darkSteel',0,-0.29,0,'y',mass);
k.cyl(0.05,0.8,'steel',cx-1.45,-1.45,0,'y');
k.box(0.26,0.24,0.24,'orange',cx-1.45,-0.95,0);
k.box(1.3,1.5,1.2,'white',2.2,-1.2,-0.1);
k.box(1.14,0.42,0.05,'black',2.2,-0.75,0.51);
k.box(0.6,0.24,0.03,'glow:#59e39a',2.0,-0.75,0.54);
for(const y of [-0.66,-0.84]) k.cyl(0.055,0.08,'steel',2.6,y,0.56,'z');
for(let i=0;i<6;i++) k.box(0.95,0.035,0.03,'darkSteel',2.2,-1.2-i*0.1,0.51);
k.tube([[2.2,-0.47,-0.2],[2.1,0.9,-0.3],[1.0,2.1,-0.2],[cx+0.5,2.0,0]],0.04,'black');
k.tube([[cx-1.45,-1.05,-0.12],[cx-1.45,-1.75,-0.5],[cx-1.2,-1.8,-1.1],[0.9,-1.8,-1.1],[1.6,-1.6,-0.5]],0.025,'black');
k.label('Shaker',cx,2.0,0.52);
k.label('Moving mass',cx+0.6,-0.4,0.76);
k.label('Springs',cx-0.85,-1.05,0.74);
k.label('Damper',cx,-1.8,1.0);
const lab=k.label('',2.0,-0.75,0.56);
return (t,v,o)=>{
  const w=2*Math.PI*(0.4+0.08*v.f);
  const A=0.22*o.X/(o.X+4);
  const d=A*Math.sin(w*t-o.phi*Math.PI/180);
  mass.position.y=y0+d;
  springs.forEach(g=>{g.scale.y=1+d;});
  lab.write('Amplitude '+fmt(o.X,1)+' mm');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
text('Side view of the model',28,42,C.ink,20);
hatch(170,360,300,18);
line(170,360,470,360,C.ink,2.5);
text('Rigid base',320,399,C.dim,16,'center');
metal(200,150,240,90,true,3);
box(200,150,240,90,C.ink,'none',3);
text('m = '+fmt(v.m,0)+' kg',320,202,C.ink,20,'center');
const sx=255, pts=[[sx,240],[sx,254]];
for(let i=0;i<10;i++) pts.push([sx+(i%2?-18:18),258.6+i*9.2]);
pts.push([sx,346],[sx,360]);
path(pts,C.ink,2.5);
text('k = '+fmt(v.k,0)+' kN/m',218,306,C.d,18,'right');
const dx=385;
line(dx,240,dx,297,C.ink,2.5);
line(dx-19,297,dx+19,297,C.ink,5);
path([[dx-24,272],[dx-24,328],[dx+24,328],[dx+24,272]],C.ink,2.5);
line(dx,328,dx,360,C.ink,2.5);
text('c = '+fmt(v.c,0)+' N·s/m',430,306,C.c,18);
arrow(320,62,320,146,C.a,5);
text('F0 = '+fmt(v.F0,0)+' N at '+fmt(v.f,1)+' Hz',338,96,C.a,18);
line(446,195,496,195,C.dim,1.5);
arrow(490,195,490,150,C.b,3);
arrow(490,195,490,240,C.b,3);
text('X = '+fmt(o.X,1)+' mm',506,193,C.b,18);
text('up and down',506,217,C.b,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const w=2*Math.PI*(0.3+0.02*v.f), ph=o.phi*Math.PI/180;
const x0=200, x1=610, per=164, kx=2*Math.PI/per;
const yF=120, aF=30, yM=235;
const unit=34/Math.max(o.M,1), aM=unit*o.M;
const th=x=>w*t-kx*(x-x0);
text('The motion lags the force by '+fmt(o.phi,0)+'°',320,40,C.ink,20,'center');
line(x0,yF,x1,yF,C.grid,1.5);
line(x0,yM,x1,yM,C.grid,1.5);
ctx.save(); ctx.setLineDash([6,6]);
line(x0,yM-unit,x1,yM-unit,C.dim,1.2);
line(x0,yM+unit,x1,yM+unit,C.dim,1.2);
ctx.restore();
const pf=[], pm=[];
for(let x=x0;x<=x1;x+=3){pf.push([x,yF-aF*Math.sin(th(x))]); pm.push([x,yM-aM*Math.sin(th(x)-ph)]);}
path(pf,C.a,3); path(pm,C.b,3);
text('Force '+fmt(v.F0,0)+' N',x0,76,C.a,18);
text('Motion '+fmt(o.X,1)+' mm',x0,183,C.b,18);
text('Dashed: steady push',x1,183,C.dim,16,'right');
let q=(w*t-Math.PI/2)%(2*Math.PI); if(q<0) q+=2*Math.PI;
const xF=x0+per+q/kx, xM=xF-ph/kx;
circle(xF,yF-aF,5,C.ink,C.a);
circle(xM,yM-aM,5,C.ink,C.b);
line(xF,196,xF,340,C.a,1.5);
line(xM,yM-aM,xM,340,C.b,1.5);
if(xF-xM>12) arrow(xF,332,xM,332,C.ink,2);
const s=Math.sin(w*t), my=yM-aM*Math.sin(w*t-ph);
const face=my-16, base=375, len=46*Math.abs(s);
const sx=68, top=my+16, L=base-top, z=[[sx,top]];
for(let i=0;i<8;i++) z.push([sx+(i%2?-12:12),top+L*(i+1)/9]);
z.push([sx,base]);
path(z,C.ink,2.5);
const dx=112, py=my+95;
path([[dx-14,292],[dx-14,368],[dx+14,368],[dx+14,292]],C.ink,2.5);
line(dx,368,dx,base,C.ink,2.5);
line(dx,top,dx,py,C.ink,2.5);
line(dx-10,py,dx+10,py,C.ink,4);
metal(44,face,92,32,true,3);
box(44,face,92,32,C.ink,'none',3);
if(len>12){
  if(s<0) arrow(90,face-len,90,face,C.a,5);
  else arrow(90,face,90,face-len,C.a,5);
}
text('F',110,face-14,C.a,18);
line(136,my,x0,my,C.b,1.5);
circle(x0,my,4,'none',C.b);
hatch(36,base,108,14);
line(36,base,144,base,C.ink,2);
text('Slowed down. Older values are further right.',405,385,C.dim,16,'center');
};
