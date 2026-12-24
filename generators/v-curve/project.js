window.PROJECT={
 "title": "Synchronous generator: field current and reactive power",
 "summary": "A generator on a strong grid gets its real power from the turbine. This page shows how the field current sets the reactive power, the rotor angle and the stator current.",
 "hero": {
  "title": "The machine",
  "text": "The generator is cut open to show the rotor, whose copper field coils lie in slots and loop around at both ends. Direct current from the slip rings makes it a magnet that turns inside the stator, and the stator copper carries the power to the grid. The rings that cover the rotor coil ends are left out."
 },
 "drawing": {
  "title": "Voltages and current as arrows",
  "text": "The arrow E grows with the field current. At fixed real power its tip slides along the grey line, so a stronger field gives a smaller rotor angle. The current I has its own scale."
 },
 "motion": {
  "title": "Current behind or ahead of voltage",
  "text": "With a strong field the current wave comes after the voltage wave. With a weak field it comes before it. The red bar on the axis shows the shift, and both waves use the same per unit scale."
 },
 "graph": {
  "title": "The V-curve",
  "text": "The stator current is lowest where the power factor is 1. It rises on both sides because reactive power adds current. The curve stops on the left where the field is too weak to hold the rotor in step."
 },
 "inputs": [
  {
   "key": "P",
   "label": "Real power",
   "unit": "pu",
   "min": 0,
   "max": 1,
   "step": 0.05,
   "value": 0.7
  },
  {
   "key": "If",
   "label": "Field current",
   "unit": "pu",
   "min": 0.6,
   "max": 3,
   "step": 0.05,
   "value": 2.2
  },
  {
   "key": "Xs",
   "label": "Synchronous reactance",
   "unit": "pu",
   "min": 1,
   "max": 2.2,
   "step": 0.05,
   "value": 1.6
  },
  {
   "key": "V",
   "label": "Grid voltage",
   "unit": "pu",
   "min": 0.95,
   "max": 1.05,
   "step": 0.01,
   "value": 1
  }
 ],
 "outputs": [
  {
   "key": "delta",
   "label": "Rotor angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "Q",
   "label": "Reactive power to the grid",
   "unit": "pu",
   "digits": 2
  },
  {
   "key": "I",
   "label": "Stator current",
   "unit": "pu",
   "digits": 2
  },
  {
   "key": "pf",
   "label": "Power factor",
   "unit": "",
   "digits": 3
  }
 ],
 "assumptions": "All values are per unit on the generator rating. The rotor is round, the stator resistance is ignored, there is no saturation and the grid voltage is fixed. The internal voltage E is proportional to the field current, and 1 pu field current gives rated voltage with no load. Positive Q means the generator sends reactive power to the grid (lagging), and negative Q means it takes reactive power from the grid (leading). When P Xs / (E V) is above 1 there is no steady solution and the machine falls out of step. If there is no stator current at all, the power factor is shown as 1.",
 "steps": [
  {
   "title": "Rotor angle",
   "text": "The field current gives E. The angle then follows from the real power.",
   "tex": "E=I_f,\\quad \\delta=\\arcsin\\left(\\frac{P X_s}{E V}\\right)",
   "key": "delta"
  },
  {
   "title": "Reactive power",
   "text": "Q is positive when E cos δ is larger than the grid voltage.",
   "tex": "Q=\\frac{E V\\cos\\delta-V^2}{X_s}",
   "key": "Q"
  },
  {
   "title": "Stator current",
   "text": "Real and reactive power both need current.",
   "tex": "I=\\frac{\\sqrt{P^2+Q^2}}{V}",
   "key": "I"
  },
  {
   "title": "Power factor",
   "text": "This is the real power divided by the total apparent power.",
   "tex": "\\cos\\varphi=\\frac{P}{\\sqrt{P^2+Q^2}}",
   "key": "pf"
  }
 ],
 "plot": {
  "x": "If",
  "y": "I"
 },
 "cases": [
  {
   "name": "Weak field",
   "set": {
    "P": 0.7,
    "If": 1.2,
    "Xs": 1.6,
    "V": 1
   },
   "text": "The generator takes reactive power from the grid and the rotor angle is large."
  },
  {
   "name": "Power factor 1",
   "set": {
    "P": 0.7,
    "If": 1.5,
    "Xs": 1.6,
    "V": 1
   },
   "text": "Reactive power is almost zero and the stator current is at its lowest."
  },
  {
   "name": "Strong field",
   "set": {
    "P": 0.7,
    "If": 2.5,
    "Xs": 1.6,
    "V": 1
   },
   "text": "The generator sends reactive power to the grid and the stator current goes above 1 pu."
  }
 ],
 "verdict": [
  {
   "when": [
    "I",
    ">",
    1
   ],
   "text": "The generator stays in step, but the stator current is above its rated value of 1 pu.",
   "tone": "bad"
  },
  {
   "when": [
    "I",
    "<=",
    1
   ],
   "text": "The generator stays in step and the stator current is within its rated value.",
   "tone": "ok"
  },
  {
   "text": "The field is too weak for this real power, so the machine falls out of step.",
   "tone": "bad"
  }
 ],
 "mistakes": [
  "Expecting more field current to raise the real power. Only the turbine can do that.",
  "Judging the field from the stator current alone. The same current can occur on both sides of the V-curve, so check the sign of Q.",
  "Leaving out the cosine of the rotor angle in the formula for Q. This makes the reactive power too high."
 ],
 "limits": "Saturation, stator resistance and heating of the windings are left out. The results describe steady running only, not the swings after a sudden change. A real machine needs a margin before the point where it falls out of step."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const E=v.If;
const s=v.P*v.Xs/(E*v.V);
if(s>1) return {delta:NaN,Q:NaN,I:NaN,pf:NaN};
const d=Math.asin(s);
const Q=(E*v.V*Math.cos(d)-v.V*v.V)/v.Xs;
const S=Math.sqrt(v.P*v.P+Q*Q);
return {delta:d*180/Math.PI,Q:Q,I:S/v.V,pf:S>1e-9?v.P/S:1};
};

