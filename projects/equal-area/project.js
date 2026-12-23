window.PROJECT={
 "title": "Equal area criterion: how fast must a fault be cleared?",
 "summary": "A short circuit near a generator stops it from sending power, so its rotor speeds up. This page finds the longest time the fault can last before the generator falls out of step with the grid.",
 "hero": {
  "title": "The machine",
  "text": "A steam turbine drives a generator. Part of the stator is cut away to show the rotor with its copper bars. Each phase leaves the generator, passes through its own breaker pole from one end to the other, and continues over the gantry to the grid. The moving dots show the direction of power."
 },
 "drawing": {
  "title": "Two equal areas",
  "text": "Area A1 is the energy the rotor gains during the fault, and A2 is the most it can give back afterwards. At the critical angle the two areas are equal."
 },
 "motion": {
  "title": "The rotor after a fault",
  "text": "The rotor angle grows during the fault. If the breaker opens in time, the angle swings back. If it opens too late, the angle passes the limit and keeps growing. The motion is shown three times slower than real time."
 },
 "graph": {
  "title": "More load leaves less time",
  "text": "A heavily loaded generator starts at a larger angle and speeds up faster during the fault. The breaker then has less time to act."
 },
 "inputs": [
  {
   "key": "Pm",
   "label": "Turbine power",
   "unit": "pu",
   "min": 0.4,
   "max": 0.9,
   "step": 0.01,
   "value": 0.8
  },
  {
   "key": "P1",
   "label": "Peak power before the fault",
   "unit": "pu",
   "min": 1.8,
   "max": 2.6,
   "step": 0.05,
   "value": 2.2
  },
  {
   "key": "P3",
   "label": "Peak power after clearing",
   "unit": "pu",
   "min": 1.3,
   "max": 1.8,
   "step": 0.05,
   "value": 1.6
  },
  {
   "key": "H",
   "label": "Inertia constant",
   "unit": "s",
   "min": 2,
   "max": 8,
   "step": 0.1,
   "value": 4
  },
  {
   "key": "tc",
   "label": "Actual clearing time",
   "unit": "s",
   "min": 0.05,
   "max": 0.7,
   "step": 0.01,
   "value": 0.18
  }
 ],
 "outputs": [
  {
   "key": "d0",
   "label": "Starting rotor angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "dm",
   "label": "Largest allowed angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "dcr",
   "label": "Critical clearing angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "tcr",
   "label": "Critical clearing time",
   "unit": "s",
   "digits": 3
  },
  {
   "key": "margin",
   "label": "Time to spare",
   "unit": "ms",
   "digits": 0
  }
 ],
 "assumptions": "The grid frequency is 60 Hz. The generator sends no electrical power during the fault. Turbine power stays constant, damping is zero, and the grid is an infinite bus with fixed voltage and frequency.",
 "steps": [
  {
   "title": "Starting angle",
   "text": "Before the fault, the electrical power equals the turbine power.",
   "tex": "\\delta_0=\\sin^{-1}\\left(\\frac{P_m}{P_1}\\right)",
   "key": "d0"
  },
  {
   "title": "Largest allowed angle",
   "text": "This is where the curve after clearing falls back to the turbine power. Past this point the rotor speeds up again.",
   "tex": "\\delta_{max}=180^\\circ-\\sin^{-1}\\left(\\frac{P_m}{P_3}\\right)",
   "key": "dm"
  },
  {
   "title": "Critical clearing angle",
   "text": "Setting the two areas equal gives this angle. The angle difference must be in radians.",
   "tex": "\\cos\\delta_{cr}=\\frac{P_m(\\delta_{max}-\\delta_0)+P_3\\cos\\delta_{max}}{P_3}",
   "key": "dcr"
  },
  {
   "title": "Critical clearing time",
   "text": "With no electrical power, the rotor accelerates at a constant rate. The angles are in radians.",
   "tex": "t_{cr}=\\sqrt{\\frac{4H(\\delta_{cr}-\\delta_0)}{2\\pi f P_m}}",
   "key": "tcr"
  },
  {
   "title": "Time to spare",
   "text": "Subtract the actual clearing time. A negative result means the breaker opens too late.",
   "tex": "t_{spare}=1000\\,(t_{cr}-t_c)",
   "key": "margin"
  }
 ],
 "plot": {
  "x": "Pm",
  "y": "tcr"
 },
 "limits": "This model covers one generator and one grid connection. It leaves out damping, voltage control and turbine governor action. The time formula only works when the power during the fault is zero.",
 "cases": [
  {
   "name": "Slow breaker",
   "set": {
    "tc": 0.7
   },
   "text": "The fault lasts much longer."
  },
  {
   "name": "Heavy rotor",
   "set": {
    "H": 8
   },
   "text": "A heavy rotor speeds up slowly."
  },
  {
   "name": "Light load",
   "set": {
    "Pm": 0.4
   },
   "text": "Less turbine power means less push."
  }
 ],
 "verdict": [
  {
   "when": [
    "margin",
    "<",
    0
   ],
   "text": "The breaker opens too late, and the generator falls out of step with the grid.",
   "tone": "bad"
  },
  {
   "text": "The breaker opens in time, and the generator stays in step.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Mixing degrees and radians. The area formula needs radians.",
  "Using the curve from before the fault to find the largest angle. Use the curve after clearing."
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const f=60, R=Math.PI/180;
const a0=Math.asin(v.Pm/v.P1);
const am=Math.PI-Math.asin(v.Pm/v.P3);
const c=(v.Pm*(am-a0)+v.P3*Math.cos(am))/v.P3;
const ac=Math.acos(Math.max(-1,Math.min(1,c)));
const tcr=Math.sqrt(Math.max(0,4*v.H*(ac-a0)/(2*Math.PI*f*v.Pm)));
return {d0:a0/R,dm:am/R,dcr:ac/R,tcr,margin:(tcr-v.tc)*1000};
};

window.PROJECT.model=function(k,v,o){
k.view(0.5,0.75,1.1);
k.box(7.65,0.25,3.2,'concrete',0.275,-1.45,-0.25);
// steam turbine: stepped casing, split at shaft height, with a bolted flange
const stages=[[-3.1,0.36,0.36],[-2.76,0.32,0.5],[-2.44,0.32,0.64],[-2.05,0.46,0.8]];
for(const [x,w,r] of stages){
  k.cyl(r,w,'steel',x,0,0,'x');
  k.box(w,0.13,2*r+0.26,'darkSteel',x+0.02,0,0);
  for(const s of [-1,1]) for(let i=-1;i<=1;i++) k.cyl(0.028,0.22,'steel',x+0.02+i*w*0.32,0,s*(r+0.075),'y');
}
k.cyl(0.22,0.08,'darkSteel',-3.3,0,0,'x');
k.box(0.26,1.0,0.5,'grey',-3.1,-0.825,0);
// exhaust duct from the wide end down through the base
k.box(0.4,1.2,1.3,'grey',-2.05,-0.7,0);
for(const y of [-0.72,-0.98]) k.box(0.44,0.04,1.34,'darkSteel',-2.05,y,0);
k.box(0.52,0.08,1.46,'darkSteel',-2.05,-1.285,0);
for(let i=0;i<4;i++) k.cyl(0.022,0.08,'black',-2.23+i*0.12,-1.23,0.69,'y');
// steam supply pipe from the base, through a valve, into the narrow end
k.tube([[-3.1,-0.2,0.25],[-3.1,-0.2,0.6],[-3.1,-0.25,0.76],[-3.1,-0.4,0.85],[-3.1,-0.7,0.85],[-3.1,-1.32,0.85]],0.09,'steel');
k.cyl(0.15,0.07,'darkSteel',-3.1,-0.2,0.6,'z');
k.sphere(0.17,'blue',-3.1,-0.75,0.85);
for(const y of [-0.55,-0.95]) k.cyl(0.15,0.06,'darkSteel',-3.1,y,0.85,'y');
k.cyl(0.03,0.2,'steel',-3.1,-0.75,1.05,'z');
k.ring(0.13,0.022,'red',-3.1,-0.75,1.13,'z');
k.box(0.26,0.025,0.025,'red',-3.1,-0.75,1.13);
k.cyl(0.18,0.07,'darkSteel',-3.1,-1.29,0.85,'y');
// rotating parts
const spin=k.group(0,0,0);
k.cyl(0.13,5.2,'steel',-0.72,0,0,'x',spin);
for(const x of [-1.46,-1.34]) k.cyl(0.32,0.09,'steel',x,0,0,'x',spin);
for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.035,0.3,'black',-1.4,0.24*Math.cos(a),0.24*Math.sin(a),'x',spin);}
k.cyl(0.6,1.8,'darkSteel',0.35,0,0,'x',spin);
for(let i=0;i<20;i++){
  if(i%10===0) continue;
  const a=i*Math.PI/10;
  const b=k.box(1.74,0.05,0.07,'copper',0.35,0.6*Math.cos(a),0.6*Math.sin(a),spin); b.rotation.x=a;
}
k.box(1.74,0.05,0.12,'red',0.35,0.6,0,spin);
k.box(1.74,0.05,0.12,'white',0.35,-0.6,0,spin);
// bearing pedestals: turbine side of the coupling, then both generator ends
for(const [x,w] of [[-1.68,0.2],[-0.98,0.3],[1.68,0.3]]){
  k.box(w,1.1,0.7,'blue',x,-0.78,0);
  k.cyl(0.28,w,'blue',x,0,0,'x');
  for(const z of [-0.31,0.31]) k.cyl(0.04,0.12,'black',x,-0.19,z,'y');
}
// stator with a cut-away window at the upper front
const n=28;
for(let i=0;i<n;i++){
  const a=i*2*Math.PI/n;
  if(a>0.25&&a<1.75) continue;
  const s=k.box(1.9,0.2,0.215,'steel',0.35,0.98*Math.cos(a),0.98*Math.sin(a)); s.rotation.x=a;
  const c=k.box(2.0,0.1,0.09,'copper',0.35,0.83*Math.cos(a),0.83*Math.sin(a)); c.rotation.x=a;
}
for(const x of [-0.6,1.3]) k.pipe(1.14,0.88,0.1,'blue',x,0,0,'x');
for(const x of [-0.69,1.39]) k.ring(0.8,0.06,'copper',x,0,0,'x');
k.box(1.8,0.26,1.4,'grey',0.35,-1.2,0);
// generator terminal box with rear posts
k.box(0.7,0.36,1.5,'blue',0.75,1.22,-0.45);
for(const x of [0.5,1.0]) k.box(0.1,2.38,0.1,'grey',x,-0.14,-1.16);
// three parallel phases: bushing, breaker pole, gantry, line
const pz=[0.15,-0.45,-1.05], xb=0.75, X=2.45, yb=1.3, G=3.8, yg=2.0, paths=[];
for(const z of pz){
  // generator bushing
  k.cyl(0.06,0.42,'white',xb,1.61,z,'y');
  for(let i=0;i<3;i++) k.cyl(0.11,0.035,'white',xb,1.49+i*0.11,z,'y');
  k.sphere(0.06,'copper',xb,1.86,z);
  // breaker pedestal bolted to the base
  k.box(0.34,0.06,0.34,'darkSteel',X,-1.295,z);
  for(const sx of [-1,1]) for(const sz of [-1,1]) k.cyl(0.025,0.08,'black',X+sx*0.13,-1.24,z+sz*0.13,'y');
  k.box(0.16,1.31,0.16,'grey',X,-0.655,z);
  k.box(0.26,0.36,0.16,'blue',X,-0.7,z+0.16);
  k.cyl(0.12,0.06,'darkSteel',X,0.03,z,'y');
  // support insulator
  k.cyl(0.06,1.15,'white',X,0.625,z,'y');
  for(let i=0;i<8;i++) k.cyl(0.105,0.03,'white',X,0.15+i*0.13,z,'y');
  // horizontal interrupter with one terminal at each end
  k.cyl(0.12,0.2,'darkSteel',X,yb,z,'x');
  for(const s of [-1,1]){
    k.cyl(0.045,0.4,'white',X+s*0.3,yb,z,'x');
    for(let i=0;i<4;i++) k.cyl(0.11,0.03,'white',X+s*(0.16+i*0.095),yb,z,'x');
    k.cyl(0.085,0.08,'darkSteel',X+s*0.54,yb,z,'x');
    k.box(0.1,0.05,0.1,'copper',X+s*0.61,yb,z);
  }
  // generator to terminal 1
  const lead=[];
  for(let i=0;i<=12;i++){
    const q=i/12;
    lead.push([xb+(X-0.62-xb)*q, 1.86+(yb-1.86)*q-0.3*q*(1-q), z]);
  }
  // terminal 2 to the gantry, jumper under the crossarm, line to the grid
  const up=[[X+0.62,yb,z],[3.17,1.33,z],[3.25,1.55,z],[3.3,1.8,z],[G-0.49,yg,z]];
  const jump=[[G-0.49,yg,z],[G-0.35,1.76,z],[G,1.64,z],[G+0.35,1.76,z],[G+0.49,yg,z]];
  const out=[[G+0.49,yg,z],[4.6,1.94,z],[4.95,1.9,z],[5.3,1.88,z]];
  for(const w of [lead,up,jump,out]) k.tube(w,0.028,'copper');
  // strain insulators and clamps on both sides of the crossarm
  for(const s of [-1,1]){
    k.cyl(0.035,0.42,'white',G+s*0.28,yg,z,'x');
    for(let i=0;i<4;i++) k.cyl(0.085,0.03,'white',G+s*(0.16+i*0.085),yg,z,'x');
    k.sphere(0.05,'darkSteel',G+s*0.49,yg,z);
  }
  // path of the dots, straight through the interrupter
  const p=lead.concat(up,jump.slice(1),out.slice(1)), len=[0];
  for(let i=1;i<p.length;i++) len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  paths.push({p,len});
}
// line gantry
for(const s of [-1,1]){
  const z=-0.45+s*1.05;
  k.box(0.13,3.4,0.13,'grey',G,0.375,z);
  k.box(0.34,0.06,0.34,'darkSteel',G,-1.295,z);
  for(const a of [-1,1]) for(const b of [-1,1]) k.cyl(0.025,0.08,'black',G+a*0.13,-1.24,z+b*0.13,'y');
  k.tube([[G,1.68,z],[G,1.81,z-s*0.12],[G,1.94,z-s*0.24]],0.03,'grey');
}
k.box(0.15,0.15,2.25,'grey',G,yg,-0.45);
const dots=k.dots(36,0.06,'glow:#ffb020');
k.label('Steam turbine',-2.44,0.453,0.453);
k.label('Exhaust duct',-2.05,-0.86,0.65);
k.label('Line to grid',4.95,1.9,0.15);
const clear=k.label('',X,-0.7,0.39);
return (t,v,o)=>{
  spin.rotation.x=t*2.2;
  dots.forEach((d,i)=>{
    const {p,len}=paths[i%3], s=((t*0.13+Math.floor(i/3)/12)%1)*len[len.length-1];
    let a=0;
    for(let j=1;j<p.length-1;j++) if(len[j]<s) a=j;
    const q=(s-len[a])/Math.max(1e-6,len[a+1]-len[a]);
    d.position.set(p[a][0]+(p[a+1][0]-p[a][0])*q, p[a][1]+(p[a+1][1]-p[a][1])*q, p[a][2]);
  });
  clear.write('Breaker: clear in '+fmt(o.tcr,3)+' s');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=70, y0=330, sx=520/180, sy=96, R=Math.PI/180;
const X=d=>x0+d*sx, Y=p=>y0-p*sy;
for(let d=30;d<=180;d+=30) line(X(d),80,X(d),y0,C.grid,1);
for(let p=0.5;p<=2.5;p+=0.5) line(x0,Y(p),X(180),Y(p),C.grid,1);
// accelerating area
ctx.fillStyle='rgba(205,70,55,0.25)';
ctx.fillRect(X(o.d0),Y(v.Pm),X(o.dcr)-X(o.d0),y0-Y(v.Pm));
// decelerating area
ctx.beginPath(); ctx.moveTo(X(o.dcr),Y(v.Pm));
for(let i=0;i<=60;i++){const d=o.dcr+(o.dm-o.dcr)*i/60; ctx.lineTo(X(d),Y(v.P3*Math.sin(d*R)));}
ctx.closePath(); ctx.fillStyle='rgba(50,140,90,0.28)'; ctx.fill();
// curves
const pre=[], post=[];
for(let d=0;d<=180;d+=3){pre.push([X(d),Y(v.P1*Math.sin(d*R))]); post.push([X(d),Y(v.P3*Math.sin(d*R))]);}
path(pre,C.b,2.5);
path(post,C.d,2.5);
line(x0,Y(v.Pm),X(180),Y(v.Pm),C.a,2.5);
// angle markers
ctx.save(); ctx.setLineDash([5,4]);
line(X(o.d0),Y(v.Pm),X(o.d0),y0+6,C.ink,1.5);
line(X(o.dcr),Y(v.P3*Math.sin(o.dcr*R)),X(o.dcr),y0+6,C.ink,1.5);
line(X(o.dm),Y(v.Pm),X(o.dm),y0+6,C.ink,1.5);
ctx.restore();
circle(X(o.d0),Y(v.Pm),4.5,C.ink,C.paper);
circle(X(o.dm),Y(v.Pm),4.5,C.ink,C.paper);
// axes
arrow(x0,y0,612,y0,C.ink,2);
arrow(x0,y0,x0,64,C.ink,2);
// axis titles
ctx.save(); ctx.translate(48,205); ctx.rotate(-Math.PI/2);
text('Power (pu)',0,0,C.ink,16,'center');
ctx.restore();
text('Rotor angle δ',X(90),y0+60,C.ink,16,'center');
// labels
text('A1',(X(o.d0)+X(o.dcr))/2,y0-14,C.c,18,'center');
const la=Math.max(90,o.dcr+0.3*(o.dm-o.dcr));
text('A2',X(la),Y(v.Pm)-10,C.ink,18,'center');
text('δ0 '+fmt(o.d0,0)+'°',X(o.d0),y0+27,C.ink,16,'center');
text('δcr '+fmt(o.dcr,0)+'°',X(o.dcr),y0+27,C.ink,16,'center');
text('δmax '+fmt(o.dm,0)+'°',X(o.dm),y0+27,C.ink,16,'center');
// key
line(70,36,96,36,C.b,3); text('Before the fault',103,42,C.b,16);
line(262,36,288,36,C.d,3); text('After clearing',295,42,C.d,16);
line(440,36,466,36,C.a,3); text('Turbine power',473,42,C.a,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const R=Math.PI/180, dt=0.0025, N=800, nc=Math.round(v.tc/dt);
const kk=2*Math.PI*60/(2*v.H);
const now=Math.min(N,Math.floor((t%7.5)/6*N));
const gx=266, gw=258, gy=330, top=90, s=0.81;
const X=q=>gx+q/2*gw, Y=d=>gy-(d+95)*s;
// swing equation, solved up to the present moment
let d=o.d0*R, w=0, open=true;
const pts=[[X(0),Y(o.d0)]];
for(let i=0;i<now;i++){
  const pk=i<nc?0:v.P3;
  const a0=kk*(v.Pm-pk*Math.sin(d));
  d+=w*dt+a0*dt*dt/2;
  const a1=kk*(v.Pm-pk*Math.sin(d));
  w+=(a0+a1)*dt/2;
  if(d/R>198) open=false;
  if(open&&i%4===3) pts.push([X((i+1)*dt),Y(d/R)]);
}
const ok=o.margin>=0;
text('Cleared at '+fmt(v.tc,2)+' s: '+(ok?'the rotor stays in step':'the rotor loses step'),320,42,ok?C.d:C.c,20,'center');
// rotor dial
const cx=108, cy=215;
circle(cx,cy,78,C.ink,C.steel);
circle(cx,cy,62,C.ink,C.paper);
ctx.save(); ctx.translate(cx,cy); ctx.rotate(-d);
box(-15,-52,30,104,C.ink,C.steel,6);
box(-22,-55,44,14,C.ink,C.a,4);
box(-22,41,44,14,C.ink,C.steel,4);
circle(0,0,8,C.ink,C.paper);
ctx.restore();
ctx.save(); ctx.setLineDash([5,4]); line(cx,cy,cx,cy-90,C.b,2); ctx.restore();
text('Grid',cx,cy-98,C.b,16,'center');
const shown=open?d/R:((d/R)%360+360)%360;
text('Angle '+fmt(shown,0)+'°',cx,cy+108,C.a,18,'center');
// angle against time
ctx.fillStyle='rgba(205,70,55,0.18)';
ctx.fillRect(gx,top,X(v.tc)-gx,gy-top);
for(let q=0.5;q<=2;q+=0.5) line(X(q),top,X(q),gy,C.grid,1);
for(const a of [-50,0,50,100,150]){
  line(gx,Y(a),gx+gw,Y(a),a===0?C.dim:C.grid,1);
  line(gx-5,Y(a),gx,Y(a),C.ink,2);
  text(String(a),gx-9,Y(a)+5,C.dim,16,'right');
}
for(const q of [0,1,2]){
  line(X(q),gy,X(q),gy+5,C.ink,2);
  text(String(q),X(q),gy+22,C.dim,16,'center');
}
ctx.save(); ctx.setLineDash([6,4]);
line(gx,Y(o.dm),gx+gw,Y(o.dm),C.c,2);
line(X(o.tcr),top,X(o.tcr),gy,C.d,2);
ctx.restore();
line(gx,gy,gx+gw,gy,C.ink,2);
line(gx,gy,gx,top,C.ink,2);
if(pts.length>1) path(pts,C.a,3.5);
const e=pts[pts.length-1];
circle(e[0],e[1],6,C.ink,C.a);
// axis titles and labels
ctx.save(); ctx.translate(214,(top+gy)/2); ctx.rotate(-Math.PI/2);
text('Rotor angle (°)',0,0,C.ink,16,'center');
ctx.restore();
text('Time (s)',gx+gw/2+20,gy+48,C.ink,16,'center');
text('Critical time '+fmt(o.tcr,3)+' s',gx,78,C.d,16);
text('Limit '+fmt(o.dm,0)+'°',gx+gw+8,Y(o.dm)+5,C.c,16);
ctx.fillStyle='rgba(205,70,55,0.3)';
ctx.fillRect(gx,gy+35,14,14);
text('Fault on',gx+20,gy+48,C.c,16);
};
