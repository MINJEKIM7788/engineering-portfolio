window.PROJECT={
 "title": "Generator short circuit: three stages of current",
 "summary": "When the terminals of a running generator are shorted, the current jumps to several times its rated value and then falls. This page shows how three reactances and two time constants shape that fall.",
 "hero": {
  "title": "The machine",
  "text": "The frame is cut open to show the rotor inside the copper stator winding, which sticks out at both ends. A red bar shorts the three terminals on top. The bars in the rotor surface glow when the chosen time is early enough for strong damper currents."
 },
 "drawing": {
  "title": "One circuit, three reactances",
  "text": "Each row shows the same 1 pu voltage behind a different reactance. A larger reactance lets less current flow. The transient row gives the starting size of the slower stage, without the damper part."
 },
 "motion": {
  "title": "The parts die away",
  "text": "The damper part disappears first, then the field part, and only the steady part stays. The playback runs slowly at the start and faster later. The wave shows the size of the AC current, not its real frequency."
 },
 "graph": {
  "title": "Current after the fault",
  "text": "The curve drops steeply while the damper currents die out, then falls more slowly with the field current towards the steady value. The orange marker shows the current at the chosen time."
 },
 "inputs": [
  {
   "key": "Xd2",
   "label": "Subtransient reactance",
   "unit": "pu",
   "min": 0.12,
   "max": 0.19,
   "step": 0.01,
   "value": 0.16
  },
  {
   "key": "Xd1",
   "label": "Transient reactance",
   "unit": "pu",
   "min": 0.2,
   "max": 0.45,
   "step": 0.01,
   "value": 0.28
  },
  {
   "key": "Xd",
   "label": "Synchronous reactance",
   "unit": "pu",
   "min": 1,
   "max": 2.5,
   "step": 0.05,
   "value": 1.8
  },
  {
   "key": "Td1",
   "label": "Transient time constant",
   "unit": "s",
   "min": 0.5,
   "max": 2,
   "step": 0.1,
   "value": 1.1
  },
  {
   "key": "ts",
   "label": "Time after the fault",
   "unit": "s",
   "min": 0,
   "max": 5,
   "step": 0.01,
   "value": 0.2
  }
 ],
 "outputs": [
  {
   "key": "I0",
   "label": "Current at the first instant",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "It",
   "label": "Fault current",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "Is",
   "label": "Steady fault current",
   "unit": "kA",
   "digits": 1
  },
  {
   "key": "m",
   "label": "Fault current compared with rated",
   "unit": "times",
   "digits": 2
  }
 ],
 "assumptions": "The fault is a three-phase short circuit at the terminals of an unloaded generator at rated voltage (1 pu). The rated current is 24 kA, for 1000 MVA at 24 kV. The subtransient time constant is 0.035 s. Currents are rms values of the AC part only. Usual ranges are 0.12 to 0.25 pu for the subtransient, 0.2 to 0.5 pu for the transient and 1.0 to 2.5 pu for the synchronous reactance.",
 "steps": [
  {
   "title": "First instant",
   "text": "Currents induced in the damper bars and the field winding keep the flux from changing. Only the small subtransient reactance limits the current.",
   "tex": "I_0=\\frac{I_r}{X_d''}",
   "key": "I0"
  },
  {
   "title": "Steady current",
   "text": "When the induced currents are gone, the large synchronous reactance limits the current.",
   "tex": "I_s=\\frac{I_r}{X_d}",
   "key": "Is"
  },
  {
   "title": "Current at the chosen time",
   "text": "Add the fast damper part, the slower field part and the steady part.",
   "tex": "\\begin{aligned}I(t)=I_r\\Big[&\\Big(\\frac{1}{X_d''}-\\frac{1}{X_d'}\\Big)e^{-t/T_d''}\\\\&+\\Big(\\frac{1}{X_d'}-\\frac{1}{X_d}\\Big)e^{-t/T_d'}+\\frac{1}{X_d}\\Big]\\end{aligned}",
   "key": "It"
  },
  {
   "title": "Compare with rated current",
   "text": "Divide by the rated current to see how severe the fault current is.",
   "tex": "m=\\frac{I(t)}{I_r}",
   "key": "m"
  }
 ],
 "plot": {
  "x": "ts",
  "y": "It"
 },
 "cases": [
  {
   "name": "First instant",
   "set": {
    "Xd2": 0.16,
    "Xd1": 0.28,
    "Xd": 1.8,
    "Td1": 1.1,
    "ts": 0
   },
   "text": "The current starts at more than six times the rated current."
  },
  {
   "name": "Dampers have faded",
   "set": {
    "Xd2": 0.16,
    "Xd1": 0.28,
    "Xd": 1.8,
    "Td1": 1.1,
    "ts": 0.2
   },
   "text": "The damper part is almost gone, and the current is about three times rated."
  },
  {
   "name": "Five seconds later",
   "set": {
    "Xd2": 0.16,
    "Xd1": 0.28,
    "Xd": 1.8,
    "Td1": 1.1,
    "ts": 5
   },
   "text": "The current is close to its steady value, which is below the rated current."
  }
 ],
 "verdict": [
  {
   "when": [
    "m",
    ">",
    4
   ],
   "text": "The current is more than four times rated, so forces and heating in the windings are high.",
   "tone": "bad"
  },
  {
   "when": [
    "m",
    "<",
    1
   ],
   "text": "The current is below rated, so a relay that only looks for high current could miss this fault.",
   "tone": "bad"
  },
  {
   "text": "The current has fallen from its starting value, but it is still at or above the rated current.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the synchronous reactance for the first instant. This gives a current that is far too low.",
  "Expecting the steady fault current to be above the rated current. With a synchronous reactance above 1 pu it is lower.",
  "Reading the AC value as the highest peak. The DC part can make the first peak larger."
 ],
 "limits": "The DC part of the fault current is left out, so the real first peak can be higher. Winding resistance is ignored when finding the current size, and speed and field voltage are taken as constant. The result does not cover a loaded generator or a fault far from the terminals."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Ir=24, Td2=0.035;
const a=(1/v.Xd2-1/v.Xd1)*Math.exp(-v.ts/Td2);
const b=(1/v.Xd1-1/v.Xd)*Math.exp(-v.ts/v.Td1);
const m=a+b+1/v.Xd;
return {I0:Ir/v.Xd2, It:Ir*m, Is:Ir/v.Xd, m};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.5,1);
const R=Math.PI/180;
const g=k.group(0,0,0); g.rotation.y=Math.PI/2;
const pt=(r,a)=>[r*Math.cos(a*R),r*Math.sin(a*R)];
const arc=(ro,ri)=>{const p=[]; for(let a=180;a<=450;a+=5)p.push(pt(ro,a)); for(let a=450;a>=180;a-=5)p.push(pt(ri,a)); return p;};
const core=[]; for(let a=180;a<=450;a+=5)core.push(pt(1.2,a));
for(let i=17;i>=0;i--){const c=187.5+15*i; core.push(pt(0.78,c+7.5),pt(0.78,c+3.7),pt(0.98,c+3),pt(0.98,c-3),pt(0.78,c-3.7));}
core.push(pt(0.78,180));
for(let i=0;i<12;i++) k.plate(core,0.17,i%2?'steel':'grey',0,0,-1.1+i*0.2,g);
k.plate(arc(1.35,1.2),2.7,'blue',0,0,0,g);
for(let i=0;i<5;i++) k.plate(arc(1.47,1.34),0.1,'blue',0,0,-1.35+i*0.675,g);
for(const z of [-1.42,1.42]) for(let i=0;i<14;i++){const p=pt(1.41,190+i*19.2); k.cyl(0.035,0.08,'black',p[0],p[1],z,'z',g);}
for(let i=0;i<18;i++){
  const b=k.group(0,0,0,g); b.rotation.z=(187.5+15*i)*R;
  k.box(0.17,0.085,2.9,'copper',0.89,0,0,b);
}
for(const s of [-1,1]) for(let i=0;i<13;i++){
  const q=[]; for(let j=0;j<=4;j++){const f=j/4, h=Math.sin(Math.PI*f), p=pt(0.9+0.12*h,187.5+15*i+75*f); q.push([p[0],p[1],s*(1.42+0.28*h)]);}
  k.tube(q,0.055,'copper',g);
}
const rotor=k.group(0,0,0,g);
k.cyl(0.62,2.6,'darkSteel',0,0,0,'z',rotor);
k.cyl(0.2,5.54,'steel',0,0,-0.27,'z',rotor);
for(const z of [-1.45,1.45]) k.cyl(0.66,0.36,'steel',0,0,z,'z',rotor);
for(const z of [-1.7,1.7]) k.cyl(0.32,0.14,'steel',0,0,z,'z',rotor);
const hot=k.group(0,0,0,rotor);
for(let i=0;i<36;i++){
  const a=i*10*R; if(Math.abs(Math.sin(a))>0.8) continue;
  const b=k.group(0,0,0,rotor); b.rotation.z=a; k.box(0.05,0.065,2.5,'brass',0.615,0,0,b);
  const c=k.group(0,0,0,hot); c.rotation.z=a; k.box(0.06,0.07,2.5,'glow:#ff8a1f',0.625,0,0,c);
}
k.cyl(0.42,0.14,'darkSteel',0,0,2.38,'z',rotor);
for(let i=0;i<8;i++){const p=pt(0.32,i*45); k.cyl(0.04,0.2,'black',p[0],p[1],2.4,'z',rotor);}
for(const z of [-2.35,-2.48]) k.cyl(0.27,0.09,'brass',0,0,z,'z',rotor);
for(const x of [-2.35,-2.48]) k.box(0.07,0.26,0.1,'black',x,0.38,0);
const px=-2.78;
k.box(0.3,1.32,0.8,'grey',px,-0.86,0);
k.cyl(0.34,0.34,'blue',px,0,0,'x');
k.pipe(0.28,0.21,0.4,'brass',px,0,0,'x');
k.box(0.5,0.08,1.15,'darkSteel',px,-1.47,0);
for(const x of [-0.13,0.13]) for(const z of [-0.49,0.49]) k.cyl(0.045,0.12,'black',px+x,-1.39,z,'y');
k.box(0.16,0.3,0.2,'darkSteel',px,0.42,0);
k.box(0.62,0.08,0.2,'darkSteel',-2.55,0.53,0);
for(const x of [-2.02,2.02]){
  k.box(0.36,1.32,0.9,'grey',x,-0.86,0);
  k.cyl(0.36,0.4,'blue',x,0,0,'x');
  k.pipe(0.3,0.21,0.46,'brass',x,0,0,'x');
  for(const z of [-0.4,0.4]) k.cyl(0.04,0.1,'black',x,-0.17,z,'y');
}
for(const z of [-0.95,0.95]){
  k.box(2.7,0.55,0.3,'blue',0,-1.22,z);
  for(let i=0;i<6;i++) k.cyl(0.045,0.1,'black',-1.2+i*0.48,-1.42,z+(z>0?0.22:-0.22),'y');
  k.box(2.8,0.06,0.62,'darkSteel',0,-1.48,z);
}
k.box(5.61,0.14,2.6,'concrete',-0.345,-1.58,0);
const tz=-0.45;
k.box(2.1,0.2,0.5,'blue',0,1.45,tz);
for(let i=-1;i<=1;i++){
  const x=i*0.7;
  k.cyl(0.1,0.42,'white',x,1.75,tz,'y');
  for(let j=0;j<4;j++) k.cyl(0.16,0.035,'white',x,1.6+j*0.1,tz,'y');
  k.cyl(0.13,0.05,'darkSteel',x,1.57,tz,'y');
  k.cyl(0.05,0.46,'copper',x,2.13,tz,'y');
  k.cyl(0.06,0.08,'black',x,2.42,tz,'y');
}
k.box(1.75,0.16,0.26,'red',0,2.3,tz);
const dots=k.dots(12,0.035,'glow:#ffe070');
k.label('Stator winding',1.72,0.53,-0.85);
k.label('Damper bars in rotor',-1.0,0.47,0.43);
k.label('Bearing',2.02,0.2,0.3);
const cur=k.label('',-0.8,2.31,-0.32);
return (t,v,o)=>{
  rotor.rotation.z=t*2;
  hot.visible=Math.exp(-v.ts/0.035)>0.05;
  const sc=0.5+0.9*Math.min(1,o.m/8.4);
  dots.forEach((d,i)=>{
    const p=i%3-1, n=Math.floor(i/3);
    const s=Math.max(0,Math.min(1,(n+0.5)/4+0.12*Math.sin(t*5+p*2.094)));
    d.position.set(p*0.7,2.0+0.16*s,tz+0.05);
    d.scale.set(sc,sc,sc);
  });
  cur.write('Short circuit: '+fmt(o.It,0)+' kA');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const rows=[
  ['Subtransient stage, X = '+fmt(v.Xd2,2)+' pu',24/v.Xd2,2,C.c],
  ['Transient stage, X = '+fmt(v.Xd1,2)+' pu',24/v.Xd1,3,C.a],
  ['Steady state, X = '+fmt(v.Xd,2)+' pu',24/v.Xd,7,C.b]
];
rows.forEach((r,i)=>{
  const y=36+i*125, top=y+42, bot=y+94, sx=80, ex=400, cr=9;
  const half=r[2]*cr, c1=220-half, c2=220+half, col=r[3];
  text(r[0],56,y+12,C.ink,18);
  line(sx,top,c1,top,C.ink,2); line(c2,top,ex,top,C.ink,2);
  line(sx,bot,ex,bot,C.ink,2);
  line(sx,top,sx,y+50,C.ink,2); line(sx,y+86,sx,bot,C.ink,2);
  circle(sx,y+68,18,C.ink,'none');
  const s=[]; for(let j=0;j<=20;j++) s.push([sx-10+j,y+68-6*Math.sin(j/20*2*Math.PI)]);
  path(s,C.ink,2);
  ctx.save(); ctx.strokeStyle=C.ink; ctx.lineWidth=2.5; ctx.beginPath();
  for(let j=0;j<r[2];j++){const x=c1+cr+j*2*cr; ctx.moveTo(x-cr,top); ctx.arc(x,top,cr,Math.PI,2*Math.PI);}
  ctx.stroke(); ctx.restore();
  line(ex,top,ex,bot,C.c,5);
  arrow(315,top,365,top,col,3);
  text(fmt(r[1],0)+' kA',440,y+52,col,20);
  box(440,y+64,160,18,'none',C.grid,4);
  box(440,y+64,Math.max(3,160*Math.min(1,r[1]/o.I0)),18,'none',col,4);
});
text('1 pu',108,36+74,C.dim,17);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const p=Math.min(1,(t%10)/8.5), tau=5*p*p*p;
const a=24*(1/v.Xd2-1/v.Xd1)*Math.exp(-tau/0.035);
const b=24*(1/v.Xd1-1/v.Xd)*Math.exp(-tau/v.Td1);
const s=24/v.Xd, sum=a+b+s;
const x0=60, L=520, sc=L/o.I0;
text('Time after the fault: '+fmt(tau,2)+' s',x0,44,C.ink,20);
const rows=[['Damper part',a,C.c],['Field part',b,C.a],['Steady part',s,C.b]];
rows.forEach((r,i)=>{
  const y=88+i*70;
  text(r[0]+': '+fmt(r[1],0)+' kA',x0,y,r[2],17);
  box(x0,y+10,L,22,'none',C.grid,4);
  if(r[1]*sc>0.5) box(x0,y+10,r[1]*sc,22,'none',r[2],Math.min(4,r[1]*sc/2));
});
const y=298;
text('Total current: '+fmt(sum,0)+' kA',x0,y,C.ink,17);
box(x0,y+10,L,22,'none',C.grid,0);
box(x0,y+10,s*sc,22,'none',C.b,0);
box(x0+s*sc,y+10,b*sc,22,'none',C.a,0);
box(x0+(s+b)*sc,y+10,a*sc,22,'none',C.c,0);
const xr=x0+24*sc;
line(xr,y+10,xr,y+44,C.ink,2.5);
text('Rated 24 kA',xr,y+64,C.ink,16,'center');
wave(250,372,330,20*Math.min(1,sum/o.I0),t*6,8,C.ink);
};
