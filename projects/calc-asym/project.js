window.PROJECT={
 "title": "Asymmetrical fault current: AC plus a fading DC part",
 "summary": "A short circuit near a generator gives a large AC current. For the first few cycles, a DC part can be added on top. This page finds the total rms current at a chosen time after the fault.",
 "hero": {
  "title": "The equipment",
  "text": "Three copper bars carry current from the generator, through current sensors and a circuit breaker. At the far end, one bar joins all three phases and makes a bolted fault. The moving dots show the current swinging back and forth."
 },
 "drawing": {
  "title": "The circuit for one phase",
  "text": "When the fault closes, only the reactance and a small resistance limit the current. The ratio of the two decides how long the DC part lasts."
 },
 "motion": {
  "title": "Current after the fault",
  "text": "The current must start at zero, so a DC part appears and lifts the whole wave. As it fades, the wave settles evenly around the zero line. Each tick is one cycle."
 },
 "graph": {
  "title": "Waiting lowers the current",
  "text": "The rms current is highest at the moment of the fault. It then falls towards the AC value as the DC part fades."
 },
 "inputs": [
  {
   "key": "X",
   "label": "Total subtransient reactance",
   "unit": "pu",
   "min": 0.08,
   "max": 0.3,
   "step": 0.01,
   "value": 0.16
  },
  {
   "key": "XR",
   "label": "X/R ratio",
   "unit": "",
   "min": 5,
   "max": 50,
   "step": 1,
   "value": 28
  },
  {
   "key": "n",
   "label": "Time after the fault",
   "unit": "cycles",
   "min": 0,
   "max": 6,
   "step": 0.1,
   "value": 1.5
  },
  {
   "key": "S",
   "label": "Base power",
   "unit": "MVA",
   "min": 50,
   "max": 200,
   "step": 10,
   "value": 120
  },
  {
   "key": "V",
   "label": "Base voltage (line to line)",
   "unit": "kV",
   "min": 11,
   "max": 24,
   "step": 0.5,
   "value": 15
  }
 ],
 "outputs": [
  {
   "key": "Ib",
   "label": "Base current",
   "unit": "kA",
   "digits": 2
  },
  {
   "key": "Iac",
   "label": "AC part, rms",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "Idc",
   "label": "DC part at the chosen time",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "K",
   "label": "Asymmetry factor",
   "unit": "",
   "digits": 3
  },
  {
   "key": "Ia",
   "label": "Total rms current",
   "unit": "kA",
   "digits": 1
  }
 ],
 "assumptions": "The fault is a bolted three-phase fault, and the voltage before it is 1.0 pu. The frequency is 60 Hz, so one cycle lasts 16.7 ms. The fault starts at the instant that gives the largest DC part in one phase. The reactance stays constant, and resistance is ignored when finding the size of the AC part.",
 "steps": [
  {
   "title": "Base current",
   "text": "This turns per-unit current into kA. MVA divided by kV gives kA directly.",
   "tex": "I_b=\\frac{S_b}{\\sqrt{3}\\,V_b}",
   "key": "Ib"
  },
  {
   "title": "AC part",
   "text": "The voltage before the fault is 1.0 pu. Divide it by the reactance, then multiply by the base current.",
   "tex": "I_{ac}=\\frac{1.0}{X''}\\,I_b",
   "key": "Iac"
  },
  {
   "title": "DC part",
   "text": "It starts at the peak of the AC wave and fades with time. Here n is the time in cycles.",
   "tex": "I_{dc}=\\sqrt{2}\\,I_{ac}\\,e^{-2\\pi n/(X/R)}",
   "key": "Idc"
  },
  {
   "title": "Asymmetry factor",
   "text": "This shows how much the DC part raises the rms current. It can never be more than the square root of 3.",
   "tex": "K=\\sqrt{1+2e^{-4\\pi n/(X/R)}}",
   "key": "K"
  },
  {
   "title": "Total rms current",
   "text": "Multiply the AC part by the factor. The result equals the AC and DC parts combined as squares.",
   "tex": "I_{rms}=K\\,I_{ac}=\\sqrt{I_{ac}^2+I_{dc}^2}",
   "key": "Ia"
  }
 ],
 "plot": {
  "x": "n",
  "y": "Ia"
 },
 "cases": [
  {
   "name": "Moment of the fault",
   "set": {
    "n": 0,
    "XR": 28
   },
   "text": "The DC part is at its largest, so the factor is 1.732."
  },
  {
   "name": "Slow fading",
   "set": {
    "n": 3,
    "XR": 50
   },
   "text": "With a high X/R ratio, the DC part is still large after 3 cycles."
  },
  {
   "name": "DC part gone",
   "set": {
    "n": 5,
    "XR": 8
   },
   "text": "With a low X/R ratio, almost only the AC part is left after 5 cycles."
  }
 ],
 "verdict": [
  {
   "when": [
    "K",
    ">=",
    1.4
   ],
   "text": "The DC part is large and raises the rms current by 40% or more.",
   "tone": "bad"
  },
  {
   "when": [
    "K",
    ">=",
    1.05
   ],
   "text": "The DC part has faded, but it still adds at least 5% to the rms current.",
   "tone": "bad"
  },
  {
   "text": "The DC part is almost gone, so the total is close to the AC value.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using 2π in the exponent of the asymmetry factor. The DC current is squared, so the exponent needs 4π.",
  "Adding the AC rms value and the DC value directly. They combine as the square root of the sum of squares.",
  "Putting the time in seconds into a formula that needs cycles."
 ],
 "limits": "In a real generator, the reactance rises after the first cycles, so the AC part also falls with time. The three phases have different DC parts, and this result is for the worst phase. At low X/R ratios, the resistance makes the AC part slightly smaller than shown."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Ib=v.S/(Math.sqrt(3)*v.V);
const Iac=Ib*1.0/v.X;
const Idc=Math.SQRT2*Iac*Math.exp(-2*Math.PI*v.n/v.XR);
const K=Math.sqrt(1+2*Math.exp(-4*Math.PI*v.n/v.XR));
const Ia=K*Iac;
return {Ib,Iac,Idc,K,Ia};
};

window.PROJECT.model=function(k,v,o){
k.view(0.45,0.5,1);
const zs=[-0.8,0,0.8];
k.box(7.7,0.2,3.2,'concrete',-0.15,-1.5,0);
k.cyl(0.9,1.9,'blue',-2.4,-0.3,0,'x');
for(let i=0;i<24;i++){
  const a=i*Math.PI/12, f=k.group(-2.4,-0.3,0); f.rotation.x=a;
  k.box(1.7,0.1,0.04,'blue',0,0.93,0,f);
}
for(const x of [-3.4,-1.4]) k.cyl(0.99,0.14,'darkSteel',x,-0.3,0,'x');
k.cyl(0.36,0.16,'steel',-1.28,-0.3,0,'x');
for(let i=0;i<10;i++){const a=i*Math.PI/5; k.cyl(0.05,0.08,'steel',-1.3,-0.3+0.82*Math.cos(a),0.82*Math.sin(a),'x');}
for(const z of [-0.6,0.6]){
  k.box(1.6,0.5,0.35,'darkSteel',-2.4,-1.15,z);
  for(const x of [-3.05,-1.75]) k.cyl(0.06,0.1,'steel',x,-1.35,z*1.45,'y');
}
const shaft=k.group(-3.8,-0.3,0);
k.cyl(0.15,0.7,'steel',0,0,0,'x',shaft);
k.cyl(0.36,0.14,'darkSteel',-0.2,0,0,'x',shaft);
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.04,0.22,'steel',-0.2,0.26*Math.cos(a),0.26*Math.sin(a),'x',shaft);}
k.box(1,0.5,2.2,'grey',-2.2,0.8,0);
k.box(1.06,0.05,2.26,'darkSteel',-2.2,1.07,0);
for(const x of [-0.9,2.7]){
  k.box(0.16,0.14,2.1,'grey',x,0.18,0);
  for(const z of [-0.95,0.95]){k.box(0.14,1.51,0.14,'grey',x,-0.645,z); k.box(0.32,0.05,0.32,'darkSteel',x,-1.375,z);}
}
k.box(0.2,0.12,2.1,'grey',-0.25,0.4,0);
for(const z of [-0.95,0.95]) k.box(0.12,1.74,0.12,'grey',-0.25,-0.53,z);
k.box(1.5,1.3,2.3,'grey',1.3,-0.75,0);
k.box(1.56,0.06,2.36,'darkSteel',1.3,-0.1,0);
k.box(1.25,1.05,0.05,'white',1.3,-0.77,1.17);
k.box(0.06,0.3,0.08,'black',1.8,-0.75,1.23);
for(let i=0;i<5;i++) k.box(0.55,0.03,0.03,'darkSteel',1.2,-1.05-i*0.05,1.21);
k.cyl(0.06,0.06,'red',1,-0.45,1.22,'z');
k.cyl(0.06,0.06,'green',1.25,-0.45,1.22,'z');
for(const z of zs){
  k.box(2.45,0.1,0.2,'copper',-0.475,0.8,z);
  k.box(1.5,0.1,0.2,'copper',2.6,0.8,z);
  k.cyl(0.2,0.12,'white',-1.64,0.8,z,'x');
  k.cyl(0.15,0.14,'white',-1.52,0.8,z,'x');
  for(const x of [-0.9,2.7]){
    k.cyl(0.08,0.5,'white',x,0.5,z,'y');
    for(let i=0;i<3;i++) k.cyl(0.13,0.05,'white',x,0.36+i*0.14,z,'y');
    k.cyl(0.05,0.06,'steel',x,0.88,z,'y');
  }
  k.pipe(0.32,0.17,0.26,'orange',-0.25,0.8,z,'x');
  for(const x of [-0.39,-0.11]) k.ring(0.25,0.03,'black',x,0.8,z,'x');
  k.tube([[-0.1,0.52,z],[0.05,0.2,z],[0.2,-0.5,z],[0.58,-0.6,z]],0.025,'black');
  k.cyl(0.24,0.9,'white',1.3,0.8,z,'x');
  for(let i=0;i<5;i++) k.cyl(0.28,0.06,'white',0.98+i*0.16,0.8,z,'x');
  for(const x of [0.8,1.8]) k.cyl(0.2,0.14,'steel',x,0.8,z,'x');
  for(const x of [0.72,1.88]){
    k.cyl(0.08,0.84,'red',x,0.34,z,'y');
    for(let i=0;i<4;i++) k.cyl(0.13,0.05,'red',x,0.06+i*0.15,z,'y');
  }
  k.cyl(0.06,0.1,'steel',3.22,1.0,z,'y');
}
k.box(0.24,0.12,1.95,'copper',3.22,0.91,0);
const sets=zs.map(()=>k.dots(12,0.055,'glow:#ffb020'));
k.label('Generator',-2.6,0.1,0.85);
k.label('Current sensor',-0.25,0.85,1.12);
k.label('Vacuum interrupter',1.3,0.85,1.08);
k.label('Bolted fault',3.22,0.97,0.5);
const cur=k.label('',2.3,0.8,0.9);
return (t,v,o)=>{
  shaft.rotation.x=t*3;
  const c=(t*0.7)%8, w=2*Math.PI*c, e=Math.exp(-w/v.XR);
  sets.forEach((ds,j)=>{
    const ph=j*2*Math.PI/3;
    const i=Math.cos(ph)*e-Math.cos(w-ph);
    ds.forEach((d,q)=>{d.position.set(-0.95+q*0.32+0.22*i,0.9,zs[j]);});
  });
  cur.write('Total rms '+fmt(o.Ia,1)+' kA');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const L=110,R=540,T=150,B=320,my=235;
const closed=(t%5)>1.5;
text('One phase of the faulted circuit',30,42,C.ink,20);
line(L,T,190,T,C.ink,2.5);
ctx.beginPath(); ctx.moveTo(190,T);
for(let i=0;i<4;i++) ctx.arc(202.5+i*25,T,12.5,Math.PI,2*Math.PI);
ctx.strokeStyle=C.b; ctx.lineWidth=3; ctx.stroke();
line(290,T,360,T,C.ink,2.5);
const z=[[360,T]];
for(let i=0;i<6;i++) z.push([367+i*14,T+(i%2?12:-12)]);
z.push([444,T]);
path(z,C.a,3);
line(444,T,R,T,C.ink,2.5);
line(R,T,R,200,C.ink,2.5);
line(R,270,R,B,C.ink,2.5);
line(R,B,L,B,C.ink,2.5);
line(L,B,L,my+34,C.ink,2.5);
line(L,my-34,L,T,C.ink,2.5);
circle(L,my,34,C.ink,'none');
wave(L-18,my,36,10,0,1,C.ink);
if(closed) line(R,265,R,205,C.c,4); else line(R,265,R+28,212,C.c,4);
circle(R,205,5,C.ink,C.paper);
circle(R,265,5,C.ink,C.paper);
text('X″ = '+fmt(v.X,2)+' pu',240,115,C.b,18,'center');
text('R = '+fmt(v.X/v.XR,4)+' pu',402,115,C.a,18,'center');
text('1.0 pu',156,241,C.ink,18);
text('Fault closes here',518,241,C.c,17,'right');
text('Neutral',325,306,C.dim,16,'center');
if(closed) arrow(400,342,250,342,C.b,3);
text('AC part: '+fmt(o.Iac,1)+' kA rms',325,370,C.b,18,'center');
text('DC part time constant: '+fmt(v.XR/(2*Math.PI),1)+' cycles',325,397,C.a,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=70, sx=85, y0=250, sy=74, TP=2*Math.PI;
const dc=c=>Math.exp(-TP*c/v.XR);
const cur=c=>dc(c)-Math.cos(TP*c);
const now=Math.min(6,(t*0.8)%7.5);
text('Current in the phase with the largest DC part',30,36,C.ink,19);
line(30,62,54,62,C.b,4); text('Total current',62,68,C.b,17);
line(190,62,214,62,C.a,4); text('DC part',222,68,C.a,17);
text('First peak: about '+fmt(Math.SQRT2*o.Iac*(1+dc(0.5)),0)+' kA',610,68,C.dim,17,'right');
line(x0,95,x0,335,C.dim,1.5);
line(x0,y0,x0+6*sx+15,y0,C.dim,1.5);
for(let i=1;i<=6;i++) line(x0+i*sx,y0-5,x0+i*sx,y0+5,C.dim,1.5);
const all=[], done=[], d=[];
for(let i=0;i<=360;i++){
  const c=i/60, x=x0+c*sx, y=y0-sy*cur(c);
  all.push([x,y]);
  if(c<=now) done.push([x,y]);
  if(i%4===0) d.push([x,y0-sy*dc(c)]);
}
path(all,C.grid,2);
path(d,C.a,3);
const px=x0+now*sx, py=y0-sy*cur(now);
done.push([px,py]);
if(done.length>1) path(done,C.b,3);
circle(px,py,7,C.ink,C.b);
const cx=x0+v.n*sx;
line(cx,92,cx,336,C.d,2);
circle(cx,y0-sy*cur(v.n),5,C.d,C.paper);
text('Chosen time: '+fmt(v.n,1)+' cycles',Math.max(130,Math.min(510,cx)),358,C.d,17,'center');
text('Total rms at that time: '+fmt(o.Ia,1)+' kA',320,392,C.ink,19,'center');
};
