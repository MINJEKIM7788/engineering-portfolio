window.PROJECT={
 "title": "Generator capability curve: which part gets too hot first",
 "summary": "A generator gives real power, which does work, and reactive power, which supports the grid voltage. This page shows how much of both it can give before a winding gets too hot or the rotor angle gets too large.",
 "hero": {
  "title": "The machine",
  "text": "The casing and part of the stator core are cut away to show the copper stator bars and the rotor. The stator winding carries the output current, and the rotor winding carries the field current that makes the magnetism. A winding glows orange when it is above its limit."
 },
 "drawing": {
  "title": "The P-Q chart",
  "text": "Real power goes up and reactive power goes sideways. The green area is inside all three limits, and the dot is the chosen working point."
 },
 "motion": {
  "title": "Changing the reactive power",
  "text": "Real power stays fixed while reactive power slowly rises and falls. At the starting values, supplying too much overloads the field winding first, and absorbing too much makes the rotor angle too large."
 },
 "graph": {
  "title": "Room left for reactive power",
  "text": "The curve shows the largest reactive power the generator can supply at each real power. It bends at the rated point: the field winding sets the limit to the left, and the stator winding sets it to the right."
 },
 "inputs": [
  {
   "key": "S",
   "label": "Generator rating",
   "unit": "MVA",
   "min": 200,
   "max": 1200,
   "step": 10,
   "value": 600
  },
  {
   "key": "P",
   "label": "Real power, share of MVA rating",
   "unit": "%",
   "min": 0,
   "max": 95,
   "step": 1,
   "value": 75
  },
  {
   "key": "Q",
   "label": "Reactive power, share of MVA rating",
   "unit": "%",
   "min": -60,
   "max": 90,
   "step": 1,
   "value": 40
  },
  {
   "key": "pf",
   "label": "Rated power factor",
   "unit": "",
   "min": 0.8,
   "max": 0.95,
   "step": 0.01,
   "value": 0.85
  },
  {
   "key": "Xs",
   "label": "Synchronous reactance",
   "unit": "pu",
   "min": 1.2,
   "max": 2.2,
   "step": 0.05,
   "value": 1.8
  }
 ],
 "outputs": [
  {
   "key": "stator",
   "label": "Stator loading",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "field",
   "label": "Field loading",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "delta",
   "label": "Rotor angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "Qmax",
   "label": "Largest reactive power allowed",
   "unit": "Mvar",
   "digits": 0
  },
  {
   "key": "hot",
   "label": "Higher of the two winding loadings",
   "unit": "%",
   "digits": 1
  }
 ],
 "assumptions": "All values are per unit on the MVA rating, so P and Q in the formulas are the percentages divided by 100. Terminal voltage is 1 pu, the rotor is round and saturation is left out. Stator limit: the square root of P² + Q² is at most 1. Field limit: E is at most Emax, which is the E needed at the rated point P = pf, Q = √(1 − pf²). The rotor angle is kept at 75 degrees or less in this example, to leave a margin to the theoretical limit of 90 degrees. The largest reactive power is the smaller of the stator limit and the field limit.",
 "steps": [
  {
   "title": "Stator loading",
   "text": "Real and reactive power together set the stator current. At 1 pu voltage, the current in pu equals the total power in pu.",
   "tex": "\\text{Stator}=\\sqrt{P^2+Q^2}\\times 100",
   "key": "stator"
  },
  {
   "title": "Field loading",
   "text": "Find the internal voltage E for this working point. Then divide it by the E at the rated point, where the reactive power is Qr.",
   "tex": "\\begin{aligned}\\text{Field}&=\\frac{E}{E_{max}}\\times 100\\\\[6pt]E&=\\sqrt{(1+QX_s)^2+(PX_s)^2}\\\\[6pt]E_{max}&=\\sqrt{(1+Q_rX_s)^2+(p_fX_s)^2}\\\\[6pt]Q_r&=\\sqrt{1-p_f^2}\\end{aligned}",
   "key": "field"
  },
  {
   "title": "Rotor angle",
   "text": "This is the angle between the internal voltage and the terminal voltage. It grows when the field is weak.",
   "tex": "\\delta=\\operatorname{atan2}(PX_s,\\;1+QX_s)",
   "key": "delta"
  },
  {
   "title": "Largest reactive power",
   "text": "Qa is the stator limit and Qb is the field limit at this real power. The smaller one counts, and the rating S turns it into Mvar.",
   "tex": "\\begin{aligned}Q_{max}&=S\\,\\min(Q_a,\\;Q_b)\\\\[6pt]Q_a&=\\sqrt{1-P^2}\\\\[6pt]Q_b&=\\frac{\\sqrt{E_{max}^2-(PX_s)^2}-1}{X_s}\\end{aligned}",
   "key": "Qmax"
  }
 ],
 "plot": {
  "x": "P",
  "y": "Qmax"
 },
 "cases": [
  {
   "name": "Field too hot",
   "set": {
    "P": 60,
    "Q": 75,
    "pf": 0.85,
    "Xs": 1.8
   },
   "text": "The field winding is above its limit while the stator is still below 100 %."
  },
  {
   "name": "Stator too hot",
   "set": {
    "P": 95,
    "Q": 40,
    "pf": 0.85,
    "Xs": 1.8
   },
   "text": "High real power overloads the stator, while the field is still just inside its limit."
  },
  {
   "name": "Field too weak",
   "set": {
    "P": 60,
    "Q": -45,
    "pf": 0.85,
    "Xs": 1.8
   },
   "text": "Both windings are lightly loaded, but the rotor angle is above 75 degrees."
  }
 ],
 "verdict": [
  {
   "when": [
    "delta",
    ">",
    75
   ],
   "text": "The rotor angle is above 75 degrees, so the stability margin is too small.",
   "tone": "bad"
  },
  {
   "when": [
    "hot",
    ">",
    100
   ],
   "text": "At least one winding is above its heating limit, so the generator cannot stay at this point.",
   "tone": "bad"
  },
  {
   "text": "The working point is inside all three limits.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Checking only the MVA rating. At low real power the field winding reaches its limit before the stator does.",
  "Drawing the field limit circle around the origin. Its centre is at Q = -1/Xs on the reactive power axis.",
  "Thinking that a weak field is always safe. The rotor stays cooler, but the rotor angle grows."
 ],
 "limits": "Saturation, changes in terminal voltage, heating of the stator core ends and the turbine power limit are left out. A real generator should be run by the capability chart from its maker."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const P=v.P/100, Q=v.Q/100, X=v.Xs;
const r6=x=>Math.round(x*1e6)/1e6;
const Qr=Math.sqrt(Math.max(0,1-v.pf*v.pf));
const E=Math.hypot(1+Q*X,P*X);
const Emax=Math.hypot(1+Qr*X,v.pf*X);
const stator=r6(Math.hypot(P,Q)*100);
const field=r6(E/Emax*100);
const delta=r6(Math.atan2(P*X,1+Q*X)*180/Math.PI);
const qs=Math.sqrt(Math.max(0,1-P*P));
const qf=(Math.sqrt(Math.max(0,Emax*Emax-P*P*X*X))-1)/X;
const Qmax=Math.min(qs,qf)*v.S;
return {stator,field,delta,Qmax,hot:Math.max(stator,field)};
};

window.PROJECT.model=function(k,v,o){
k.view(0.55,0.62,1.1);
const rad=Math.PI/180;
const pt=(r,a)=>[r*Math.cos(a*rad),r*Math.sin(a*rad)];
const shell=(ro,ri)=>{const p=[]; for(let a=180;a<=450;a+=6) p.push(pt(ro,a)); for(let a=450;a>=180;a-=6) p.push(pt(ri,a)); return p;};
const g=k.group(0,0,0); g.rotation.y=Math.PI/2;
const lamination=(a0,a1)=>{
  const p=[];
  for(let a=a0;a<a1;a+=6) p.push(pt(1.3,a));
  p.push(pt(1.3,a1),pt(0.8,a1));
  for(let c=442.5;c>a0;c-=15) p.push(pt(0.8,c+3.2),pt(1.0,c+2.7),pt(1.0,c-2.7),pt(0.8,c-3.2));
  p.push(pt(0.8,a0));
  return p;
};
const cutCore=lamination(180,450), fullCore=lamination(90.1,449.9);
for(let i=0;i<12;i++) k.plate(i<3?fullCore:cutCore,0.22,'steel',0,0,-1.43+0.26*i,g);
k.plate(shell(1.5,1.32),4.3,'blue',0,0,0,g);
for(const x of [-2.2,2.2]){
  k.plate(shell(1.58,0.5),0.12,'blue',0,0,x,g);
  for(let i=0;i<10;i++){const q=pt(1.42,190+28*i); k.cyl(0.05,0.08,'black',q[0],q[1],x+Math.sign(x)*0.09,'z',g);}
}
const hotStator=k.group(0,0,0);
const at=(x,r,a)=>[x,r*Math.sin(a*rad),-r*Math.cos(a*rad)];
for(let i=0;i<24;i++){
  const c=97.5+15*i, open=c<180, q=at(0,0.9,c);
  const len=open?1.92:3.34, xm=open?-0.71:0;
  const b=k.box(len,0.18,0.075,'copper',xm,q[1],q[2]); b.rotation.x=(c-90)*rad;
  const h=k.box(len+0.02,0.2,0.085,'glow:#ff6a2a',xm,q[1],q[2],hotStator); h.rotation.x=(c-90)*rad;
  for(const s of [-1,1]){
    if(s>0&&(open||c+22>=450)) continue;
    const w=[at(s*1.6,0.9,c),at(s*1.76,0.95,c+4),at(s*1.9,1.03,c+13),at(s*2.02,1.08,c+22)];
    k.tube(w,0.045,'copper');
    k.tube(w,0.052,'glow:#ff6a2a',hotStator);
  }
}
for(const s of [-1,1]){const w=[]; for(let a=s<0?90:186;a<=(s<0?450:446);a+=10) w.push(at(s*2.03,1.09,a)); k.tube(w,0.04,'copper');}
const rotor=k.group(0,0,0);
k.cyl(0.64,3.2,'darkSteel',0,0,0,'x',rotor);
k.cyl(0.24,7.3,'steel',-0.1,0,0,'x',rotor);
const hotField=k.group(0,0,0,rotor);
for(let s=0;s<2;s++) for(let i=0;i<8;i++){
  const a=Math.PI/2+s*Math.PI+(i-3.5)*0.2, y=0.63*Math.cos(a), z=0.63*Math.sin(a);
  const b=k.box(3.18,0.06,0.07,'copper',0,y,z,rotor); b.rotation.x=a;
  const h=k.box(3.19,0.075,0.08,'glow:#ff6a2a',0,y,z,hotField); h.rotation.x=a;
}
for(const x of [-1.77,1.77]){k.cyl(0.69,0.34,'steel',x,0,0,'x',rotor); k.cyl(0.4,0.3,'darkSteel',x*1.15,0,0,'x',rotor);}
k.cyl(0.27,0.75,'black',-3.45,0,0,'x',rotor);
for(const x of [-3.62,-3.3]) k.cyl(0.33,0.14,'copper',x,0,0,'x',rotor);
k.cyl(0.5,0.16,'darkSteel',3.5,0,0,'x',rotor);
for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.05,0.24,'black',3.5,0.38*Math.cos(a),0.38*Math.sin(a),'x',rotor);}
for(const x of [-3.62,-3.3]){k.box(0.12,0.2,0.14,'black',x,0,-0.42); k.box(0.16,0.14,0.14,'brass',x,0,-0.56);}
k.box(0.6,1.75,0.14,'grey',-3.46,-0.85,-0.7);
for(const x of [-2.8,2.8]){
  k.box(0.4,1.5,0.8,'grey',x,-0.97,0);
  k.pipe(0.44,0.25,0.44,'blue',x,0,0,'x');
  for(const z of [-0.34,0.34]) k.cyl(0.045,0.1,'black',x,-0.18,z,'y');
}
for(const z of [-1,1]){
  k.box(4.2,0.52,0.36,'blue',0,-1.46,z*0.9);
  k.box(4.4,0.1,0.45,'darkSteel',0,-1.67,z*1.3);
  for(let i=0;i<6;i++) k.cyl(0.06,0.12,'black',-1.9+0.76*i,-1.57,z*1.38,'y');
}
k.box(7.6,0.26,3.5,'concrete',-0.1,-1.85,0);
k.box(2.3,0.26,0.6,'blue',-0.6,1.42,-0.55);
for(let i=0;i<3;i++){
  const x=-1.35+0.75*i;
  k.cyl(0.09,0.5,'white',x,1.78,-0.55,'y');
  for(let j=0;j<3;j++) k.cyl(0.15,0.05,'white',x,1.64+0.13*j,-0.55,'y');
  k.cyl(0.055,0.2,'copper',x,2.1,-0.55,'y');
}
const ls=k.label('',-0.3,0.61,0.79);
const lf=k.label('',0.7,0.46,0.47);
k.label('Output terminals',0.15,1.85,-0.45);
k.label('Slip rings',-3.62,0.27,0.19);
k.label('Bearing',2.8,0.33,0.29);
return (t,v,o)=>{
  rotor.rotation.x=t*1.3;
  hotStator.visible=o.stator>100;
  hotField.visible=o.field>100;
  ls.write('Stator winding '+fmt(o.stator,0)+' %');
  lf.write('Field winding '+fmt(o.field,0)+' %');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const ox=250, oy=325, s=225, X=v.Xs;
const xq=q=>ox+q*s, yp=p=>oy-p*s;
const Qr=Math.sqrt(1-v.pf*v.pf), Em=Math.hypot(1+Qr*X,v.pf*X);
const qField=p=>(Math.sqrt(Math.max(0,Em*Em-p*p*X*X))-1)/X;
const tan75=Math.tan(75*Math.PI/180);
for(let i=-5;i<=5;i++) line(xq(i*0.2),yp(1),xq(i*0.2),oy,C.grid,1);
for(let i=1;i<=5;i++) line(xq(-1),yp(i*0.2),xq(1),yp(i*0.2),C.grid,1);
const L=[], R=[];
for(let i=0;i<=100;i++){
  const p=i/100, c=Math.sqrt(1-p*p);
  const lo=Math.max(-c,p/tan75-1/X), hi=Math.min(c,qField(p));
  if(lo<=hi){L.push([xq(lo),yp(p)]); R.push([xq(hi),yp(p)]);}
}
path(L.concat(R.reverse()),'none',1,'rgba(70,160,95,0.20)');
const st=[], fl=[];
for(let i=0;i<=100;i++){
  const a=i/100*Math.PI; st.push([xq(Math.cos(a)),yp(Math.sin(a))]);
  fl.push([xq(qField(i/100)),yp(i/100)]);
}
path(st,C.b,3);
path(fl,C.c,3);
line(xq(-1/X),oy,xq(1/tan75-1/X),yp(1),C.a,3);
line(21,oy,479,oy,C.ink,2);
line(ox,oy,ox,yp(1),C.ink,2);
const px=xq(v.Q/100), py=yp(v.P/100);
const ok=o.hot<=100&&o.delta<=75, pc=ok?C.d:C.c;
ctx.save(); ctx.setLineDash([5,5]);
line(px,py,px,oy,C.dim,1.5); line(px,py,ox,py,C.dim,1.5);
ctx.restore();
circle(px,py,7,C.ink,pc);
circle(30,29,7,C.ink,pc);
text('Working point: '+fmt(v.P/100*v.S,0)+' MW, '+fmt(v.Q/100*v.S,0)+' Mvar',46,35,C.ink,19);
text('Real power P (one square = 20 %)',ox,80,C.dim,16,'center');
text('Q absorbed',25,357,C.dim,17);
text('Q supplied',475,357,C.dim,17,'right');
line(486,105,506,105,C.b,4); text('Stator limit',513,111,C.b,16);
line(486,135,506,135,C.c,4); text('Field limit',513,141,C.c,16);
line(486,165,506,165,C.a,4); text('75° limit',513,171,C.a,16);
box(486,187,20,16,C.d,'rgba(70,160,95,0.20)',2); text('Safe area',513,201,C.d,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const X=v.Xs, P=v.P/100, q=0.15+0.75*Math.sin(t*0.55);
const Qr=Math.sqrt(1-v.pf*v.pf), Em=Math.hypot(1+Qr*X,v.pf*X);
const st=Math.hypot(P,q), fl=Math.hypot(1+q*X,P*X)/Em;
const ang=Math.atan2(P*X,1+q*X)*180/Math.PI, an=ang/75;
const heat=x=>{const m=Math.max(0,Math.min(1,(x-0.5)/0.5)); return 'rgb('+Math.round(185+45*m)+','+Math.round(150-100*m)+','+Math.round(105-75*m)+')';};
const cx=145, cy=205;
circle(cx,cy,110,C.ink,C.steel);
circle(cx,cy,72,C.ink,C.paper);
for(let i=0;i<18;i++){const a=i*Math.PI/9; circle(cx+88*Math.cos(a),cy+88*Math.sin(a),8,C.ink,heat(st));}
circle(cx,cy,63,C.ink,'#7d8791');
const r=t*1.6;
for(let m=0;m<2;m++) for(let i=0;i<5;i++){
  const a=r+Math.PI/2+m*Math.PI+(i-2)*0.3;
  circle(cx+51*Math.cos(a),cy+51*Math.sin(a),6,C.ink,heat(fl));
}
arrow(cx-34*Math.cos(r),cy-34*Math.sin(r),cx+40*Math.cos(r),cy+40*Math.sin(r),'#ffffff',4);
text('End view of the generator',cx,346,C.dim,16,'center');
text('Reactive power now: '+fmt(q*v.S,0)+' Mvar',320,44,C.ink,20,'center');
const bx=310, full=300, lim=bx+full/1.5;
const rows=[['Stator '+fmt(st*100,0)+' %',st,C.b],['Field '+fmt(fl*100,0)+' %',fl,C.d],['Rotor angle '+fmt(ang,0)+'°',an,C.a]];
rows.forEach((w,i)=>{
  const y=118+80*i, over=w[1]>1;
  text(w[0],bx,y-10,over?C.c:C.ink,18);
  box(bx,y,full,22,'none','#dfe3e6',4);
  box(bx,y,Math.max(2,full*Math.min(1.5,Math.max(0,w[1]))/1.5),22,'none',over?C.c:w[2],4);
  line(lim,y-6,lim,y+28,C.ink,2.5);
});
text('Limit',lim,328,C.ink,17,'center');
const sOver=st>1, fOver=fl>1, aOver=an>1;
let msg='Inside all three limits';
if(sOver&&fOver&&aOver) msg='Both windings and the rotor angle are past their limits';
else if(sOver&&fOver) msg='Stator and field windings are past their limits';
else if(sOver&&aOver) msg='Stator winding and rotor angle are past their limits';
else if(fOver&&aOver) msg='Field winding and rotor angle are past their limits';
else if(sOver) msg='Stator winding is past its limit';
else if(fOver) msg='Field winding is past its limit';
else if(aOver) msg='Rotor angle is past its limit';
text(msg,320,392,(sOver||fOver||aOver)?C.c:C.d,20,'center');
};
