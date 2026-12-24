window.PROJECT={
 "title": "Bus differential protection (87B)",
 "summary": "A relay adds all the currents at a busbar. On a healthy bus they add up to zero, so a clear leftover means that current is escaping into a fault.",
 "hero": {
  "title": "The equipment",
  "text": "Two lines come in through the blue bushings and one feeder leaves through the orange one, all joined by the copper busbar at the top. Each circuit has a breaker and a ring-shaped current transformer (CT), and green wires join the three rings to the relay, the white box on the right. If the relay trips, the breaker contacts move apart in slow motion, the flags turn from red to green and the current stops, then the sequence repeats. One phase is shown, and the contact gap is drawn larger than in real life."
 },
 "drawing": {
  "title": "The protected zone",
  "text": "The dashed zone ends at the three current transformers, so the relay looks for faults only between them. The feeder value is what its current transformer reads, and the relay circle turns red for a trip."
 },
 "motion": {
  "title": "Adding the currents",
  "text": "The line currents count forward and the feeder current counts back, as the moving dots show. The red bar is what is left over, and the relay trips only if it is longer than the trip limit bar below it."
 },
 "graph": {
  "title": "Where the relay starts to trip",
  "text": "The curve shows the ratio minus the slope setting, so zero on the vertical axis is the slope limit. The relay can trip where the curve is above zero, and a higher slope setting moves the whole curve down."
 },
 "inputs": [
  {
   "key": "I1",
   "label": "Current from line 1",
   "unit": "kA",
   "min": 0.5,
   "max": 20,
   "step": 0.5,
   "value": 8
  },
  {
   "key": "I2",
   "label": "Current from line 2",
   "unit": "kA",
   "min": 0.5,
   "max": 20,
   "step": 0.5,
   "value": 5
  },
  {
   "key": "If",
   "label": "Fault current inside the bus zone",
   "unit": "kA",
   "min": 0,
   "max": 20,
   "step": 0.5,
   "value": 6
  },
  {
   "key": "e",
   "label": "Feeder transformer reads too low by",
   "unit": "%",
   "min": 0,
   "max": 50,
   "step": 1,
   "value": 5
  },
  {
   "key": "s",
   "label": "Slope setting",
   "unit": "%",
   "min": 10,
   "max": 60,
   "step": 1,
   "value": 25
  }
 ],
 "outputs": [
  {
   "key": "Im",
   "label": "Feeder current as measured",
   "unit": "kA",
   "digits": 2
  },
  {
   "key": "Iop",
   "label": "Operate current",
   "unit": "kA",
   "digits": 2
  },
  {
   "key": "Ires",
   "label": "Restraint current",
   "unit": "kA",
   "digits": 2
  },
  {
   "key": "ratio",
   "label": "Operate divided by restraint",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "margin",
   "label": "Margin above the slope",
   "unit": "percentage points",
   "digits": 1
  }
 ],
 "assumptions": "The relay trips when the operate current is above the fixed pickup of 0.5 kA and also above the slope times the restraint current. The restraint current is the full sum of the current sizes. Some relays use half of it. All currents are in phase or opposite, so simple addition works. Only the feeder current transformer has an error, and it reads too low. The bus fault current is limited to the sum of the two line currents, and the feeder current is never below zero.",
 "steps": [
  {
   "title": "Measured feeder current",
   "text": "The feeder gets what the bus fault does not take. Its current transformer then reads too low by the set error.",
   "tex": "I_m=\\left(I_1+I_2-\\min(I_f,\\,I_1+I_2)\\right)\\left(1-\\frac{e}{100}\\right)",
   "key": "Im"
  },
  {
   "title": "Operate current",
   "text": "Add all currents with their direction. The feeder current leaves the bus, so it is subtracted.",
   "tex": "I_{op}=\\left|I_1+I_2-I_m\\right|",
   "key": "Iop"
  },
  {
   "title": "Restraint current",
   "text": "Add the sizes of all currents without their direction.",
   "tex": "I_{res}=|I_1|+|I_2|+|I_m|",
   "key": "Ires"
  },
  {
   "title": "Ratio",
   "text": "Compare the leftover with the total current that the relay sees.",
   "tex": "r=\\frac{I_{op}}{I_{res}}\\times 100",
   "key": "ratio"
  },
  {
   "title": "Margin",
   "text": "Subtract the slope setting. A margin above zero means trip, if the operate current is also above the pickup.",
   "tex": "m=r-s",
   "key": "margin"
  }
 ],
 "plot": {
  "x": "If",
  "y": "margin"
 },
 "cases": [
  {
   "name": "Healthy bus",
   "set": {
    "I1": 8,
    "I2": 5,
    "If": 0,
    "e": 0,
    "s": 25
   },
   "text": "All the current that enters also leaves, so the sum is zero and the relay does not trip."
  },
  {
   "name": "Fault on the bus",
   "set": {
    "I1": 8,
    "I2": 5,
    "If": 13,
    "e": 0,
    "s": 25
   },
   "text": "The fault takes all the current, so the ratio is 100 percent and the relay trips."
  },
  {
   "name": "False trip",
   "set": {
    "I1": 8,
    "I2": 5,
    "If": 0,
    "e": 40,
    "s": 15
   },
   "text": "The bus is healthy, but the large reading error beats the low slope and the relay trips."
  }
 ],
 "verdict": [
  {
   "when": [
    "Iop",
    "<=",
    0.5
   ],
   "text": "The operate current is not above the pickup, so the relay does not trip.",
   "tone": "ok"
  },
  {
   "when": [
    "margin",
    ">",
    0
   ],
   "text": "The ratio is above the slope, so the relay trips and opens all three breakers.",
   "tone": "bad"
  },
  {
   "text": "The ratio is not above the slope, so the relay does not trip.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Adding only the sizes of the currents to get the operate current. The direction matters, so the feeder current must be subtracted.",
  "Reading every leftover as a fault. A current transformer that reads too low also leaves a difference.",
  "Setting the slope very high to be safe. The relay can then miss a small fault inside the zone."
 ],
 "limits": "Real currents have phase angles, and a current transformer in saturation gives a distorted wave, not just a low reading. This model leaves both out. It also shows one feeder, while a real bus often has many circuits."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const total=v.I1+v.I2;
const fault=Math.min(v.If,total);
const out=Math.max(0,total-fault);
const Im=out*(1-v.e/100);
const Iop=Math.abs(total-Im);
const Ires=total+Im;
const ratio=Iop/Ires*100;
const margin=ratio-v.s;
return {Im,Iop,Ires,ratio,margin};
};

window.PROJECT.model=function(k,v,o){
k.view(0.22,0.4,1);
// compact frame, so the camera sits close to the equipment
k.box(5.9,0.16,1.2,'concrete',0.2,-1.88,0);
k.box(5.7,3.4,0.08,'grey',0.2,-0.1,-0.55);
for(const x of [-2.7,3.1]) k.box(0.1,3.4,0.34,'steel',x,-0.1,-0.42);
k.box(5.9,0.08,0.34,'steel',0.2,1.63,-0.42);
for(let i=0;i<8;i++) k.cyl(0.035,0.05,'darkSteel',-2.5+i*0.771,1.53,-0.49,'z');
for(const x of [-2.5,-1.7,-1.1,0.4,2,2.8]) k.cyl(0.035,0.05,'darkSteel',x,-1.7,-0.49,'z');
// busbar on post insulators
k.box(4.2,0.3,0.1,'copper',-0.4,1.3,0);
for(const x of [-1.55,-0.9,0.1,0.8]){
  k.cyl(0.09,0.46,'red',x,1.3,-0.28,'z');
  for(const z of [-0.41,-0.28,-0.15]) k.cyl(0.14,0.05,'red',x,1.3,z,'z');
  k.cyl(0.05,0.05,'steel',x,1.3,0.065,'z');
}
const xs=[-2.05,-0.4,1.25], ends=['blue','blue','orange'], yEnd=[-1.05,-1.5,-1.5], yc=-0.66;
const movers=[], openFlags=[], closedFlags=[];
xs.forEach((x,i)=>{
  k.box(0.24,0.5,0.1,'copper',x,1.2,0.1);
  for(const y of [1.2,1.4]) k.cyl(0.045,0.05,'steel',x,y,0.165,'z');
  // breaker: operating mechanism housing
  k.box(1.2,1.25,0.3,'darkSteel',x+0.2,0.345,-0.36);
  for(const a of [-0.34,0.74]) for(const b of [-0.22,0.91]) k.cyl(0.03,0.04,'steel',x+a,b,-0.2,'z');
  k.box(0.18,0.36,0.02,'black',x,-0.09,-0.205);
  k.box(0.4,0.34,0.03,'black',x+0.55,0.72,-0.2);
  closedFlags.push(k.box(0.32,0.26,0.03,'glow:#e03a2f',x+0.55,0.72,-0.175));
  openFlags.push(k.box(0.32,0.26,0.03,'glow:#2fbf5b',x+0.55,0.72,-0.175));
  k.coil(0.08,0.3,7,0.018,'steel',x+0.55,0.28,-0.11,'y');
  for(const y of [0.11,0.45]) k.box(0.24,0.03,0.16,'steel',x+0.55,y,-0.14);
  k.cyl(0.055,0.05,'red',x+0.45,-0.08,-0.19,'z');
  k.cyl(0.055,0.05,'green',x+0.65,-0.08,-0.19,'z');
  // breaker: interrupter with a fixed and a moving contact
  k.cyl(0.22,0.1,'steel',x,0.92,0.1,'y');
  k.cyl(0.28,0.08,'white',x,0.83,0.1,'y');
  k.pipe(0.27,0.25,0.62,'glass',x,0.48,0.1,'y');
  k.cyl(0.28,0.08,'white',x,0.13,0.1,'y');
  k.cyl(0.08,0.2,'copper',x,0.71,0.1,'y');
  k.cyl(0.18,0.07,'copper',x,0.605,0.1,'y');
  const m=k.group(0,0,0);
  k.cyl(0.18,0.07,'copper',x,0.533,0.1,'y',m);
  k.cyl(0.08,0.82,'copper',x,0.09,0.1,'y',m);
  k.box(0.12,0.06,0.34,'red',x,0.03,-0.06,m);
  movers.push(m);
  k.cyl(0.15,0.12,'steel',x,-0.32,0.1,'y');
  // main conductor from the breaker down to the bushing
  const ye=yEnd[i], len=-0.32-ye;
  k.cyl(0.09,len,'copper',x,ye+len/2,0.1,'y');
  // current transformer: smooth moulded ring with an open window
  k.pipe(0.46,0.27,0.24,'black',x,yc,0.1,'y');
  k.pipe(0.44,0.28,0.03,'grey',x,yc+0.13,0.1,'y');
  for(const a of [-0.36,0.36]) k.box(0.07,0.06,0.72,'steel',x+a,yc-0.15,-0.15);
  // secondary terminal box on the side of the ring
  k.box(0.18,0.22,0.22,'white',x+0.53,yc,0.1);
  for(const a of [-0.045,0.045]) k.cyl(0.025,0.03,'brass',x+0.53+a,yc,0.22,'z');
  // bushing that carries the conductor through the panel
  k.cyl(0.19,0.8,ends[i],x,ye,-0.1,'z');
  for(const z of [-0.32,-0.14]) k.cyl(0.24,0.05,ends[i],x,ye,z,'z');
  k.cyl(0.27,0.06,'steel',x,ye,-0.48,'z');
  k.cyl(0.07,0.05,'steel',x,ye,0.32,'z');
  // secondary wiring runs behind the rings to the relay
  const y=-0.38-0.07*i;
  k.tube([[x+0.6,yc,0.1],[x+0.7,yc+0.06,0],[x+0.74,y-0.06,-0.3],[x+0.84,y,-0.42],[(x+3.04)/2,y,-0.42],[2.2,y,-0.42]],0.025,'green');
});
// relay, mounted below the level of the breaker contacts
k.box(0.8,1.1,0.5,'white',2.55,-0.62,-0.26);
k.box(0.7,1,0.04,'black',2.55,-0.62,0.01);
k.box(0.52,0.3,0.03,'glow:#9fd8ff',2.55,-0.36,0.045);
for(let r=0;r<2;r++) for(let c=0;c<3;c++) k.cyl(0.05,0.05,'grey',2.38+c*0.17,-0.84-r*0.15,0.05,'z');
for(const a of [-0.31,0.31]) for(const b of [-0.46,0.46]) k.cyl(0.025,0.03,'steel',2.55+a,-0.62+b,0.04,'z');
k.sphere(0.055,'grey',2.38,-0.64,0.05);
const lamp=k.sphere(0.07,'glow:#ff3322',2.38,-0.64,0.06);
// small fault star on the busbar
const flash=k.group(0.45,1.3,0.16);
k.sphere(0.13,'glow:#ffd040',0,0,0,flash);
for(let i=0;i<8;i++){const g=k.group(0,0,0,flash); g.rotation.z=i*Math.PI/4; k.cone(0.05,0.005,0.3,'glow:#ff8a20',0,0.22,0,'y',g);}
const n=26, d1=k.dots(n,0.045,'glow:#3aa0ff'), d2=k.dots(n,0.045,'glow:#3aa0ff');
k.label('CT ring',-2.45,yc,0.33);
k.label('Line 1 in',-2.17,-1.05,0.3);
k.label('Line 2 in',-0.52,-1.5,0.3);
k.label('Feeder out',1.37,-1.5,0.3);
const status=k.label('',1.28,0.533,0.28,undefined,movers[2]);
return (t,v,o)=>{
  const total=v.I1+v.I2, fault=Math.min(v.If,total), share=fault/total;
  const trip=o.Iop>0.5&&o.margin>0;
  // with a trip: current flows for 5 s, contacts part in slow motion, then the sequence repeats
  const c=t%8.4;
  let gap=0;
  if(trip) gap=c<5?0:c<7?(c-5)/2:c<7.8?1:(8.4-c)/0.6;
  const isOpen=trip&&c>=6, flowing=!isOpen;
  movers.forEach(m=>{m.position.y=-0.25*gap;});
  openFlags.forEach(f=>{f.visible=isOpen;});
  closedFlags.forEach(f=>{f.visible=!isOpen;});
  lamp.visible=trip&&c>=5;
  const b=1.25+0.35*Math.sin(t*8);
  lamp.scale.set(b,b,b);
  flash.visible=fault>0&&flowing;
  const f=(0.4+0.3*fault/20)*(1+0.15*Math.sin(t*23));
  flash.scale.set(f,f,f); flash.rotation.z=t*2;
  const run=(dots,x,y0,I,off)=>{
    const top=1.3+off, up=top-y0, across=1.25+off-x, L=up+across+top+1.26, size=0.7+0.5*I/20;
    dots.forEach((d,i)=>{
      const q=(t*0.8+i*L/n)%L;
      const toFault=((i*0.618+0.01)%1)<share;
      let px,py;
      if(q<up){px=x;py=y0+q;} else if(q<up+across){px=x+q-up;py=top;} else {px=1.25+off;py=top-(q-up-across);}
      const hidden=py>-0.42&&py<0.99;
      const gone=toFault&&q>up+(0.45-x);
      d.visible=flowing&&!hidden&&!gone;
      d.position.set(px,py,py<0?0.23:0.19);
      d.scale.set(size,size,size);
    });
  };
  run(d1,-2.05,-0.81,v.I1,0.06); run(d2,-0.4,-1.26,v.I2,-0.06);
  status.write(!trip?'Breaker closed, no trip':isOpen?'Breaker open after trip':c<5?'Breaker closed, before trip':'Breaker opening');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const xs=[100,250,400], total=v.I1+v.I2, fault=Math.min(v.If,total);
const trip=o.Iop>0.5&&o.margin>0, rx=545, ry=235;
ctx.save(); ctx.setLineDash([8,6]); ctx.strokeStyle=C.dim; ctx.lineWidth=1.5; ctx.strokeRect(36,62,420,170); ctx.restore();
text('Protected zone',38,46,C.dim,16);
text(fault>0?'Busbar, fault '+fmt(fault,2)+' kA':'Busbar, no fault',62,89,fault>0?C.c:C.ink,16);
xs.forEach((x,i)=>{
  const wy=310-14*i, wx=rx+15-15*i;
  path([[x+11,243],[x+36,243],[x+36,wy],[wx,wy],[wx,ry+(i===1?34:30)]],C.d,2);
});
xs.forEach((x,i)=>{
  line(x,105,x,340,C.ink,3);
  box(x-14,150,28,28,C.ink,C.paper,0);
  circle(x,232,16,C.d,'none');
  if(i<2) arrow(x,360,x,324,C.b,3); else arrow(x,324,x,360,C.a,3);
});
line(60,105,440,105,C.copper,9);
if(fault>0){
  path([[325,110],[314,136],[334,136],[325,166]],C.c,3);
  line(325,166,325,180,C.c,2);
  line(311,180,339,180,C.c,2); line(316,186,334,186,C.c,2); line(321,192,329,192,C.c,2);
}
circle(rx,ry,34,trip?C.c:C.ink,trip?'#fbe3e0':C.paper);
text('87B',rx,ry+6,trip?C.c:C.ink,18,'center');
text('Operate '+fmt(o.Iop,2)+' kA',rx,138,C.ink,16,'center');
text('Restraint '+fmt(o.Ires,2)+' kA',rx,166,C.ink,16,'center');
text('Line 1: '+fmt(v.I1,2)+' kA',100,388,C.b,16,'center');
text('Line 2: '+fmt(v.I2,2)+' kA',250,388,C.b,16,'center');
text('Feeder: '+fmt(o.Im,2)+' kA',400,388,C.a,16,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const total=v.I1+v.I2, limit=Math.max(0.5,v.s/100*o.Ires);
const trip=o.Iop>0.5&&o.margin>0;
const X=40, FW=560, sc=FW/Math.max(total,limit);
const ys=[56,132,208,284], active=Math.floor(t/1.5)%4;
for(const y of ys) box(X,y,FW,22,'none','#e3e5e9',2);
const bar=(x,y,w,col)=>{if(w>1) box(x,y,w,22,'none',col,2);};
const flow=(x,y,w,dir)=>{
  for(let d=(t*45)%28;d<w-5;d+=28){
    if(d>5) circle(dir>0?x+d:x+w-d,y+11,3,'none','#ffffff');
  }
};
const w1=v.I1*sc, w2=v.I2*sc, wt=total*sc, wf=o.Im*sc, wo=o.Iop*sc, wl=limit*sc;
text('Lines 1 and 2 in: '+fmt(total,2)+' kA',X,ys[0]-10,C.b,17);
bar(X,ys[0],w1,C.b);
bar(X+w1,ys[0],w2,C.b);
flow(X,ys[0],wt,1);
line(X+w1,ys[0],X+w1,ys[0]+22,'#ffffff',2);
text('Feeder out, as measured: '+fmt(o.Im,2)+' kA',X,ys[1]-10,C.a,17);
bar(X+wt-wf,ys[1],wf,C.a);
flow(X+wt-wf,ys[1],wf,-1);
text('Left over (operate): '+fmt(o.Iop,2)+' kA',X,ys[2]-10,C.c,17);
bar(X,ys[2],wo,C.c);
text('Trip limit: '+fmt(limit,2)+' kA',X,ys[3]-10,C.ink,17);
bar(X,ys[3],wl,C.dim);
const spans=[[X,wt],[X+wt-wf,wf],[X,wo],[X,wl]], sp=spans[active];
if(sp[1]>4) box(sp[0],ys[active],sp[1],22,C.ink,'none',2);
const col=trip?C.c:C.d;
circle(56,362,9+2*Math.sin(t*6),'none',col);
text(trip?'Left over is above the limit: trip':'Left over is not above the limit: no trip',80,368,col,20);
};
