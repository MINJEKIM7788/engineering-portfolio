window.PROJECT={
 "title": "Series RLC circuit: reactance, phase and resonance",
 "summary": "A resistor, an inductor and a capacitor share one AC current. This page shows how the supply frequency sets the size of that current and how far it is out of step with the voltage.",
 "hero": {
  "title": "The circuit on a board",
  "text": "An AC supply feeds a wire-wound resistor, a coil on an iron core and a film capacitor, one after the other. The yellow dots move back and forth in the return wire because the current is alternating."
 },
 "drawing": {
  "title": "Circuit diagram",
  "text": "The same current passes through all three parts. The inductor and capacitor reactances have opposite signs, so they partly cancel in the total impedance Z."
 },
 "motion": {
  "title": "Voltage and current out of step",
  "text": "The two arrows turn together, and their heights trace the two waves. The angle between them is the phase angle. The current arrow gets longer near resonance, but the two arrows do not share one scale."
 },
 "graph": {
  "title": "The resonance peak",
  "text": "The current is highest where the two reactances cancel. A smaller resistance makes the peak taller and sharper."
 },
 "inputs": [
  {
   "key": "V",
   "label": "Supply voltage (rms)",
   "unit": "V",
   "min": 5,
   "max": 48,
   "step": 1,
   "value": 24
  },
  {
   "key": "R",
   "label": "Resistance",
   "unit": "Ω",
   "min": 5,
   "max": 100,
   "step": 1,
   "value": 20
  },
  {
   "key": "L",
   "label": "Inductance",
   "unit": "mH",
   "min": 5,
   "max": 200,
   "step": 5,
   "value": 50
  },
  {
   "key": "C",
   "label": "Capacitance",
   "unit": "µF",
   "min": 5,
   "max": 100,
   "step": 1,
   "value": 22
  },
  {
   "key": "f",
   "label": "Supply frequency",
   "unit": "Hz",
   "min": 20,
   "max": 400,
   "step": 5,
   "value": 120
  }
 ],
 "outputs": [
  {
   "key": "X",
   "label": "Net reactance",
   "unit": "Ω",
   "digits": 1
  },
  {
   "key": "Z",
   "label": "Impedance",
   "unit": "Ω",
   "digits": 1
  },
  {
   "key": "I",
   "label": "Current (rms)",
   "unit": "A",
   "digits": 3
  },
  {
   "key": "phi",
   "label": "Phase angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "f0",
   "label": "Resonant frequency",
   "unit": "Hz",
   "digits": 1
  }
 ],
 "assumptions": "The supply is a pure sine wave and the circuit has settled. The parts are ideal, so R, L and C do not change with frequency or current. Voltage and current are rms values. In the formulas, L is in henry (1 H = 1000 mH) and C is in farad (1 F = 1 000 000 µF). A positive phase angle means the current lags the voltage.",
 "steps": [
  {
   "title": "Net reactance",
   "text": "The inductor's reactance grows with frequency and the capacitor's reactance falls. The difference between them is what remains.",
   "tex": "X=X_L-X_C=2\\pi f L-\\frac{1}{2\\pi f C}",
   "key": "X"
  },
  {
   "title": "Impedance",
   "text": "Resistance and reactance act at right angles, so they combine like the sides of a right triangle.",
   "tex": "Z=\\sqrt{R^2+(X_L-X_C)^2}",
   "key": "Z"
  },
  {
   "title": "Current",
   "text": "Ohm's law for AC uses the impedance in place of the resistance.",
   "tex": "I=\\frac{V}{Z}",
   "key": "I"
  },
  {
   "title": "Phase angle",
   "text": "This angle shows how far the current lags the voltage. A negative angle means it leads.",
   "tex": "\\varphi=\\arctan\\left(\\frac{X_L-X_C}{R}\\right)",
   "key": "phi"
  },
  {
   "title": "Resonant frequency",
   "text": "At this frequency the two reactances are equal and cancel.",
   "tex": "f_0=\\frac{1}{2\\pi\\sqrt{LC}}",
   "key": "f0"
  }
 ],
 "plot": {
  "x": "f",
  "y": "I"
 },
 "cases": [
  {
   "name": "Low frequency",
   "set": {
    "R": 20,
    "L": 50,
    "C": 22,
    "f": 50
   },
   "text": "The capacitor's reactance is much larger, so the current is small and leads the voltage."
  },
  {
   "name": "Near resonance",
   "set": {
    "R": 20,
    "L": 50,
    "C": 22,
    "f": 150
   },
   "text": "The reactances almost cancel, so nearly only the resistor limits the current."
  },
  {
   "name": "High frequency",
   "set": {
    "R": 20,
    "L": 50,
    "C": 22,
    "f": 350
   },
   "text": "The inductor's reactance is much larger, so the current is small and lags the voltage."
  }
 ],
 "verdict": [
  {
   "when": [
    "phi",
    "<",
    -10
   ],
   "text": "The capacitor has the larger reactance, so the current leads the voltage and is below its peak value.",
   "tone": "bad"
  },
  {
   "when": [
    "phi",
    ">",
    10
   ],
   "text": "The inductor has the larger reactance, so the current lags the voltage and is below its peak value.",
   "tone": "bad"
  },
  {
   "text": "The circuit acts almost like a plain resistor, and the current is close to its peak value.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Adding R, XL and XC as plain numbers. The reactances subtract, and the result combines with R at a right angle.",
  "Leaving L in millihenry or C in microfarad. The formulas need henry and farad.",
  "Expecting the three rms part voltages to add up to the supply voltage. They are out of step, so they add as phasors."
 ],
 "limits": "Real coils have winding resistance and core losses, which lower and widen the resonance peak. Near resonance, the voltage across the inductor or capacitor can be higher than the supply voltage, so real parts need a suitable rating."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const w=2*Math.PI*v.f, L=v.L/1000, C=v.C/1e6;
const X=w*L-1/(w*C);
const Z=Math.sqrt(v.R*v.R+X*X);
const I=v.V/Z;
const phi=Math.atan2(X,v.R)*180/Math.PI;
const f0=1/(2*Math.PI*Math.sqrt(L*C));
return {X,Z,I,phi,f0};
};

window.PROJECT.model=function(k,v,o){
k.view(0.3,0.6,1);
k.box(7.6,0.2,3.8,'wood',0,-0.1,-0.15);
for(const x of [-3.4,3.4]) for(const z of [-1.75,1.45]) k.cyl(0.16,0.12,'rubber',x,-0.26,z,'y');
// AC supply, set back so the resistor label line passes in front of it on the open board
const sup=k.group(0,0,-0.6);
k.box(1.9,1.5,1.5,'darkSteel',-2.55,0.85,-0.55,sup);
k.box(1.8,1.4,0.04,'grey',-2.55,0.85,0.21,sup);
for(const x of [-3.3,-1.8]) for(const z of [-1.1,0]) k.cyl(0.09,0.1,'rubber',x,0.05,z,'y',sup);
for(const x of [-3.36,-1.74]) for(const y of [0.24,1.46]) k.cyl(0.035,0.03,'steel',x,y,0.245,'z',sup);
for(let i=0;i<7;i++) k.box(1.1,0.02,0.05,'black',-2.55,1.605,-1.05+i*0.14,sup);
k.box(1.0,0.5,0.03,'black',-2.75,1.16,0.24,sup);
const pts=[]; for(let i=0;i<=32;i++) pts.push([-3.17+0.84*i/32,1.16+0.15*Math.sin(i/32*4*Math.PI),0.27]);
k.tube(pts,0.013,'glow:#35e08a',sup);
const spot=k.sphere(0.035,'glow:#ffffff',-3.17,1.16,0.285,sup);
k.cyl(0.13,0.12,'black',-1.95,1.16,0.29,'z',sup);
k.box(0.025,0.11,0.02,'white',-1.95,1.21,0.355,sup);
for(const x of [-3.15,-2.8]){k.cyl(0.09,0.1,'black',x,0.5,0.28,'z',sup); k.box(0.02,0.08,0.02,'white',x,0.53,0.335,sup);}
k.cyl(0.07,0.16,'black',-2.35,0.46,0.3,'z',sup);
k.cyl(0.07,0.16,'red',-1.95,0.46,0.3,'z',sup);
// wire-wound resistor
const rz=0.5;
k.pipe(0.2,0.11,1.3,'white',-0.55,0.6,rz,'x');
k.coil(0.21,1.02,20,0.016,'darkSteel',-0.55,0.6,rz,'x');
for(const s of [-1,1]){
  const x=-0.55+s*0.58;
  k.pipe(0.235,0.2,0.1,'brass',x,0.6,rz,'x');
  k.box(0.06,0.4,0.2,'steel',x+s*0.09,0.22,rz);
  k.box(0.24,0.04,0.3,'steel',x+s*0.09,0.02,rz);
  k.cyl(0.04,0.05,'darkSteel',x+s*0.15,0.06,rz+0.08,'y');
}
// dot where the resistor label line ends on the winding
k.sphere(0.05,'glow:#e8501e',-0.8,0.62,rz+0.23);
// inductor on a laminated core
const ind=k.group(1.25,0,0.1);
for(let i=0;i<6;i++){
  const z=-0.2125+i*0.085, m=i%2?'steel':'darkSteel';
  k.box(1.4,0.2,0.078,m,0,0.2,z,ind);
  k.box(1.4,0.2,0.078,m,0,1.3,z,ind);
  for(const s of [-1,1]) k.box(0.2,0.9,0.078,m,s*0.6,0.75,z,ind);
}
for(const s of [-1,1]) for(const y of [0.2,1.3]) k.cyl(0.05,0.58,'brass',s*0.6,y,0,'z',ind);
k.box(1.6,0.1,0.62,'black',0,0.05,0,ind);
k.cyl(0.32,0.8,'white',0,0.75,0,'y',ind);
for(const y of [0.34,1.16]) k.cyl(0.43,0.04,'white',0,y,0,'y',ind);
k.coil(0.36,0.72,13,0.027,'copper',0,0.75,0,'y',ind);
// film capacitor
k.cyl(0.36,1.2,'grey',2.85,0.7,0.1,'y');
k.pipe(0.368,0.36,0.5,'blue',2.85,0.75,0.1,'y');
k.cyl(0.37,0.06,'black',2.85,1.32,0.1,'y');
k.pipe(0.41,0.36,0.14,'steel',2.85,0.22,0.1,'y');
for(const s of [-1,1]){
  k.box(0.22,0.05,0.24,'steel',2.85+s*0.48,0.03,0.1);
  k.box(0.04,0.26,0.2,'steel',2.85+s*0.41,0.15,0.1);
  k.cyl(0.04,0.05,'darkSteel',2.85+s*0.51,0.08,0.1,'y');
  k.cyl(0.05,0.18,'brass',2.85+s*0.14,1.43,0.1,'y');
}
// binding posts
for(const x of [-1.25,0.25,2.2,3.4]){
  k.cyl(0.12,0.08,'black',x,0.04,0.95,'y');
  k.cyl(0.05,0.36,'brass',x,0.22,0.95,'y');
  k.cyl(0.09,0.12,x>3?'black':'red',x,0.44,0.95,'y');
}
// wires
k.tube([[-1.95,0.46,-0.24],[-1.92,0.34,0.1],[-1.65,0.22,0.65],[-1.25,0.3,0.95]],0.035,'red');
k.tube([[-1.25,0.3,0.95],[-1.3,0.45,0.88],[-1.15,0.6,0.71]],0.035,'red');
k.tube([[0.05,0.6,0.71],[0.2,0.45,0.88],[0.25,0.3,0.95]],0.035,'red');
k.tube([[0.25,0.3,0.95],[0.65,0.32,0.85],[1.05,0.44,0.44]],0.03,'copper');
k.tube([[1.45,1.06,0.42],[1.85,0.75,0.8],[2.2,0.3,0.95]],0.03,'copper');
k.tube([[2.2,0.3,0.95],[2.28,1.0,0.72],[2.5,1.6,0.35],[2.71,1.5,0.1]],0.035,'red');
k.tube([[2.99,1.5,0.1],[3.22,1.6,0.35],[3.42,1.0,0.72],[3.4,0.3,0.95]],0.035,'black');
k.tube([[3.4,0.3,0.95],[3.35,0.12,1.25],[3.0,0.07,1.4],[2.7,0.07,1.4]],0.035,'black');
k.tube([[2.7,0.07,1.4],[-1.6,0.07,1.4]],0.035,'black');
k.tube([[-1.6,0.07,1.4],[-2.1,0.08,1.25],[-2.35,0.2,0.6],[-2.35,0.46,-0.24]],0.035,'black');
const n=13, dots=k.dots(n,0.07,'glow:#ffc928');
k.label('AC supply',-2.9,1.6,-1.0);
const lr=k.label('Resistor',-0.8,0.62,rz+0.27);
const ll=k.label('Inductor',1.25,1.4,0.2);
const lc=k.label('Capacitor',2.95,1.0,0.45);
const li=k.label('Current',-0.8,0.1,1.42);
return (t,v,o)=>{
  const s=(t*0.35)%1;
  spot.position.set(-3.17+0.84*s,1.16+0.15*Math.sin(s*4*Math.PI),0.285);
  const amp=0.04+0.22*Math.min(1,v.R/o.Z), shift=amp*Math.sin(t*3);
  dots.forEach((d,i)=>{d.position.set(-1.3+3.7*i/(n-1)+shift,0.08,1.4);});
  lr.write('Resistor '+fmt(v.R,0)+' Ω');
  ll.write('Inductor '+fmt(v.L,0)+' mH');
  lc.write('Capacitor '+fmt(v.C,0)+' µF');
  li.write('Current '+fmt(o.I,3)+' A rms');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const w=2*Math.PI*v.f, XL=w*v.L/1000, XC=1e6/(w*v.C);
const y=130, yb=330, xl=90, xr=580;
text('One loop, one current',320,42,C.ink,20,'center');
// wires
line(xl,y,170,y,C.ink,2.5); line(250,y,315,y,C.ink,2.5); line(415,y,518,y,C.ink,2.5); line(532,y,xr,y,C.ink,2.5);
line(xr,y,xr,yb,C.ink,2.5); line(xr,yb,xl,yb,C.ink,2.5);
line(xl,y,xl,195,C.ink,2.5); line(xl,255,xl,yb,C.ink,2.5);
// source
circle(xl,225,30,C.ink,'none');
const s=[]; for(let i=0;i<=30;i++) s.push([xl-18+36*i/30,225-10*Math.sin(i/30*2*Math.PI)]);
path(s,C.ink,2.5,'none');
// resistor
box(170,y-16,80,32,C.ink,'none',0);
// inductor
ctx.save(); ctx.beginPath(); ctx.moveTo(315,y);
for(let i=0;i<4;i++) ctx.arc(327.5+i*25,y,12.5,Math.PI,2*Math.PI);
ctx.strokeStyle=C.b; ctx.lineWidth=3; ctx.stroke(); ctx.restore();
// capacitor
line(518,y-26,518,y+26,C.a,4); line(532,y-26,532,y+26,C.a,4);
// values
text('R = '+fmt(v.R,0)+' Ω',210,84,C.ink,17,'center');
text('XL = '+fmt(XL,1)+' Ω',365,84,C.b,17,'center');
text('XC = '+fmt(XC,1)+' Ω',525,84,C.a,17,'center');
// impedance across all three parts
line(150,y+8,150,212,C.dim,1); line(560,y+8,560,212,C.dim,1);
dim(150,205,560,205,'Z = '+fmt(o.Z,1)+' Ω');
text(fmt(v.V,0)+' V, '+fmt(v.f,0)+' Hz',134,258,C.ink,17);
// current
arrow(395,yb,295,yb,C.d,4);
text('I = '+fmt(o.I,3)+' A',345,306,C.d,18,'center');
text('XL - XC = '+fmt(o.X,1)+' Ω',345,374,C.ink,18,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=125, cy=195, A=85, x0=260, x1=610, span=4*Math.PI;
const ph=o.phi*Math.PI/180, B=18+57*Math.min(1,v.R/o.Z);
const th=(t*1.5)%span, ti=th-ph;
let msg='Current and voltage move together';
if(o.phi>=1) msg='Current lags the voltage by '+fmt(o.phi,1)+'°';
else if(o.phi<=-1) msg='Current leads the voltage by '+fmt(-o.phi,1)+'°';
text(msg,320,46,C.ink,20,'center');
// axes
circle(cx,cy,A,C.grid,'none');
line(cx-A,cy,cx+A,cy,C.grid,1.5); line(cx,cy-A,cx,cy+A,C.grid,1.5);
line(x0,cy,x1,cy,C.dim,1); line(x0,cy-A,x0,cy+A,C.dim,1);
// waves
const pv=[], pi=[];
for(let i=0;i<=140;i++){
  const a=span*i/140, x=x0+(x1-x0)*i/140;
  pv.push([x,cy-A*Math.sin(a)]); pi.push([x,cy-B*Math.sin(a-ph)]);
}
path(pv,C.b,3,'none'); path(pi,C.a,3,'none');
// moving time marker
const xt=x0+(x1-x0)*th/span;
const yv=cy-A*Math.sin(th), yi=cy-B*Math.sin(ti);
const vx=cx+A*Math.cos(th), ix=cx+B*Math.cos(ti);
line(xt,cy-A-8,xt,cy+A+8,C.dim,1.5);
ctx.save(); ctx.setLineDash([4,5]); line(vx,yv,xt,yv,C.b,1); line(ix,yi,xt,yi,C.a,1); ctx.restore();
circle(xt,yv,6,C.ink,C.b); circle(xt,yi,6,C.ink,C.a);
// phase angle and rotating arrows
ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,14,-th,-ti,ph<0); ctx.strokeStyle=C.d; ctx.lineWidth=4; ctx.stroke(); ctx.restore();
arrow(cx,cy,vx,yv,C.b,4); arrow(cx,cy,ix,yi,C.a,4);
// time axis and key
arrow(x0,305,x1,305,C.dim,1.5); text('Time',x1,330,C.dim,17,'right');
line(40,340,70,340,C.b,4); text('Voltage',80,346,C.b,17);
line(170,340,200,340,C.a,4); text('Current',210,346,C.a,17);
text('Slowed down. One real cycle lasts '+fmt(1000/v.f,1)+' ms.',40,386,C.ink,17);
};
