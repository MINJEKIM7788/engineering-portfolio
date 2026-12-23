window.PROJECT={
 "title": "Single line-to-ground fault: how much current flows",
 "summary": "One phase of a power system touches ground, and a large current flows back to the transformer through the ground. This page shows how the system reactances set the size of that current.",
 "hero": {
  "title": "The equipment",
  "text": "The front phase flashes over to its steel support, and the moving dots mark the path back to the transformer neutral. The soil is cut away at the front to show the buried ground conductor. The real current alternates, so the dots show the path only."
 },
 "drawing": {
  "title": "The circuit behind the fault",
  "text": "X1, X2 and X0 are the positive, negative and zero sequence reactances. For this fault they join in one series loop, so the same current flows through all of them. The fault reactance counts three times."
 },
 "motion": {
  "title": "Why only one phase carries fault current",
  "text": "Blue, green and orange arrows are the positive, negative and zero sequence currents. In phase a they line up and add. In phase b they close a triangle and cancel, and phase c does the same. The bars compare both fault types with the same fault reactance."
 },
 "graph": {
  "title": "Effect of the zero sequence reactance",
  "text": "The fault current falls as X0 rises from zero. A solidly grounded transformer near the fault often gives a low X0, so the ground fault current there can be high."
 },
 "inputs": [
  {
   "key": "X1",
   "label": "Positive sequence reactance X1",
   "unit": "pu",
   "min": 0.08,
   "max": 0.3,
   "step": 0.01,
   "value": 0.16
  },
  {
   "key": "X2",
   "label": "Negative sequence reactance X2",
   "unit": "pu",
   "min": 0.08,
   "max": 0.3,
   "step": 0.01,
   "value": 0.17
  },
  {
   "key": "X0",
   "label": "Zero sequence reactance X0",
   "unit": "pu",
   "min": 0,
   "max": 0.5,
   "step": 0.01,
   "value": 0.12
  },
  {
   "key": "Xf",
   "label": "Fault reactance Xf",
   "unit": "pu",
   "min": 0,
   "max": 0.1,
   "step": 0.01,
   "value": 0.02
  },
  {
   "key": "Vb",
   "label": "Line voltage base (100 MVA base)",
   "unit": "kV",
   "min": 66,
   "max": 400,
   "step": 2,
   "value": 220
  }
 ],
 "outputs": [
  {
   "key": "Xs",
   "label": "Total loop reactance",
   "unit": "pu",
   "digits": 2
  },
  {
   "key": "I1",
   "label": "Each sequence current",
   "unit": "pu",
   "digits": 2
  },
  {
   "key": "Ib",
   "label": "Base current at 100 MVA",
   "unit": "A",
   "digits": 0
  },
  {
   "key": "If",
   "label": "Ground fault current",
   "unit": "kA",
   "digits": 2
  },
  {
   "key": "I3",
   "label": "Three-phase fault current, same Xf",
   "unit": "kA",
   "digits": 2
  }
 ],
 "assumptions": "The power base is 100 MVA, three-phase, and the voltage before the fault is 1.0 pu. Per unit (pu) values are shares of these base values. The three-phase fault used for comparison has the same fault reactance Xf in each phase.",
 "steps": [
  {
   "title": "Total reactance",
   "text": "The three sequence networks are in series. The fault reactance carries all three sequence currents, so it appears as three times Xf.",
   "tex": "X_s=X_1+X_2+X_0+3X_f",
   "key": "Xs"
  },
  {
   "title": "Sequence current",
   "text": "One current flows around the whole loop.",
   "tex": "I_{a1}=I_{a2}=I_{a0}=\\frac{V_{pre}}{X_s}",
   "key": "I1"
  },
  {
   "title": "Base current",
   "text": "This value turns per unit current into amperes. The power base is 100 MVA.",
   "tex": "I_{base}=\\frac{S_{base}}{\\sqrt{3}\\,V_{base}}",
   "key": "Ib"
  },
  {
   "title": "Ground fault current",
   "text": "The phase current is the sum of three equal sequence currents.",
   "tex": "I_f=3\\,I_{a1}\\,I_{base}",
   "key": "If"
  },
  {
   "title": "Three-phase fault",
   "text": "A balanced fault uses only the positive sequence network. The same fault reactance is included, so the two currents can be compared.",
   "tex": "I_{3\\phi}=\\frac{V_{pre}}{X_1+X_f}\\,I_{base}",
   "key": "I3"
  }
 ],
 "plot": {
  "x": "X0",
  "y": "If"
 },
 "limits": "Resistance, load current and the short DC offset at the start of a fault are left out. The result is the steady RMS current for the given reactances. Real protection settings need a full system study.",
 "cases": [
  {
   "name": "Strong ground path",
   "set": {
    "X0": 0.05,
    "Xf": 0
   },
   "text": "Current returns easily through the ground."
  },
  {
   "name": "Weak ground path",
   "set": {
    "X0": 0.5
   },
   "text": "A high zero sequence reactance holds the current back."
  },
  {
   "name": "Fault through a tree",
   "set": {
    "Xf": 0.1
   },
   "text": "The object in the path limits the current."
  }
 ],
 "verdict": [
  {
   "when": [
    "If",
    ">",
    "I3"
   ],
   "text": "Here the ground fault is larger than a three-phase fault, so the breaker must be chosen for it.",
   "tone": "bad"
  },
  {
   "text": "Here a three-phase fault gives the larger current, but this ground fault must still be detected.",
   "tone": "ok"
  }
 ],
 "real": [
  "This is the most common fault on transmission lines. Sources give about 65% to 80% of all faults."
 ],
 "mistakes": [
  "Using the fault reactance once. It carries all three sequence currents, so it counts three times.",
  "Assuming a three-phase fault is always the largest."
 ],
 "sources": [
  [
   "IEEE, power system faults",
   "https://technav.ieee.org/topic/power-system-faults/",
   "how common each fault is"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Sb=100, Vpre=1;
const Xs=v.X1+v.X2+v.X0+3*v.Xf;
const I1=Vpre/Xs;
const Ib=Sb*1000/(Math.sqrt(3)*v.Vb);
const If=3*I1*Ib/1000;
const I3=Vpre/(v.X1+v.Xf)*Ib/1000;
return {Xs,I1,Ib,If,I3};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.42,1);
const ph=[-0.9,0,0.9];
// one continuous soil block, top at y = -1.72, cut face at z = 1.5
k.box(7.6,0.78,2.88,'wood',-0.5,-2.11,-0.06);
// front layer of soil, left open where the conductor lies
k.box(7.6,0.3,0.12,'wood',-0.5,-2.35,1.44);
k.box(1.5,0.48,0.12,'wood',-3.55,-1.96,1.44);
k.box(5.1,0.28,0.12,'wood',-0.05,-1.86,1.44);
k.box(0.6,0.48,0.12,'wood',3.0,-1.96,1.44);
// dark backfill behind the conductor
k.box(5.5,0.2,0.02,'rubber',-0.05,-2.1,1.385);
for(const x of [-2.7,2.6]) k.box(0.2,0.28,0.02,'rubber',x,-1.86,1.385);
// stones in the cut face
for(let i=0;i<40;i++){
  const x=-4.2+i*0.187, up=i%2===0;
  if(up&&(Math.abs(x+2.7)<0.17||Math.abs(x-2.6)<0.17)) continue;
  const y=up?-1.86+0.07*Math.sin(i*5):-2.36+0.08*Math.sin(i*3);
  k.sphere(0.024+0.012*Math.abs(Math.sin(i*2.1)),i%3?'grey':'concrete',x,y,1.5);
}
// concrete pads set into the soil
k.box(2.5,0.22,2.64,'concrete',-2.4,-1.71,0);
for(const x of [0.2,2.6]) k.box(0.7,0.22,2.5,'concrete',x,-1.71,0);
// transformer
k.box(1.95,0.15,2.5,'grey',-2.4,-1.525,0);
k.box(1.7,1.5,2.3,'blue',-2.4,-0.7,0);
k.box(1.82,0.08,2.42,'darkSteel',-2.4,0.09,0);
for(const x of [-2.95,-2.05]) k.box(0.07,1.4,0.06,'blue',x,-0.72,1.17);
for(let i=0;i<7;i++) for(const z of [-1.16,1.16]) k.cyl(0.035,0.05,'steel',-3.15+i*0.25,0.15,z,'y');
// two radiator banks: separate fins on a top and a bottom header pipe
for(const z of [-0.55,0.55]){
  for(const y of [-0.1,-1.26]){
    k.cyl(0.065,0.94,'steel',-3.67,y,z,'x');
    k.cyl(0.11,0.05,'darkSteel',-3.28,y,z,'x');
  }
  for(let i=0;i<7;i++) k.box(0.035,1.12,0.8,'grey',-3.42-i*0.11,-0.68,z);
}
// conservator with its pipe down to the tank
k.cyl(0.22,1.3,'grey',-3,0.72,-0.35,'z');
for(const z of [-0.98,0.28]) k.cyl(0.24,0.05,'darkSteel',-3,0.72,z,'z');
for(const z of [-0.75,0.05]) k.box(0.12,0.42,0.08,'darkSteel',-3,0.33,z);
k.cyl(0.045,0.42,'steel',-2.66,0.64,0.1,'x');
k.sphere(0.05,'steel',-2.45,0.64,0.1);
k.cyl(0.045,0.52,'steel',-2.45,0.38,0.1,'y');
k.cyl(0.1,0.05,'darkSteel',-2.45,0.155,0.1,'y');
// insulator stack helper
const stack=(x,y0,z,h,r,n)=>{
  k.cyl(r*0.5,h,'white',x,y0+h/2,z,'y');
  for(let i=0;i<n;i++) k.cone(r,r*0.55,h/n*0.6,'grey',x,y0+h*(i+0.5)/n,z,'y');
};
// high voltage bushings and flexible leads
for(const z of ph){
  k.cyl(0.17,0.18,'darkSteel',-1.9,0.22,z,'y');
  stack(-1.9,0.31,z,0.85,0.15,8);
  k.cyl(0.07,0.14,'steel',-1.9,1.23,z,'y');
  k.tube([[-1.9,1.27,z],[-1.45,1.17,z],[-0.95,1.14,z],[-0.5,1.2,z]],0.03,'copper');
}
// neutral bushing and its earthing lead
const zc=1.46, yc=-2.1;
k.cyl(0.11,0.1,'darkSteel',-2.7,0.18,0.9,'y');
stack(-2.7,0.23,0.9,0.42,0.1,4);
k.cyl(0.045,0.12,'steel',-2.7,0.7,0.9,'y');
k.tube([[-2.7,0.72,0.9],[-2.7,0.72,zc]],0.035,'copper');
k.sphere(0.04,'copper',-2.7,0.72,zc);
k.tube([[-2.7,0.72,zc],[-2.7,yc,zc]],0.035,'copper');
// standoffs and clamps: tank lid, tank wall, base frame
for(const s of [[0.09,1.21],[-0.65,1.15],[-1.525,1.25]]){
  k.cyl(0.035,zc-s[1],'darkSteel',-2.7,s[0],(zc+s[1])/2,'z');
  k.box(0.15,0.09,0.1,'brass',-2.7,s[0],zc);
}
// buried ground conductor, inside the soil section
k.tube([[-2.7,yc,zc],[2.6,yc,zc]],0.045,'copper');
for(const x of [-2.7,2.6]) k.box(0.15,0.15,0.1,'brass',x,yc,zc);
// earthing lead at the faulted support
k.tube([[2.6,yc,zc],[2.6,-1.52,zc]],0.035,'copper');
k.sphere(0.04,'copper',2.6,-1.52,zc);
k.tube([[2.6,-1.52,zc],[2.6,-1.52,1.04]],0.035,'copper');
k.sphere(0.04,'copper',2.6,-1.52,1.04);
k.tube([[2.6,-1.52,1.04],[2.6,0.05,1.04]],0.035,'copper');
for(const y of [-0.4,-1.1]) k.box(0.14,0.06,0.12,'brass',2.6,y,1.03);
// bus supports
for(const x of [0.2,2.6]){
  k.box(0.18,0.12,2.1,'steel',x,0.04,0);
  for(const z of [-0.9,0.9]){
    k.box(0.16,1.58,0.16,'steel',x,-0.81,z);
    k.box(0.42,0.05,0.42,'darkSteel',x,-1.575,z);
    for(const a of [-0.15,0.15]) for(const b of [-0.15,0.15]) k.cyl(0.025,0.08,'black',x+a,-1.52,z+b,'y');
  }
  for(const z of ph){
    k.cyl(0.13,0.05,'darkSteel',x,0.125,z,'y');
    stack(x,0.15,z,0.92,0.15,9);
    k.box(0.16,0.1,0.16,'darkSteel',x,1.11,z);
  }
}
// bus tubes
for(const z of ph){
  k.cyl(0.05,3.7,'copper',1.35,1.2,z,'x');
  for(const x of [-0.5,3.2]) k.sphere(0.07,'steel',x,1.2,z);
}
// flashover beside the insulator: straight jagged pieces, dark outline behind a bright core
const za=1.02;
const shapes=[
  [[2.92,1.15],[3.02,0.98],[2.86,0.86],[3.03,0.68],[2.84,0.54],[2.97,0.38],[2.8,0.27],[2.66,0.1]],
  [[2.92,1.15],[2.84,1.0],[3.0,0.84],[2.85,0.7],[3.04,0.52],[2.86,0.4],[2.92,0.24],[2.66,0.1]]
];
const arcs=shapes.map(pts=>{
  const g=k.group(0,0,0);
  for(const c of [[0.05,'black',-0.018,-0.018,-0.045],[0.028,'glow:#ffd000',0,0,0]]){
    const q=pts.map(p=>[p[0]+c[2],p[1]+c[3],za+c[4]]);
    for(let i=1;i<q.length;i++){
      k.tube([q[i-1],q[i]],c[0],c[1],g);
      if(i<q.length-1) k.sphere(c[0],c[1],q[i][0],q[i][1],q[i][2],g);
    }
  }
  return g;
});
// current path
const P=[[-1.9,1.27,0.9],[-1.45,1.17,0.9],[-0.95,1.14,0.9],[-0.5,1.2,0.9],[2.92,1.2,0.9]]
  .concat(shapes[0].map(p=>[p[0],p[1],za]))
  .concat([[2.6,0.04,1.04],[2.6,-1.52,1.04],[2.6,-1.52,zc],[2.6,yc,zc],[-2.7,yc,zc],[-2.7,0.72,zc],[-2.7,0.72,0.9]]);
const seg=[]; let total=0;
for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]); seg.push(d); total+=d;}
const dots=k.dots(44,0.065,'glow:#ff8a1f');
k.label('Neutral connection',-2.7,0.72,1.3);
k.label('Grounded transformer',-2.3,-0.6,1.16);
k.label('Phase a bus',3.15,1.2,0.95);
const fault=k.label('Fault to ground',2.98,0.62,1.04);
k.label('Ground conductor in soil',2.0,yc,1.5);
return (t,v,o)=>{
  const sp=0.05+0.1*Math.min(1,o.If/8);
  dots.forEach((d,i)=>{
    let s=((t*sp+i/dots.length)%1)*total, j=0;
    for(let q=0;q<seg.length-1;q++){
      if(s<=seg[q]) break;
      s-=seg[q]; j=q+1;
    }
    const f=Math.min(1,s/seg[j]), a=P[j], b=P[j+1];
    d.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);
  });
  const n=Math.floor(t*6)%2;
  arcs.forEach((a,j)=>{a.visible=(j===n);});
  fault.write('Fault current '+fmt(o.If,2)+' kA');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const top=140, bot=330, L=80, R=570;
