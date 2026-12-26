window.PROJECT={
 "title": "Doubly fed induction generator: where the power flows",
 "summary": "Many wind turbines use a generator that connects to the grid in two places: directly through the stator, and through a converter on the rotor. This page shows how the shaft speed decides which way the rotor power flows.",
 "hero": {
  "title": "The machine",
  "text": "The gearbox drives the generator, which is cut open here to show the copper windings. The stator cables end at the grid terminal box on top of the converter cabinet, and three slip rings connect the turning rotor to the converter. The moving dots show the direction of power, and a plus sign means power going to the grid."
 },
 "drawing": {
  "title": "Two paths to the grid",
  "text": "The stator feeds the grid directly along the top path. The rotor uses the bottom path through two converters, and its arrows turn around when the speed changes from below to above synchronous speed."
 },
 "motion": {
  "title": "Rotor speed and rotor current",
  "text": "The blue marker is the magnetic field and the orange arrow is the rotor, both slowed down. The rotor current has a low frequency that makes up the difference between the two speeds."
 },
 "graph": {
  "title": "Rotor power changes direction",
  "text": "Below zero, the rotor circuit takes power from the grid. Above zero, it gives power to the grid. The curve crosses zero a little above 1,500 rpm because the slip power must first cover the rotor and converter losses."
 },
 "inputs": [
  {
   "key": "n",
   "label": "Generator speed",
   "unit": "rpm",
   "min": 1050,
   "max": 1950,
   "step": 10,
   "value": 1740
  },
  {
   "key": "Pt",
   "label": "Turbine power at the generator shaft",
   "unit": "kW",
   "min": 500,
   "max": 3000,
   "step": 50,
   "value": 2200
  },
  {
   "key": "Lr",
   "label": "Rotor copper and converter loss",
   "unit": "kW",
   "min": 10,
   "max": 90,
   "step": 2,
   "value": 48
  },
  {
   "key": "Ls",
   "label": "Stator copper and core loss",
   "unit": "kW",
   "min": 20,
   "max": 120,
   "step": 4,
   "value": 72
  }
 ],
 "outputs": [
  {
   "key": "s",
   "label": "Slip",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "Pag",
   "label": "Air-gap power",
   "unit": "kW",
   "digits": 0
  },
  {
   "key": "Ps",
   "label": "Stator power to the grid",
   "unit": "kW",
   "digits": 0
  },
  {
   "key": "Pr",
   "label": "Rotor power to the grid",
   "unit": "kW",
   "digits": 0
  },
  {
   "key": "Pn",
   "label": "Net power to the grid",
   "unit": "kW",
   "digits": 0
  }
 ],
 "assumptions": "The generator has 4 poles and the grid is 50 Hz, so the synchronous speed is 1,500 rpm. Windage and friction take a fixed 38 kW. The other losses stay at the values you set and do not change with speed. Positive rotor power flows into the grid.",
 "steps": [
  {
   "title": "Slip",
   "text": "Slip compares the shaft speed with the synchronous speed. It is negative when the shaft is faster.",
   "tex": "s=\\frac{n_s-n}{n_s}\\times 100,\\quad n_s=\\frac{120f}{p}=1{,}500\\ \\text{rpm}",
   "key": "s"
  },
  {
   "title": "Air-gap power",
   "text": "Take windage and friction off the turbine power, then use the slip to find the power that crosses the air gap.",
   "tex": "P_{ag}=\\frac{P_t-P_v}{1-s/100}",
   "key": "Pag"
  },
  {
   "title": "Stator power",
   "text": "The stator copper and core losses come off the air-gap power.",
   "tex": "P_s=P_{ag}-L_s",
   "key": "Ps"
  },
  {
   "title": "Rotor power",
   "text": "The slip sets the size and direction of the rotor power. The rotor and converter losses always reduce what reaches the grid.",
   "tex": "P_r=-\\frac{s}{100}P_{ag}-L_r",
   "key": "Pr"
  },
  {
   "title": "Net power",
   "text": "Add the two paths, keeping the sign of the rotor power.",
   "tex": "P_{net}=P_s+P_r",
   "key": "Pn"
  }
 ],
 "plot": {
  "x": "n",
  "y": "Pr"
 },
 "cases": [
  {
   "name": "Light wind",
   "set": {
    "n": 1200,
    "Pt": 900
   },
   "text": "The shaft is slower than the field, so the rotor takes power from the grid."
  },
  {
   "name": "Synchronous speed",
   "set": {
    "n": 1500,
    "Pt": 1600
   },
   "text": "The slip is zero, so the grid only supplies the rotor and converter losses."
  },
  {
   "name": "Strong wind",
   "set": {
    "n": 1800,
    "Pt": 3000
   },
   "text": "The shaft is faster than the field, so both paths feed the grid."
  }
 ],
 "verdict": [
  {
   "when": [
    "Pr",
    ">",
    0
   ],
   "text": "The stator and the rotor both send power to the grid.",
   "tone": "ok"
  },
  {
   "when": [
    "s",
    ">",
    0
   ],
   "text": "The shaft is below synchronous speed, so the rotor takes power from the grid while the stator delivers it.",
   "tone": "ok"
  },
  {
   "text": "The speed is at or just above synchronous, and the slip power does no more than help cover the rotor and converter losses.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Dropping the sign of the slip. It is positive below synchronous speed and negative above it.",
  "Multiplying by (1 - s) to find the air-gap power. The mechanical power must be divided by it.",
  "Subtracting the rotor losses from the power drawn below synchronous speed. The grid must supply them on top of the slip power."
 ],
 "limits": "Only real power is shown, so reactive power and voltage control are left out. In a real turbine, the wind and the controller link speed and power, and the losses change with load. Here each one is set separately."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const ns=120*50/4, Pv=38;
const sl=(ns-v.n)/ns;
const Pag=(v.Pt-Pv)/(1-sl);
const Ps=Pag-v.Ls;
const Pr=-sl*Pag-v.Lr;
const Pn=Ps+Pr;
return {s:sl*100,Pag,Ps,Pr,Pn};
};

window.PROJECT.model=function(k,v,o){
k.view(0.3,0.5,1);
k.box(6.2,0.16,2.9,'concrete',-0.05,-1.52,-0.3);
for(const z of [-0.75,0.75]) k.box(4.45,0.22,0.24,'darkSteel',-0.625,-1.33,z);
for(const x of [-2.7,-1.34,0.4,1.45]) k.box(0.2,0.18,1.3,'darkSteel',x,-1.33,0);
// low speed shaft
const slow=k.group(0,0,0);
k.cyl(0.28,0.7,'steel',-3.0,0,0,'x',slow);
k.cyl(0.55,0.14,'steel',-3.3,0,0,'x',slow);
for(let i=0;i<10;i++){const a=i*Math.PI/5; k.cyl(0.045,0.24,'black',-3.3,0.43*Math.cos(a),0.43*Math.sin(a),'x',slow);}
// gearbox
const gb=k.group(0.3,0,0);
k.cyl(0.95,0.6,'grey',-2.95,0,0,'x',gb);
k.cyl(1.03,0.1,'darkSteel',-2.62,0,0,'x',gb);
k.cyl(0.42,0.12,'darkSteel',-3.3,0,0,'x',gb);
for(let i=0;i<16;i++){const a=i*Math.PI/8; k.cyl(0.04,0.18,'black',-2.62,0.98*Math.cos(a),0.98*Math.sin(a),'x',gb);}
k.box(0.75,1.55,1.5,'grey',-2.2,0,0,gb);
k.box(0.5,0.08,0.9,'darkSteel',-2.2,0.81,0,gb);
k.cyl(0.24,0.1,'darkSteel',-1.79,0,0,'x',gb);
for(const z of [-0.75,0.75]) k.box(0.9,0.5,0.24,'grey',-2.45,-0.98,z,gb);
// high speed rotating parts
const fast=k.group(0,0,0);
k.cyl(0.12,3.95,'steel',0.375,0,0,'x',fast);
k.cyl(0.44,0.07,'steel',-1.34,0,0,'x',fast);
k.cyl(0.25,0.3,'yellow',-1.02,0,0,'x',fast);
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.035,0.38,'black',-1.02,0.18*Math.cos(a),0.18*Math.sin(a),'x',fast);}
k.box(0.26,0.26,0.3,'red',-1.34,0.4,-0.2);
k.box(0.16,1.35,0.16,'darkSteel',-1.34,-0.55,-0.5);
k.box(0.16,0.16,0.4,'darkSteel',-1.34,0.2,-0.38);
// rotor
k.cyl(0.59,1.5,'darkSteel',0.4,0,0,'x',fast);
for(let i=0;i<24;i++){const a=i*Math.PI/12; k.cyl(0.035,1.72,'copper',0.4,0.595*Math.cos(a),0.595*Math.sin(a),'x',fast);}
for(const x of [-0.45,1.25]) k.ring(0.56,0.06,'copper',x,0,0,'x',fast);
// stator and frame, cut open at the front
for(let i=0;i<30;i++){
  const d=i*12; if(d>15&&d<105) continue;
  const a=d*Math.PI/180;
  const seg=k.group(0.4,0,0); seg.rotation.x=a;
  k.box(1.5,0.2,0.18,'steel',0,0.83,0,seg);
  k.box(2.16,0.08,0.21,'blue',0,0.97,0,seg);
  k.box(1.9,0.12,0.04,'blue',0,1.06,0,seg);
  k.cyl(0.035,1.74,'copper',0,0.71,0,'x',seg);
  for(const x of [-0.86,0.86]) k.box(0.12,0.14,0.17,'copper',x,0.78,0,seg);
}
for(const x of [-0.72,1.52]){
  k.pipe(1.03,0.2,0.08,'blue',x,0,0,'x');
  k.pipe(0.28,0.13,0.16,'darkSteel',x,0,0,'x');
  for(let i=0;i<8;i++){const a=i*Math.PI/4+0.2; k.cyl(0.035,0.13,'black',x,0.93*Math.cos(a),0.93*Math.sin(a),'x');}
}
for(const x of [-0.35,1.15]) for(const z of [-0.72,0.72]) k.box(0.4,0.46,0.26,'blue',x,-0.99,z);
// slip rings and brushes
k.cyl(0.2,0.6,'rubber',1.92,0,0,'x',fast);
for(let i=0;i<3;i++){
  const x=1.75+0.17*i;
  k.cyl(0.27,0.09,'brass',x,0,0,'x',fast);
  k.box(0.07,0.18,0.12,'black',x,0.35,0);
  k.box(0.1,0.12,0.17,'brass',x,0.47,0);
}
k.box(0.62,0.06,0.1,'darkSteel',1.88,0.47,-0.13);
k.box(0.14,1.42,0.4,'grey',2.27,-0.73,0);
k.pipe(0.24,0.12,0.16,'darkSteel',2.27,0,0,'x');
// converter cabinet, behind the slip rings
k.box(1.2,2.64,0.9,'white',2.3,-0.12,-1.25);
k.box(1.26,0.08,0.96,'grey',2.3,1.2,-1.25);
for(const x of [2.01,2.59]){
  k.box(0.54,1.85,0.04,'grey',x,-0.42,-0.78);
  for(let i=0;i<6;i++) k.box(0.36,0.03,0.03,'black',x,-1.2+0.08*i,-0.75);
  k.box(0.04,0.2,0.05,'black',x+(x<2.3?0.2:-0.2),-0.2,-0.74);
}
k.box(0.26,0.16,0.03,'glow:#7fd6a0',2.62,0.82,-0.785);
// gland plate where the rotor cables enter
k.box(0.56,0.2,0.05,'darkSteel',2.04,0.8,-0.78);
for(let i=0;i<3;i++) k.cyl(0.06,0.12,'brass',1.87+0.17*i,0.8,-0.72,'z');
// grid busbars on insulators, running into the grid terminal box
for(let i=0;i<3;i++){
  const z=-1.5+0.25*i;
  for(const x of [2.0,2.35]){
    k.cyl(0.05,0.26,'white',x,1.36,z,'y');
    for(let j=0;j<3;j++) k.cyl(0.085,0.03,'white',x,1.29+0.07*j,z,'y');
  }
  k.box(0.85,0.06,0.09,'copper',2.15,1.52,z);
  k.cyl(0.06,0.16,'steel',1.76,1.52,z,'x');
  k.cyl(0.03,0.05,'darkSteel',1.92,1.57,z,'y');
  k.cyl(0.075,0.06,'brass',2.52,1.52,z,'x');
}
k.box(0.36,0.44,0.82,'green',2.72,1.46,-1.25);
k.box(0.4,0.05,0.86,'darkSteel',2.72,1.7,-1.25);
// cables
const bez=(a,b,c,q)=>[0,1,2].map(j=>(1-q)*(1-q)*a[j]+2*q*(1-q)*b[j]+q*q*c[j]);
const cable=(a,b,c,r,m)=>{const pts=[]; for(let i=0;i<=14;i++) pts.push(bez(a,b,c,i/14)); k.tube(pts,r,m);};
k.box(0.7,0.4,0.55,'grey',0.8,1.17,-0.4);
const S=[], R=[];
for(let i=0;i<3;i++){
  const st=[[1.15,1.22,-0.55+0.15*i],[1.4,1.52,-1.05+0.2*i],[1.74,1.52,-1.5+0.25*i]];
  const ro=[[1.75+0.17*i,0.53,0],[1.8+0.17*i,1.05,-0.15],[1.87+0.17*i,0.8,-0.7]];
  S.push(st); R.push(ro);
  k.cyl(0.055,0.08,'brass',1.17,1.22,-0.55+0.15*i,'x');
  cable(st[0],st[1],st[2],0.04,'black');
  cable(ro[0],ro[1],ro[2],0.035,'orange');
}
const sd=k.dots(12,0.06,'glow:#3b8fe0');
const rd=k.dots(12,0.05,'glow:#ffb03a');
// hidden spacer that keeps the right margin free for labels
k.box(0.05,0.05,0.05,'grey',3.8,0,0).visible=false;
k.label('Gearbox',-1.95,0.85,0.2);
k.label('Rotor winding',-0.2,0.42,0.42);
k.label('Slip rings',2.09,0.1,0.25);
const ls=k.label('',2.8,1.5,-0.84);
const lr=k.label('',2.7,0.25,-0.76);
return (t,v,o)=>{
  fast.rotation.x=t*2.4*v.n/1500;
  slow.rotation.x=t*0.2*v.n/1500;
  sd.forEach((d,i)=>{const c=S[i%3], q=(t*0.35+Math.floor(i/3)/4)%1, p=bez(c[0],c[1],c[2],q); d.position.set(p[0],p[1],p[2]);});
  const dir=o.s<0?1:-1, moving=Math.abs(o.s)>0.01;
  rd.forEach((d,i)=>{const c=R[i%3]; let q=(t*0.45+Math.floor(i/3)/4)%1; if(dir<0) q=1-q; const p=bez(c[0],c[1],c[2],q); d.position.set(p[0],p[1],p[2]); d.visible=moving;});
  ls.write('Stator +'+fmt(o.Ps,0)+' kW');
  lr.write('Converter '+(o.Pr>=0?'+':'\u2212')+fmt(Math.abs(o.Pr),0)+' kW');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=240, cy=210, yt=100, yb=320, bx=585;
// stator path
line(cx,cy-60,cx,yt,C.b,3); line(cx,yt,bx,yt,C.b,3);
arrow(400,yt,455,yt,C.b,4);
// machine symbol
circle(cx,cy,60,C.b,C.paper);
circle(cx,cy,40,C.a,C.paper);
// rotor path
line(cx,cy+40,cx,yb,C.a,3); line(cx,yb,330,yb,C.a,3); line(490,yb,bx,yb,C.a,3);
// shaft
arrow(30,cy,176,cy,C.ink,4);
text('Turbine '+fmt(v.Pt,0)+' kW',30,cy-22,C.ink,17);
// converter boxes with AC and DC marks
const sine=(x,y)=>{const p=[]; for(let i=0;i<=16;i++) p.push([x-9+18*i/16,y-5*Math.sin(i/16*2*Math.PI)]); path(p,C.ink,2);};
const dc=(x,y)=>{line(x-8,y-3,x+8,y-3,C.ink,2); line(x-8,y+3,x+8,y+3,C.ink,2);};
box(330,yb-30,60,60,C.ink,C.paper,2); line(330,yb+30,390,yb-30,C.ink,1.5); sine(347,yb-14); dc(373,yb+15);
box(430,yb-30,60,60,C.ink,C.paper,2); line(430,yb+30,490,yb-30,C.ink,1.5); dc(447,yb-14); sine(473,yb+15);
// DC link with capacitor
line(390,yb-18,430,yb-18,C.ink,2); line(390,yb+18,430,yb+18,C.ink,2);
line(410,yb-18,410,yb-4,C.ink,2); line(410,yb+4,410,yb+18,C.ink,2);
line(401,yb-4,419,yb-4,C.ink,2.5); line(401,yb+4,419,yb+4,C.ink,2.5);
// power directions
if(o.s<-0.01) arrow(262,yb,312,yb,C.a,4); else if(o.s>0.01) arrow(312,yb,262,yb,C.a,4);
if(o.Pr>0.5) arrow(508,yb,558,yb,C.a,4); else if(o.Pr<-0.5) arrow(558,yb,508,yb,C.a,4);
// grid bus
line(bx,72,bx,350,C.ink,7);
arrow(bx,cy,bx+34,cy,C.d,5);
text('Grid',bx,56,C.ink,18,'center');
text('Stator gives '+fmt(o.Ps,0)+' kW',410,80,C.b,18,'center');
text('Net to grid '+fmt(o.Pn,0)+' kW',568,cy+6,C.d,19,'right');
text('Rotor '+(o.Pr>=0?'gives ':'takes ')+fmt(Math.abs(o.Pr),0)+' kW',410,272,C.a,18,'center');
text('Converter',410,378,C.dim,17,'center');
text('Slip '+fmt(o.s,1)+' %',30,326,C.ink,18);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=165, cy=195, w=2*Math.PI*0.35;
const f2=Math.abs(o.s)/100*50, diff=v.n-1500;
const af=t*w-Math.PI/2, ar=t*w*v.n/1500-Math.PI/2;
// stator ring with slots
circle(cx,cy,118,C.ink,C.steel);
for(let i=0;i<24;i++){const a=i*Math.PI/12; circle(cx+107*Math.cos(a),cy+107*Math.sin(a),5,C.ink,C.copper);}
circle(cx,cy,96,C.ink,C.paper);
// rotor
circle(cx,cy,72,C.ink,C.steel);
for(let i=0;i<16;i++){const a=ar+(i+0.5)*Math.PI/8; circle(cx+63*Math.cos(a),cy+63*Math.sin(a),4,C.ink,C.copper);}
arrow(cx,cy,cx+54*Math.cos(ar),cy+54*Math.sin(ar),C.a,6);
circle(cx,cy,9,C.ink,C.paper);
// field marker in the air gap
const pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
path([pt(76,af-0.13),pt(94,af),pt(76,af+0.13),pt(76,af-0.13)],C.b,2,C.b);
// fixed traces over exactly 0.1 s, with a mark every 20 ms and a moving dot
const x0=340, x1=610, span=0.1;
const now=(t*0.7/5)%1;
const trace=(y,f,phase,col)=>{
  for(let i=0;i<=5;i++){const x=x0+(x1-x0)*i/5; line(x,y-36,x,y+36,i===0?C.dim:C.grid,1.5);}
  line(x0,y,x1,y,C.dim,1);
  const h=q=>y-30*Math.sin(2*Math.PI*f*span*q+phase);
  const p=[]; for(let i=0;i<=300;i++){const q=i/300; p.push([x0+(x1-x0)*q,h(q)]);}
  path(p,col,3);
  circle(x0+(x1-x0)*now,h(now),6,C.ink,col);
};
trace(145,50,0,C.b);
trace(280,f2,Math.PI/2,C.a);
text('Stator current, 50 Hz',x0,96,C.b,18);
text('Rotor current, '+fmt(f2,1)+' Hz',x0,231,C.a,18);
text('Width 0.1 s, one mark is 20 ms',x0,350,C.dim,16);
text(diff===0?'Rotor and field turn at the same speed':'Rotor is '+fmt(Math.abs(diff),0)+' rpm '+(diff>0?'faster':'slower')+' than the field',320,42,C.ink,20,'center');
text('Rotor '+fmt(v.n,0)+' rpm',cx,350,C.a,18,'center');
text('Field 1,500 rpm',cx,380,C.b,18,'center');
};
