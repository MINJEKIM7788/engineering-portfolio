window.PROJECT={
 "title": "Transformer test: what is inside the box",
 "summary": "Two simple tests show how a transformer behaves without opening it. The starting numbers are my own meter readings from the lab, done with a lab partner.",
 "hero": {
  "title": "The transformer",
  "text": "Two copper coils share one steel core. The first coil makes a changing magnetic field, shown by the orange dots, and that field makes a voltage in the second coil."
 },
 "drawing": {
  "title": "Two tests, two answers",
  "text": "With nothing connected, the meter sees only the core. With the output shorted and a very low voltage, it sees only the wires. So each test finds one part of the transformer."
 },
 "motion": {
  "title": "Twice the turns, twice the voltage",
  "text": "I measured 118.5 V going in and 238.1 V coming out. The coils have 684 and 1,364 turns, so theory and test agree within 1%. The motion is slowed down."
 },
 "graph": {
  "title": "More core loss, lower core resistance",
  "text": "If the core wastes more power at the same voltage, it acts like a smaller resistor across the input."
 },
 "inputs": [
  {
   "key": "Vo",
   "label": "Open test: voltage",
   "unit": "V",
   "min": 60,
   "max": 130,
   "step": 0.1,
   "value": 119.9
  },
  {
   "key": "Po",
   "label": "Open test: power",
   "unit": "W",
   "min": 0.5,
   "max": 3.4,
   "step": 0.1,
   "value": 2.1
  },
  {
   "key": "So",
   "label": "Open test: apparent power",
   "unit": "VA",
   "min": 3.5,
   "max": 8,
   "step": 0.1,
   "value": 4
  },
  {
   "key": "Is",
   "label": "Short test: current",
   "unit": "A",
   "min": 0.1,
   "max": 0.5,
   "step": 0.01,
   "value": 0.27
  },
  {
   "key": "Ps",
   "label": "Short test: power",
   "unit": "W",
   "min": 0.5,
   "max": 2.4,
   "step": 0.1,
   "value": 1.8
  },
  {
   "key": "Ss",
   "label": "Short test: apparent power",
   "unit": "VA",
   "min": 2.5,
   "max": 6,
   "step": 0.1,
   "value": 3
  }
 ],
 "outputs": [
  {
   "key": "Rc",
   "label": "Core resistance",
   "unit": "Ω",
   "digits": 0
  },
  {
   "key": "Xm",
   "label": "Magnetizing reactance",
   "unit": "Ω",
   "digits": 0
  },
  {
   "key": "Rq",
   "label": "Wire resistance",
   "unit": "Ω",
   "digits": 1
  },
  {
   "key": "Xq",
   "label": "Leakage reactance",
   "unit": "Ω",
   "digits": 1
  },
  {
   "key": "pf",
   "label": "Power factor with no load",
   "unit": "",
   "digits": 3
  }
 ],
 "assumptions": "Voltage, current, power and apparent power are meter readings at 60 Hz. The core parts sit across the input, and the wire parts sit in line with it.",
 "steps": [
  {
   "title": "Core resistance",
   "text": "The power in the open test is lost in the steel core.",
   "tex": "R_c=\\frac{V_{oc}^2}{P_{oc}}",
   "key": "Rc"
  },
  {
   "title": "Magnetizing reactance",
   "text": "Find the reactive power first. It builds the magnetic field.",
   "tex": "X_m=\\frac{V_{oc}^2}{\\sqrt{S_{oc}^2-P_{oc}^2}}",
   "key": "Xm"
  },
  {
   "title": "Wire resistance",
   "text": "The power in the short test is lost in the copper wires.",
   "tex": "R_{eq}=\\frac{P_{sc}}{I_{sc}^2}",
   "key": "Rq"
  },
  {
   "title": "Leakage reactance",
   "text": "A little of the field misses the second coil.",
   "tex": "X_{eq}=\\frac{\\sqrt{S_{sc}^2-P_{sc}^2}}{I_{sc}^2}",
   "key": "Xq"
  }
 ],
 "plot": {
  "x": "Po",
  "y": "Rc"
 },
 "limits": "The two tests may not use the same part of the winding, so treat them as two separate results. The small readings also have rounding errors.",
 "cases": [
  {
   "name": "My readings",
   "set": {},
   "text": "These are the numbers from my sheet."
  },
  {
   "name": "A lossy core",
   "set": {
    "Po": 3.2
   },
   "text": "More power turns into heat in the steel."
  },
  {
   "name": "Thicker wire",
   "set": {
    "Ps": 0.8
   },
   "text": "The same current loses less power."
  }
 ],
 "verdict": [
  {
   "when": [
    "pf",
    ">",
    0.75
   ],
   "text": "Most of the no-load current now only heats the core.",
   "tone": "bad"
  },
  {
   "text": "With no load, most of the current builds the magnetic field and does no work.",
   "tone": "ok"
  }
 ],
 "real": [
  "Power companies pay for core loss all day, even at night when nobody uses power. Wire loss appears only under load.",
  "The short test needs a very low voltage. I used 11 V. Full voltage would destroy the transformer."
 ],
 "mistakes": [
  "Using the open test to find the wire loss. The current is far too small.",
  "Adding real and reactive power directly. They form a right triangle."
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not tested';

window.PROJECT.compute=function(v){
const Qo=Math.sqrt(v.So*v.So-v.Po*v.Po),Qs=Math.sqrt(v.Ss*v.Ss-v.Ps*v.Ps);
return {Rc:v.Vo*v.Vo/v.Po,Xm:v.Vo*v.Vo/Qo,Rq:v.Ps/(v.Is*v.Is),Xq:Qs/(v.Is*v.Is),pf:v.Po/v.So};
};

window.PROJECT.model=function(k,v,o){
k.view(.4,.35,1);
k.box(6.4,.2,2.6,'black',0,.1,0);for(const x of [-2.9,2.9])for(const z of [-1,1])k.cyl(.09,.08,'steel',x,.24,z,'y');
const y0=.45;for(let i=0;i<11;i++){const z=-.5+i*.1,m=i%2?'steel':'darkSteel';k.box(4,.62,.09,m,0,y0+.31,z);k.box(4,.62,.09,m,0,y0+2.69,z);k.box(.62,1.76,.09,m,-1.69,y0+1.5,z);k.box(.62,1.76,.09,m,1.69,y0+1.5,z)}
for(const y of [y0+.31,y0+2.69])for(const z of [-.62,.62]){k.box(4.3,.22,.1,'grey',0,y,z);for(const x of [-1.95,1.95])k.cyl(.08,.12,'steel',x,y,z*1.1,'z')}
for(const x of [-1.69,1.69]){k.box(1.05,1.6,1.45,'white',x,y0+1.5,0);for(const y of [y0+.68,y0+2.32])k.box(1.5,.07,1.85,'black',x,y,0)}
for(let i=0;i<9;i++){const s=k.group(-1.69,y0+.8+i*.175,0);const r=.66;k.tube([[-r,0,-.82],[r,0,-.82],[r,0,.82],[-r,0,.82],[-r,0,-.82]],.075,'copper',s)}
for(let i=0;i<17;i++){const s=k.group(1.69,y0+.78+i*.09,0);const r=.66;k.tube([[-r,0,-.82],[r,0,-.82],[r,0,.82],[-r,0,.82],[-r,0,-.82]],.042,'orange',s)}
for(const [x,m] of [[-2.75,'red'],[-2.4,'black'],[2.4,'red'],[2.75,'black']]){k.cyl(.1,.14,m,x,.28,.95,'y');k.cyl(.05,.12,'brass',x,.4,.95,'y')}
k.tube([[-2.35,1.25,.82],[-2.55,.9,1.0],[-2.4,.42,.95]],.035,'black');k.tube([[-2.35,2.6,.82],[-2.9,1.6,1.05],[-2.75,.42,.95]],.035,'red');k.tube([[2.35,1.25,.82],[2.6,.9,1.0],[2.75,.42,.95]],.035,'black');k.tube([[2.35,2.6,.82],[2.2,1.4,1.1],[2.4,.42,.95]],.035,'red');
const d=k.dots(22,.075,'glow:#ff9a2e');
k.label('Steel core',.2,y0+2.75,.65);k.label('Input coil, 684 turns',-1.9,y0+1.6,.88);k.label('Output coil, 1,364 turns',1.9,y0+1.6,.88);k.label('Magnetic field',0,y0+.35,.68);
const a=1.69,b=1.19,per=4*(a+b);
return t=>{const sh=.35*Math.sin(t*2);d.forEach((q,i)=>{let s=((i/22+sh/8+1)%1)*per,x,y;if(s<2*a){x=-a+s;y=b}else if((s-=2*a)<2*b){x=a;y=b-s}else if((s-=2*b)<2*a){x=a-s;y=-b}else{x=-a;y=-b+s-2*a}
 q.position.set(x,y0+1.5+y,.74);q.visible=Math.abs(y)>.9;const w=.5+.7*Math.abs(Math.cos(t*2));q.scale.set(w,w,w)})};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const res=(x,y,s,c)=>{box(x-13,y-32,26,64,c,C.paper,2);text(s,x,y+58,c,16,'center')};
const coil=(x,y,s,c)=>{const p=[];for(let i=0;i<=48;i++)p.push([x+11*Math.abs(Math.sin(i/48*Math.PI*4)),y-32+64*i/48]);path(p,c,3);text(s,x,y+58,c,16,'center')};
text('Open test: the core',30,40,C.ink,20);circle(60,120,22,C.ink,'none');text('V',60,126,C.ink,17,'center');
line(60,98,60,72,C.ink,2.5);line(60,72,290,72,C.ink,2.5);line(60,142,60,204,C.ink,2.5);line(60,204,290,204,C.ink,2.5);
for(const x of [170,290]){line(x,72,x,90,C.ink,2.5);line(x,154,x,204,C.ink,2.5)}box(157,90,26,64,C.a,C.paper,2);{const p=[];for(let i=0;i<=48;i++)p.push([290+11*Math.abs(Math.sin(i/48*Math.PI*4)),90+64*i/48]);path(p,C.b,3)}
text('Core '+fmt(o.Rc,0)+' Ω',345,112,C.a,18);text('Field '+fmt(o.Xm,0)+' Ω',345,146,C.b,18);
for(let i=0;i<5;i++){const s=(t*.15+i/5)%1;circle(60+230*s,72,4,C.c,C.c)}
line(30,226,610,226,C.grid,2);text('Short test: the wires',30,262,C.ink,20);circle(60,340,22,C.ink,'none');text('V',60,346,C.ink,17,'center');
line(60,318,60,296,C.ink,2.5);line(60,296,130,296,C.ink,2.5);box(130,283,64,26,C.a,C.paper,2);line(194,296,230,296,C.ink,2.5);{const p=[];for(let i=0;i<=48;i++)p.push([230+64*i/48,296-11*Math.abs(Math.sin(i/48*Math.PI*4))]);path(p,C.b,3)}line(294,296,330,296,C.ink,2.5);line(330,296,330,384,C.c,3);line(330,384,60,384,C.ink,2.5);line(60,384,60,362,C.ink,2.5);
text('Wires '+fmt(o.Rq,1)+' Ω',375,318,C.a,18);text('Leakage '+fmt(o.Xq,1)+' Ω',375,352,C.b,18);for(let i=0;i<5;i++){const s=(t*.3+i/5)%1;circle(60+270*s,296,4,C.c,C.c)}
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const w=(y,a,c,l,s)=>{line(150,y,610,y,C.grid,2);const p=[];for(let x=0;x<=460;x+=3)p.push([150+x,y-a*Math.sin(x/460*4*Math.PI-t*2)]);path(p,c,4);text(l,20,y-8,c,18);text(s,20,y+18,C.ink,19)};
w(120,38,C.c,'In','118.5 V');w(285,38*238.1/118.5,C.b,'Out','238.1 V');text('684 turns in, 1,364 turns out',380,402,C.dim,17,'center');
};
