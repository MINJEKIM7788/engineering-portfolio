window.PROJECT={
 "title": "GFCI: how missing current cuts the power",
 "summary": "A ground fault circuit interrupter (GFCI) compares the current going out with the current coming back. This page finds the current through a person, the current missing from the return wire and the longest time the device may take to trip.",
 "hero": {
  "title": "The machine",
  "text": "The GFCI is cut open and drawn much larger than real size. Both wires pass through the sensing ring, and the contacts open when some current returns through the person and the floor instead. The model repeats three stages: before the fault, during the fault and after the trip. The results are for the time during the fault."
 },
 "drawing": {
  "title": "The path of the missing current",
  "text": "The hot and neutral wires both pass through the ring. The orange path leaves the tool, goes through the body and shoes, and returns outside the ring."
 },
 "motion": {
  "title": "From fault to open contacts",
  "text": "When the fault starts, some current goes around the ring and joins the neutral again on the source side. The two wires inside the ring no longer match. The bar always takes three seconds to fill, so read the real time in the text."
 },
 "graph": {
  "title": "Less current, more time",
  "text": "More resistance in the shoes and floor gives less current, so the allowed trip time grows. The curve ends where the current falls below 6 mA, because no trip time applies there."
 },
 "inputs": [
  {
   "key": "V",
   "label": "Voltage to ground",
   "unit": "V",
   "min": 100,
   "max": 130,
   "step": 1,
   "value": 120
  },
  {
   "key": "Rb",
   "label": "Body resistance",
   "unit": "Ω",
   "min": 500,
   "max": 5000,
   "step": 100,
   "value": 1500
  },
  {
   "key": "Rs",
   "label": "Shoes and floor resistance",
   "unit": "Ω",
   "min": 0,
   "max": 50000,
   "step": 100,
   "value": 2500
  },
  {
   "key": "Ih",
   "label": "Current in the hot wire",
   "unit": "A",
   "min": 1,
   "max": 12,
   "step": 0.5,
   "value": 8
  }
 ],
 "outputs": [
  {
   "key": "I",
   "label": "Body current during the fault",
   "unit": "mA",
   "digits": 1
  },
  {
   "key": "In",
   "label": "Neutral current during the fault",
   "unit": "A",
   "digits": 3
  },
  {
   "key": "M",
   "label": "Body current compared with 6 mA",
   "unit": "times",
   "digits": 2
  },
  {
   "key": "T",
   "label": "Longest allowed trip time",
   "unit": "s",
   "digits": 3
  }
 ],
 "assumptions": "A Class A GFCI must trip at a ground fault current of 6 mA or more and must not trip at 4 mA or less. The longest trip time is (20/I)^1.43 seconds with I in mA, from 6 to 260 mA, and 25 ms above 260 mA. Below 6 mA no trip time applies, so no value is given. The body is one resistance in series with the shoes and floor, and all of the fault current goes through the body. The tool is a resistive load, so the currents subtract directly. A normal 15 A breaker does not trip at these small fault currents. A GFCI does not protect a person who touches both the hot and the neutral wire.",
 "steps": [
  {
   "title": "Current through the body",
   "text": "The body, shoes and floor are in series, so their resistances add. The factor 1000 changes amperes to milliamperes.",
   "tex": "I=\\frac{1000\\,V}{R_b+R_s}",
   "key": "I"
  },
  {
   "title": "Current in the neutral",
   "text": "The neutral carries what is left after the body current goes another way. The ring senses this difference.",
   "tex": "I_n=I_h-\\frac{I}{1000}",
   "key": "In"
  },
  {
   "title": "Compare with the trip level",
   "text": "A result of 1 or more means the GFCI must trip.",
   "tex": "M=\\frac{I}{6}",
   "key": "M"
  },
  {
   "title": "Longest trip time",
   "text": "Put the current in milliamperes into this formula to get seconds. Below 6 mA no trip time applies, so no value is given.",
   "tex": "T=\\begin{cases}(20/I)^{1.43} & 6\\le I\\le 260\\\\ 0.025 & I>260\\end{cases}",
   "key": "T"
  }
 ],
 "plot": {
  "x": "Rs",
  "y": "T"
 },
 "cases": [
  {
   "name": "Damp floor",
   "set": {
    "V": 120,
    "Rb": 1000,
    "Rs": 500
   },
   "text": "The current is 80 mA, so the GFCI must trip within about 0.14 s."
  },
  {
   "name": "Between the limits",
   "set": {
    "V": 120,
    "Rb": 1500,
    "Rs": 22500
   },
   "text": "At 5 mA the GFCI may trip, but it does not have to."
  },
  {
   "name": "High floor resistance",
   "set": {
    "V": 120,
    "Rb": 1500,
    "Rs": 50000
   },
   "text": "The GFCI must not trip at about 2.3 mA, but current still flows through the body."
  }
 ],
 "verdict": [
  {
   "when": [
    "I",
    "<=",
    4
   ],
   "text": "During this fault the GFCI must not trip, but this does not mean the current is safe.",
   "tone": "bad"
  },
  {
   "when": [
    "I",
    "<",
    6
   ],
   "text": "During this fault the current is between the two limits, so a trip is possible but not certain.",
   "tone": "bad"
  },
  {
   "text": "When this fault occurs, the GFCI must trip within the time shown.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Thinking that a GFCI limits the size of the current. It limits how long the current flows.",
  "Expecting a normal 15 A breaker to trip. The body current is far too small for that.",
  "Expecting protection when a person touches both hot and neutral. The current then returns through the ring, so nothing is missing."
 ],
 "limits": "Real body and floor resistances change with moisture, contact area and voltage, so the current is only an estimate. The pictures show one direction of flow, but the real current is AC and reverses many times each second. This is a study model and not a safety check for a real installation."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const I=1000*v.V/(v.Rb+v.Rs);
const In=v.Ih-I/1000;
const M=I/6;
// below 6 mA no trip time is defined, so T stays NaN
let T=NaN;
if(I>260) T=0.025;
else if(I>=6) T=Math.pow(20/I,1.43);
return {I,In,M,T};
};

window.PROJECT.model=function(k,v,o){
k.view(0.42,0.3,1);
// floor and stand, with free space at the right end
k.box(7.9,0.2,1.8,'concrete',-0.25,-1.6,0);
k.box(1.9,0.35,1.1,'wood',-2.45,-1.32,0);
// cut open housing
k.box(2.1,2.2,0.07,'grey',-2.35,0,-0.68);
k.box(2.1,0.08,1.25,'grey',-2.35,-1.1,-0.05);
k.box(0.07,2.2,0.75,'grey',-3.4,0,-0.3);
k.box(2.1,0.06,0.45,'grey',-2.35,1.1,-0.45);
// front plate with sockets and buttons
k.box(0.12,2.7,1.5,'white',-1.25,0,0);
for(const y of [0.8,-0.75]){
  k.box(0.05,0.8,0.9,'white',-1.18,y,0);
  for(const z of [-0.2,0.2]) k.box(0.03,0.26,0.07,'black',-1.15,y+0.1,z);
  k.cyl(0.07,0.03,'black',-1.15,y-0.22,0,'x');
}
k.box(0.08,0.14,0.36,'black',-1.17,0.14,0);
k.box(0.08,0.14,0.36,'red',-1.17,-0.08,0);
for(const y of [-1.25,1.27]) k.cyl(0.05,0.05,'steel',-1.17,y,0,'x');
// sensing ring with winding, placed above the contacts
const yr=0.5, yc=-0.2;
k.ring(0.42,0.12,'darkSteel',-2.85,yr,0,'x');
for(let i=0;i<22;i++){
  const g=k.group(-2.85,yr,0); g.rotation.x=i*2*Math.PI/22;
  k.ring(0.145,0.025,'copper',0,0.42,0,'z',g);
}
// wires through the ring, then down to the contacts and the socket clips
const mats=['black','white'], arms=[];
[1,-1].forEach((s,i)=>{
  k.tube([[-3.95,yr,s*0.1],[-3.4,yr,s*0.1],[-2.6,yr,s*0.1],[-2.42,0.2,s*0.16],[-2.25,yc,s*0.2]],0.045,mats[i]);
  k.cyl(0.07,0.12,'brass',-2.25,yc,s*0.2,'z');
  const a=k.group(-2.25,yc,s*0.2);
  k.box(0.5,0.04,0.12,'brass',0.25,0,0,a);
  k.sphere(0.05,'steel',0.47,-0.03,0,a);
  arms.push(a);
  k.box(0.16,0.08,0.14,'copper',-1.75,yc-0.1,s*0.2);
  k.tube([[-1.72,yc-0.13,s*0.2],[-1.62,-0.46,s*0.2],[-1.53,-0.6,s*0.2],[-1.45,-0.65,s*0.2]],0.035,'copper');
  k.box(0.14,0.24,0.12,'copper',-1.42,-0.65,s*0.2);
  k.box(0.4,0.18,0.05,'brass',-1.3,-0.65,s*0.2);
});
// board, chips and trip coil
k.box(1.6,0.05,0.9,'green',-2.45,-0.98,0);
for(let i=0;i<4;i++) k.box(0.18,0.09,0.16,'black',-3.05+i*0.32,-0.91,0.3);
for(let i=0;i<3;i++) k.cyl(0.06,0.18,'blue',-3.1+i*0.18,-0.86,-0.25,'y');
k.coil(0.15,0.6,14,0.022,'copper',-2.35,-0.62,0,'x');
k.cyl(0.08,0.95,'steel',-2.3,-0.62,0,'x');
for(const x of [-2.7,-2.0]) k.box(0.05,0.42,0.38,'black',x,-0.68,0);
k.tube([[-2.85,0.05,0.05],[-2.92,-0.3,0.15],[-2.9,-0.7,0.2],[-2.86,-0.96,0.2]],0.02,'yellow');
// supply terminal on a post, and conduit into the housing
k.box(0.12,1.75,0.2,'darkSteel',-4,-0.625,0);
k.box(0.22,0.56,0.6,'grey',-4,yr,0);
for(const z of [-0.1,0.1]) k.cyl(0.07,0.06,'brass',-3.88,yr,z,'x');
k.pipe(0.24,0.18,0.2,'steel',-3.5,yr,0,'x');
// earth terminal bolted to the floor, wire joined to the neutral
k.box(0.42,0.05,0.42,'steel',-3.65,-1.475,0.35);
for(const s of [-1,1]) k.cyl(0.035,0.05,'darkSteel',-3.65+s*0.15,-1.43,0.35+s*0.14,'y');
k.box(0.18,0.18,0.18,'brass',-3.65,-1.37,0.35);
k.cyl(0.055,0.05,'steel',-3.65,-1.37,0.455,'z');
k.tube([[-3.65,-1.32,0.35],[-3.66,-1.0,0.35],[-3.7,-0.4,0.25],[-3.77,0.2,-0.05],[-3.78,0.47,-0.1]],0.035,'green');
k.cyl(0.075,0.1,'brass',-3.78,yr,-0.1,'x');
// plug seated flat against the lower socket
k.box(0.1,0.6,0.68,'black',-1.1,-0.75,0);
k.box(0.28,0.46,0.52,'black',-0.92,-0.75,0);
k.cone(0.1,0.1,0.2,'rubber',-0.69,-0.75,0,'x');
for(let i=0;i<3;i++) k.ring(0.1,0.014,'rubber',-0.75+i*0.06,-0.75,0,'x');
// cord from plug, along the floor behind the shoes, up to the tool
const cord=[[-0.75,-0.75,0],[-0.5,-0.8,-0.02],[-0.3,-1.05,-0.15],[-0.1,-1.33,-0.35],[0.2,-1.44,-0.55],[0.6,-1.44,-0.6],[0.95,-1.28,-0.45],[1.15,-0.95,-0.2],[1.23,-0.6,-0.03],[1.23,-0.26,0]];
k.tube(cord,0.05,'rubber');
k.cyl(0.07,0.14,'rubber',1.23,-0.36,0,'y');
// drill with a metal case, held in the air and pointing away from the outlet
k.cyl(0.2,0.75,'steel',1.48,0.35,0,'x');
k.cyl(0.21,0.1,'yellow',1.09,0.35,0,'x');
k.cyl(0.205,0.06,'yellow',1.78,0.35,0,'x');
for(let i=0;i<4;i++) k.box(0.03,0.16,0.03,'black',1.45-i*0.07,0.37,0.195);
k.box(0.2,0.6,0.17,'darkSteel',1.23,0,0);
k.box(0.07,0.12,0.08,'red',1.36,0.1,0);
const chuck=k.group(1.98,0.35,0);
k.cyl(0.12,0.26,'darkSteel',0,0,0,'x',chuck);
for(let i=0;i<3;i++){const a=i*2.094; k.box(0.16,0.04,0.04,'steel',0.15,0.05*Math.cos(a),0.05*Math.sin(a),chuck);}
k.cyl(0.03,0.36,'steel',0.34,0,0,'x',chuck);
// standing figure, facing away from the outlet: shoes and legs
const px=0.4;
const flip=pts=>pts.map(p=>[1.95-p[0],p[1],p[2]]);
for(const z of [-0.17,0.17]){
  k.box(0.54,0.07,0.21,'rubber',px+0.08,-1.465,z);
  k.sphere(0.2,'black',px+0.13,-1.4,z).scale.set(1.1,0.55,0.5);
  k.box(0.2,0.14,0.18,'black',px-0.05,-1.37,z);
  k.cyl(0.095,0.14,'black',px-0.03,-1.29,z,'y');
  for(let i=0;i<3;i++) k.box(0.025,0.02,0.11,'white',px+0.18-i*0.05,-1.295+i*0.006,z);
  k.cone(0.09,0.112,0.6,'grey',px-0.02,-1.0,z,'y');
  k.sphere(0.113,'grey',px-0.01,-0.7,z);
  k.cone(0.112,0.15,0.62,'grey',px,-0.4,z,'y');
}
// hips, torso and shoulders
k.sphere(0.25,'grey',px,-0.07,0).scale.set(0.85,0.6,1.28);
k.cyl(0.235,0.07,'black',px,0.05,0,'y').scale.set(0.82,1,1.22);
k.cone(0.23,0.3,0.65,'blue',px,0.4,0,'y').scale.set(0.75,1,1.2);
k.sphere(0.3,'blue',px,0.71,0).scale.set(0.75,0.45,1.2);
for(const z of [-0.37,0.37]) k.sphere(0.125,'blue',px,0.7,z);
// neck, head and helmet
k.cyl(0.085,0.22,'white',px,0.92,0,'y');
k.sphere(0.21,'white',px,1.2,0).scale.set(0.95,1.2,0.85);
k.sphere(0.04,'white',px+0.2,1.17,0);
for(const z of [-0.18,0.18]) k.sphere(0.045,'white',px-0.01,1.17,z);
k.sphere(0.235,'yellow',px,1.31,0).scale.set(1,0.8,0.95);
k.cyl(0.25,0.03,'yellow',px+0.03,1.29,0,'y');
// arm that holds the tool
k.tube(flip([[1.55,0.7,0.37],[1.49,0.4,0.41],[1.42,0.1,0.42]]),0.095,'blue');
k.sphere(0.097,'blue',0.53,0.1,0.42);
k.tube(flip([[1.42,0.1,0.42],[1.16,0.03,0.3],[0.86,-0.02,0.15]]),0.068,'white');
// hand closed around the grip: back of hand, four fingers, thumb
k.sphere(0.15,'white',1.16,-0.01,0.13).scale.set(0.75,1.15,0.55);
for(let i=0;i<4;i++){
  const y=0.1-i*0.075, d=i?0:-0.045;
  k.tube(flip([[0.8,y,0.14],[0.7,y,0.15],[0.6+d,y,0.12],[0.575+d,y,0.02],[0.61+d,y,-0.09]]),0.036,'white');
}
k.tube(flip([[0.86,0.05,0.1],[0.87,0.09,0],[0.8,0.1,-0.1],[0.7,0.09,-0.12]]),0.04,'white');
// other arm, hanging down
k.tube(flip([[1.55,0.7,-0.37],[1.6,0.4,-0.42],[1.6,0.12,-0.43]]),0.095,'blue');
k.sphere(0.097,'blue',0.35,0.12,-0.43);
k.tube(flip([[1.6,0.12,-0.43],[1.56,-0.12,-0.43],[1.5,-0.36,-0.42]]),0.066,'white');
k.sphere(0.1,'white',0.46,-0.43,-0.42).scale.set(0.9,1.1,0.55);
for(let i=0;i<4;i++) k.tube(flip([[1.43+i*0.04,-0.48,-0.42],[1.42+i*0.04,-0.56,-0.42],[1.41+i*0.04,-0.62,-0.4]]),0.022,'white');
// current paths
const hot=[[-3.9,yr,0.12],[-2.6,yr,0.12],[-2.42,0.22,0.18],[-2.25,yc+0.04,0.22],[-1.75,yc+0.02,0.22],[-1.55,-0.55,0.22],[-1.4,-0.65,0.2]].concat(cord.map(p=>[p[0],p[1],p[2]+0.05]),[[1.35,0.35,0.1]]);
const neutral=hot.map(p=>p[0]<-1?[p[0],p[1],-p[2]]:[p[0],p[1]+0.07,p[2]-0.02]).reverse();
const body=flip([[0.62,0.4,0.24],[0.72,0.15,0.24],[0.78,-0.01,0.25],[0.9,-0.02,0.26],[1.16,0.03,0.4],[1.42,0.12,0.55],[1.5,0.42,0.54],[1.57,0.72,0.53],[1.7,0.6,0.43],[1.68,0.1,0.4],[1.58,-0.12,0.38],[1.56,-0.7,0.33],[1.57,-1.28,0.32],[1.45,-1.42,0.32]]).concat([[0.4,-1.46,0.4],[0.2,-1.46,0.72],[-3.4,-1.46,0.72],[-3.65,-1.37,0.5],[-3.66,-1.0,0.42],[-3.7,-0.4,0.32],[-3.77,0.2,0.03],[-3.78,0.47,-0.03]]);
const measure=pts=>{const c=[0]; for(let i=1;i<pts.length;i++) c.push(c[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2])); return {pts,c};};
const place=(d,m,s)=>{const L=s*m.c[m.c.length-1]; let i=1; for(let j=1;j<m.c.length-1;j++){if(m.c[j]<L) i=j+1;} const f=(L-m.c[i-1])/Math.max(1e-6,m.c[i]-m.c[i-1]), a=m.pts[i-1], b=m.pts[i]; d.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);};
const mh=measure(hot), mn=measure(neutral), mb=measure(body);
const dh=k.dots(26,0.055,'glow:#ff4a3a'), dn=k.dots(26,0.055,'glow:#3a8cff'), db=k.dots(38,0.05,'glow:#ff9a1f');
k.label('Sensing ring',-2.85,1.03,0.05);
k.label('Contacts',-1.78,-0.3,0.27);
k.label('Faulty tool',1.28,-0.24,0.085);
k.label('Shoes and floor',0.62,-1.4,0.27);
const state=k.label('',0.5,0.82,0.08);
return (t,v,o)=>{
  const ph=(t+2)%8, trips=o.I>=6, fault=ph>=2, open=trips&&ph>5;
  const ang=open?Math.min(1,(ph-5)*8)*0.5:0;
  arms.forEach(a=>{a.rotation.z=ang;});
  if(!open) chuck.rotation.x=ph*9;
  dh.forEach((d,i)=>{d.visible=!open; place(d,mh,(t*0.16+i/dh.length)%1);});
  dn.forEach((d,i)=>{d.visible=!open; place(d,mn,(t*0.16+i/dn.length)%1);});
  db.forEach((d,i)=>{d.visible=fault&&!open; place(d,mb,(t*0.12+i/db.length)%1);});
  state.write(open?'After trip: 0 mA':fault?'Fault: '+fmt(o.I,1)+' mA':'Before fault: 0 mA');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const yh=110, yn=230;
// GFCI and tool outlines
box(115,75,190,190,C.dim,'#f1f2f0',8);
box(345,80,85,175,C.ink,'#e9ecee',8);
// earth return path, outside the ring
ctx.save(); ctx.setLineDash([9,6]);
path([[480,280],[480,355],[50,355],[50,yn]],C.a,3);
ctx.restore();
arrow(300,355,230,355,C.a,3);
// hot wire
path([[50,148],[50,yh],[245,yh]],C.c,3);
path([[285,yh],[375,yh],[375,140]],C.c,3);
// neutral wire
path([[375,200],[375,yn],[285,yn]],C.b,3);
path([[245,yn],[50,yn],[50,192]],C.b,3);
arrow(62,yh,102,yh,C.c,3);
arrow(102,yn,62,yn,C.b,3);
circle(50,yn,4,C.ink,C.ink);
// source
circle(50,170,22,C.ink,C.paper);
wave(38,170,24,7,0,1,C.ink);
// contacts, closed
for(const y of [yh,yn]){
  line(245,y,285,y,C.ink,4);
  circle(245,y,5,C.ink,C.paper); circle(285,y,5,C.ink,C.paper);
}
// sensing ring around both wires
ctx.save(); ctx.beginPath(); ctx.ellipse(160,170,16,78,0,0,Math.PI*2);
ctx.lineWidth=7; ctx.strokeStyle=C.copper; ctx.stroke(); ctx.restore();
// load inside the tool
box(364,140,22,60,C.ink,C.paper,0);
// fault from hot wire to metal case, then body and shoes
path([[375,yh],[395,yh],[401,102],[409,118],[415,yh],[480,yh],[480,140]],C.a,3);
line(480,200,480,220,C.a,3);
circle(430,yh,4,C.a,C.a);
box(468,140,24,60,C.ink,C.paper,0);
box(468,220,24,60,C.ink,C.paper,0);
// labels
text('Hot out: '+fmt(v.Ih,3)+' A',40,46,C.c,18);
text('Neutral back: '+fmt(o.In,3)+' A',75,300,C.b,18);
text('GFCI',305,66,C.ink,17,'right');
text('Sensing ring',186,176,C.ink,16);
text('Tool',387,66,C.ink,17,'center');
text('Body '+fmt(v.Rb/1000,1)+' kΩ',502,176,C.ink,16);
text('Shoes '+fmt(v.Rs/1000,1)+' kΩ',502,256,C.ink,16);
text('Missing from the neutral: '+fmt(o.I,1)+' mA',265,392,C.a,18,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const ph=t%8, trips=o.I>=6, fault=ph>2, open=trips&&ph>5;
const yh=105, yn=180, xj=110, yb=232;
// path through the body, outside the ring, back to the source side of the neutral
path([[500,yh],[590,yh],[590,yb],[xj,yb],[xj,yn]],fault&&!open?C.a:'#c4c4be',3);
// wires
line(50,yh,330,yh,C.c,3); line(380,yh,500,yh,C.c,3);
line(50,yn,330,yn,C.b,3); line(380,yn,500,yn,C.b,3);
line(500,yh,500,yn,C.ink,3);
box(489,120,22,45,C.ink,C.paper,0);
circle(xj,yn,5,C.ink,C.ink);
// moving current
if(!open){
  for(let i=0;i<15;i++){
    const s=(t*0.18+i/15)%1;
    circle(50+450*s,yh,5,'none',C.c);
    circle(500-450*s,yn,5,'none',C.b);
  }
  if(fault) for(let i=0;i<17;i++){
    const d=((t*0.13+i/17)%1)*809;
    let x, y;
    if(d<90){x=500+d;y=yh;}
    else if(d<217){x=590;y=yh+d-90;}
    else if(d<697){x=590-(d-217);y=yb;}
    else if(d<749){x=xj;y=yb-(d-697);}
    else {x=xj-(d-749);y=yn;}
    circle(x,y,4,'none',C.a);
  }
}
// source between the left ends of the two wires
line(50,yh,50,yn,C.ink,3);
circle(50,142.5,20,C.ink,C.paper);
wave(39,142.5,22,6,0,1,C.ink);
// contacts
const lift=open?26*Math.min(1,(ph-5)*8):0;
for(const y of [yh,yn]){
  line(330,y,380-lift*0.3,y-lift,C.ink,5);
  circle(330,y,5,C.ink,C.paper); circle(380,y,5,C.ink,C.paper);
}
// sensing ring
ctx.save(); ctx.beginPath(); ctx.ellipse(200,142,15,62,0,0,Math.PI*2);
ctx.lineWidth=8; ctx.strokeStyle=C.copper; ctx.stroke(); ctx.restore();
// labels
let msg='Normal: both currents match';
if(open) msg='Contacts open: the current stops';
else if(fault) msg=trips?'Fault: some current goes around the ring':(o.I>4?'4 to 6 mA: a trip is possible, not certain':'4 mA or less: the GFCI must not trip');
text(msg,320,42,C.ink,20,'center');
text('Source',80,148,C.ink,17);
text('Hot',232,92,C.c,17);
text('Neutral',232,167,C.b,17);
text('Tool',478,148,C.ink,17,'right');
text('Through the body: '+fmt(fault&&!open?o.I:0,1)+' mA',580,260,C.a,17,'right');
// time bar
const f=trips?Math.max(0,Math.min(1,(ph-2)/3)):0;
box(50,325,540,22,'none','#e2e2dd',4);
if(f>0.01) box(50,325,540*f,22,'none',open?C.d:C.a,4);
text(trips?'Time since the fault: '+fmt(f*o.T,3)+' s':'Under 6 mA: no trip time applies',50,312,C.ink,17);
if(trips) text('Longest allowed: '+fmt(o.T,3)+' s',590,376,C.ink,17,'right');
};
