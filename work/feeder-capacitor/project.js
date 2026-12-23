window.PROJECT={
 "title": "Distribution feeder: voltage drop and capacitor placement",
 "summary": "A long 11 kV feeder loses voltage and wastes power in its wires. This page shows how the size and position of one capacitor bank change both.",
 "hero": {
  "title": "The feeder",
  "text": "A substation transformer feeds a line of poles, and each pole supplies a small load. The capacitor bank sits on the pole nearest to the chosen position. The moving dots shrink where the line carries less current."
 },
 "drawing": {
  "title": "One-line diagram and reactive power",
  "text": "The top part shows the source, the line, the loads as arrows and the capacitor. The lower part shows reactive power along the line. At the best position, the step at the capacitor is half above and half below the zero line."
 },
 "motion": {
  "title": "Sliding the capacitor along the line",
  "text": "The capacitor moves from the substation to the far end and back while its size stays the same. The voltage keeps rising as it moves out, but the loss saving is largest at the green mark."
 },
 "graph": {
  "title": "Where the capacitor saves the most",
  "text": "The curve shows the power saved for each capacitor position. Close to the substation it helps only a short piece of line. Too far out, it pushes extra reactive power back through the wires."
 },
 "inputs": [
  {
   "key": "P",
   "label": "Total feeder load",
   "unit": "MW",
   "min": 1,
   "max": 6,
   "step": 0.1,
   "value": 4.2
  },
  {
   "key": "pf",
   "label": "Load power factor (lagging)",
   "unit": "",
   "min": 0.7,
   "max": 0.95,
   "step": 0.01,
   "value": 0.82
  },
  {
   "key": "L",
   "label": "Feeder length",
   "unit": "km",
   "min": 2,
   "max": 12,
   "step": 0.5,
   "value": 7
  },
  {
   "key": "Qc",
   "label": "Capacitor size",
   "unit": "kvar",
   "min": 100,
   "max": 3000,
   "step": 100,
   "value": 1800
  },
  {
   "key": "a",
   "label": "Capacitor position from substation",
   "unit": "% of length",
   "min": 0,
   "max": 100,
   "step": 1,
   "value": 50
  }
 ],
 "outputs": [
  {
   "key": "V0",
   "label": "End voltage without capacitor",
   "unit": "% of 11 kV",
   "digits": 1
  },
  {
   "key": "V1",
   "label": "End voltage with capacitor",
   "unit": "% of 11 kV",
   "digits": 1
  },
  {
   "key": "save",
   "label": "Line loss saved",
   "unit": "kW",
   "digits": 1
  },
  {
   "key": "loss",
   "label": "Line loss left",
   "unit": "kW",
   "digits": 1
  },
  {
   "key": "best",
   "label": "Best capacitor position",
   "unit": "% of length",
   "digits": 0
  }
 ],
 "assumptions": "The line voltage is 11 kV and the substation holds 100 % voltage. The line has a resistance of 0.25 ohm/km and a reactance of 0.35 ohm/km per phase. The load is balanced and spread evenly along the feeder. The lower voltage limit shown is 95 %. The formulas use MW, Mvar, km and kV, with 1000 kvar = 1 Mvar and position a as a fraction from 0 to 1.",
 "steps": [
  {
   "title": "Voltage without the capacitor",
   "text": "An even load gives the same end drop as the full load placed halfway along the line. Both real and reactive power add to the drop.",
   "tex": "V_0=100\\left(1-\\frac{L\\,(rP+xQ)}{2V_n^2}\\right),\\quad Q=P\\tan(\\cos^{-1}pf)",
   "key": "V0"
  },
  {
   "title": "Voltage with the capacitor",
   "text": "The capacitor raises the voltage in proportion to its size and its distance from the substation.",
   "tex": "V_1=V_0+100\\,\\frac{x\\,a\\,L\\,Q_c}{V_n^2}",
   "key": "V1"
  },
  {
   "title": "Loss saved",
   "text": "The capacitor cuts the reactive current between itself and the substation. The last term is the loss from its own current.",
   "tex": "\\Delta P=1000\\,\\frac{rL}{V_n^2}\\left[2QQ_c\\left(a-\\frac{a^2}{2}\\right)-aQ_c^2\\right]",
   "key": "save"
  },
  {
   "title": "Loss left",
   "text": "Take the saving away from the loss of the feeder without a capacitor.",
   "tex": "P_{loss}=1000\\,\\frac{rL}{V_n^2}\\cdot\\frac{P^2+Q^2}{3}-\\Delta P",
   "key": "loss"
  },
  {
   "title": "Best position",
   "text": "The saving peaks where the reactive load further down the line equals half the capacitor size. If the result is below zero, the best position is at the substation.",
   "tex": "a_{best}=100\\left(1-\\frac{Q_c}{2Q}\\right)",
   "key": "best"
  }
 ],
 "plot": {
  "x": "a",
  "y": "save"
 },
 "limits": "This is a hand method that uses the rated voltage to find the currents, so it is less accurate when the voltage drop is large. A full load flow in a tool such as ETAP or PowerWorld repeats the calculation until the voltages and currents agree. Real feeders also have uneven loads, branches and loads that change during the day.",
 "cases": [
  {
   "name": "Two-thirds rule",
   "set": {
    "Qc": 2000,
    "a": 67
   },
   "text": "Two-thirds of the reactive load, two-thirds of the way out."
  },
  {
   "name": "Too big, too far",
   "set": {
    "P": 2,
    "Qc": 3000,
    "a": 100
   },
   "text": "A large bank on a lightly loaded line."
  },
  {
   "name": "Almost no capacitor",
   "set": {
    "Qc": 100,
    "a": 67
   },
   "text": "This shows the feeder on its own."
  }
 ],
 "verdict": [
  {
   "when": [
    "save",
    "<",
    0
   ],
   "text": "The capacitor makes the losses worse, because it pushes too much reactive power back.",
   "tone": "bad"
  },
  {
   "when": [
    "V1",
    "<",
    95
   ],
   "text": "The far end is below 95%, so the last customers get low voltage.",
   "tone": "bad"
  },
  {
   "when": [
    "V1",
    ">",
    105
   ],
   "text": "The far end is above 105%, so the capacitor is too large for this load.",
   "tone": "bad"
  },
  {
   "text": "The far end is above 95% and the line loses less power.",
   "tone": "ok"
  }
 ],
 "real": [
  "For an evenly loaded line, a classic rule puts one capacitor of two-thirds of the reactive load two-thirds of the way out.",
  "Being about 10% away from the best size or place gives nearly the same saving, so an easy pole to reach can be the better choice.",
  "Real feeders have branches and different wire sizes, so engineers check the rule with load flow software."
 ],
 "mistakes": [
  "Choosing the size for the peak hour only. At night the same bank can be too large.",
  "Putting the bank at the substation. It helps the supply, but not the wires after it."
 ],
 "sources": [
  [
   "Electrical Engineering Portal, reducing line losses",
   "https://electrical-engineering-portal.com/reducing-distribution-line-losses",
   "the two-thirds rule and its limits"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const r=0.25, x=0.35, Vn=11;
const Q=v.P*Math.tan(Math.acos(v.pf));
const q=v.Qc/1000, a=v.a/100, b=v.L/(Vn*Vn);
const V0=100*(1-b*(r*v.P+x*Q)/2);
const V1=V0+100*b*x*a*q;
const save=1000*r*b*(2*Q*q*(a-a*a/2)-a*q*q);
const loss=1000*r*b*(v.P*v.P+Q*Q)/3-save;
const best=100*Math.max(0,1-q/(2*Q));
return {V0,V1,save,loss,best};
};

window.PROJECT.model=function(k,v,o){
k.view(0.45,0.38,1.5);
k.box(8.3,0.2,3,'concrete',-0.2,-0.1,-0.2);
// substation transformer
k.box(1.5,0.14,1.3,'grey',-3.2,0.07,0);
k.box(1.15,0.95,0.7,'green',-3.2,0.62,0);
k.box(1.25,0.07,0.8,'darkSteel',-3.2,1.13,0);
for(let i=0;i<8;i++) for(const s of [-1,1]) k.box(0.045,0.72,0.18,'green',-3.2+(i-3.5)*0.13,0.62,s*0.44);
for(const s of [-1,1]){
  k.cyl(0.03,1.05,'steel',-3.2,0.93,s*0.49,'x');
  k.cyl(0.03,1.05,'steel',-3.2,0.31,s*0.49,'x');
  k.cyl(0.03,0.4,'darkSteel',-3.66,1.3,s*0.22,'y');
}
k.cyl(0.15,0.8,'green',-3.66,1.6,0,'z');
for(let i=0;i<9;i++) k.cyl(0.025,0.04,'steel',-3.72+i*0.13,1.18,0.36,'y');
const bush=(x,y,z,h,r)=>{
  k.cyl(r*0.5,h,'grey',x,y+h/2,z,'y');
  const n=Math.round(h/0.08);
  for(let i=0;i<n;i++) k.cone(r,r*0.6,0.045,'white',x,y+0.05+i*h/n,z,'y');
  k.cyl(r*0.3,0.08,'copper',x,y+h+0.03,z,'y');
};
for(const j of [-1,0,1]){ bush(-3.3,1.16,j*0.26,0.6,0.075); bush(-2.82,1.16,j*0.26,0.32,0.06); }
// incoming gantry
for(const s of [-1,1]){ k.box(0.1,2.9,0.1,'steel',-4.05,1.45,s*0.75); k.box(0.26,0.06,0.26,'darkSteel',-4.05,0.03,s*0.75); }
k.box(0.12,0.12,1.7,'steel',-4.05,2.9,0);
for(const j of [-1,0,1]){
  for(let i=0;i<4;i++) k.cyl(0.075,0.035,'white',-4.05,2.79-i*0.065,j*0.5,'y');
  k.tube([[-4.05,2.55,j*0.5],[-3.75,2.2,j*0.4],[-3.3,1.8,j*0.26]],0.016,'copper');
}
// poles
const X0=-1.7, dX=1.2, topY=j=>j===0?3.24:3.07;
for(let i=0;i<5;i++){
  const x=X0+i*dX;
  k.cyl(0.075,3,'wood',x,1.5,0,'y');
  k.box(0.1,0.1,1.35,'wood',x,2.78,0);
  for(const s of [-1,1]){
    k.tube([[x+0.06,2.4,s*0.05],[x+0.06,2.58,s*0.22],[x+0.06,2.76,s*0.4]],0.014,'steel');
    k.cyl(0.022,0.14,'darkSteel',x,2.78,s*0.4,'x');
  }
  for(const j of [-1,0,1]){
    const b=topY(j)-0.22;
    k.cyl(0.02,0.22,'steel',x,b+0.1,j*0.55,'y');
    k.cone(0.075,0.045,0.06,'white',x,b+0.09,j*0.55,'y');
    k.cone(0.06,0.035,0.06,'white',x,b+0.16,j*0.55,'y');
  }
  // load transformer on the pole
  k.cyl(0.17,0.44,'grey',x,2.12,0.28,'y');
  k.cyl(0.18,0.04,'darkSteel',x,2.35,0.28,'y');
  k.box(0.12,0.05,0.2,'steel',x,2.0,0.1);
  k.cyl(0.03,0.13,'white',x+0.07,2.43,0.28,'y');
  k.tube([[x+0.07,2.5,0.28],[x+0.13,2.75,0.44],[x+0.03,3.06,0.55]],0.01,'copper');
}
// line conductors with sag
for(const j of [-1,0,1]){
  k.tube([[-2.82,1.54,j*0.26],[-2.4,2.0,j*0.38],[X0,topY(j),j*0.55]],0.018,'steel');
  for(let i=0;i<4;i++){
    const pts=[];
    for(let n=0;n<=6;n++){const u=n/6; pts.push([X0+(i+u)*dX,topY(j)-0.36*u*(1-u),j*0.55]);}
    k.tube(pts,0.018,'steel');
  }
}
// houses and service wires
for(let i=0;i<4;i++){
  const x=X0+(i+0.5)*dX;
  k.box(0.72,0.55,0.6,i%2?'white':'yellow',x,0.275,-1.1);
  k.plate([[-0.45,-0.16],[0.45,-0.16],[0,0.16]],0.72,'red',x,0.71,-1.1);
  k.box(0.14,0.32,0.03,'wood',x-0.18,0.16,-0.79);
  k.box(0.18,0.16,0.03,'glass',x+0.15,0.32,-0.79);
  k.tube([[x-dX/2,1.95,0.1],[x-dX/4,1.2,-0.4],[x,0.8,-0.85]],0.01,'black');
}
// capacitor bank, moves to the nearest pole
const cap=k.group(0,0,0);
for(const s of [-1,1]){
  k.box(1.0,0.06,0.07,'steel',0,1.12,s*0.17,cap);
  k.box(1.0,0.06,0.07,'steel',0,1.12,s*0.34,cap);
  for(const d of [-0.32,0,0.32]){
    k.box(0.24,0.4,0.17,'blue',d,1.35,s*0.25,cap);
    k.box(0.26,0.03,0.19,'steel',d,1.56,s*0.25,cap);
    for(const e of [-0.06,0.06]){
      k.cyl(0.026,0.12,'white',d+e,1.63,s*0.25,'y',cap);
      k.cyl(0.012,0.04,'copper',d+e,1.71,s*0.25,'y',cap);
    }
  }
  k.tube([[-0.38,1.73,s*0.25],[0,1.73,s*0.25],[0.38,1.73,s*0.25]],0.012,'copper',cap);
}
for(const d of [-0.45,0.45]) k.box(0.06,0.06,0.8,'steel',d,1.07,0,cap);
k.tube([[-0.38,1.73,0.25],[-0.34,2.4,0.5],[-0.06,3.05,0.55]],0.012,'copper',cap);
k.tube([[0.38,1.73,0.25],[0.34,2.5,0.12],[0.05,3.2,0]],0.012,'copper',cap);
k.tube([[-0.38,1.73,-0.25],[-0.34,2.4,-0.5],[-0.06,3.05,-0.55]],0.012,'copper',cap);
k.box(0.2,0.3,0.14,'grey',0,0.72,0.14,cap);
k.cyl(0.018,0.25,'black',0,0.98,0.12,'y',cap);
const dots=k.dots(40,0.05,'glow:#ffb020');
k.label('Substation transformer',-3.2,0.9,0.5);
k.label('Load transformer',X0+4*dX,2.15,0.45);
const capLabel=k.label('',-0.32,1.4,0.34,undefined,cap);
const endLabel=k.label('',X0+4*dX,3.07,0.55);
return (t,v,o)=>{
  const a=v.a/100, q=v.Qc/1000, Q=v.P*Math.tan(Math.acos(v.pf));
  cap.position.x=X0+Math.round(a*4)*dX;
  const S=Math.sqrt(v.P*v.P+Q*Q);
  dots.forEach((d,i)=>{
    const s=(t*0.06+i/dots.length)%1, f=s*4, u=f-Math.floor(f);
    const p=v.P*(1-s), w=Q*(1-s)-(s<a?q:0);
    const c=0.35+0.95*Math.min(1.3,Math.sqrt(p*p+w*w)/S);
    d.position.set(X0+s*4*dX,3.07-0.36*u*(1-u),0.55);
    d.scale.set(c,c,c);
  });
  capLabel.write('Capacitors '+fmt(v.Qc,0)+' kvar');
  endLabel.write('End voltage '+fmt(o.V1,1)+' %');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=190, x1=580, len=x1-x0, y=150;
const a=v.a/100, q=v.Qc/1000, Q=v.P*Math.tan(Math.acos(v.pf));
const cx=x0+a*len;
// source and transformer
text('Substation',28,108,C.ink,17);
line(28,y,58,y,C.ink,2.5);
circle(74,y,16,C.ink,'none'); circle(96,y,16,C.ink,'none');
line(112,y,150,y,C.ink,2.5);
line(150,118,150,182,C.ink,6);
line(150,y,x1,y,C.ink,3);
box(162,y-8,16,16,C.ink,C.paper,1);
// loads
for(let i=0;i<8;i++){
  const x=x0+(i+0.5)*len/8;
  circle(x,y,3,C.ink,C.ink);
  arrow(x,y,x,y+32,C.a,2.5);
}
// capacitor
line(cx,y,cx,122,C.b,2.5);
line(cx-15,122,cx+15,122,C.b,4);
line(cx-15,113,cx+15,113,C.b,4);
line(cx,113,cx,96,C.b,2.5);
line(cx-12,96,cx+12,96,C.b,2.5);
line(cx-8,91,cx+8,91,C.b,2);
line(cx-4,86,cx+4,86,C.b,2);
circle(cx,y,4,C.b,C.b);
text('Capacitor '+fmt(v.Qc,0)+' kvar',Math.max(130,Math.min(520,cx)),62,C.b,18,'center');
dim(x0,218,x1,218,fmt(v.L,1)+' km');
// reactive power profile
const step=Q*(1-a), lo=Math.min(0,step-q), top=268, bot=390;
const sc=(bot-top)/Math.max(0.01,Q-lo), Y=z=>top+(Q-z)*sc;
path([[x0,Y(0)],[x0,Y(Q-q)],[cx,Y(step-q)],[cx,Y(step)],[x1,Y(0)]],'none',0,'rgba(50,120,200,0.16)');
line(x0,top-6,x0,bot,C.dim,1.5);
line(x0,Y(0),x1+15,Y(0),C.ink,1.5);
ctx.save(); ctx.setLineDash([7,5]);
line(x0,Y(Q),x1,Y(0),C.dim,2);
ctx.restore();
path([[x0,Y(Q-q)],[cx,Y(step-q)],[cx,Y(step)],[x1,Y(0)]],C.b,3);
text('Reactive power',28,285,C.ink,17);
line(28,320,50,320,C.b,3); text('With capacitor',56,325,C.b,16);
ctx.save(); ctx.setLineDash([6,4]);
line(28,350,50,350,C.dim,2);
ctx.restore();
text('Without',56,355,C.dim,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const r=0.25, xl=0.35, b=v.L/121, q=v.Qc/1000, Q=v.P*Math.tan(Math.acos(v.pf));
const a=0.5-0.5*Math.cos(t*0.55);
const x0=90, x1=600, len=x1-x0, top=70, bot=238;
const boost=100*b*xl*q;
const lo=Math.min(94,o.V0)-0.3, hi=Math.max(101,o.V0+boost)+0.2;
const Y=z=>bot-(z-lo)/(hi-lo)*(bot-top);
const volt=(s,c)=>100-100*b*((r*v.P+xl*Q)*(s-s*s/2)-xl*c*Math.min(s,a));
// legend
line(90,34,116,34,C.b,3.5); text('Voltage with capacitor',124,40,C.b,16);
line(350,34,376,34,C.dim,2.5); text('Voltage without',384,40,C.dim,16);
// axes and limit
line(x0,top-8,x0,bot,C.ink,1.5); line(x0,bot,x1,bot,C.ink,1.5);
line(x0,Y(100),x1,Y(100),C.grid,1.5);
text('100 %',32,Y(100)+6,C.ink,16);
ctx.save(); ctx.setLineDash([8,5]); line(x0,Y(95),x1,Y(95),C.c,1.8); ctx.restore();
text('95 %',40,Y(95)+6,C.c,16);
// profiles
const p0=[], p1=[];
for(let i=0;i<=60;i++){const s=i/60; p0.push([x0+s*len,Y(volt(s,0))]); p1.push([x0+s*len,Y(volt(s,q))]);}
path(p0,C.dim,2.5); path(p1,C.b,3.5);
const cx=x0+a*len;
ctx.save(); ctx.setLineDash([3,4]); line(cx,258,cx,Y(volt(a,q)),C.b,1.5); ctx.restore();
circle(cx,Y(volt(a,q)),6,C.b,C.paper);
// feeder with moving current
const fy=296, S=Math.sqrt(v.P*v.P+Q*Q);
box(62,fy-20,26,40,C.ink,C.steel,3);
line(88,fy,x1,fy,C.ink,3);
for(let i=0;i<18;i++){
  const s=(t*0.09+i/18)%1, p=v.P*(1-s), w=Q*(1-s)-(s<a?q:0);
  circle(x0+s*len,fy,2+5*Math.min(1.3,Math.sqrt(p*p+w*w)/S),'none',C.a);
}
line(cx,fy,cx,279,C.b,2.5);
line(cx-14,279,cx+14,279,C.b,4); line(cx-14,271,cx+14,271,C.b,4);
line(cx,271,cx,260,C.b,2.5); line(cx-9,260,cx+9,260,C.b,2.5);
// best position
const bx=x0+o.best/100*len;
path([[bx,fy+10],[bx-8,fy+24],[bx+8,fy+24],[bx,fy+10]],C.d,1.5,C.d);
text('Best place',Math.max(135,Math.min(560,bx)),fy+44,C.d,16,'center');
// saving at the moving position
const save=1000*r*b*(2*Q*q*(a-a*a/2)-a*q*q);
const msg=save>=0?fmt(save,0)+' kW saved':fmt(-save,0)+' kW extra loss';
text('Capacitor at '+fmt(a*100,0)+' % of the length: '+msg,320,388,save>=0?C.ink:C.c,19,'center');
};
