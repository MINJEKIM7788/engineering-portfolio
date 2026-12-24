window.PROJECT={
 "title": "Power factor correction with a capacitor bank",
 "summary": "Motors draw reactive power as well as real power, and this makes the supply current larger. This page sizes a capacitor bank that supplies part of the reactive power next to the load.",
 "hero": {
  "title": "The equipment",
  "text": "The cabinet holds four groups of three capacitors, each switched by its own contactor. Orange dots show real power going to the motor. Blue dots show reactive power moving back and forth between the capacitors and the motor."
 },
 "drawing": {
  "title": "The power triangle",
  "text": "The flat side is real power and the upright side is reactive power. The capacitors remove the blue part, so the sloping side, which is the apparent power, gets shorter."
 },
 "motion": {
  "title": "Current moves closer to voltage",
  "text": "The waves show one phase of the supply, slowed down. As the capacitors are connected, the supply current gets smaller and its delay behind the voltage shrinks."
 },
 "graph": {
  "title": "The last steps need the most capacitors",
  "text": "The curve gets steeper as the target power factor comes close to 1. Each small gain there needs a larger increase in bank size."
 },
 "inputs": [
  {
   "key": "P",
   "label": "Real power of the load",
   "unit": "kW",
   "min": 50,
   "max": 600,
   "step": 10,
   "value": 260
  },
  {
   "key": "pf1",
   "label": "Power factor now (lagging)",
   "unit": "",
   "min": 0.6,
   "max": 0.88,
   "step": 0.01,
   "value": 0.72
  },
  {
   "key": "pf2",
   "label": "Target power factor (lagging)",
   "unit": "",
   "min": 0.9,
   "max": 1,
   "step": 0.01,
   "value": 0.96
  },
  {
   "key": "VLL",
   "label": "Line-to-line voltage",
   "unit": "V",
   "min": 380,
   "max": 690,
   "step": 5,
   "value": 415
  },
  {
   "key": "f",
   "label": "Supply frequency",
   "unit": "Hz",
   "min": 50,
   "max": 60,
   "step": 10,
   "value": 50
  }
 ],
 "outputs": [
  {
   "key": "Q1",
   "label": "Reactive power of the load",
   "unit": "kvar",
   "digits": 0
  },
  {
   "key": "Qc",
   "label": "Capacitor bank size",
   "unit": "kvar",
   "digits": 0
  },
  {
   "key": "Cph",
   "label": "Capacitance per phase",
   "unit": "µF",
   "digits": 0
  },
  {
   "key": "I1",
   "label": "Supply current before",
   "unit": "A",
   "digits": 0
  },
  {
   "key": "I2",
   "label": "Supply current after",
   "unit": "A",
   "digits": 0
  }
 ],
 "assumptions": "The load is balanced, three-phase and lagging. The bank is connected in star (Y), so each phase capacitance sees the line-to-line voltage divided by √3. Voltage and current are pure sine waves, the supply voltage stays constant and the capacitors have no losses.",
 "steps": [
  {
   "title": "Reactive power of the load",
   "text": "The power factor gives the angle, and the angle links real power to reactive power.",
   "tex": "Q_1=P\\tan(\\cos^{-1}\\mathrm{pf}_1)",
   "key": "Q1"
  },
  {
   "title": "Capacitor bank size",
   "text": "The bank supplies the difference between the reactive power now and the amount allowed at the target.",
   "tex": "Q_C=Q_1-P\\tan(\\cos^{-1}\\mathrm{pf}_2)",
   "key": "Qc"
  },
  {
   "title": "Capacitance per phase",
   "text": "Each phase gives one third of the bank size. The factor of one billion converts from kvar to µF.",
   "tex": "C=\\frac{Q_C/3}{2\\pi f\\,(V_{LL}/\\sqrt{3})^2}\\times 10^{9}",
   "key": "Cph"
  },
  {
   "title": "Supply current before",
   "text": "A low power factor means more current for the same real power.",
   "tex": "I_1=\\frac{1000\\,P}{\\sqrt{3}\\,V_{LL}\\,\\mathrm{pf}_1}",
   "key": "I1"
  },
  {
   "title": "Supply current after",
   "text": "The real power is the same, but the higher power factor lowers the current.",
   "tex": "I_2=\\frac{1000\\,P}{\\sqrt{3}\\,V_{LL}\\,\\mathrm{pf}_2}",
   "key": "I2"
  }
 ],
 "plot": {
  "x": "pf2",
  "y": "Qc"
 },
 "cases": [
  {
   "name": "Poor power factor",
   "set": {
    "pf1": 0.6
   },
   "text": "The load needs much more reactive power, so the bank must be larger."
  },
  {
   "name": "Target of exactly 1",
   "set": {
    "pf2": 1
   },
   "text": "The bank supplies all the reactive power of the load."
  },
  {
   "name": "Higher voltage",
   "set": {
    "VLL": 690
   },
   "text": "The bank size in kvar stays the same, but the current and the capacitance are lower."
  }
 ],
 "verdict": [
  {
   "when": [
    "pf2",
    ">",
    0.98
   ],
   "text": "The target is very close to 1, so a fixed bank could make the power factor leading when the load drops.",
   "tone": "bad"
  },
  {
   "when": [
    "pf2",
    "<",
    0.95
   ],
   "text": "The current is lower, but the supply still carries a clear amount of reactive power.",
   "tone": "bad"
  },
  {
   "text": "The supply current is lower and the power factor stays on the lagging side at this load.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using P times sin θ for reactive power. When real power is known, the correct form is P times tan θ.",
  "Putting the whole bank size on one capacitor. Each phase supplies only one third of it.",
  "Using the line-to-line voltage across a star-connected capacitor. It sees that voltage divided by √3."
 ],
 "limits": "Harmonics, resonance with the supply, switching surges and capacitor tolerance are left out. A real bank is built from standard sizes and is often switched in steps as the load changes."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Q1=v.P*Math.tan(Math.acos(v.pf1));
const Q2=v.P*Math.tan(Math.acos(Math.min(1,v.pf2)));
const Qc=Q1-Q2;
const Vph=v.VLL/Math.sqrt(3);
const Cph=(Qc*1000/3)/(2*Math.PI*v.f*Vph*Vph)*1e6;
const I1=v.P*1000/(Math.sqrt(3)*v.VLL*v.pf1);
const I2=v.P*1000/(Math.sqrt(3)*v.VLL*v.pf2);
return {Q1:Q1,Qc:Qc,Cph:Cph,I1:I1,I2:I2};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.3,1);
const ph=['red','yellow','blue'];
k.box(7,0.2,2.4,'concrete',0.1,-1.7,0);
k.box(3.5,0.14,1.3,'darkSteel',-1.3,-1.53,0);
k.box(3.4,3,0.06,'grey',-1.3,0,-0.6);
k.box(0.05,2.95,1.15,'grey',-3.0,0,0);
k.box(3.5,0.08,1.3,'grey',-1.3,1.53,0);
for(const x of [-2.98,0.38]){ for(const z of [-0.57,0.57]){ k.box(0.09,3,0.09,'darkSteel',x,0,z); } }
const rowY=[0,-0.93];
for(let s=0;s<2;s++){
  const y=rowY[s];
  k.box(3.3,0.04,0.8,'steel',-1.3,y-0.35,0.1);
  for(let j=0;j<6;j++){
    const x=-1.3+(j-2.5)*0.52, n=j%3;
    k.cyl(0.21,0.66,'steel',x,y,0.1,'y');
    k.cyl(0.214,0.1,ph[n],x,y+0.12,0.1,'y');
    for(const z of [0,0.2]){ k.cone(0.055,0.03,0.16,'white',x,y+0.4,z,'y'); }
    const xc=(j<3?-2.08:-0.52)+(s===1?0.36:-0.36)+(n-1)*0.14;
    if(s===0){ k.tube([[x,0.46,0],[x,0.53,-0.15],[xc,0.57,-0.34],[xc,0.66,-0.38]],0.02,ph[n]); }
    else { k.tube([[x,y+0.46,0],[x+0.26,y+0.47,-0.42],[x+0.26,0.44,-0.46],[xc,0.56,-0.42],[xc,0.66,-0.38]],0.02,ph[n]); }
  }
  for(const x of [-2.08,-0.52]){ k.box(1.2,0.03,0.07,'copper',x,y+0.48,0.2); }
}
const bz=[-0.45,-0.3,-0.15];
for(const x of [-2.44,-1.72,-0.88,-0.16]){
  k.box(0.52,0.4,0.3,'black',x,0.85,-0.4);
  k.box(0.34,0.22,0.12,'grey',x,0.85,-0.2);
  for(let n=0;n<3;n++){
    const xx=x+(n-1)*0.14;
    k.tube([[xx,1.04,-0.3],[xx,1.2,(bz[n]-0.3)/2],[xx,1.36,bz[n]]],0.02,'copper');
  }
}
for(let n=0;n<3;n++){ k.box(3.1,0.07,0.04,'copper',-1.3,1.36,bz[n]); }
k.box(5.1,0.03,0.62,'steel',-0.85,1.78,0);
for(const z of [-0.31,0.31]){ k.box(5.1,0.1,0.03,'steel',-0.85,1.81,z); }
for(const x of [-2.7,-0.1]){ k.box(0.08,0.2,0.5,'darkSteel',x,1.67,0); }
k.box(0.1,3.36,0.1,'darkSteel',0.85,0.08,-0.4);
for(let n=0;n<3;n++){
  const z=(n-1)*0.15, xd=1.88+n*0.12;
  k.tube([[-3.4,1.84,z],[-1,1.84,z],[1.5,1.84,z],[xd-0.08,1.76,z*0.8],[xd,1.45,z*0.6],[xd,0.17,z*0.5]],0.045,ph[n]);
  k.tube([[-1.44+n*0.14,1.84,z],[-1.44+n*0.14,1.6,z],[-1.44+n*0.14,1.36,bz[n]]],0.035,ph[n]);
}
const my=-0.75;
k.cyl(0.55,1.4,'blue',2,my,0,'x');
for(let i=0;i<10;i++){
  const fin=k.group(2,my,0);
  fin.rotation.x=i*Math.PI/5;
  k.box(1.26,0.12,0.04,'blue',0,0.58,0,fin);
}
for(const x of [1.32,2.68]){ k.cyl(0.63,0.1,'darkSteel',x,my,0,'x'); }
k.cyl(0.56,0.26,'darkSteel',1.14,my,0,'x');
k.cyl(0.22,0.1,'steel',2.76,my,0,'x');
k.box(1.1,0.3,0.6,'darkSteel',2,-1.42,0);
for(const z of [-0.45,0.45]){
  k.box(1.2,0.1,0.34,'darkSteel',2,-1.55,z);
  for(const x of [1.55,2.45]){ k.cyl(0.05,0.08,'steel',x,-1.47,z,'y'); }
}
k.box(0.56,0.32,0.46,'grey',2,0.01,0);
const rot=k.group(3.02,my,0);
k.cyl(0.1,0.6,'steel',0,0,0,'x',rot);
k.cyl(0.32,0.14,'steel',0.2,0,0,'x',rot);
for(let i=0;i<4;i++){const a=i*Math.PI/2; k.cyl(0.04,0.08,'black',0.29,0.22*Math.cos(a),0.22*Math.sin(a),'x',rot);}
const real=k.dots(10,0.055,'orange');
const reac=k.dots(8,0.055,'blue');
const along=(d,s,x0,z)=>{
  const a=2-x0, q=s*(a+1.6);
  if(q<a){ d.position.set(x0+q,1.95,z); } else { d.position.set(2,1.95-(q-a),z+0.12); }
};
const cur=k.label('',-3.2,1.84,0.15);
k.label('Contactors',-2.44,0.85,-0.13);
const bank=k.label('',-2.6,-0.93,0.31);
k.label('Motor load',2.2,-0.6,0.6);
return (t,v,o)=>{
  rot.rotation.x=t*5;
  real.forEach((d,i)=>along(d,(t*0.12+i/real.length)%1,-3.4,0.02));
  const show=Math.max(3,Math.round(reac.length*Math.min(1,o.Qc/Math.max(1,o.Q1))));
  reac.forEach((d,i)=>{
    d.visible=i<show;
    const s=0.09+0.82*(i+0.5)/show+0.08*Math.sin(t*2.4);
    along(d,Math.max(0,Math.min(1,s)),-1.3,0.22);
  });
  cur.write('Supply current '+fmt(o.I2,0)+' A');
  bank.write('Capacitors '+fmt(o.Qc,0)+' kvar');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=60, y0=340;
const Q2=Math.max(0,o.Q1-o.Qc);
const sc=Math.min(380/v.P,262/o.Q1);
const w=v.P*sc, h1=o.Q1*sc, h2=Q2*sc, xr=x0+w;
text('Power triangle, drawn to scale',40,40,C.ink,20);
text('Before: '+fmt(v.P/v.pf1,0)+' kVA',40,72,C.c,17);
text('After: '+fmt(v.P/v.pf2,0)+' kVA',40,97,C.d,17);
path([[x0,y0],[xr,y0-h2],[xr,y0-h1],[x0,y0]],'none',1,'rgba(60,120,210,0.12)');
if(h2>1) path([[x0,y0],[xr,y0],[xr,y0-h2],[x0,y0]],'none',1,'rgba(60,160,90,0.14)');
const a1=Math.acos(v.pf1), a2=Math.acos(Math.min(1,v.pf2));
ctx.lineWidth=2;
ctx.strokeStyle=C.c; ctx.beginPath(); ctx.arc(x0,y0,62,-a1,0); ctx.stroke();
ctx.strokeStyle=C.d; ctx.beginPath(); ctx.arc(x0,y0,92,-a2,0); ctx.stroke();
line(x0,y0,xr,y0,C.ink,3);
line(xr,y0,xr,y0-h2,C.dim,3);
line(x0,y0,xr,y0-h1,C.c,3);
line(x0,y0,xr,y0-h2,C.d,3);
arrow(xr,y0-h1,xr,y0-h2,C.b,3);
dim(xr+28,y0-h1,xr+28,y0-h2,'');
text('Qc = '+fmt(o.Qc,0)+' kvar',xr+44,y0-h2-(h1-h2)/2+6,C.b,18);
if(h2>14) dim(xr+28,y0-h2,xr+28,y0,'');
text('Left = '+fmt(Q2,0)+' kvar',xr+44,y0-h2/2+6,C.dim,17);
dim(x0,366,xr,366,'');
text('P = '+fmt(v.P,0)+' kW, unchanged',x0+w/2,393,C.ink,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const b=Math.max(0,Math.min(1,((t%10)-2)/4));
const Q=Math.max(0,o.Q1-b*o.Qc);
const phi=Math.atan2(Q,v.P);
const I=Math.sqrt(v.P*v.P+Q*Q)*1000/(Math.sqrt(3)*v.VLL);
const L=40, R=600, y=168, per=280, th=t*1.2;
text('Capacitors connected: '+fmt(b*100,0)+'%',320,44,C.ink,20,'center');
const frac=(((-th)%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/(2*Math.PI);
for(let n=0;n<2;n++){
  const xa=L+frac*per+n*per, xb=Math.min(R,xa+phi/(2*Math.PI)*per);
  if(xb-xa>0.5){
    box(xa,y-92,xb-xa,184,'none','rgba(210,60,50,0.16)',0);
    line(xa,y-92,xa,y+92,C.c,1);
    line(xb,y-92,xb,y+92,C.c,1);
  }
}
line(L,y,R,y,C.dim,1.5);
const pv=[], pi=[], amp=74*I/o.I1;
for(let x=L;x<=R;x+=4){
  const a=(x-L)/per*2*Math.PI+th;
  pv.push([x,y-86*Math.sin(a)]);
  pi.push([x,y-amp*Math.sin(a-phi)]);
}
path(pv,C.ink,2.5);
path(pi,C.a,4);
text('Voltage',40,290,C.ink,17);
text('Supply current',130,290,C.a,17);
text('Lag '+fmt(phi*180/Math.PI,1)+'°',600,290,C.c,17,'right');
text('Current',40,335,C.a,17);
box(170,320,290,20,'none','#e3e6ea',4);
box(170,320,Math.max(8,290*Math.min(1,I/o.I1)),20,'none',C.a,4);
text(fmt(I,0)+' A',472,336,C.a,17);
text('Reactive power',40,375,C.b,17);
box(170,360,290,20,'none','#e3e6ea',4);
if(Q/o.Q1>0.03) box(170,360,290*Math.min(1,Q/o.Q1),20,'none',C.b,4);
text(fmt(Q,0)+' kvar',472,376,C.b,17);
};