const coil=(x,y,col,vert)=>{
  ctx.save(); ctx.translate(x,y); if(vert) ctx.rotate(Math.PI/2);
  ctx.beginPath(); ctx.moveTo(0,0);
  for(let i=0;i<4;i++) ctx.arc(12.5+25*i,0,12.5,Math.PI,2*Math.PI);
  ctx.strokeStyle=col; ctx.lineWidth=3.5; ctx.stroke(); ctx.restore();
};
text('Sequence networks in series',320,48,C.ink,20,'center');
// wires
path([[L,204],[L,top],[130,top]],C.ink,2.5);
line(230,top,270,top,C.ink,2.5);
line(370,top,410,top,C.ink,2.5);
path([[510,top],[R,top],[R,185]],C.ink,2.5);
path([[R,285],[R,bot],[L,bot],[L,256]],C.ink,2.5);
// reactances
coil(130,top,C.b,false);
coil(270,top,C.d,false);
coil(410,top,C.a,false);
coil(R,185,C.ink,true);
text('X1 = '+fmt(v.X1,2)+' pu',180,108,C.b,18,'center');
text('X2 = '+fmt(v.X2,2)+' pu',320,108,C.d,18,'center');
text('X0 = '+fmt(v.X0,2)+' pu',460,108,C.a,18,'center');
text('3Xf = '+fmt(3*v.Xf,2)+' pu',550,241,C.ink,18,'right');
// source symbol
circle(L,230,26,C.ink,C.paper);
ctx.beginPath();
for(let i=0;i<=24;i++){const x=L-14+28*i/24, y=230-8*Math.sin(i/24*2*Math.PI); if(i) ctx.lineTo(x,y); else ctx.moveTo(x,y);}
ctx.strokeStyle=C.ink; ctx.lineWidth=2.5; ctx.stroke();
text('V = 1.0 pu',120,236,C.ink,18);
// loop current
arrow(365,bot,290,bot,C.c,4);
text('Ia1 = Ia2 = Ia0 = '+fmt(o.I1,2)+' pu',320,370,C.c,20,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const Ln=72, Rc=114, cy=150, th=t*0.8, d120=2*Math.PI/3;
// sx, sy: start point in arrow lengths, chosen so each chain is centred in its circle
const chain=(cx,angs,sx,sy)=>{
  circle(cx,cy,Rc,C.grid,C.paper);
  line(cx-Rc,cy,cx+Rc,cy,C.grid,1);
  line(cx,cy-Rc,cx,cy+Rc,C.grid,1);
  const cols=[C.b,C.d,C.a];
  let x=cx+Ln*(sx*Math.cos(th)-sy*Math.sin(th));
  let y=cy-Ln*(sx*Math.sin(th)+sy*Math.cos(th));
  // open ring marks the start and stays behind the arrows
  circle(x,y,8,C.dim,C.paper);
  angs.forEach((a,i)=>{
    const x2=x+Ln*Math.cos(th+a), y2=y-Ln*Math.sin(th+a);
    arrow(x,y,x2,y2,cols[i],4); x=x2; y=y2;
  });
};
chain(170,[0,0,0],-1.5,0);
chain(470,[-d120,d120,0],0.5,0.2887);
text('Phase a: they add up',170,292,C.ink,18,'center');
text('Phase b: they cancel',470,292,C.ink,18,'center');
const m=Math.max(o.If,o.I3,0.001), bx=182, bw=323;
const w1=bw*o.If/m, w3=bw*o.I3/m;
text('Ground fault',30,334,C.c,17);
box(bx,318,bw,20,'none',C.grid,4);
box(bx,318,w1,20,'none',C.c,4);
text(fmt(o.If,2)+' kA',bx+bw+10,334,C.c,17);
text('Three-phase fault',30,374,C.dim,17);
box(bx,358,bw,20,'none',C.grid,4);
box(bx,358,w3,20,'none',C.dim,4);
text(fmt(o.I3,2)+' kA',bx+bw+10,374,C.dim,17);
};