window.PROJECT.model=function(k,v,o){
k.view(0.45,0.5,1);
const R=Math.PI/180;
const sector=(ro,ri)=>{
  const pts=[];
  for(let a=180;a<=450;a+=5) pts.push([ro*Math.cos(a*R),ro*Math.sin(a*R)]);
  for(let a=450;a>=180;a-=5) pts.push([ri*Math.cos(a*R),ri*Math.sin(a*R)]);
  return pts;
};
const g=k.group(0,0,0); g.rotation.y=Math.PI/2;
k.plate(sector(1.46,1.34),4.3,'blue',0,0,0,g);
for(const z of [-1.4,-0.7,0,0.7,1.4]) k.plate(sector(1.56,1.44),0.08,'blue',0,0,z,g);
for(const s of [-1,1]){
  k.plate(sector(1.52,0.3),0.12,'blue',0,0,s*2.15,g);
  for(let i=0;i<13;i++){const a=(190+i*20)*R; k.cyl(0.045,0.08,'black',1.4*Math.cos(a),1.4*Math.sin(a),s*2.24,'z',g);}
}
const core=[];
for(let a=180;a<=450;a+=5) core.push([1.32*Math.cos(a*R),1.32*Math.sin(a*R)]);
const put=(r,a)=>core.push([r*Math.cos(a*R),r*Math.sin(a*R)]);
for(let j=17;j>=0;j--){const c=187.5+15*j; put(0.76,c+7.5); put(0.76,c+3.5); put(1.0,c+3.5); put(1.0,c-3.5); put(0.76,c-3.5);}
put(0.76,180);
for(let i=0;i<9;i++) k.plate(core,0.34,'steel',0,0,(i-4)*0.385,g);
for(let j=0;j<18;j++){
  const a=(187.5+15*j)*R;
  const b=k.box(0.18,0.09,3.7,'copper',0.89*Math.cos(a),0.89*Math.sin(a),0,g); b.rotation.z=a;
  if(j<17) for(const s of [-1,1]){const e=a+15*R; k.tube([[0.89*Math.cos(a),0.89*Math.sin(a),s*1.83],[1.02*Math.cos(e),1.02*Math.sin(e),s*2.0]],0.045,'copper',g);}
}
for(const s of [-1,1]){
  const arc=[]; for(let a=187;a<=443;a+=8) arc.push([1.04*Math.cos(a*R),1.04*Math.sin(a*R),s*2.0]);
  k.tube(arc,0.06,'copper',g);
}
const rotor=k.group(0,0,0);
const rg=k.group(0,0,0,rotor); rg.rotation.y=Math.PI/2;
const slots=[];
for(const c of [0,180]) for(let i=0;i<8;i++) slots.push(c-63+18*i);
const body=[];
const add=(r,a)=>body.push([r*Math.cos(a*R),r*Math.sin(a*R)]);
slots.forEach((c,n)=>{
  const next=n<slots.length-1?slots[n+1]:slots[0]+360;
  add(0.7,c-5); add(0.5,c-5); add(0.5,c+5); add(0.7,c+5);
  for(let a=c+9;a<next-6;a+=4) add(0.7,a);
});
k.plate(body,3.4,'darkSteel',0,0,0,rg);
k.cyl(0.45,4.1,'darkSteel',0,0,0,'z',rg);
const span=[27,45,63,81], endZ=[1.77,1.86,1.95,2.04];
for(const pole of [90,270]) for(let n=0;n<4;n++){
  for(const s of [-1,1]){
    const a=(pole+s*span[n])*R;
    const b=k.box(0.17,0.085,2*endZ[n],'copper',0.6*Math.cos(a),0.6*Math.sin(a),0,rg); b.rotation.z=a;
    const arc=[];
    for(let i=0;i<=16;i++){const q=(pole-span[n]+2*span[n]*i/16)*R; arc.push([0.62*Math.cos(q),0.62*Math.sin(q),s*endZ[n]]);}
    k.tube(arc,0.035,'copper',rg);
  }
}
k.cyl(0.2,7.45,'steel',-0.175,0,0,'x',rotor);
for(const x of [-3.28,-3.15]) k.cyl(0.46,0.11,'darkSteel',x,0,0,'x',rotor);
for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.04,0.36,'black',-3.215,0.35*Math.cos(a),0.35*Math.sin(a),'x',rotor);}
for(const x of [3.08,3.34]) k.cyl(0.3,0.13,'brass',x,0,0,'x',rotor);
for(const x of [-2.65,2.65]){
  k.box(0.42,1.6,0.85,'grey',x,-0.9,0);
  k.cyl(0.43,0.42,'grey',x,0,0,'x');
  k.pipe(0.3,0.21,0.5,'brass',x,0,0,'x');
  k.box(0.6,0.12,1.1,'grey',x,-1.64,0);
  for(const z of [-0.46,0.46]) k.cyl(0.05,0.12,'black',x,-1.54,z,'y');
}
for(const x of [3.08,3.34]) k.box(0.1,0.2,0.16,'black',x,0.39,0);
k.box(0.9,2.2,0.7,'grey',3.21,-0.6,-1.15);
k.box(0.7,0.7,0.03,'white',3.21,-0.2,-0.79);
k.tube([[3.08,0.44,0],[3.08,0.44,-0.85]],0.035,'red');
k.tube([[3.34,0.44,0],[3.34,0.44,-0.85]],0.035,'black');
for(const z of [-0.95,0.95]){
  k.box(4.2,0.36,0.5,'blue',0,-1.52,z);
  for(const x of [-1.8,-0.6,0.6,1.8]) k.cyl(0.06,0.1,'black',x,-1.3,z+Math.sign(z)*0.16,'y');
}
k.box(1.9,0.4,0.6,'blue',0,1.4,-0.6);
const phases=['red','yellow','blue'], px=[-0.62,0,0.62];
px.forEach((x,i)=>{
  k.cyl(0.08,0.55,'white',x,1.86,-0.6,'y');
  for(let j=0;j<4;j++) k.cyl(0.15,0.04,'white',x,1.68+j*0.11,-0.6,'y');
  k.cyl(0.04,0.2,'copper',x,2.16,-0.6,'y');
  k.tube([[x,2.22,-0.6],[x,2.22,-1.95]],0.04,phases[i]);
  k.cyl(0.08,0.2,'white',x,2.08,-1.95,'y');
});
k.box(2.1,0.12,0.14,'grey',0,1.93,-1.95);
for(const x of [-0.98,0.98]) k.box(0.12,3.6,0.12,'grey',x,0.1,-1.95);
k.box(7.8,0.28,3.8,'concrete',-0.1,-1.84,-0.5);
const field=k.dots(10,0.055,'glow:#ffd23f');
const ac=k.dots(15,0.06,'glow:#ffd23f');
k.label('Rotor with field winding',0.3,0.49,0.49);
k.label('Stator core',-1.16,1.15,0.02);
k.label('Slip rings',3.21,0.22,0.22);
k.label('Shaft from turbine',-3.7,0.1,0.17);
const out=k.label('',0.62,2.15,-0.6);
return (t,v,o)=>{
  const ok=Number.isFinite(o.I);
  rotor.rotation.x=-0.7+t*(ok?0.8:2.4);
  field.forEach((d,i)=>{
    const forward=i%2===0, s=(t*0.25*v.If+Math.floor(i/2)/5)%1;
    d.position.set(forward?3.08:3.34,0.44,forward?-0.8+0.8*s:-0.8*s);
  });
  const amp=ok?0.05+0.045*Math.min(2.3,o.I):0;
  ac.forEach((d,i)=>{
    const ph=i%3, n=Math.floor(i/3);
    d.visible=ok&&o.I>0.005;
    d.position.set(px[ph],2.22,-0.8-n*0.24+amp*Math.sin(t*3-ph*2*Math.PI/3));
  });
  out.write(ok?'Q to grid '+fmt(o.Q,2)+' pu':'Out of step');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=60, y0=275, s=92, si=50;
const ok=Number.isFinite(o.delta), E=v.If;
const yp=y0-v.P*v.Xs/v.V*s;
text('Phasor diagram, per unit',30,40,C.ink,20);
line(x0,y0,350,y0,C.grid,1.5);
line(x0,yp,350,yp,ok?C.dim:C.c,2);
const row=(i,col,str)=>{const y=92+i*38; line(400,y-6,430,y-6,col,5); text(str,442,y,C.ink,17);};
row(0,C.a,'E = '+fmt(E,2)+' pu');
row(1,C.b,'V = '+fmt(v.V,2)+' pu');
if(ok){
  const d=o.delta*Math.PI/180, ex=x0+E*Math.cos(d)*s, ey=y0-E*Math.sin(d)*s, vx=x0+v.V*s;
  if(d>0.03){ctx.beginPath(); ctx.arc(x0,y0,42,-d,0); ctx.strokeStyle=C.ink; ctx.lineWidth=2; ctx.stroke();}
  arrow(x0,y0,ex,ey,C.a,6);
  arrow(x0,y0,vx,y0,C.b,4);
  if(Math.hypot(ex-vx,ey-y0)>4) arrow(vx,y0,ex,ey,C.d,4);
  const ix=v.P/v.V*si, iy=o.Q/v.V*si;
  if(Math.hypot(ix,iy)>4) arrow(x0,y0,x0+ix,y0+iy,C.c,4);
  row(2,C.d,'Xs × I = '+fmt(v.Xs*o.I,2)+' pu');
  row(3,C.c,'I = '+fmt(o.I,2)+' pu');
  row(4,C.ink,'Angle δ = '+fmt(o.delta,1)+'°');
  row(5,C.dim,'Constant power line');
  text(Math.abs(o.Q)<0.01?'Almost no Q':(o.Q>0?'Sends Q to the grid':'Takes Q from the grid'),400,345,C.ink,18);
}else{
  arrow(x0,y0,x0+v.V*s,y0,C.b,4);
  arrow(x0,y0,x0,y0-E*s,C.a,6);
  row(2,C.c,'Constant power line');
  text('E is too short to',400,230,C.c,18);
  text('reach the line',400,256,C.c,18);
}
circle(x0,y0,4,C.ink,C.ink);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const ok=Number.isFinite(o.I), x0=40, w=560, y0=190, turns=2, sp=1.5;
const phi=ok&&o.I>0.005?Math.atan2(o.Q,v.P):0;
const pu=50, av=pu*v.V, ai=ok?pu*o.I:0;
const th=x=>2*Math.PI*turns*(x-x0)/w+t*sp;
line(x0,y0,x0+w,y0,C.dim,1.5);
const pv=[], pi=[];
for(let x=x0;x<=x0+w;x+=4){pv.push([x,y0-av*Math.sin(th(x))]); pi.push([x,y0-ai*Math.sin(th(x)-phi)]);}
path(pv,C.b,4);
if(ok&&o.I>0.005){
  path(pi,C.a,4);
  const per=w/turns, shift=phi/(2*Math.PI)*per;
  const first=x0-((t*sp/(2*Math.PI))%1)*per;
  for(let n=0;n<=turns+1;n++){
    const a=first+n*per, b=a+shift;
    if(a>=x0&&a<=x0+w&&b>=x0&&b<=x0+w){
      line(a,y0,b,y0,C.c,6);
      circle(a,y0,6,C.ink,C.b); circle(b,y0,6,C.ink,C.a);
    }
  }
}
const deg=Math.abs(phi)*180/Math.PI;
let msg;
if(!ok) msg='Out of step: there is no steady current';
else if(o.I<=0.005) msg='Almost no current flows';
else if(deg<1) msg='Current and voltage move together';
else msg='Current '+(phi>0?'lags':'leads')+' the voltage by '+fmt(deg,0)+'°';
text(msg,320,48,ok?C.ink:C.c,20,'center');
const track='#e4e4e0', bw=330, full=2.4;
text('Voltage',40,342,C.b,17); box(130,327,bw,20,'none',track,4);
box(130,327,bw*Math.min(1,v.V/full),20,'none',C.b,4); text(fmt(v.V,2)+' pu',475,343,C.b,17);
text('Current',40,382,C.a,17); box(130,367,bw,20,'none',track,4);
if(ok&&o.I>0.005) box(130,367,bw*Math.min(1,o.I/full),20,'none',C.a,4);
text(ok?fmt(o.I,2)+' pu':'not steady',475,383,C.a,17);
};
