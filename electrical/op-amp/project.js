window.PROJECT={
 "title": "Op-amp amplifier for a small sensor voltage",
 "summary": "A sensor often gives only a few millivolts, which is hard to read. This page shows how one op-amp and two resistors make that voltage larger, and where the supply stops it.",
 "hero": {
  "title": "The circuit on a board",
  "text": "The sensor probe connects on the left, and the black op-amp chip sits in the middle. The two striped resistors behind it set the gain, and the meter shows the output voltage. The moving dots show the current from the output through Rf and R1 to ground."
 },
 "drawing": {
  "title": "Circuit diagram",
  "text": "The sensor drives the plus input. Rf and R1 return a small share of the output to the minus input, and the op-amp adjusts its output until both inputs are almost equal."
 },
 "motion": {
  "title": "Signal over time",
  "text": "The sensor voltage rises from zero to the chosen value and falls again. The output has the same shape but is larger, until it reaches the red limit and goes flat."
 },
 "graph": {
  "title": "Straight line, then flat",
  "text": "The output rises in step with the sensor voltage, and the slope is the gain. When the output reaches its limit, more input changes nothing."
 },
 "inputs": [
  {
   "key": "Vin",
   "label": "Sensor voltage",
   "unit": "mV",
   "min": 5,
   "max": 200,
   "step": 5,
   "value": 60
  },
  {
   "key": "Rf",
   "label": "Feedback resistor Rf",
   "unit": "kΩ",
   "min": 10,
   "max": 200,
   "step": 1,
   "value": 82
  },
  {
   "key": "R1",
   "label": "Ground resistor R1",
   "unit": "kΩ",
   "min": 1,
   "max": 10,
   "step": 0.1,
   "value": 1.5
  },
  {
   "key": "Vs",
   "label": "Supply voltage",
   "unit": "V",
   "min": 5,
   "max": 15,
   "step": 0.5,
   "value": 9
  }
 ],
 "outputs": [
  {
   "key": "G",
   "label": "Gain",
   "unit": "V/V",
   "digits": 1
  },
  {
   "key": "Vi",
   "label": "Output without a limit",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "Vo",
   "label": "Real output voltage",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "Vm",
   "label": "Largest sensor voltage before clipping",
   "unit": "mV",
   "digits": 1
  },
  {
   "key": "use",
   "label": "Share of the output range needed",
   "unit": "%",
   "digits": 0
  }
 ],
 "assumptions": "The op-amp runs from a single supply. Its output can go from 0 V up to 1.5 V below the supply voltage. The op-amp is treated as ideal inside this range, so no current flows into its inputs and both inputs sit at the same voltage.",
 "steps": [
  {
   "title": "Gain",
   "text": "The ratio of the two resistors sets the gain.",
   "tex": "G=1+\\frac{R_f}{R_1}",
   "key": "G"
  },
  {
   "title": "Output without a limit",
   "text": "Multiply the sensor voltage by the gain. Divide by 1000 to change millivolts to volts.",
   "tex": "V_{ideal}=G\\,\\frac{V_{in}}{1000}",
   "key": "Vi"
  },
  {
   "title": "Real output",
   "text": "The output cannot go higher than 1.5 V below the supply, so take the smaller value.",
   "tex": "V_{out}=\\min\\left(V_{ideal},\\;V_s-1.5\\right)",
   "key": "Vo"
  },
  {
   "title": "Largest clean input",
   "text": "Divide the output limit by the gain to find where clipping starts, in millivolts.",
   "tex": "V_{in,max}=\\frac{V_s-1.5}{G}\\times 1000",
   "key": "Vm"
  },
  {
   "title": "Range needed",
   "text": "Compare the output without a limit to the highest possible output. Above 100 % the signal is clipped.",
   "tex": "r=\\frac{V_{ideal}}{V_s-1.5}\\times 100",
   "key": "use"
  }
 ],
 "plot": {
  "x": "Vin",
  "y": "Vo"
 },
 "cases": [
  {
   "name": "Clean signal",
   "set": {
    "Vin": 60,
    "Rf": 82,
    "R1": 1.5,
    "Vs": 9
   },
   "text": "The output is a true, larger copy of the sensor voltage."
  },
  {
   "name": "Clipped output",
   "set": {
    "Vin": 180,
    "Rf": 82,
    "R1": 1.5,
    "Vs": 9
   },
   "text": "The circuit would need about 10 V, but the output stops at 7.5 V."
  },
  {
   "name": "Gain too low",
   "set": {
    "Vin": 60,
    "Rf": 10,
    "R1": 10,
    "Vs": 9
   },
   "text": "Equal resistors give a gain of only 2, so the output stays small."
  }
 ],
 "verdict": [
  {
   "when": [
    "use",
    ">",
    100
   ],
   "text": "The output is clipped, so the sensor reading is wrong. Use less gain or a higher supply.",
   "tone": "bad"
  },
  {
   "when": [
    "use",
    "<",
    10
   ],
   "text": "The output is correct but uses little of the range. More gain would make it easier to read.",
   "tone": "bad"
  },
  {
   "text": "The output is a clean copy of the sensor voltage and stays below the limit.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Leaving out the 1 in the gain. For this circuit the gain is 1 + Rf/R1, not Rf/R1.",
  "Swapping the two resistors. Rf goes from the output to the minus input, and R1 goes from the minus input to ground.",
  "Expecting the output to reach the full supply voltage. Many op-amps stop below it."
 ],
 "limits": "Input offset voltage, noise, resistor tolerance and speed limits are left out. A real op-amp can have an offset of a few millivolts, which matters when the sensor voltage is very small. Some op-amps can get much closer to the supply than 1.5 V."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const lim=v.Vs-1.5;
const G=1+v.Rf/v.R1;
const Vi=G*v.Vin/1000;
const Vo=Math.max(0,Math.min(Vi,lim));
const Vm=lim/G*1000;
const use=Vi/lim*100;
return {G,Vi,Vo,Vm,use};
};

window.PROJECT.model=function(k,v,o){
k.view(0.25,0.8,1.0);
k.box(7.8,0.14,5.6,'wood',0,-0.42,-0.45);
k.box(5.6,0.1,2.8,'green',0,0,0);
k.box(5.4,0.02,2.6,'copper',0,-0.06,0);
for(const x of [-2.6,2.6]) for(const z of [-1.2,1.2]){
  k.cyl(0.09,0.3,'brass',x,-0.2,z,'y');
  k.cyl(0.12,0.06,'steel',x,0.08,z,'y');
}
const tr=(x1,z1,x2,z2)=>k.box(Math.abs(x2-x1)+0.07,0.02,Math.abs(z2-z1)+0.07,'copper',(x1+x2)/2,0.057,(z1+z2)/2);
tr(-0.19,-0.52,-0.19,-0.75); tr(-0.19,-0.75,-1.2,-0.75); tr(-1.2,-0.75,-1.2,-0.2); tr(-1.2,-0.2,-2.4,-0.2);
tr(0.19,-0.52,0.19,-1); tr(0,-1,0.4,-1);
tr(0.57,-0.52,0.57,-0.75); tr(0.57,-0.75,2.4,-0.75); tr(1.9,-0.75,1.9,-1);
tr(0.57,0.52,0.57,0.7); tr(0.57,0.7,2.4,0.7);
k.box(1.5,0.4,0.8,'black',0,0.37,0);
k.cyl(0.1,0.02,'grey',0.64,0.575,0,'y');
k.cyl(0.05,0.02,'white',0.6,0.575,-0.27,'y');
for(const x of [-0.57,-0.19,0.19,0.57]) for(const s of [-1,1]){
  k.box(0.12,0.05,0.16,'steel',x,0.36,s*0.45);
  k.box(0.1,0.34,0.05,'steel',x,0.21,s*0.52);
  k.cyl(0.1,0.02,'gold',x,0.062,s*0.52,'y');
}
const cols=['black','glow:#6b3a14','red','orange','yellow','green','blue','glow:#7b3fb0','grey','white'];
const resistor=(cx)=>{
  const z=-1, y=0.25;
  k.cyl(0.025,1.5,'steel',cx,y,z,'x');
  for(const s of [-1,1]){
    k.cyl(0.025,0.22,'steel',cx+s*0.75,0.15,z,'y');
    k.cyl(0.09,0.02,'gold',cx+s*0.75,0.062,z,'y');
    k.cyl(0.16,0.2,'wood',cx+s*0.35,y,z,'x');
  }
  k.cyl(0.13,0.7,'wood',cx,y,z,'x');
  k.cyl(0.167,0.07,cols[1],cx+0.35,y,z,'x');
  const bands=[[-0.35,0.167],[-0.17,0.137],[-0.03,0.137],[0.11,0.137]].map(b=>cols.map(c=>k.cyl(b[1],0.07,c,cx+b[0],y,z,'x')));
  return (kohm)=>{
    const s=kohm>=100?1:kohm>=10?10:100;
    const n=Math.round(kohm*s);
    const d=[Math.floor(n/100)%10,Math.floor(n/10)%10,n%10,s===1?3:s===10?2:1];
    bands.forEach((set,i)=>set.forEach((m,j)=>{m.visible=(j===d[i]);}));
  };
};
const setR1=resistor(-0.75), setRf=resistor(1.15);
const term=(x,z,dir)=>{
  k.box(0.5,0.42,0.8,'blue',x,0.26,z);
  for(const s of [-0.2,0.2]){
    k.cyl(0.12,0.04,'steel',x,0.48,z+s,'y');
    k.box(0.2,0.02,0.03,'darkSteel',x,0.505,z+s);
    k.box(0.02,0.18,0.2,'black',x+dir*0.25,0.2,z+s);
  }
};
term(-2.4,0,-1); term(2.4,-0.55,1); term(2.4,0.5,1);
k.cyl(0.2,0.55,'darkSteel',1.45,0.34,0.85,'y');
k.cyl(0.18,0.02,'steel',1.45,0.625,0.85,'y');
k.cyl(0.16,0.08,'orange',1,0.33,0.8,'x');
for(const z of [0.7,0.9]) k.cyl(0.02,0.2,'steel',1,0.13,z,'y');
k.tube([[-2.6,0.2,-0.2],[-3,0.2,-0.2],[-3.35,-0.1,0.4],[-3.3,-0.27,1.4],[-2.6,-0.27,1.95],[-1.85,-0.2,1.97]],0.04,'red');
k.tube([[-2.6,0.2,0.2],[-2.95,0.2,0.2],[-3.15,-0.1,0.6],[-3.1,-0.27,1.3],[-2.5,-0.27,1.8],[-1.85,-0.2,1.9]],0.04,'black');
k.cyl(0.14,0.5,'black',-1.65,-0.2,1.95,'x');
k.cyl(0.09,1.6,'steel',-0.6,-0.2,1.95,'x');
k.sphere(0.09,'steel',0.2,-0.2,1.95);
k.tube([[2.6,0.2,-0.75],[2.95,0.2,-0.8],[3,0,-1.3],[2.5,-0.25,-1.62],[0,-0.28,-1.66],[-0.7,-0.1,-1.7],[-0.9,0.05,-2.05]],0.04,'orange');
k.tube([[2.6,0.2,-0.35],[3.05,0.2,-0.4],[3.15,0,-1.3],[2.6,-0.28,-1.8],[0,-0.29,-1.85],[-1.3,-0.15,-1.88],[-1.5,0.05,-2.05]],0.04,'black');
k.tube([[2.6,0.2,0.7],[3.1,0.2,0.7],[3.5,-0.1,0.2],[3.55,-0.25,-1.2],[3.1,-0.1,-1.9],[2.4,0.05,-2.05]],0.04,'red');
k.tube([[2.6,0.2,0.3],[3,0.2,0.3],[3.35,-0.1,0],[3.35,-0.26,-1.1],[2.8,-0.18,-1.93],[1.9,0.05,-2.05]],0.04,'black');
k.box(2.2,1.7,0.9,'darkSteel',-1.2,0.5,-2.6);
k.box(1.9,1,0.03,'white',-1.2,0.8,-2.14);
const ang=(volt)=>(150-120*Math.max(0,Math.min(15,volt))/15)*Math.PI/180;
for(let i=0;i<=15;i++){
  const a=ang(i), long=i%5===0;
  const m=k.box(long?0.03:0.018,long?0.14:0.08,0.01,'black',-1.2+0.75*Math.cos(a),0.42+0.75*Math.sin(a),-2.12);
  m.rotation.z=a-Math.PI/2;
}
const needle=k.group(-1.2,0.42,-2.1);
k.box(0.025,0.62,0.02,'red',0,0.31,0,needle);
k.cyl(0.06,0.05,'black',-1.2,0.42,-2.09,'z');
k.cyl(0.08,0.16,'red',-0.9,0.05,-2.1,'z');
k.cyl(0.08,0.16,'black',-1.5,0.05,-2.1,'z');
k.box(2.2,1.7,0.9,'grey',1.6,0.5,-2.6);
k.box(1.7,0.5,0.03,'black',1.6,0.95,-2.14);
const leds=[];
for(let i=0;i<15;i++) leds.push(k.box(0.07,0.26,0.02,'glow:#ff6a3a',0.9+i*0.1,0.95,-2.12));
for(const x of [0.95,1.5]){k.cyl(0.16,0.16,'black',x,0.35,-2.08,'z'); k.box(0.03,0.13,0.02,'white',x,0.42,-1.995);}
k.cyl(0.08,0.16,'red',2.4,0.05,-2.1,'z');
k.cyl(0.08,0.16,'black',1.9,0.05,-2.1,'z');
const route=[[0.57,0.12,-0.55],[0.57,0.12,-0.75],[1.9,0.12,-0.75],[1.9,0.44,-1],[-1.5,0.44,-1],[-1.5,0.1,-1]];
const seg=[]; let total=0;
for(let i=0;i<route.length-1;i++){const a=route[i], b=route[i+1]; const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]); seg.push(L); total+=L;}
const dots=k.dots(14,0.04,'glow:#ffb020');
k.label('Op-amp chip',-0.3,0.57,0.15);
const lRf=k.label('Rf',1.15,0.4,-1);
const lR1=k.label('R1',-0.75,0.4,-1);
k.label('Sensor probe',-0.6,-0.11,1.95);
const lOut=k.label('Output',-1.2,1.1,-2.1);
return (t,v,o)=>{
  setR1(v.R1); setRf(v.Rf);
  needle.rotation.z=ang(o.Vo)-Math.PI/2;
  leds.forEach((m,i)=>{m.visible=i<Math.round(v.Vs);});
  const sp=0.04+0.12*Math.min(1,o.use/100);
  dots.forEach((d,i)=>{
    let s=((t*sp+i/dots.length)%1)*total, j=0;
    for(let n=0;n<seg.length-1;n++){
      if(j===n&&s>seg[n]){s-=seg[n]; j=n+1;}
    }
    const f=Math.min(1,s/seg[j]), a=route[j], b=route[j+1];
    d.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);
  });
  lRf.write('Rf '+fmt(v.Rf,0)+' kΩ');
  lR1.write('R1 '+fmt(v.R1,1)+' kΩ');
  lOut.write('Output '+fmt(o.Vo,2)+' V');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const clip=o.use>100, w=2.2;
