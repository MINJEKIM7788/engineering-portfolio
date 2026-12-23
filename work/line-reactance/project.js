window.PROJECT={
 "title": "Overhead line reactance by hand",
 "summary": "How the space between three wires decides the reactance of a power line. The handwriting on this page is my own working, and the sliders use the same method.",
 "hero": {
  "title": "The line",
  "text": "Three wires sit side by side on a wooden pole. The rings show the magnetic field around each wire. Move the wires apart and watch the numbers."
 },
 "drawing": {
  "title": "The distances that count",
  "text": "The outer two wires are twice as far apart as the neighbours. One average distance replaces all three."
 },
 "motion": {
  "title": "The field grows and shrinks",
  "text": "The current in each wire swings back and forth 50 or 60 times every second, so the field around it grows and shrinks. This changing field pushes back on the current. That push is the reactance."
 },
 "graph": {
  "title": "Wider is higher, but slowly",
  "text": "Moving the wires apart raises the reactance. Doubling the space adds only about 11% at the start values."
 },
 "inputs": [
  {
   "key": "s",
   "label": "Space between neighbours",
   "unit": "in",
   "min": 10,
   "max": 120,
   "step": 1,
   "value": 30
  },
  {
   "key": "r",
   "label": "Effective wire radius (GMR)",
   "unit": "in",
   "min": 0.02,
   "max": 0.5,
   "step": 0.001,
   "value": 0.069
  },
  {
   "key": "f",
   "label": "Frequency",
   "unit": "Hz",
   "min": 50,
   "max": 60,
   "step": 10,
   "value": 60
  }
 ],
 "outputs": [
  {
   "key": "X",
   "label": "Reactance per mile",
   "unit": "Ω",
   "digits": 3
  },
  {
   "key": "Xk",
   "label": "Reactance per kilometre",
   "unit": "Ω",
   "digits": 3
  },
  {
   "key": "Dm",
   "label": "Average distance",
   "unit": "in",
   "digits": 1
  },
  {
   "key": "L",
   "label": "Inductance per metre",
   "unit": "µH",
   "digits": 3
  }
 ],
 "assumptions": "Three wires in one flat row, each with the same radius. The wires change places along the line, so every phase has the same average. The current is balanced.",
 "steps": [
  {
   "title": "Average distance",
   "text": "Take the cube root of the three distances multiplied together.",
   "tex": "D_m=\\sqrt[3]{D_{ab}D_{bc}D_{ca}}=\\sqrt[3]{s\\cdot s\\cdot 2s}",
   "key": "Dm"
  },
  {
   "title": "Inductance",
   "text": "Compare the average distance with the effective wire radius.",
   "tex": "L=2\\times10^{-7}\\ln\\left(\\frac{D_m}{GMR}\\right)",
   "key": "L"
  },
  {
   "title": "Reactance per mile",
   "text": "One mile is 1,609.344 metres.",
   "tex": "X=2\\pi f L\\times 1609.344",
   "key": "X"
  },
  {
   "title": "Reactance per kilometre",
   "text": "The same value for 1,000 metres.",
   "tex": "X_{km}=2\\pi f L\\times 1000",
   "key": "Xk"
  }
 ],
 "plot": {
  "x": "s",
  "y": "X"
 },
 "limits": "The ground, bundled wires and the resistance of the wire are left out.",
 "cases": [
  {
   "name": "My calculation",
   "set": {},
   "text": "The numbers from my handwritten sheet."
  },
  {
   "name": "Wide spacing",
   "set": {
    "s": 120
   },
   "text": "Higher voltage lines need more space."
  },
  {
   "name": "Thicker wire",
   "set": {
    "r": 0.3
   },
   "text": "A larger effective radius lowers the reactance."
  },
  {
   "name": "50 Hz grid",
   "set": {
    "f": 50
   },
   "text": "Europe and much of Asia use 50 Hz."
  }
 ],
 "real": [
  "Tables often split this number into two parts: one for the wire and one for the spacing.",
  "High voltage lines use two or more wires per phase. The bundle acts like one very thick wire, so the reactance falls."
 ],
 "mistakes": [
  "Using the real radius. The formula needs the effective radius (GMR), which is a little smaller.",
  "Mixing units. The distance and the radius must be in the same unit."
 ],
 "sources": [
  [
   "Iowa State University, series impedance of lines",
   "https://wzy.ece.iastate.edu/Courses/EE455/05%20EE455%20Modeling%20Series%20Impedance.pdf",
   "the same formula and average distance"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not tested';

window.PROJECT.compute=function(v){
const Dm=Math.cbrt(v.s*v.s*2*v.s),L=2e-7*Math.log(Dm/v.r),X=2*Math.PI*v.f*L;
return {X:X*1609.344,Xk:X*1000,Dm,L:L*1e6};
};

window.PROJECT.model=function(k,v,o){
k.view(.55,.3,1);
k.box(4.6,.12,2.2,'green',0,-.06,0);k.cyl(.17,3.5,'wood',0,1.75,0,'y');k.cyl(.3,.12,'concrete',0,.06,0,'y');
k.box(4.9,.2,.2,'wood',0,3.05,.2);for(const s of [-1,1]){k.tube([[s*.12,2.35,.18],[s*.95,2.98,.2]],.035,'steel');k.cyl(.05,.14,'steel',s*.95,3.02,.32,'z')}k.cyl(.06,.5,'steel',0,3.05,.1,'z');
k.box(.4,.55,.04,'yellow',0,1.5,.18);
const u=()=>.42+.0165*v.s;
const ph=['red','orange','blue'].map((m,i)=>{const g=k.group(0,0,0);k.cyl(.04,.3,'steel',0,3.27,.2,'y',g);[.15,.13,.1].forEach((r,j)=>k.cyl(r,.08,'white',0,3.42+j*.1,.2,'y',g));k.cyl(.06,.12,m,0,3.72,.2,'y',g);k.cyl(.045,3.2,'steel',0,3.79,0,'z',g);
 const rg=[0,1,2].map(j=>k.ring(1,.012,'glow:'+['#e0483d','#f0953a','#3d8fe0'][i],0,3.79,.95-.35*j,'z',g));return {g,rg}});
k.label('Crossarm',-2.2,3.05,.3);k.label('Wooden pole',.12,.9,.15);k.label('Insulator',0,3.5,.3);const lx=k.label('Phase c',1,3.79,-1.2);
return (t,v,o)=>{const d=Math.min(2.25,.32+.0162*v.s);ph.forEach((p,i)=>{p.g.position.x=(i-1)*d;const w=Math.sin(t*2-i*2*Math.PI/3);p.rg.forEach((r,j)=>{const q=(.12+.1*j)*(.45+.75*Math.abs(w));r.scale.set(q,q,1)})});lx.position.x=d;lx.write(fmt(o.X,3)+' Ω per mile')};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const d=70+130*(v.s-10)/110,cx=320,y=210,col=[C.c,C.a,C.b];
box(cx-d-50,y+34,2*d+100,20,C.ink,'#c79a68',3);box(cx-11,y+54,22,110,C.ink,'#c79a68',0);
[-1,0,1].forEach((i,n)=>{const x=cx+i*d;box(x-9,y+14,18,20,C.ink,'#8c4a36',3);circle(x,y,15,C.ink,C.steel);circle(x,y,6,col[n],col[n]);text(['a','b','c'][n],x,y+86,col[n],20,'center');line(x,y-20,x,y-(i?112:62),C.grid,2)});
dim(cx-d,y-55,cx,y-55,fmt(v.s,0)+' in');dim(cx,y-55,cx+d,y-55,fmt(v.s,0)+' in');dim(cx-d,y-105,cx+d,y-105,fmt(2*v.s,0)+' in');
text('Average distance '+fmt(o.Dm,1)+' in',cx,398,C.ink,20,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=[130,320,510],col=[C.c,C.a,C.b],y=170;
cx.forEach((x,i)=>{const w=Math.sin(t*2-i*2*Math.PI/3);for(let j=1;j<4;j++){ctx.globalAlpha=.25+.75*Math.abs(w);circle(x,y,18+22*j*(.35+.65*Math.abs(w)),col[i],'none')}ctx.globalAlpha=1;circle(x,y,15,C.ink,C.steel);
 if(w>0)circle(x,y,5,C.ink,C.ink);else{line(x-7,y-7,x+7,y+7,C.ink,3);line(x+7,y-7,x-7,y+7,C.ink,3)}text('Phase '+'abc'[i],x,284,col[i],18,'center');
 line(x-62,340,x+62,340,C.grid,2);arrow(x,340,x+58*w,340,col[i],5)});
text('Dot: current towards you. Cross: away from you.',320,46,C.dim,17,'center');text('Current in each wire',320,390,C.dim,17,'center');
};
