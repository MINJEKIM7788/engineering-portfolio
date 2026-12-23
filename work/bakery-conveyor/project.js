window.PROJECT={
 "title": "Bakery conveyor: belt pull and motor power",
 "summary": "A flat belt carries loaded trays over a stainless steel bed. This page shows how the load, belt speed and friction decide the belt pull and the motor size.",
 "hero": {
  "title": "The machine",
  "text": "A gearmotor turns the drive roller, and the belt slides over a flat bed. The frame is designed in 304 stainless steel with a #4 finish, which is easy to clean. The side panels are flat sheet with CNC punched slots, so few separate parts are needed."
 },
 "drawing": {
  "title": "A cut across the belt",
  "text": "The belt rests on a folded sheet bed that bolts between two folded side panels. The return belt runs back on a roller below. Sheet and belt thickness are drawn larger than real so they are easy to see."
 },
 "motion": {
  "title": "What the motor pulls against",
  "text": "The belt drags the trays along while friction on the bed pulls the other way. The bars show how much of the pull comes from the trays and how much from the belt's own weight."
 },
 "graph": {
  "title": "Tray spacing and motor power",
  "text": "Trays placed close together put more mass on the belt, so the power rises quickly on the left. With wide spacing the curve flattens because the weight of the belt itself remains."
 },
 "inputs": [
  {
   "key": "L",
   "label": "Conveyor length",
   "unit": "m",
   "min": 1,
   "max": 6,
   "step": 0.1,
   "value": 3
  },
  {
   "key": "m",
   "label": "Mass of one loaded tray",
   "unit": "kg",
   "min": 1,
   "max": 12,
   "step": 0.5,
   "value": 4.5
  },
  {
   "key": "s",
   "label": "Tray spacing, centre to centre",
   "unit": "m",
   "min": 0.5,
   "max": 1.5,
   "step": 0.05,
   "value": 0.75
  },
  {
   "key": "vb",
   "label": "Belt speed",
   "unit": "m/min",
   "min": 3,
   "max": 30,
   "step": 1,
   "value": 12
  },
  {
   "key": "mu",
   "label": "Friction between belt and bed",
   "unit": "",
   "min": 0.15,
   "max": 0.45,
   "step": 0.01,
   "value": 0.3
  }
 ],
 "outputs": [
  {
   "key": "rate",
   "label": "Trays delivered",
   "unit": "per min",
   "digits": 1
  },
  {
   "key": "w",
   "label": "Tray load on the belt",
   "unit": "kg/m",
   "digits": 1
  },
  {
   "key": "F",
   "label": "Belt pull",
   "unit": "N",
   "digits": 1
  },
  {
   "key": "T",
   "label": "Drive roller torque",
   "unit": "N·m",
   "digits": 2
  },
  {
   "key": "P",
   "label": "Motor power needed",
   "unit": "W",
   "digits": 1
  }
 ],
 "assumptions": "The conveyor is level and the belt is 500 mm wide with a mass of 1.2 kg per metre. The effective drive diameter is 80 mm, the drive efficiency is 0.70 and the service factor is 1.5. Gravity is 9.81 m/s² and each tray is 0.4 m long.",
 "steps": [
  {
   "title": "Tray rate",
   "text": "Belt speed divided by spacing gives the trays that arrive each minute.",
   "tex": "n_t=\\frac{v_b}{s}",
   "key": "rate"
  },
  {
   "title": "Load per metre",
   "text": "Spread the mass of one tray over the spacing between trays.",
   "tex": "w=\\frac{m}{s}",
   "key": "w"
  },
  {
   "title": "Belt pull",
   "text": "The pull must overcome friction under the trays and the carrying belt.",
   "tex": "F=\\mu g L (w+w_b)",
   "key": "F"
  },
  {
   "title": "Roller torque",
   "text": "The pull acts at the radius of the drive roller.",
   "tex": "T=\\frac{F D}{2}",
   "key": "T"
  },
  {
   "title": "Motor power",
   "text": "Pull times speed is the useful power. The service factor adds margin and the efficiency covers drive losses.",
   "tex": "P=\\frac{K_s F v_b}{60\\,\\eta}",
   "key": "P"
  }
 ],
 "plot": {
  "x": "s",
  "y": "P"
 },
 "limits": "The return belt, roller bearings, belt cleaning scrapers and starting loads are left out. Trays held back by a stop would add more friction. The 3D model keeps a fixed length.",
 "cases": [
  {
   "name": "Heavy trays, close",
   "set": {
    "m": 12,
    "s": 0.5
   },
   "text": "More dough on every metre of belt."
  },
  {
   "name": "Dirty bed",
   "set": {
    "mu": 0.45
   },
   "text": "Flour and grease raise the friction."
  },
  {
   "name": "Fast line",
   "set": {
    "vb": 30
   },
   "text": "The pull is the same, but the power goes up with speed."
  }
 ],
 "verdict": [
  {
   "when": [
    "P",
    ">",
    150
   ],
   "text": "This needs a clearly larger gearmotor. Wider spacing or a smoother bed would help first.",
   "tone": "bad"
  },
  {
   "when": [
    "mu",
    ">=",
    0.4
   ],
   "text": "Friction is high. Cleaning or a low-friction bed lowers the belt pull.",
   "tone": "bad"
  },
  {
   "text": "A small gearmotor can do this.",
   "tone": "ok"
  }
 ],
 "real": [
  "Belt makers publish friction values for sliding beds. One guide lists 0.24 for galvanized steel and up to 0.5 for other surfaces.",
  "Bakery conveyors use welded, open frames with few flat ledges, so flour cannot collect and water runs off.",
  "From my own shop notes: #4 stainless has a visible grain, so all panels should have the grain in the same direction.",
  "From my own shop notes: drill a small pilot hole first in stainless, and leave enough thread past the nut."
 ],
 "mistakes": [
  "Sizing the motor for running only. Starting with a full belt needs more torque.",
  "Mixing up belt pull and power. Speed changes the power, not the pull."
 ],
 "sources": [
  [
   "Forbo Siegling, belt calculation guide",
   "https://forbo.com/media/document/4ebaace0-008f-466a-b319-6313530e12d8",
   "belt pull method and friction values"
  ],
  [
   "American Society of Baking",
   "https://asbe.org/article/hygienic-design-of-bakery-equipment/",
   "hygienic design of bakery equipment"
  ],
  [
   "Baking Business",
   "https://bakingbusiness.com/articles/46271-conveyors-built-for-safety-sanitation-and-saving-time",
   "cleaning and safety of conveyors"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const g=9.81, wb=1.2, D=0.08, eff=0.7, Ks=1.5;
const rate=v.vb/v.s;
const w=v.m/v.s;
const F=v.mu*g*v.L*(w+wb);
const T=F*D/2;
const P=Ks*F*(v.vb/60)/eff;
return {rate,w,F,T,P};
};

window.PROJECT.model=function(k,v,o){
k.view(0.5,0.45,1);
k.box(6.4,0.06,2.8,'concrete',0,-1.01,0.1);
for(const z of [-0.72,0.72]){
  const q=z>0?1:-1;
  k.box(5.5,0.34,0.05,'steel',0,0.8,z);
  k.box(5.5,0.03,0.08,'steel',0,0.645,z-q*0.06);
  for(let i=0;i<8;i++) k.box(0.28,0.07,0.056,'black',-1.75+i*0.5,0.8,z);
  k.tube([[-2.5,1.2,q*0.62],[0,1.2,q*0.62],[2.5,1.2,q*0.62]],0.025,'steel');
  for(const x of [-2,-0.7,0.7,2]){
    k.cyl(0.022,0.36,'steel',x,1.04,q*0.775,'y');
    k.cyl(0.018,0.17,'steel',x,1.2,q*0.695,'z');
    k.box(0.1,0.1,0.05,'darkSteel',x,0.91,q*0.77);
  }
  for(const x of [-1.9,1.9]){
    k.box(0.1,1.46,0.1,'steel',x,-0.1,q*0.69);
    k.cyl(0.03,0.13,'darkSteel',x,-0.89,q*0.69,'y');
    k.cyl(0.1,0.05,'black',x,-0.955,q*0.69,'y');
    for(const dy of [0.7,0.9]) k.cyl(0.028,0.04,'darkSteel',x,dy,q*0.76,'z');
  }
  k.box(3.7,0.07,0.07,'steel',0,-0.5,q*0.69);
  k.box(0.46,0.08,0.056,'black',-2.47,0.8,z);
  k.cyl(0.025,0.4,'steel',-2.3,0.8,q*0.8,'x');
  k.box(0.06,0.14,0.1,'steel',-2.12,0.8,q*0.79);
  for(const x of [-1.1,0.9]) k.box(0.1,0.24,0.03,'steel',x,0.56,q*0.68);
}
for(const x of [-1.9,1.9]) k.box(0.07,0.07,1.3,'steel',x,-0.5,0);
k.box(4.7,0.03,1.36,'steel',0,0.98,0);
const bearing=(x,z)=>{
  const q=z>0?1:-1;
  k.box(0.26,0.28,0.07,'darkSteel',x,0.8,z);
  k.cyl(0.09,0.07,'steel',x,0.8,z+q*0.05,'z');
  for(const a of [-0.09,0.09]) for(const b of [-0.1,0.1]) k.cyl(0.02,0.03,'black',x+a,0.8+b,z+q*0.045,'z');
};
bearing(-2.6,0.78); bearing(-2.6,-0.78); bearing(2.6,-0.78);
const rollers=[];
for(const x of [-2.6,2.6]){
  const g=k.group(x,0.8,0);
  k.cyl(0.195,1.26,'darkSteel',0,0,0,'z',g);
  k.cyl(0.05,1.78,'steel',0,0,0,'z',g);
  rollers.push(g);
}
const small=[];
for(const x of [-1.1,0.9]){
  const g=k.group(x,0.51,0);
  k.cyl(0.058,1.26,'steel',0,0,0,'z',g); k.cyl(0.02,1.42,'darkSteel',0,0,0,'z',g);
  small.push(g);
}
k.box(5.2,0.03,1.2,'blue',0,1.015,0);
k.box(5.2,0.03,1.2,'blue',0,0.585,0);
for(let i=0;i<10;i++){
  const a=-Math.PI/2+(i+0.5)*Math.PI/10;
  const r=k.box(0.03,0.075,1.2,'blue',2.6+0.215*Math.cos(a),0.8+0.215*Math.sin(a),0); r.rotation.z=a;
  const l=k.box(0.03,0.075,1.2,'blue',-2.6-0.215*Math.cos(a),0.8+0.215*Math.sin(a),0); l.rotation.z=-a;
}
const marks=[]; for(let i=0;i<3;i++) marks.push(k.box(0.035,0.008,1.18,'white',0,1.033,0));
k.box(0.36,0.4,0.05,'steel',2.6,0.8,0.79);
k.box(0.42,0.48,0.36,'grey',2.6,0.8,0.99);
k.cyl(0.13,0.05,'darkSteel',2.6,0.8,1.19,'z');
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.018,0.03,'black',2.6+0.17*Math.cos(a),0.8+0.17*Math.sin(a),1.18,'z');}
k.cyl(0.21,0.06,'darkSteel',2.6,0.53,0.99,'y');
k.cyl(0.17,0.62,'grey',2.6,0.2,0.99,'y');
for(let i=0;i<9;i++) k.cyl(0.195,0.018,'grey',2.6,0.44-i*0.055,0.99,'y');
k.cyl(0.19,0.13,'darkSteel',2.6,-0.13,0.99,'y');
k.box(0.12,0.24,0.18,'darkSteel',2.36,0.24,0.99);
k.box(0.36,0.46,0.16,'steel',1.9,0,0.83);
k.cyl(0.045,0.05,'green',1.82,0.08,0.93,'z');
k.cyl(0.045,0.05,'red',1.98,0.08,0.93,'z');
k.box(0.22,0.1,0.02,'black',1.9,-0.09,0.915);
k.tube([[2.36,0.12,0.99],[2.34,-0.2,0.99],[2.18,-0.4,0.93],[2.0,-0.38,0.85],[1.96,-0.22,0.83]],0.022,'black');
const trays=[];
for(let i=0;i<7;i++){
  const g=k.group(0,1.035,0);
  k.box(0.7,0.02,1.0,'darkSteel',0,0.012,0,g);
  for(const z of [-0.5,0.5]) k.box(0.72,0.08,0.02,'steel',0,0.045,z,g);
  for(const x of [-0.35,0.35]) k.box(0.02,0.08,1.0,'steel',x,0.045,0,g);
  for(const x of [-0.17,0.17]) for(const z of [-0.31,0,0.31]){const b=k.sphere(0.13,'wood',x,0.09,z,g); b.scale.set(1.1,0.72,1);}
  trays.push(g);
}
k.label('Food-grade belt',-2.81,0.82,0.35);
k.label('Punched 304 side panel',-0.5,0.87,0.75);
k.label('Adjustable feet',-1.9,-0.94,0.76);
k.label('Gearmotor',2.72,0.2,1.15);
const pull=k.label('',2.82,0.84,0.2);
const R=0.234, half=Math.PI*R, per=10.4+2*half;
return (t,v,o)=>{
  const d=t*v.vb/60*1.8, gap=v.s*1.8, n=Math.min(7,Math.ceil(5/gap)+1);
  trays.forEach((g,i)=>{
    const x=(d+i*gap)%(n*gap);
    g.visible=i<n&&x<5;
    const e=Math.max(0.01,Math.min(1,x/0.2,(5-x)/0.2));
    g.scale.set(e,e,e); g.position.x=-2.5+x;
  });
  marks.forEach((b,i)=>{
    const q=(d+i*per/3)%per; let x,y,a;
    if(q<5.2){x=-2.6+q;y=0.8+R;a=0;}
    else if(q<5.2+half){a=-(q-5.2)/R;x=2.6-R*Math.sin(a);y=0.8+R*Math.cos(a);}
    else if(q<10.4+half){x=2.6-(q-5.2-half);y=0.8-R;a=Math.PI;}
    else{const c=(q-10.4-half)/R;a=-Math.PI-c;x=-2.6-R*Math.sin(c);y=0.8-R*Math.cos(c);}
    b.position.set(x,y,0); b.rotation.z=a;
  });
  rollers.forEach(g=>{g.rotation.z=-d/0.215;});
  small.forEach(g=>{g.rotation.z=d/0.058;});
  pull.write('Belt pull '+fmt(o.F,0)+' N');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const sheet='#97a3ab', belt='#3f7fb5';
text('Cut across the belt',28,42,C.ink,20);
for(let i=0;i<3;i++) box(225+i*66,114,58,50,C.ink,'#d09a5b',18);
path([[204,132],[212,167],[428,167],[436,132]],C.ink,4);
arrow(320,56,320,106,C.c,4);
text('Load '+fmt(o.w,1)+' kg/m',338,78,C.c,18);
path([[140,164],[148,164],[148,312],[182,312],[182,320],[140,320],[140,164]],C.ink,1.5,sheet);
path([[500,164],[492,164],[492,312],[458,312],[458,320],[500,320],[500,164]],C.ink,1.5,sheet);
path([[148,180],[492,180],[492,220],[484,220],[484,188],[156,188],[156,220],[148,220],[148,180]],C.ink,1.5,sheet);
box(170,170,300,9,C.ink,belt,2);
for(const s of [-1,1]){
  const X=a=>320+s*a;
  const r=(a,b,y,h)=>box(Math.min(X(a),X(b)),y,b-a,h,C.ink,C.steel,1);
  r(160,186,202,6);
  r(180,187,198,14);
  r(158,164,198,14);
}
metal(130,271,380,8,false,1);
metal(165,262,310,26,false,3);
box(170,253,300,9,C.ink,belt,2);
line(320,207,320,190,C.dim,1.5);
text('Slider bed',320,227,C.ink,17,'center');
line(320,300,320,290,C.dim,1.5);
text('Return roller',320,318,C.ink,17,'center');
line(528,145,464,172,C.dim,1.5);
text('Belt',533,148,C.b,17);
line(522,240,501,240,C.dim,1.5);
text('304 sheet',527,246,C.ink,17);
line(140,326,140,370,C.dim,1);
line(500,326,500,370,C.dim,1);
dim(140,362,500,362,'600 mm');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const sc=500/v.L, d=t*v.vb/60*sc, gap=v.s*sc, tw=0.4*sc, cy=216;
text(fmt(o.rate,1)+' trays per minute',320,48,C.ink,20,'center');
box(20,188,21,6,C.ink,C.steel,1);
box(599,188,21,6,C.ink,C.steel,1);
box(104,194,432,6,C.ink,C.steel,1);
for(const x of [70,570]){
  circle(x,cy,22,C.ink,C.steel);
  const a=d/26;
  for(let i=0;i<3;i++){const b=a+i*2*Math.PI/3; line(x+6*Math.cos(b),cy+6*Math.sin(b),x+18*Math.cos(b),cy+18*Math.sin(b),C.dim,3);}
  circle(x,cy,5,C.ink,C.ink);
}
ctx.save();
ctx.beginPath(); ctx.moveTo(70,190); ctx.lineTo(570,190); ctx.arc(570,cy,26,-Math.PI/2,Math.PI/2); ctx.lineTo(70,242); ctx.arc(70,cy,26,Math.PI/2,Math.PI*1.5); ctx.closePath();
ctx.lineWidth=6; ctx.strokeStyle='#3f7fb5'; ctx.stroke();
ctx.lineWidth=2; ctx.strokeStyle='#ffffff'; ctx.setLineDash([8,22]); ctx.lineDashOffset=-d; ctx.stroke();
ctx.restore();
ctx.save(); ctx.beginPath(); ctx.rect(20,120,600,68); ctx.clip();
const n=Math.ceil(600/gap)+2;
for(let i=0;i<n;i++){
  const x=20-tw+((d+i*gap)%(n*gap));
  if(x>620) continue;
  const bw=(tw-6)/3;
  for(let j=0;j<3;j++) box(x+3+j*bw,156,Math.max(3,bw-1),26,C.ink,'#d09a5b',Math.min(10,bw/2-1));
  path([[x,168],[x+2,185],[x+tw-2,185],[x+tw,168]],C.ink,3);
}
ctx.restore();
arrow(188,221,112,221,C.c,4);
text('Friction',198,227,C.c,17);
arrow(458,221,534,221,C.a,4);
text('Belt pull',448,227,C.a,17,'right');
text('Drive roller',566,274,C.dim,16,'center');
const share=o.w/(o.w+1.2), Ft=o.F*share, Fb=o.F-Ft;
text('Belt pull is '+fmt(o.F,0)+' N in total',30,300,C.ink,17);
text('Due to trays',30,335,C.a,17);
box(150,320,370,20,'none',C.grid,4);
box(150,320,Math.max(2,370*share),20,'none',C.a,4);
text(fmt(Ft,0)+' N',534,336,C.a,17);
text('Due to belt',30,375,C.b,17);
box(150,360,370,20,'none',C.grid,4);
box(150,360,Math.max(2,370*(1-share)),20,'none',C.b,4);
text(fmt(Fb,0)+' N',534,376,C.b,17);
};
