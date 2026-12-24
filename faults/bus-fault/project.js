window.PROJECT={
 "title": "Bus fault: current from the grid and a generator",
 "summary": "A three-phase fault on a substation bus is fed from two sides at once. This page shows how much current comes through the transformer, how much comes from a local generator, and what the total is.",
 "hero": {
  "title": "The substation bay",
  "text": "The transformer on the left and the turbine generator on the right each feed the three busbar tubes through a circuit breaker with three metal tanks. The jagged white arc with an orange edge touches all three tubes, and larger moving dots mean a larger share of the fault current."
 },
 "drawing": {
  "title": "One-line diagram",
  "text": "One line stands for all three phases, and the small squares are breakers. The grid current passes through the transformer, the generator current goes straight to the bus, and both meet at the fault."
 },
 "motion": {
  "title": "Two currents add up",
  "text": "The two waves rise and fall together because their angles are equal, so their heights add directly to give the total. The waves are slowed down, and the numbers are RMS values."
 },
 "graph": {
  "title": "A larger transformer lets more current in",
  "text": "A higher rating means less reactance, so more grid current reaches the fault. The curve flattens because the reactance of the grid stays the same, and the generator adds the same amount at every point."
 },
 "inputs": [
  {
   "key": "S",
   "label": "Grid fault level",
   "unit": "MVA",
   "min": 1000,
   "max": 20000,
   "step": 500,
   "value": 6000
  },
  {
   "key": "T",
   "label": "Transformer rating",
   "unit": "MVA",
   "min": 25,
   "max": 150,
   "step": 5,
   "value": 60
  },
  {
   "key": "X",
   "label": "Transformer reactance",
   "unit": "%",
   "min": 6,
   "max": 16,
   "step": 0.5,
   "value": 10
  },
  {
   "key": "G",
   "label": "Generator rating",
   "unit": "MVA",
   "min": 5,
   "max": 80,
   "step": 1,
   "value": 25
  },
  {
   "key": "V",
   "label": "Bus voltage",
   "unit": "kV",
   "min": 12,
   "max": 44,
   "step": 1,
   "value": 25
  }
 ],
 "outputs": [
  {
   "key": "Igrid",
   "label": "Current from the grid",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "Igen",
   "label": "Current from the generator",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "Itot",
   "label": "Total fault current",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "MVA",
   "label": "Fault level at the bus",
   "unit": "MVA",
   "digits": 0
  }
 ],
 "assumptions": "The per unit method is used with a 100 MVA base, and the voltage before the fault is 1 pu. Resistance is ignored, so the two currents have equal angles. The generator subtransient reactance is fixed at 0.18 pu on its own rating. The grid and the transformer are in series. The result is compared with an example breaker that can interrupt 25 kA.",
 "steps": [
  {
   "title": "Current from the grid",
   "text": "Add the grid and transformer reactances in per unit, then multiply 1/X by the base current.",
   "tex": "I_{grid}=\\frac{1}{\\frac{100}{S_{grid}}+\\frac{X_{\\%}}{100}\\cdot\\frac{100}{S_T}}\\cdot\\frac{100}{\\sqrt{3}\\,V}",
   "key": "Igrid"
  },
  {
   "title": "Current from the generator",
   "text": "Move the generator reactance to the 100 MVA base, then do the same.",
   "tex": "I_{gen}=\\frac{1}{0.18\\cdot\\frac{100}{S_G}}\\cdot\\frac{100}{\\sqrt{3}\\,V}",
   "key": "Igen"
  },
  {
   "title": "Total fault current",
   "text": "The angles are equal, so the two currents add directly.",
   "tex": "I_{total}=I_{grid}+I_{gen}",
   "key": "Itot"
  },
  {
   "title": "Fault level",
   "text": "The same result can be written as a power in MVA.",
   "tex": "S_{fault}=\\sqrt{3}\\,V\\,I_{total}",
   "key": "MVA"
  }
 ],
 "plot": {
  "x": "T",
  "y": "Itot"
 },
 "cases": [
  {
   "name": "Large transformer",
   "set": {
    "S": 6000,
    "T": 150,
    "X": 8,
    "G": 25,
    "V": 25
   },
   "text": "The low reactance lets so much grid current in that the total passes 25 kA."
  },
  {
   "name": "Small transformer",
   "set": {
    "S": 6000,
    "T": 25,
    "X": 12,
    "G": 25,
    "V": 25
   },
   "text": "The transformer holds back the grid, so the total stays low."
  },
  {
   "name": "Large generator",
   "set": {
    "S": 6000,
    "T": 60,
    "X": 10,
    "G": 80,
    "V": 25
   },
   "text": "The generator now supplies almost half of the fault current."
  }
 ],
 "verdict": [
  {
   "when": [
    "Itot",
    ">",
    25
   ],
   "text": "The total is above what the example 25 kA breaker can interrupt.",
   "tone": "bad"
  },
  {
   "when": [
    "Itot",
    ">=",
    20
   ],
   "text": "The example 25 kA breaker can interrupt this current, but the margin is small.",
   "tone": "ok"
  },
  {
   "text": "The total is well within what the example 25 kA breaker can interrupt.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Adding reactances that are on different MVA bases. Convert them all to the same base first.",
  "Putting the generator in series with the transformer. For a fault on the bus, they are two parallel paths.",
  "Using the voltage on the grid side of the transformer for the base current. The bus voltage is the right one here."
 ],
 "limits": "This is the symmetrical RMS current just after the fault starts. It leaves out the DC offset, the later decay of the generator current, motors, cables and the resistance of the arc."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Sb=100;
const Xgrid=Sb/v.S;
const Xt=(v.X/100)*Sb/v.T;
const Xgen=0.18*Sb/v.G;
const Ib=Sb/(Math.sqrt(3)*v.V);
const Igrid=Ib/(Xgrid+Xt);
const Igen=Ib/Xgen;
const Itot=Igrid+Igen;
const MVA=Math.sqrt(3)*v.V*Itot;
return {Igrid,Igen,Itot,MVA};
};

window.PROJECT.model=function(k,v,o){
k.view(0.3,0.8,1);
const ph=[-0.8,0,0.8], yb=2.5, bx=1.2;
const ins=(x,y0,h,r,z,p)=>{
  k.cyl(r*0.62,h,'white',x,y0+h/2,z,'y',p);
  const n=Math.max(3,Math.round(h/0.1));
  for(let i=0;i<n;i++) k.cyl(r,0.035,'white',x,y0+h*(i+0.5)/n,z,'y',p);
  k.cyl(r*0.8,0.06,'darkSteel',x,y0+h,z,'y',p);
};
k.box(7.45,0.16,2.8,'concrete',0.475,-0.08,0);
// transformer
const tx=-2.45;
k.box(1,0.16,2.1,'concrete',tx,0.08,0);
k.box(0.8,1.1,1.9,'grey',tx,0.71,0);
k.box(0.88,0.07,1.98,'darkSteel',tx,1.29,0);
for(let i=0;i<7;i++) k.cyl(0.025,0.05,'steel',tx+0.4,1.345,-0.9+i*0.3,'y');
for(const s of [-1,1]){
  for(let i=0;i<6;i++) k.box(0.05,0.85,0.26,'grey',tx-0.32+i*0.128,0.72,s*1.12);
  for(const y of [0.38,1.06]) k.cyl(0.045,0.76,'darkSteel',tx,y,s*0.99,'x');
  k.box(0.08,0.32,0.08,'darkSteel',-2.68,1.46,s*0.4);
  k.cyl(0.195,0.04,'darkSteel',-2.68,1.78,s*0.6,'z');
}
k.cyl(0.18,1.2,'grey',-2.68,1.78,0,'z');
// grid cable box on the transformer
k.box(0.28,0.5,1.85,'grey',-2.98,0.9,0);
k.box(0.32,0.04,1.89,'darkSteel',-2.98,1.16,0);
for(const z of ph){k.cyl(0.05,0.66,'black',-2.98,0.33,z,'y'); k.cyl(0.085,0.08,'darkSteel',-2.98,0.62,z,'y');}
// circuit breakers: three interrupter tanks, frame, mechanism box
const lean=0.28, L0=0.72;
const tipX=0.17+L0*Math.sin(lean), tipY=1.08+L0*Math.cos(lean);
const breaker=x=>{
  for(const s of [-1,1]){
    k.box(0.08,0.1,2.05,'darkSteel',x+s*0.24,0.66,0);
    for(const z of [-0.9,0.9]){k.box(0.08,0.62,0.08,'darkSteel',x+s*0.24,0.31,z); k.box(0.18,0.04,0.18,'steel',x+s*0.24,0.02,z);}
  }
  k.cyl(0.035,2.1,'black',x,0.6,0.05,'z');
  for(const z of ph){
    k.box(0.54,0.08,0.22,'darkSteel',x,0.74,z);
    k.cyl(0.19,0.7,'steel',x,0.95,z,'x');
    for(const s of [-1,1]){
      k.cyl(0.215,0.05,'darkSteel',x+s*0.35,0.95,z,'x');
      const b=k.group(x+s*0.17,1.08,z); b.rotation.z=-s*lean;
      k.cyl(0.1,0.12,'darkSteel',0,0.05,0,'y',b);
      ins(0,0.1,0.58,0.095,0,b);
    }
    for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.02,0.04,'steel',x+0.39,0.95+0.16*Math.cos(a),z+0.16*Math.sin(a),'x');}
  }
  k.box(0.52,0.56,0.24,'grey',x,0.4,1.16);
  k.box(0.56,0.04,0.28,'darkSteel',x,0.69,1.16);
  k.box(0.42,0.44,0.02,'white',x,0.39,1.285);
  k.box(0.03,0.14,0.03,'black',x+0.15,0.38,1.305);
  k.box(0.12,0.08,0.02,'red',x-0.08,0.52,1.3);
};
breaker(-bx); breaker(bx);
// bus supports
for(const x of [-0.42,0.42]){
  for(const z of [-0.8,0.8]){k.box(0.11,1.45,0.11,'steel',x,0.725,z); k.box(0.22,0.05,0.22,'darkSteel',x,0.025,z);}
  k.box(0.14,0.12,1.95,'steel',x,1.5,0);
  for(const z of ph){ins(x,1.56,0.78,0.1,z); k.box(0.14,0.14,0.19,'darkSteel',x,2.42,z);}
}
// generator and turbine on one baseframe
const gx=2.4, gy=0.85;
for(const z of [-0.4,0.4]) k.box(2.26,0.14,0.12,'darkSteel',2.92,0.17,z);
for(const x of [1.85,2.4,2.95,3.92]) k.box(0.12,0.12,0.8,'darkSteel',x,0.17,0);
for(const x of [1.9,2.9,3.92]) for(const z of [-0.4,0.4]) k.box(0.2,0.1,0.2,'steel',x,0.05,z);
// stator housing with frame ribs, end shields and feet
k.cyl(0.48,0.8,'blue',gx,gy,0,'x');
for(let i=0;i<4;i++) k.ring(0.48,0.02,'darkSteel',gx-0.36+i*0.24,gy,0,'x');
for(const s of [-1,1]){
  k.cyl(0.42,0.08,'darkSteel',gx+s*0.44,gy,0,'x');
  for(const z of [-0.36,0.36]) k.box(0.2,0.32,0.16,'blue',gx+s*0.26,0.4,z);
}
// bearings
for(const x of [1.85,2.95]){
  k.box(0.12,0.56,0.3,'grey',x,0.52,0);
  k.cyl(0.15,0.13,'grey',x,gy,0,'x');
}
// shaft and bolted coupling
k.cyl(0.08,1.64,'steel',2.61,gy,0,'x');
for(const x of [3.165,3.225]) k.cyl(0.18,0.05,'steel',x,gy,0,'x');
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.02,0.16,'black',3.195,gy+0.135*Math.cos(a),0.135*Math.sin(a),'x');}
// turbine casing: widens from the steam inlet to the exhaust
k.cyl(0.27,0.05,'darkSteel',3.38,gy,0,'x');
k.cone(0.24,0.5,0.42,'steel',3.61,gy,0,'x');
for(const x of [3.5,3.63,3.76]) k.cyl(0.26+0.26*(x-3.4)/0.42,0.03,'darkSteel',x,gy,0,'x');
k.cyl(0.54,0.04,'darkSteel',3.83,gy,0,'x');
k.cyl(0.5,0.2,'steel',3.92,gy,0,'x');
k.cyl(0.28,0.06,'darkSteel',4.04,gy,0,'x');
for(let i=0;i<10;i++){const a=i*Math.PI/5; k.cyl(0.022,0.04,'black',4.03,gy+0.42*Math.cos(a),0.42*Math.sin(a),'x');}
k.box(0.3,0.4,0.72,'steel',3.92,0.42,0);
// steam pipe into the narrow end of the turbine
k.tube([[3.54,1.1,0],[3.54,1.42,0],[3.54,1.55,-0.13],[3.54,1.55,-0.72],[3.54,1.42,-0.85],[3.54,0,-0.85]],0.07,'white');
k.cyl(0.12,0.05,'darkSteel',3.54,1.22,0,'y');
k.cyl(0.13,0.05,'darkSteel',3.54,0.03,-0.85,'y');
// generator terminal box
k.box(0.44,0.24,1.2,'grey',gx,1.43,0);
k.box(0.5,0.03,1.26,'darkSteel',gx,1.565,0);
for(const z of [-0.45,-0.15,0.15,0.45]) k.cyl(0.018,0.03,'steel',gx+0.225,1.43,z,'x');
// busbars, conductors and current paths
const gridPaths=[], genPaths=[], hot=[], contact=[];
const cy=tipY+0.03;
for(const z of ph){
  const q=z*0.55, m=(q+z)/2;
  ins(-2.2,1.32,0.5,0.1,z);
  ins(gx,1.58,0.24,0.085,q);
  k.cyl(0.08,2,'steel',0,yb,z,'x');
  for(const x of [-1,1]) k.sphere(0.095,'darkSteel',x,yb,z);
  const a=[[-2.2,1.85,z],[-1.9,1.89,z],[-bx-tipX,cy,z]];
  const g=[[gx,1.85,q],[2,1.9,m],[bx+tipX,cy,z]];
  k.tube(a,0.045,'copper'); k.tube(g,0.045,'copper');
  for(const e of [a[0],a[2],g[0],g[2]]) k.sphere(0.07,'copper',e[0],e[1],e[2]);
  for(const s of [-1,1]){
    const x=s*(bx-tipX);
    k.tube([[x,cy,z],[x,2.15,z],[x,yb,z]],0.045,'copper');
    k.sphere(0.07,'copper',x,cy,z);
    k.box(0.12,0.2,0.2,'darkSteel',x,yb,z);
  }
  const xi=bx-tipX, top=yb+0.11;
  gridPaths.push([[-2.98,0.05,z],[-2.98,0.9,z],[-2.2,0.9,z],...a,[-bx-0.17,0.95,z],[-bx+0.17,0.95,z],[-xi,cy,z],[-xi,top,z],[-0.17,top,z]]);
  genPaths.push([[gx,1.4,q],...g,[bx+0.17,0.95,z],[bx-0.17,0.95,z],[xi,cy,z],[xi,top,z],[0.17,top,z]]);
  // bright contact point on the tube
  const c=[0,yb+0.07,z+0.045]; contact.push(c);
  k.pipe(0.095,0.078,0.2,'glow:#ff6a00',0,yb,z,'x');
  const h=k.group(c[0],c[1],c[2]);
  k.sphere(0.115,'glow:#ff6a00',0,0,0,h);
  k.sphere(0.075,'glow:#ffffff',0.02,0.054,0.067,h);
  hot.push(h);
}
// fault arc: straight jagged pieces from tube to tube, white core with an orange edge
const f=[0,0.3,0.46,0.74,1], jag=[[0,0.1,-0.07,0.08,0],[0,-0.09,0.08,-0.06,0]];
const arcs=[];
for(let j=0;j<2;j++){
  const parts=[];
  for(let n=0;n<2;n++){
    const A=contact[n], B=contact[n+1], sg=n?-1:1;
    const edge=f.map((u,i)=>[sg*jag[j][i],A[1]+0.05*Math.sin(Math.PI*u),A[2]+(B[2]-A[2])*u]);
    const core=edge.map(p=>[p[0]+0.0105,p[1]+0.028,p[2]+0.035]);
    for(let i=1;i<f.length;i++){
      parts.push(k.tube([edge[i-1],edge[i]],0.055,'glow:#ff6a00'));
      parts.push(k.tube([core[i-1],core[i]],0.032,'glow:#ffffff'));
      if(i<f.length-1){
        parts.push(k.sphere(0.055,'glow:#ff6a00',edge[i][0],edge[i][1],edge[i][2]));
        parts.push(k.sphere(0.032,'glow:#ffffff',core[i][0],core[i][1],core[i][2]));
      }
    }
  }
  arcs.push(parts);
}
const seg=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
const len=p=>{let s=0; for(let i=1;i<p.length;i++) s+=seg(p[i-1],p[i]); return s;};
const at=(p,d)=>{
  for(let i=1;i<p.length;i++){
    const l=seg(p[i-1],p[i]);
    if(d<=l){const q=l?d/l:0; return [0,1,2].map(c=>p[i-1][c]+(p[i][c]-p[i-1][c])*q);}
    d-=l;
  }
  return p[p.length-1];
};
const Lg=gridPaths.map(len), Ln=genPaths.map(len);
const dg=k.dots(42,0.065,'glow:#ff8a1f'), dn=k.dots(33,0.065,'glow:#2fbf71');
// labels, each with a dot on its part
const mark=(s,x,y,z)=>{k.sphere(0.045,'black',x,y,z); return k.label(s,x,y,z);};
mark('Transformer',-2.68,1.82,0.62);
mark('Busbars',1.06,yb+0.05,-0.75);
mark('Circuit breaker',-bx,1.06,0.96);
mark('Generator',2.52,1.06,0.44);
const fault=k.label('',0,yb+0.14,-0.76);
return (t,v,o)=>{
  const a=o.Igrid/o.Itot, b=o.Igen/o.Itot;
  const move=(dots,paths,L,share)=>{
    const per=dots.length/3, s=0.6+0.9*share;
    dots.forEach((d,i)=>{
      const n=i%3, p=at(paths[n],((t*0.9+Math.floor(i/3)*L[n]/per)%L[n]));
      d.position.set(p[0],p[1],p[2]); d.scale.set(s,s,s);
    });
  };
  move(dg,gridPaths,Lg,a); move(dn,genPaths,Ln,b);
  const size=0.9+0.25*Math.min(1,o.Itot/60);
  hot.forEach((h,i)=>{const s=size*(1+0.08*Math.sin(t*5+i)); h.scale.set(s,s,s);});
  const n=Math.floor(t*2.5)%2; arcs.forEach((c,j)=>{for(const m of c) m.visible=(j===n);});
  fault.write('Fault '+fmt(o.Itot,1)+' kA');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const xg=190, xn=430, yb=280;
// grid branch
box(xg-25,40,50,50,C.ink,'none',0);
line(xg-25,40,xg+25,90,C.ink,1.5); line(xg+25,40,xg-25,90,C.ink,1.5);
line(xg,90,xg,118,C.ink,2.5);
circle(xg,142,24,C.ink,'none'); circle(xg,174,24,C.ink,'none');
line(xg,198,xg,218,C.ink,2.5);
box(xg-10,218,20,20,C.ink,'none',0);
line(xg,238,xg,yb-6,C.ink,2.5);
// generator branch
circle(xn,142,30,C.ink,'none');
text('G',xn,150,C.ink,22,'center');
line(xn,172,xn,218,C.ink,2.5);
box(xn-10,218,20,20,C.ink,'none',0);
line(xn,238,xn,yb-6,C.ink,2.5);
// bus
metal(70,yb-6,500,12,false,2);
// ratings
text('Grid '+fmt(v.S,0)+' MVA',228,71,C.ink,16);
text(fmt(v.T,0)+' MVA, '+fmt(v.X,1)+' %',228,164,C.ink,16);
text('Generator '+fmt(v.G,0)+' MVA',472,148,C.ink,16);
text('Bus '+fmt(v.V,0)+' kV',70,314,C.ink,16);
// currents
arrow(150,150,150,235,C.a,4);
text(fmt(o.Igrid,1)+' kA',138,199,C.a,18,'right');
arrow(468,178,468,245,C.d,4);
text(fmt(o.Igen,1)+' kA',482,218,C.d,18);
// fault
path([[310,yb+7],[296,322],[317,318]],C.c,4);
arrow(317,318,300,368,C.c,4);
text('Fault '+fmt(o.Itot,1)+' kA',338,342,C.c,20);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=215, x1=600, period=154, speed=77, A=50;
const rows=[
  {y:80,i:o.Igrid,name:'From the grid',col:C.a},
  {y:200,i:o.Igen,name:'From generator',col:C.d},
  {y:330,i:o.Itot,name:'Total in fault',col:C.c}
];
const val=x=>Math.sin(2*Math.PI*(t*speed-(x1-x))/period);
line(x1,26,x1,384,C.dim,1.5);
for(const r of rows){
  const amp=A*r.i/Math.max(o.Itot,0.001);
  line(x0,r.y,x1,r.y,C.grid,1.5);
  const pts=[];
  for(let x=x0;x<=x1;x+=3.5) pts.push([x,r.y-amp*val(x)]);
  path(pts,r.col,3.5);
  circle(x1,r.y-amp*val(x1),6,C.ink,r.col);
  text(r.name,30,r.y-8,C.ink,17);
  text(fmt(r.i,1)+' kA',30,r.y+18,r.col,20);
}
text('+',36,147,C.dim,24);
text('=',36,272,C.dim,24);
};
