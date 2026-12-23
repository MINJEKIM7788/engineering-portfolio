window.PROJECT={
 "title": "Three-phase motor circuit: running current, starting current and conductor rating",
 "summary": "A motor nameplate gives power, voltage, power factor and efficiency. This page turns those numbers into the full-load current, the starting current and the smallest conductor rating.",
 "hero": {
  "title": "The circuit",
  "text": "Power enters the cabinet at the top and passes through the fuses, the contactor and the overload relay. Three conductors then run through the grey conduit to the motor, which drives a pump."
 },
 "drawing": {
  "title": "Three-line diagram",
  "text": "The three lines are the three phases. The dimension line marks the branch conductors between the fuses and the motor, with the smallest rating they need."
 },
 "motion": {
  "title": "Starting the motor",
  "text": "The current is highest when the motor is switched on. It drops to the full-load value as the shaft gets close to full speed. The curve shape is a sketch, not a calculated start."
 },
 "graph": {
  "title": "Voltage and conductor rating",
  "text": "For the same motor power, a higher voltage means a lower current. The smallest conductor rating falls in the same way."
 },
 "inputs": [
  {
   "key": "Pm",
   "label": "Motor shaft power",
   "unit": "kW",
   "min": 1,
   "max": 75,
   "step": 0.5,
   "value": 15
  },
  {
   "key": "V",
   "label": "Line-to-line voltage",
   "unit": "V",
   "min": 208,
   "max": 600,
   "step": 1,
   "value": 600
  },
  {
   "key": "pf",
   "label": "Power factor",
   "unit": "",
   "min": 0.7,
   "max": 0.95,
   "step": 0.01,
   "value": 0.85
  },
  {
   "key": "eff",
   "label": "Motor efficiency",
   "unit": "%",
   "min": 80,
   "max": 96,
   "step": 0.5,
   "value": 91
  },
  {
   "key": "Ic",
   "label": "Chosen conductor rating",
   "unit": "A",
   "min": 10,
   "max": 500,
   "step": 1,
   "value": 30
  }
 ],
 "outputs": [
  {
   "key": "I",
   "label": "Full-load current",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "Ist",
   "label": "Starting current",
   "unit": "A",
   "digits": 0
  },
  {
   "key": "Imin",
   "label": "Smallest conductor rating",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "r",
   "label": "Chosen rating compared with full-load current",
   "unit": "%",
   "digits": 0
  }
 ],
 "assumptions": "The circuit feeds one motor in continuous duty from a balanced three-phase supply. In the Canadian code, its conductors must carry at least 125% of the motor full-load current. The starting (locked-rotor) current is not marked on the motor, so it is taken as 6 times the full-load current. The three-phase factor is the square root of 3, and 1 kW is 1000 W.",
 "steps": [
  {
   "title": "Full-load current",
   "text": "Divide the shaft power by efficiency to get the electrical power. Voltage and power factor then give the current in each line.",
   "tex": "I=\\frac{1000\\,P_m}{\\sqrt{3}\\,V\\,\\mathrm{pf}\\,(\\eta/100)}",
   "key": "I"
  },
  {
   "title": "Starting current",
   "text": "With no marked value, use 6 times the full-load current.",
   "tex": "I_{st}=6\\,I",
   "key": "Ist"
  },
  {
   "title": "Smallest conductor rating",
   "text": "The conductors must carry at least 125% of the full-load current.",
   "tex": "I_{min}=1.25\\,I",
   "key": "Imin"
  },
  {
   "title": "Check the chosen conductor",
   "text": "Compare its rating with the full-load current. The result must be 125% or more.",
   "tex": "r=\\frac{I_c}{I}\\times 100",
   "key": "r"
  }
 ],
 "plot": {
  "x": "V",
  "y": "Imin"
 },
 "cases": [
  {
   "name": "Lower supply voltage",
   "set": {
    "Pm": 15,
    "V": 208,
    "pf": 0.85,
    "eff": 91,
    "Ic": 30
   },
   "text": "At 208 V the motor draws almost three times the current it draws at 600 V, so 30 A is far too small."
  },
  {
   "name": "Larger conductor",
   "set": {
    "Pm": 15,
    "V": 208,
    "pf": 0.85,
    "eff": 91,
    "Ic": 70
   },
   "text": "At 208 V, a 70 A conductor is above the smallest rating."
  },
  {
   "name": "Margin too small",
   "set": {
    "Pm": 15,
    "V": 600,
    "pf": 0.85,
    "eff": 91,
    "Ic": 20
   },
   "text": "A 20 A conductor covers the full-load current but not the 125% minimum."
  }
 ],
 "verdict": [
  {
   "when": [
    "r",
    "<",
    100
   ],
   "text": "The chosen conductor is rated below the motor's full-load current.",
   "tone": "bad"
  },
  {
   "when": [
    "r",
    "<",
    125
   ],
   "text": "The conductor covers the full-load current but is below the 125% minimum.",
   "tone": "bad"
  },
  {
   "text": "The chosen conductor meets the 125% minimum.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Leaving out efficiency. The nameplate power is shaft power, so the electrical input is larger.",
  "Leaving out the square root of 3 when using the line-to-line voltage.",
  "Sizing the conductors from the starting current. The 125% factor applies to the full-load current."
 ],
 "limits": "The size of the breaker or fuse comes from a code table that is not included here. The chosen conductor rating must already be the usable value for the installation. Voltage drop is not checked, and the real starting time depends on the motor and its load."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const I=v.Pm*1000/(Math.sqrt(3)*v.V*v.pf*(v.eff/100));
const Ist=6*I;
const Imin=1.25*I;
const r=v.Ic/I*100;
return {I,Ist,Imin,r};
};

window.PROJECT.model=function(k,v,o){
k.view(0.35,0.36,1.2);
k.box(7.9,0.2,2.6,'concrete',0.45,-1.6,0);
// open cabinet
const px=-2.2, py=0.45;
k.box(2.2,2.9,0.05,'grey',px,py,-0.35);
k.box(2,2.7,0.04,'white',px,py,-0.3);
for(const s of [-1,1]){
  k.box(0.05,2.9,0.7,'grey',px+s*1.1,py,0);
  k.box(2.2,0.05,0.7,'grey',px,py+s*1.45,0);
  k.box(0.16,0.5,0.4,'darkSteel',px+s*0.85,-1.25,0);
  k.box(0.36,0.05,0.7,'darkSteel',px+s*0.85,-1.475,0);
  for(const z of [-0.27,0.27]) k.cyl(0.04,0.08,'steel',px+s*0.85,-1.42,z,'y');
  for(const q of [-1,1]) k.cyl(0.04,0.05,'steel',px+s*0.9,py+q*1.25,-0.27,'z');
}
k.pipe(0.2,0.16,0.4,'grey',px,2.08,0,'y');
k.pipe(0.27,0.18,0.08,'darkSteel',px,1.95,0,'y');
// fused switch, contactor, overload relay
k.box(1.15,0.62,0.3,'grey',px,1.2,-0.14);
k.box(0.12,0.34,0.14,'red',px+0.72,1.2,-0.05);
k.box(1.1,0.6,0.38,'black',px,0.35,-0.1);
k.box(0.5,0.26,0.08,'grey',px,0.35,0.12);
k.box(1.02,0.4,0.32,'darkSteel',px,-0.2,-0.12);
k.cyl(0.07,0.06,'red',px-0.3,-0.2,0.06,'z');
k.cyl(0.08,0.06,'white',px+0.25,-0.2,0.06,'z');
const cols=['red','black','blue'];
for(let i=0;i<3;i++){
  const x=px-0.33+0.33*i;
  k.cyl(0.075,0.26,'white',x,1.2,0.09,'y');
  for(const s of [-1,1]) k.cyl(0.08,0.07,'brass',x,1.2+s*0.15,0.09,'y');
  k.tube([[px-0.08+0.08*i,2.1,0],[px-0.08+0.08*i,1.85,0.02],[x,1.65,0.12],[x,1.42,0.09]],0.035,cols[i]);
  k.tube([[x,1,0.09],[x,0.88,0.2],[x,0.74,0.2],[x,0.58,0.11]],0.035,cols[i]);
  for(const y of [0.57,0.12]) k.cyl(0.05,0.05,'brass',x,y,0.11,'z');
  k.cyl(0.045,0.05,'brass',x,-0.35,0.06,'z');
  const yb=-0.55-0.08*(2-i);
  k.tube([[x,-0.35,0.08],[x,yb+0.08,0.12],[x+0.12,yb,0.12],[-1.35,yb,0.08],[-1.1,-0.6,0]],0.035,cols[i]);
}
k.box(0.5,0.08,0.08,'brass',px-0.6,-0.8,-0.22);
for(let i=0;i<4;i++) k.cyl(0.025,0.05,'steel',px-0.78+0.12*i,-0.8,-0.16,'z');
k.tube([[px-0.42,-0.8,-0.15],[px,-0.85,0],[-1.4,-0.82,0],[-1.1,-0.66,0]],0.03,'green');
// conduit to the motor
k.cyl(0.15,0.12,'steel',-1.02,-0.6,0,'x');
k.tube([[-1.05,-0.6,0],[-0.65,-0.58,0],[-0.25,-0.1,0],[0.15,0.45,0],[0.6,0.6,0],[1.1,0.6,0]],0.095,'grey');
k.cyl(0.15,0.12,'steel',0.95,0.6,0,'x');
// motor
const my=-0.45;
k.cyl(0.68,1.8,'blue',1.4,my,0,'x');
for(let i=0;i<30;i++){
  const g=k.group(1.4,my,0); g.rotation.x=i*2*Math.PI/30;
  k.box(1.66,0.15,0.035,'blue',0,0.73,0,g);
}
k.cyl(0.78,0.16,'blue',2.33,my,0,'x');
k.cyl(0.32,0.14,'darkSteel',2.46,my,0,'x');
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.045,0.06,'steel',2.43,my+0.62*Math.cos(a),0.62*Math.sin(a),'x');}
k.pipe(0.8,0.74,0.42,'darkSteel',0.36,my,0,'x');
for(const r of [0.2,0.4,0.6]) k.ring(r,0.02,'steel',0.16,my,0,'x');
k.box(0.62,0.42,0.6,'blue',1.4,0.55,0);
k.box(0.68,0.05,0.66,'darkSteel',1.4,0.78,0);
for(const x of [-0.26,0.26]) for(const z of [-0.25,0.25]) k.cyl(0.03,0.04,'steel',1.4+x,0.82,z,'y');
k.box(0.5,0.3,0.03,'steel',1.4,my,0.82);
k.box(3.95,0.2,1.9,'darkSteel',2.2,-1.4,0);
for(const x of [0.85,1.95]) for(const s of [-1,1]){
  k.box(0.3,0.45,0.16,'blue',x,-1.02,s*0.5);
  k.box(0.4,0.1,0.46,'blue',x,-1.25,s*0.62);
  k.cyl(0.05,0.1,'steel',x,-1.16,s*0.75,'y');
}
// shaft, coupling and pump
const rot=k.group(0,my,0);
k.cyl(0.11,1.1,'steel',2.95,0,0,'x',rot);
for(const x of [2.77,2.95]) k.cyl(0.3,0.13,'steel',x,0,0,'x',rot);
k.cyl(0.27,0.05,'orange',2.86,0,0,'x',rot);
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.04,0.42,'black',2.86,0.21*Math.cos(a),0.21*Math.sin(a),'x',rot);}
k.box(0.42,0.05,0.06,'brass',2.86,0.31,0,rot);
k.cyl(0.27,0.4,'green',3.34,my,0,'x');
k.cyl(0.58,0.42,'green',3.72,my,0,'x');
for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.04,0.06,'steel',3.95,my+0.48*Math.cos(a),0.48*Math.sin(a),'x');}
k.pipe(0.22,0.16,0.3,'green',4.05,my,0,'x');
k.pipe(0.34,0.16,0.08,'darkSteel',4.2,my,0,'x');
k.pipe(0.19,0.14,0.7,'green',3.72,0.35,0,'y');
k.pipe(0.32,0.14,0.08,'darkSteel',3.72,0.72,0,'y');
k.box(0.36,0.5,0.6,'green',3.72,-1.1,0);
k.label('Switch with fuses',px,1.2,0.16);
k.label('Contactor',px,0.35,0.16);
k.label('Overload relay',px,-0.2,0.05);
const lc=k.label('',0.15,0.5,0.08);
const lm=k.label('',1.9,-0.2,0.75);
return (t,v,o)=>{
  rot.rotation.x=t*4;
  lc.write('Conductor min. '+fmt(o.Imin,1)+' A');
  lm.write('Motor full load '+fmt(o.I,1)+' A');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cy=180, gap=40, mx=545, R=58;
for(const s of [-1,0,1]){
  const y=cy+s*gap, xe=mx-Math.sqrt(R*R-s*s*gap*gap);
  circle(44,y,5,C.ink,'none');
  line(49,y,262,y,C.ink,2.5);
  box(130,y-9,46,18,C.ink,'none',0);
  line(262,y-12,262,y+12,C.ink,3);
  line(275,y-12,275,y+12,C.ink,3);
  path([[275,y],[364,y],[364,y-14],[386,y-14],[386,y],[xe,y]],C.ink,2.5);
}
box(348,cy-gap-26,54,2*gap+44,C.dim,'none',0);
circle(mx,cy,R,C.ink,'none');
text('M',mx,cy+9,C.ink,28,'center');
text('Fuses',153,cy-82,C.ink,17,'center');
text('Contactor',268,cy-82,C.ink,17,'center');
text('Overload relay',375,cy-82,C.ink,17,'center');
text('Motor '+fmt(o.I,1)+' A',mx,cy-82,C.a,17,'center');
text('Supply '+fmt(v.V,0)+' V',38,cy+80,C.dim,17);
line(176,cy+58,176,cy+134,C.dim,1);
line(487,cy+58,487,cy+134,C.dim,1);
dim(176,cy+126,487,cy+126,'Conductors: at least '+fmt(o.Imin,1)+' A');
const ok=o.r>=125;
text('Chosen conductor '+fmt(v.Ic,0)+' A: '+(ok?'large enough':'too small'),320,376,ok?C.d:C.c,20,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=70, x1=600, y0=335, u=40;
const p=Math.min(1,(t%8)/7);
const f=s=>1+5/(1+Math.exp((s-0.5)/0.05));
const X=s=>x0+(x1-x0)*s, Y=m=>y0-u*m;
arrow(x0,y0,x0,72,C.ink,2);
arrow(x0,y0,x1+12,y0,C.ink,2);
const all=[], done=[];
for(let i=0;i<=120;i++){const s=i/120; all.push([X(s),Y(f(s))]); if(s<=p) done.push([X(s),Y(f(s))]);}
done.push([X(p),Y(f(p))]);
path(all,C.grid,3);
if(done.length>1) path(done,C.c,4);
line(X(p),y0,X(p),Y(f(p)),C.dim,1);
circle(X(p),Y(f(p)),7,C.ink,C.c);
text('Line current now: '+fmt(o.I*f(p),0)+' A',320,40,C.ink,20,'center');
text('Starting '+fmt(o.Ist,0)+' A',x0+16,Y(6)-14,C.c,17);
text('Full load '+fmt(o.I,1)+' A',x1,Y(1)-16,C.b,17,'right');
text('Time after switching on',335,y0+34,C.dim,17,'center');
// shaft end, speeding up as the current falls
const mx=515, my=135, R=44;
const ang=55*(p<0.55?p*p/1.1:p-0.275)+(p>=1?((t%8)-7)*55/7:0);
circle(mx,my,R,C.ink,C.steel);
circle(mx,my,13,C.ink,C.paper);
for(let i=0;i<3;i++){
  const a=ang+i*2*Math.PI/3;
  line(mx+15*Math.cos(a),my+15*Math.sin(a),mx+38*Math.cos(a),my+38*Math.sin(a),i===0?C.a:C.ink,5);
}
text('Motor shaft',mx,my+R+26,C.dim,17,'center');
};
