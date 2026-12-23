window.PROJECT={
 "title": "Voltage drop in a two-wire copper circuit",
 "summary": "Every wire has some resistance, so the load gets less voltage than the panel sends out. This page shows how wire size, distance and current set the voltage lost and the heat made in the wire.",
 "hero": {
  "title": "The circuit",
  "text": "A breaker panel feeds a heater through a long pair of copper wires, folded here to fit on one board. The moving dots show the current path at one instant: out on the black wire and back on the white wire. The wires get thicker or thinner when you change the wire size."
 },
 "drawing": {
  "title": "The wires as resistors",
  "text": "In the circuit diagram, each wire is drawn as a small resistor. Both wires carry the same current, so each one takes half of the total voltage drop."
 },
 "motion": {
  "title": "A voltmeter moves along the run",
  "text": "The meter reads the voltage between the two wires as it moves from the panel to the load. The reading falls evenly with distance, and the graph below shows the percent lost so far."
 },
 "graph": {
  "title": "Distance and percent drop",
  "text": "The line is straight, so twice the distance gives twice the drop. Find 3% on the vertical axis to see the longest run that stays within the branch circuit limit."
 },
 "inputs": [
  {
   "key": "awg",
   "label": "Wire size",
   "unit": "AWG",
   "min": 6,
   "max": 14,
   "step": 2,
   "value": 12
  },
  {
   "key": "L",
   "label": "One-way length",
   "unit": "m",
   "min": 5,
   "max": 60,
   "step": 1,
   "value": 28
  },
  {
   "key": "I",
   "label": "Load current",
   "unit": "A",
   "min": 1,
   "max": 30,
   "step": 0.5,
   "value": 13
  },
  {
   "key": "Vs",
   "label": "Supply voltage",
   "unit": "V",
   "min": 120,
   "max": 240,
   "step": 120,
   "value": 120
  }
 ],
 "outputs": [
  {
   "key": "A",
   "label": "Copper area",
   "unit": "mm²",
   "digits": 2
  },
  {
   "key": "R",
   "label": "Resistance of both wires",
   "unit": "Ω",
   "digits": 3
  },
  {
   "key": "Vd",
   "label": "Voltage drop",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "pct",
   "label": "Percent drop",
   "unit": "%",
   "digits": 2
  },
  {
   "key": "Ploss",
   "label": "Heat lost in the wire",
   "unit": "W",
   "digits": 1
  }
 ],
 "assumptions": "Copper resistivity is 0.021 Ω·mm²/m, for warm wire at about 75 °C. The area in mm² is 0.012668 × 92^((36 − AWG)/19.5). The current goes out and comes back, so the wire length is twice the distance. The load is a pure resistance and the current is set directly by the input. Ontario's electrical code allows at most 3% voltage drop in a branch circuit and at most 3% in a feeder, with at most 5% in total.",
 "steps": [
  {
   "title": "Copper area",
   "text": "The AWG number n gives the area of copper. A smaller number means a thicker wire.",
   "tex": "A=0.012668\\times 92^{\\frac{36-n}{19.5}}",
   "key": "A"
  },
  {
   "title": "Resistance of both wires",
   "text": "The length is doubled because the current uses both wires.",
   "tex": "R=\\frac{\\rho\\,(2L)}{A}",
   "key": "R"
  },
  {
   "title": "Voltage drop",
   "text": "Ohm's law gives the voltage lost along the wires.",
   "tex": "V_d=I R",
   "key": "Vd"
  },
  {
   "title": "Percent drop",
   "text": "Compare the lost voltage with the supply voltage.",
   "tex": "\\%V_d=\\frac{V_d}{V_s}\\times 100",
   "key": "pct"
  },
  {
   "title": "Heat lost",
   "text": "The lost voltage times the current becomes heat in the wire.",
   "tex": "P_{loss}=I^2 R",
   "key": "Ploss"
  }
 ],
 "plot": {
  "x": "L",
  "y": "pct"
 },
 "cases": [
  {
   "name": "Thicker wire",
   "set": {
    "awg": 10,
    "L": 28,
    "I": 13,
    "Vs": 120
   },
   "text": "One size up brings the drop from about 3.9% to about 2.4%."
  },
  {
   "name": "Long thin run",
   "set": {
    "awg": 14,
    "L": 55,
    "I": 13,
    "Vs": 120
   },
   "text": "A thin wire over a long distance loses about 12% of the voltage."
  },
  {
   "name": "Same power, 240 V",
   "set": {
    "awg": 12,
    "L": 28,
    "I": 6.5,
    "Vs": 240
   },
   "text": "Twice the voltage needs half the current, so the percent drop is four times smaller."
  }
 ],
 "verdict": [
  {
   "when": [
    "pct",
    ">",
    5
   ],
   "text": "This circuit alone loses more than the 5% allowed for feeder and branch together.",
   "tone": "bad"
  },
  {
   "when": [
    "pct",
    ">",
    3
   ],
   "text": "The drop is over the 3% limit for a branch circuit.",
   "tone": "bad"
  },
  {
   "text": "The drop is within the 3% limit for a branch circuit.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using only the one-way distance. The current also comes back, so the wire length is twice the distance.",
  "Thinking a bigger AWG number means a thicker wire. It means a thinner one.",
  "Using the resistance of cold copper. At 75 °C the resistance is about 20% higher than at 20 °C."
 ],
 "limits": "This page checks voltage drop only. It does not check how much current each wire size can carry safely. Wire reactance, the resistance of joints and the drop in the feeder are left out."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const rho=0.021;
const A=0.012668*Math.pow(92,(36-v.awg)/19.5);
const R=rho*2*v.L/A;
const Vd=v.I*R;
const pct=Vd/v.Vs*100;
const Ploss=v.I*v.I*R;
return {A,R,Vd,pct,Ploss};
};

window.PROJECT.model=function(k,v,o){
k.view(0.42,0.28,1);
k.box(7.2,3.2,0.12,'wood',0,0,-0.06);
k.box(7.6,0.2,1.4,'concrete',0,-1.7,0.3);
for(const x of [-3.45,-1.2,1.2,3.45]) for(const y of [-1.42,1.42]) k.cyl(0.05,0.06,'darkSteel',x,y,0.03,'z');
const px=-2.6, py=0.2;
k.box(1.3,2.2,0.05,'grey',px,py,0.03);
for(const s of [-1,1]){
  k.box(0.05,2.2,0.4,'grey',px+s*0.625,py,0.2);
  k.box(1.3,0.05,0.4,'grey',px,py+s*1.075,0.2);
}
const door=k.group(-3.25,py,0.4); door.rotation.y=1.1;
k.box(1.2,2.16,0.04,'grey',-0.6,0,0,door);
k.box(0.06,0.24,0.08,'black',-1.08,0,0.03,door);
for(const y of [-0.7,0.7]) k.cyl(0.035,0.26,'darkSteel',-3.26,py+y,0.4,'y');
k.box(0.1,1.7,0.06,'copper',px,0.15,0.1);
k.box(0.5,0.34,0.24,'black',px,1.03,0.2);
k.box(0.12,0.16,0.1,'white',px,1.03,0.36);
for(let i=0;i<6;i++) for(const s of [-1,1]){
  const y=0.75-i*0.22;
  k.box(0.36,0.19,0.22,'black',px+s*0.22,y,0.2);
  k.box(0.13,0.07,0.09,'white',px+s*0.2,y,0.34);
}
k.box(0.08,1.1,0.08,'brass',-2.13,0.2,0.12);
for(let i=0;i<8;i++) k.cyl(0.026,0.04,'steel',-2.13,-0.27+i*0.13,0.17,'z');
k.cyl(0.16,0.7,'steel',px,1.62,0.2,'y');
k.cyl(0.22,0.08,'darkSteel',px,1.32,0.2,'y');
const c=[];
for(let i=0;i<=8;i++) c.push([-1.9+2.8*i/8,0.9,0,1]);
for(let i=1;i<12;i++){const a=Math.PI/2-Math.PI*i/12; c.push([0.9+0.45*Math.cos(a),0.45+0.45*Math.sin(a),Math.cos(a),Math.sin(a)]);}
for(let i=0;i<=6;i++) c.push([0.9-1.8*i/6,0,0,-1]);
for(let i=1;i<12;i++){const a=Math.PI/2+Math.PI*i/12; c.push([-0.9+0.45*Math.cos(a),-0.45+0.45*Math.sin(a),-Math.cos(a),-Math.sin(a)]);}
for(let i=0;i<=8;i++) c.push([-0.9+2.9*i/8,-0.9,0,1]);
const off=0.13, zw=0.22;
const run=s=>c.map(q=>[q[0]+q[2]*off*s,q[1]+q[3]*off*s,zw]);
const hot=[[-2.25,0.75,0.28],[-2.12,0.85,0.3],[-2.02,1.02,0.23]].concat(run(1));
const neu=[[-2.13,0.6,0.17],[-2.1,0.72,0.21],[-2.02,0.77,0.22]].concat(run(-1));
const sizes=[6,8,10,12,14], sets=[];
for(const n of sizes){
  const r=0.02*0.127*Math.pow(92,(36-n)/39);
  const g=k.group(0,0,0);
  k.tube(hot,r,'black',g);
  k.tube(neu,r,'white',g);
  sets.push({n:n,r:r,g:g});
}
for(const y of [1.03,0.77]) k.cyl(0.115,0.12,'rubber',-1.95,y,zw,'x');
for(const y of [-0.77,-1.03]) k.cyl(0.115,0.12,'rubber',1.93,y,zw,'x');
const clips=[[-1.5,0.9],[-0.7,0.9],[0.1,0.9],[0.8,0.9],[-0.7,0],[0.1,0],[0.8,0],[-0.7,-0.9],[0.1,-0.9],[0.9,-0.9],[1.6,-0.9]];
for(const q of clips){
  k.box(0.12,0.56,0.2,'grey',q[0],q[1],0.1);
  k.cyl(0.035,0.05,'steel',q[0],q[1],0.21,'z');
}
const hx=2.6, hy=0.25;
k.box(0.8,0.5,0.4,'grey',2.35,-0.9,0.2);
k.box(0.84,0.54,0.03,'steel',2.35,-0.9,0.41);
for(const x of [2.02,2.68]) for(const y of [-1.08,-0.72]) k.cyl(0.03,0.03,'darkSteel',x,y,0.435,'z');
k.cyl(0.1,0.18,'steel',2.35,-0.6,0.2,'y');
k.box(1.3,1.6,0.08,'steel',hx,hy,0.05);
for(const s of [-1,1]){
  k.box(0.07,1.6,0.46,'darkSteel',hx+s*0.63,hy,0.23);
  k.box(1.33,0.07,0.46,'darkSteel',hx,hy+s*0.79,0.23);
}
for(let i=0;i<4;i++){
  const y=hy-0.51+i*0.34;
  k.coil(0.07,0.96,18,0.016,'glow:#ff6a2a',hx,y,0.24,'x');
  for(const s of [-1,1]) k.cyl(0.06,0.1,'white',hx+s*0.54,y,0.24,'x');
}
for(let i=0;i<9;i++) k.cyl(0.014,1.52,'darkSteel',hx-0.52+i*0.13,hy,0.43,'y');
const track=p=>{
  const s=[0];
  for(let i=1;i<p.length;i++) s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]));
  const total=s[s.length-1];
  return f=>{
    const d=f*total; let i=1;
    for(let j=1;j<p.length-1;j++) if(s[j]<d) i=j+1;
    const q=(d-s[i-1])/(s[i]-s[i-1]), a=p[i-1], b=p[i];
    return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];
  };
};
const onHot=track(hot), onNeu=track(neu);
const dots=k.dots(56,0.045,'orange');
k.label('Breaker panel',-2.85,1.03,0.32);
k.label('Black wire: current out',-1.1,1.03,0.25);
k.label('White wire: current back',-0.3,-1.03,0.25);
const load=k.label('',2.9,0.85,0.44);
const heat=k.label('',1.45,0.45,0.25);
return (t,v,o)=>{
  let r=0.05;
  sets.forEach(s=>{const on=s.n===Math.round(v.awg); s.g.visible=on; if(on) r=s.r;});
  const half=dots.length/2, sp=0.02+0.004*v.I;
  dots.forEach((d,i)=>{
    const out=i<half, f=(t*sp+(i%half)/half)%1;
    const q=out?onHot(f):onNeu(1-f);
    d.position.set(q[0],q[1],q[2]+r);
  });
  load.write('Heater gets '+fmt(v.Vs-o.Vd,1)+' V');
  heat.write('Heat in wires '+fmt(o.Ploss,0)+' W');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const xl=90, xr=530, yt=110, yb=310, ym=210;
text('Each wire acts as a small resistor',320,42,C.ink,20,'center');
const zig=(y)=>{
  const p=[[260,y]];
  for(let i=0;i<6;i++) p.push([270+i*20,y+(i%2?12:-12)]);
  p.push([380,y]);
  path(p,C.a,3);
};
line(xl,yt,260,yt,C.ink,2.5); line(380,yt,xr,yt,C.ink,2.5);
line(xl,yb,260,yb,C.ink,2.5); line(380,yb,xr,yb,C.ink,2.5);
zig(yt); zig(yb);
line(xl,yt,xl,ym-28,C.ink,2.5); line(xl,ym+28,xl,yb,C.ink,2.5);
circle(xl,ym,28,C.ink,'none');
wave(xl-16,ym,32,9,0,1,C.b);
line(xr,yt,xr,ym-45,C.ink,2.5); line(xr,ym+45,xr,yb,C.ink,2.5);
box(xr-30,ym-45,60,90,C.ink,'none',0);
text('Load',xr,ym+6,C.ink,16,'center');
arrow(150,yt,205,yt,C.b,3); arrow(425,yt,480,yt,C.b,3);
arrow(205,yb,150,yb,C.b,3); arrow(480,yb,425,yb,C.b,3);
text('Out: loses '+fmt(o.Vd/2,2)+' V',320,82,C.a,18,'center');
text('Back: loses '+fmt(o.Vd/2,2)+' V',320,284,C.a,18,'center');
text('Both: '+fmt(o.R,3)+' Ω',320,ym+6,C.ink,18,'center');
text(fmt(v.Vs,0)+' V',130,ym+6,C.b,20);
text(fmt(v.Vs-o.Vd,1)+' V',xr-42,ym+6,C.b,20,'right');
line(xl,yb+10,xl,376,C.dim,1); line(xr,yb+10,xr,376,C.dim,1);
dim(xl,368,xr,368,fmt(v.L,0)+' m one way');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=110, x1=530, y1=90, y2=140, base=370, top=210;
const p=Math.min(1,(t%6)/4.5), xp=x0+(x1-x0)*p;
text(fmt(v.Vs-o.Vd*p,1)+' V at '+fmt(v.L*p,0)+' m from the panel',320,48,C.b,20,'center');
line(x0,y1,x1,y1,C.ink,6); line(x0,y2,x1,y2,C.dim,6);
const sp=20+v.I*4;
for(let i=0;i<10;i++){
  const d=(t*sp+i*42)%420;
  circle(x0+d,y1,4,'none',C.a);
  circle(x1-d,y2,4,'none',C.a);
}
line(xp,y1,xp,y2,C.b,2.5);
circle(xp,115,14,C.b,C.paper);
text('V',xp,121,C.b,16,'center');
box(40,70,70,90,C.ink,C.steel,4); text('Panel',75,121,C.ink,16,'center');
box(530,70,70,90,C.ink,C.steel,4); text('Load',565,121,C.ink,16,'center');
const max=Math.max(6,o.pct*1.15), h=base-top;
const yy=q=>base-h*q/max;
const col=o.pct*p>3?C.c:C.d;
text('Drop so far: '+fmt(o.pct*p,1)+'%',320,192,col,18,'center');
path([[x0,base],[xp,yy(o.pct*p)],[xp,base]],'none',0,o.pct*p>3?'rgba(200,60,50,0.15)':'rgba(50,140,80,0.15)');
line(x0,base,x1,yy(o.pct),C.grid,2);
line(x0,base,xp,yy(o.pct*p),col,4);
for(let x=x0;x<x1;x+=14) line(x,yy(3),Math.min(x1,x+8),yy(3),C.c,1.5);
text('3% limit',538,yy(3)+5,C.c,16);
line(x0,top,x0,base,C.ink,2); line(x0,base,x1,base,C.ink,2);
circle(xp,yy(o.pct*p),6,C.ink,col);
text('0 m',x0,394,C.dim,16,'center');
text(fmt(v.L,0)+' m',x1,394,C.dim,16,'center');
};
