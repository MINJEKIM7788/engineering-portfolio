window.PROJECT={
 "title": "Ideal Rankine cycle: from steam to shaft power",
 "summary": "A steam power plant boils water, expands the steam in a turbine and turns it back into water. This page shows how the enthalpy at each point gives the efficiency of the ideal cycle.",
 "hero": {
  "title": "The plant",
  "text": "Steam leaves the boiler through the top pipe and spins the turbine, which drives the generator. The condenser below turns the used steam back into water, and the feed pump returns it to the boiler. The top half of the turbine casing is left off so the blades can be seen."
 },
 "drawing": {
  "title": "The four states",
  "text": "Each numbered point shows the enthalpy of the steam (orange pipes) or water (solid blue pipes) there. The red arrow is heat into the boiler, the green arrows are work at the turbine and pump, and the dashed purple line is separate cooling water."
 },
 "motion": {
  "title": "One kilogram goes round",
  "text": "The dot follows 1 kg of water through the cycle, and its height shows the enthalpy. The pump step is almost flat because pumping liquid water takes very little work."
 },
 "graph": {
  "title": "Less energy left in the exhaust",
  "text": "The line shows efficiency against turbine outlet enthalpy, with the other states fixed. It falls because energy still in the exhaust steam has not become work."
 },
 "inputs": [
  {
   "key": "h3",
   "label": "Turbine inlet enthalpy, h3",
   "unit": "kJ/kg",
   "min": 2700,
   "max": 3600,
   "step": 1,
   "value": 3303
  },
  {
   "key": "h4",
   "label": "Turbine outlet enthalpy, h4",
   "unit": "kJ/kg",
   "min": 1800,
   "max": 2600,
   "step": 1,
   "value": 2103
  },
  {
   "key": "h1",
   "label": "Pump inlet enthalpy, h1",
   "unit": "kJ/kg",
   "min": 100,
   "max": 420,
   "step": 1,
   "value": 174
  },
  {
   "key": "wp",
   "label": "Enthalpy rise in the pump",
   "unit": "kJ/kg",
   "min": 1,
   "max": 20,
   "step": 0.5,
   "value": 6
  },
  {
   "key": "m",
   "label": "Steam flow",
   "unit": "kg/s",
   "min": 5,
   "max": 100,
   "step": 1,
   "value": 40
  }
 ],
 "outputs": [
  {
   "key": "h2",
   "label": "Boiler inlet enthalpy, h2",
   "unit": "kJ/kg",
   "digits": 1
  },
  {
   "key": "qin",
   "label": "Heat added in the boiler",
   "unit": "kJ/kg",
   "digits": 0
  },
  {
   "key": "wnet",
   "label": "Net work",
   "unit": "kJ/kg",
   "digits": 0
  },
  {
   "key": "eta",
   "label": "Cycle efficiency",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "P",
   "label": "Net power",
   "unit": "MW",
   "digits": 1
  }
 ],
 "assumptions": "The flow is steady, and changes in speed and height are ignored. The turbine and pump are ideal, with no friction or heat loss, and the pipes lose no heat or pressure. The enthalpies are given values, as read from steam tables, and 1 MW is 1000 kJ/s.",
 "steps": [
  {
   "title": "Boiler inlet enthalpy",
   "text": "The pump work is added to the water, so its enthalpy rises a little.",
   "tex": "h_2=h_1+w_p",
   "key": "h2"
  },
  {
   "title": "Heat added",
   "text": "The boiler raises the enthalpy from state 2 to state 3.",
   "tex": "q_{in}=h_3-h_2",
   "key": "qin"
  },
  {
   "title": "Net work",
   "text": "Take the pump work away from the turbine work.",
   "tex": "w_{net}=(h_3-h_4)-(h_2-h_1)",
   "key": "wnet"
  },
  {
   "title": "Cycle efficiency",
   "text": "This is the share of the boiler heat that becomes net work.",
   "tex": "\\eta=\\frac{w_{net}}{q_{in}}\\times 100",
   "key": "eta"
  },
  {
   "title": "Net power",
   "text": "Multiply the net work per kilogram by the steam flow.",
   "tex": "P=\\frac{\\dot{m}\\,w_{net}}{1000}",
   "key": "P"
  }
 ],
 "plot": {
  "x": "h4",
  "y": "eta"
 },
 "limits": "A real turbine and pump have losses, so a real plant is less efficient. The inputs move freely, so some combinations do not match a real steam state. In an ideal cycle, h4 must come from expansion at constant entropy down to the condenser pressure.",
 "cases": [
  {
   "name": "Hotter steam",
   "set": {
    "h3": 3600
   },
   "text": "More energy enters the turbine."
  },
  {
   "name": "Poor condenser",
   "set": {
    "h4": 2500
   },
   "text": "The steam leaves with too much energy."
  }
 ],
 "mistakes": [
  "Forgetting the pump work. It is small, but it belongs in the net work.",
  "Dividing by the turbine work. Efficiency compares net work with the heat added."
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const h2=v.h1+v.wp;
const qin=v.h3-h2;
const wnet=(v.h3-v.h4)-v.wp;
const eta=wnet/qin*100;
const P=v.m*wnet/1000;
return {h2,qin,wnet,eta,P};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.5,1);
k.box(7.2,0.2,2.85,'concrete',0,-0.1,0.275);
// hidden spacer: leaves a clear margin around the base when the camera frames the model
const margin=k.box(8.6,0.1,4.6,'concrete',0,-0.12,0.275);
margin.visible=false;
// boiler
const bx=-2.6;
k.box(1.6,2.7,1.6,'grey',bx,1.45,0);
for(const x of [-0.82,0.82]) for(const z of [-0.82,0.82]) k.box(0.12,2.85,0.12,'darkSteel',bx+x,1.43,z);
for(const y of [0.12,1.45,2.78]) for(const z of [-0.84,0.84]) k.box(1.7,0.1,0.1,'darkSteel',bx,y,z);
for(let i=0;i<9;i++) k.cyl(0.045,1.1,'copper',bx-0.56+i*0.14,2.1,0.84,'y');
k.box(1.1,0.75,0.06,'darkSteel',bx,0.8,0.82);
const fire=[];
for(const s of [-0.26,0.26]) fire.push(k.box(0.4,0.5,0.05,'glow:#ff8a30',bx+s,0.8,0.85));
k.cyl(0.3,1.8,'steel',bx,3.03,0,'z');
for(const z of [-0.92,0.92]) k.cyl(0.25,0.08,'darkSteel',bx,3.03,z,'z');
k.cyl(0.17,1.1,'darkSteel',bx-0.5,3.3,-0.55,'y');
// steam pipe
k.tube([[bx,3.3,0],[bx,3.6,0],[bx+0.25,3.72,0],[-1.0,3.72,0],[-0.77,3.6,0],[-0.75,3.3,0],[-0.75,2.65,0]],0.09,'white');
for(const x of [-2.0,-1.3]) k.cyl(0.14,0.06,'steel',x,3.72,0,'x');
k.box(0.26,0.26,0.26,'darkSteel',-1.65,3.72,0);
k.cyl(0.03,0.3,'steel',-1.65,3.97,0,'y');
k.ring(0.14,0.025,'red',-1.65,4.1,0,'y');
// turbine
const ax=2.25;
k.pipe(0.48,0.14,0.1,'steel',-0.75,ax,0,'x');
const rotor=k.group(0,ax,0);
k.cyl(0.1,4.5,'steel',1.2,0,0,'x',rotor);
k.cyl(0.15,1.6,'steel',0.15,0,0,'x',rotor);
for(let i=0;i<6;i++){
  const x=-0.55+0.28*i, R=0.34+0.1*i, hub=0.22+0.02*i;
  // disc, then thin blades that twist from root to tip
  k.cyl(hub,0.09,'darkSteel',x,0,0,'x',rotor);
  const n=20, parts=1+Math.floor(i/2), len=(R-hub)/parts;
  for(let j=0;j<n;j++){
    const g=k.group(x,0,0,rotor); g.rotation.x=(j+0.5*(i%2))*2*Math.PI/n;
    for(let q=0;q<parts;q++){
      const b=k.box(0.13-0.015*q,len+0.015,0.014,'steel',0,hub+len*(q+0.5),0,g);
      b.rotation.y=0.35+0.28*q;
    }
  }
  const Rc=R+0.06;
  for(let j=-4;j<=4;j++){
    const g=k.group(x,ax,0); g.rotation.x=j*Math.PI/9;
    k.box(0.28,0.07,0.37*Rc,'blue',0,-Rc,0,g);
  }
  for(const s of [-1,1]){
    const d=1.04-Rc;
    k.box(0.28,0.06,d,'blue',x,ax-0.05,s*(Rc+d/2));
    k.cyl(0.03,0.08,'black',x,ax+0.01,s*0.99,'y');
  }
}
for(const s of [-1,1]) k.box(2.57,0.12,0.12,'darkSteel',0.22,ax-0.14,s*0.98);
for(const x of [-0.95,1.4]){
  k.box(0.2,2.05,1.9,'concrete',x,1.02,0);
  k.box(0.22,0.24,0.5,'blue',x,ax-0.1,0);
  k.cyl(0.2,0.24,'blue',x,ax,0,'x');
}
for(const x of [1.65,1.73]) k.cyl(0.22,0.07,'darkSteel',x,0,0,'x',rotor);
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.025,0.22,'brass',1.69,0.16*Math.cos(a),0.16*Math.sin(a),'x',rotor);}
// generator
k.box(1.6,1.6,1.1,'concrete',2.65,0.8,0);
k.box(1.4,0.16,0.95,'darkSteel',2.65,1.68,0);
k.cyl(0.5,1.3,'green',2.65,ax,0,'x');
for(const x of [1.98,3.32]) k.cyl(0.54,0.08,'darkSteel',x,ax,0,'x');
for(let i=0;i<7;i++) k.ring(0.505,0.018,'darkSteel',2.2+i*0.15,ax,0,'x');
k.box(0.6,0.16,0.36,'grey',2.65,2.8,0);
for(const x of [-0.2,0,0.2]){
  k.cyl(0.045,0.14,'white',2.65+x,2.95,0,'y');
  k.sphere(0.038,'copper',2.65+x,3.03,0);
}
// condenser
k.box(0.6,0.34,0.7,'blue',0.7,1.23,0);
k.cyl(0.5,1.5,'glass',0.25,0.65,0,'x');
for(let r=0;r<3;r++) for(let i=0;i<6;i++) k.cyl(0.03,1.5,'copper',0.25,0.6+r*0.14,-0.3+i*0.12,'x');
for(const x of [-0.55,1.05]){
  k.cyl(0.54,0.16,'blue',x,0.65,0,'x');
  for(let i=0;i<10;i++){const a=i*Math.PI/5; k.cyl(0.025,0.22,'black',x,0.65+0.49*Math.cos(a),0.49*Math.sin(a),'x');}
}
for(const x of [-0.25,0.75]) k.box(0.12,0.24,0.8,'darkSteel',x,0.12,0);
// condensate pool and hotwell, joined to the pump suction pipe
k.box(1.4,0.1,0.5,'water',0.25,0.27,0);
k.box(0.7,0.22,0.56,'blue',0.25,0.11,0);
for(const y of [0.42,0.88]){
  k.tube([[1.05,y,0.4],[1.05,y,0.95],[1.05,y,1.5]],0.1,'blue');
  k.cyl(0.15,0.06,'darkSteel',1.05,y,1.47,'z');
}
// feed pump
k.box(1.3,0.12,0.5,'darkSteel',-0.55,0.06,1.4);
k.cyl(0.27,0.22,'red',-0.95,0.42,1.4,'x');
k.cyl(0.05,0.5,'steel',-0.75,0.42,1.4,'x');
k.cyl(0.2,0.6,'grey',-0.3,0.42,1.4,'x');
for(let i=0;i<5;i++) k.ring(0.2,0.015,'darkSteel',-0.5+i*0.1,0.42,1.4,'x');
k.box(0.5,0.16,0.3,'darkSteel',-0.3,0.18,1.4);
k.cyl(0.1,0.05,'darkSteel',0.25,0.12,0.3,'z');
k.tube([[0.25,0.12,0.24],[0.25,0.12,0.85],[0.08,0.12,1.03],[-1.2,0.12,1.03],[-1.36,0.2,1.12],[-1.36,0.4,1.35],[-1.07,0.42,1.4]],0.06,'steel');
k.tube([[-0.95,0.65,1.4],[-0.95,0.92,1.4],[-1.08,1.0,1.4],[-1.4,1.0,1.4],[-1.5,1.0,1.28],[-1.5,1.0,0.6],[-1.6,1.0,0.5],[-1.82,1.0,0.5]],0.065,'steel');
const drops=k.dots(20,0.018,'water');
drops.forEach(d=>{d.visible=false;});
k.label('Boiler',-3.1,1.9,0.85);
const tl=k.label('Turbine',0.85,3.07,0);
k.label('Generator',3.0,2.4,0.48);
k.label('Condenser',0.7,0.6,0.5);
k.label('Feed pump',-0.95,0.42,1.65);
return (t,v,o)=>{
  rotor.rotation.x=t*(1.5+v.m/40);
  fire.forEach((f,i)=>{f.scale.y=0.9+0.1*Math.sin(t*9+i*2);});
  drops.forEach((d,i)=>{
    const s=(t*0.8+i*0.37)%1;
    d.visible=t>0.05;
    d.position.set(-0.35+1.2*((i*0.618)%1),0.56-0.24*s*s,-0.18+0.12*(i%4));
  });
  tl.write('Turbine '+fmt(v.h3-v.h4,0)+' kJ/kg');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const pw=3, cool='#7d3fa8';
// pipes
path([[135,150],[135,70],[450,70],[450,131]],C.a,pw);
line(500,196,500,254,C.a,pw);
path([[500,326],[500,370],[340,370]],C.b,pw);
path([[300,370],[135,370],[135,270]],C.b,pw);
arrow(270,70,310,70,C.a,pw);
arrow(135,335,135,300,C.b,pw);
// boiler
box(90,150,90,120,C.ink,C.paper,3);
path([[135,270],[135,250],[110,240],[160,225],[110,210],[160,195],[110,180],[135,170],[135,150]],C.ink,2);
arrow(28,210,84,210,C.c,5);
// turbine
path([[440,135],[510,110],[510,200],[440,175],[440,135]],C.ink,2.5,C.paper);
arrow(512,155,590,155,C.d,5);
// condenser
circle(500,290,36,C.ink,C.paper);
// cooling water: dashed, in at the top, out at the bottom
ctx.save();
ctx.setLineDash([7,4]); ctx.strokeStyle=cool; ctx.lineWidth=2.5;
ctx.beginPath(); ctx.moveTo(546,275); ctx.lineTo(488,275); ctx.lineTo(512,290); ctx.lineTo(488,305); ctx.lineTo(562,305); ctx.stroke();
ctx.restore();
arrow(604,275,546,275,cool,2.5);
arrow(562,305,604,305,cool,2.5);
// pump
circle(320,370,20,C.ink,C.paper);
path([[330,353],[300,370],[330,387]],C.ink,2);
arrow(320,412,320,393,C.d,3);
// state points
circle(230,70,5,C.ink,C.a);
circle(500,226,5,C.ink,C.a);
circle(420,370,5,C.ink,C.b);
circle(215,370,5,C.ink,C.b);
text('3: '+fmt(v.h3,0)+' kJ/kg',230,52,C.ink,17,'center');
text('4: '+fmt(v.h4,0)+' kJ/kg',513,232,C.ink,16);
text('1: '+fmt(v.h1,0)+' kJ/kg',420,356,C.ink,16,'center');
text('2: '+fmt(o.h2,0)+' kJ/kg',215,356,C.ink,16,'center');
text('Boiler',194,216,C.dim,17);
text('Turbine',428,161,C.dim,17,'right');
text('Condenser',454,296,C.dim,17,'right');
text('Pump',320,340,C.dim,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const X=i=>70+130*i, Y=h=>330-h/3700*235;
const hs=[v.h1,o.h2,v.h3,v.h4,v.h1];
const names=['Pump','Boiler','Turbine','Condenser'];
const cols=[C.a,C.c,C.d,C.b];
const notes=[
  fmt(v.wp,1)+' kJ/kg of work in',
  fmt(o.qin,0)+' kJ/kg of heat in',
  fmt(v.h3-v.h4,0)+' kJ/kg of work out',
  fmt(v.h4-v.h1,0)+' kJ/kg of heat out'
];
const p=(t/2)%4, seg=Math.min(3,Math.floor(p)), f=p-seg;
const hNow=hs[seg]+(hs[seg+1]-hs[seg])*f;
const x=X(seg)+130*f, y=Y(hNow);
box(X(seg),95,130,235,'none','rgba(120,130,140,0.12)',0);
for(let i=0;i<5;i++) line(X(i),95,X(i),330,C.grid,1);
line(70,330,590,330,C.ink,2);
path(hs.map((h,i)=>[X(i),Y(h)]),C.dim,2);
for(let i=0;i<=seg;i++){
  if(i<seg) line(X(i),Y(hs[i]),X(i+1),Y(hs[i+1]),cols[i],5);
  else line(X(i),Y(hs[i]),x,y,cols[i],5);
}
line(x,y,x,330,cols[seg],2);
circle(x,y,9,C.ink,cols[seg]);
text('Enthalpy now: '+fmt(hNow,0)+' kJ/kg',320,42,C.ink,20,'center');
text(names[seg]+': '+notes[seg],320,72,cols[seg],18,'center');
for(let i=0;i<4;i++) text(names[i],X(i)+65,356,i===seg?cols[i]:C.dim,17,'center');
text('1 kg of water, one trip round the cycle',320,392,C.dim,16,'center');
};