const gnd=(x,y)=>{line(x-15,y,x+15,y,C.ink,w); line(x-10,y+6,x+10,y+6,C.ink,w); line(x-5,y+12,x+5,y+12,C.ink,w);};
const zig=(x,y,len,vert)=>{
  const p=[[0,0]]; for(let i=0;i<6;i++) p.push([(i+0.5)*len/6,i%2?9:-9]); p.push([len,0]);
  path(p.map(q=>vert?[x+q[1],y+q[0]]:[x+q[0],y+q[1]]),C.ink,w);
};
path([[90,178],[90,130],[270,130]],C.b,w);
circle(90,200,22,C.ink,'none');
line(84,191,96,191,C.ink,2); line(90,185,90,197,C.ink,2); line(84,210,96,210,C.ink,2);
line(90,222,90,285,C.ink,w); gnd(90,285);
path([[270,100],[390,160],[270,220],[270,100]],C.ink,2.6);
line(280,130,292,130,C.ink,2.2); line(286,124,286,136,C.ink,2.2);
line(280,190,292,190,C.ink,2.2);
line(330,130,330,68,C.ink,w); circle(330,63,5,C.ink,'none');
line(330,190,330,216,C.ink,w); gnd(330,216);
const oc=clip?C.c:C.a;
line(390,160,540,160,oc,w); circle(545,160,5,oc,'none');
path([[270,190],[220,190],[220,270],[295,270]],C.ink,w);
zig(295,270,100,false);
path([[395,270],[470,270],[470,160]],C.ink,w);
line(220,270,220,295,C.ink,w); zig(220,295,60,true); line(220,355,220,380,C.ink,w); gnd(220,380);
circle(220,270,4,C.ink,C.ink); circle(470,160,4,C.ink,C.ink);
text('Gain = 1 + Rf / R1 = '+fmt(o.G,1),40,45,C.ink,20);
text('Sensor '+fmt(v.Vin,0)+' mV',40,112,C.b,17);
text('Supply '+fmt(v.Vs,1)+' V',348,72,C.ink,17);
text('Rf = '+fmt(v.Rf,0)+' kΩ',345,306,C.ink,17,'center');
text('R1 = '+fmt(v.R1,1)+' kΩ',245,342,C.ink,17);
text('Output '+fmt(o.Vo,2)+' V',545,137,oc,17,'center');
text(clip?'At its limit':'Below its limit',545,194,clip?C.c:C.d,16,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const lim=v.Vs-1.5, x0=50, x1=590, yb=330, yl=130;
const Y=q=>yb-q/lim*(yb-yl);
const sig=tt=>v.Vin/1000*(0.5-0.5*Math.cos(tt*2*Math.PI/3));
for(let i=1;i<=4;i++) line(x0,yb-i*50,x1,yb-i*50,C.grid,1);
line(x0,yb,x1,yb,C.ink,2); line(x0,75,x0,yb,C.ink,2);
const ideal=[], real=[], sens=[];
for(let x=x0;x<=x1;x+=3){
  const s=sig(t-(x1-x)/(x1-x0)*6), id=s*o.G;
  ideal.push([x,Y(id)]); real.push([x,Y(Math.min(id,lim))]); sens.push([x,Y(s)]);
}
ctx.save(); ctx.beginPath(); ctx.rect(x0,75,x1-x0,yb-75+2); ctx.clip();
ctx.setLineDash([7,6]); path(ideal,C.dim,2); ctx.setLineDash([]);
ctx.restore();
line(x0,yl,x1,yl,C.c,2);
path(sens,C.b,2.5);
path(real,C.a,4);
const now=sig(t), out=Math.min(now*o.G,lim);
circle(x1,Y(now),5,C.b,C.b);
circle(x1,Y(out),7,C.a,C.a);
text('Output now '+fmt(out,2)+' V',50,45,C.a,20);
text('Sensor now '+fmt(now*1000,0)+' mV',600,45,C.b,20,'right');
line(50,372,78,372,C.c,2.5); text('Limit '+fmt(lim,1)+' V',86,378,C.c,17);
ctx.save(); ctx.setLineDash([7,6]); line(225,372,257,372,C.dim,2); ctx.restore();
text('Output without a limit',265,378,C.dim,17);
text('Time',600,378,C.ink,17,'right');
};
