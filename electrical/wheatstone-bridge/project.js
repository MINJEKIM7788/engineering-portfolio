window.PROJECT={
 "title": "Strain gauge bridge on a steel bar",
 "summary": "A thin foil gauge is glued to a steel bar and stretches with it. This page shows how a Wheatstone bridge turns that tiny stretch into a voltage in millivolts.",
 "hero": {
  "title": "The test setup",
  "text": "A hydraulic cylinder pulls the flat bar while the left end is held still. The gauge on the front face is wired to a small board with three fixed resistors. The meter reads the bridge output."
 },
 "drawing": {
  "title": "The bridge circuit",
  "text": "Three arms have fixed resistors and the fourth arm is the gauge, shown with an arrow because it changes. With no load both middle points have the same voltage, so the meter reads zero. A stretched gauge has more resistance and upsets this balance."
 },
 "motion": {
  "title": "Pull and signal together",
  "text": "The load rises from zero to the chosen pull and falls again. The bar and the gauge get longer, and the bridge voltage follows the load."
 },
 "graph": {
  "title": "Output against pull",
  "text": "The line is almost perfectly straight, so twice the pull gives about twice the voltage. This makes the bridge useful for measuring force."
 },
 "inputs": [
  {
   "key": "F",
   "label": "Pulling force",
   "unit": "kN",
   "min": 0,
   "max": 40,
   "step": 0.5,
   "value": 15
  },
  {
   "key": "w",
   "label": "Bar width",
   "unit": "mm",
   "min": 20,
   "max": 50,
   "step": 1,
   "value": 30
  },
  {
   "key": "d",
   "label": "Bar thickness",
   "unit": "mm",
   "min": 4,
   "max": 12,
   "step": 0.5,
   "value": 6
  },
  {
   "key": "GF",
   "label": "Gauge factor",
   "unit": "",
   "min": 1.9,
   "max": 2.2,
   "step": 0.01,
   "value": 2.1
  },
  {
   "key": "Vs",
   "label": "Bridge supply voltage",
   "unit": "V",
   "min": 1,
   "max": 10,
   "step": 0.5,
   "value": 5
  }
 ],
 "outputs": [
  {
   "key": "sigma",
   "label": "Stress in the bar",
   "unit": "MPa",
   "digits": 1
  },
  {
   "key": "eps",
   "label": "Strain",
   "unit": "µm/m",
   "digits": 0
  },
  {
   "key": "dR",
   "label": "Resistance change",
   "unit": "Ω",
   "digits": 3
  },
  {
   "key": "Vo",
   "label": "Bridge output",
   "unit": "mV",
   "digits": 3
  }
 ],
 "assumptions": "The steel has an elastic modulus of 200 GPa and a yield strength of 250 MPa. The gauge and the three fixed resistors are all 350 Ω at zero load. The gauge lies along the pull, the temperature is constant and the meter draws no current.",
 "steps": [
  {
   "title": "Stress",
   "text": "Divide the force by the cross-section of the bar.",
   "tex": "\\sigma=\\frac{F}{w\\,d}",
   "key": "sigma"
  },
  {
   "title": "Strain",
   "text": "Divide the stress by the stiffness of steel. The result is shown in millionths.",
   "tex": "\\varepsilon=\\frac{\\sigma}{E}",
   "key": "eps"
  },
  {
   "title": "Resistance change",
   "text": "The gauge factor links the strain to the change in resistance.",
   "tex": "\\Delta R=R\\,GF\\,\\varepsilon",
   "key": "dR"
  },
  {
   "title": "Bridge output",
   "text": "Only one arm changes, so the output is close to a quarter of the relative change times the supply.",
   "tex": "V_o=V_s\\,\\frac{GF\\,\\varepsilon}{4+2\\,GF\\,\\varepsilon}",
   "key": "Vo"
  }
 ],
 "plot": {
  "x": "F",
  "y": "Vo"
 },
 "cases": [
  {
   "name": "Light pull",
   "set": {
    "F": 2,
    "w": 50,
    "d": 12,
    "GF": 2.1,
    "Vs": 5
   },
   "text": "A thick bar hardly stretches, so the signal is only a few hundredths of a millivolt."
  },
  {
   "name": "Strong pull",
   "set": {
    "F": 36,
    "w": 30,
    "d": 6,
    "GF": 2.1,
    "Vs": 5
   },
   "text": "The stress is 200 MPa and the bridge gives about 2.6 mV."
  },
  {
   "name": "Bar overloaded",
   "set": {
    "F": 40,
    "w": 20,
    "d": 5,
    "GF": 2.1,
    "Vs": 5
   },
   "text": "The stress is 400 MPa, which is above the yield strength of the steel."
  }
 ],
 "verdict": [
  {
   "when": [
    "sigma",
    ">",
    250
   ],
   "text": "The stress is above yield, so the bar stays stretched and the strain formula no longer holds.",
   "tone": "bad"
  },
  {
   "when": [
    "Vo",
    "<",
    0.2
   ],
   "text": "The signal is very small, so noise and temperature drift can hide it.",
   "tone": "bad"
  },
  {
   "text": "The bar stays elastic and the signal is large enough for a bridge amplifier.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the strain in millionths directly in the formula. It must first be multiplied by 0.000001.",
  "Forgetting the factor of four. With one active gauge the output is only about a quarter of the relative resistance change times the supply.",
  "Gluing the gauge across the bar instead of along the pull. It then measures the much smaller sideways shrinking."
 ],
 "limits": "Wire resistance, temperature effects, gauge heating and bending of the bar are left out. The results only hold while the steel is elastic, below its yield strength."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const E=200000, R=350;
const sigma=v.F*1000/(v.w*v.d);
const e=sigma/E;
const x=v.GF*e;
const eps=e*1e6;
const dR=R*x;
const Vo=v.Vs*1000*x/(4+2*x);
return {sigma,eps,dR,Vo};
};

window.PROJECT.model=function(k,v,o){
k.view(0.3,0.55,1.2);
const yb=1.6, zf=-0.15, zc=-0.25;
k.box(6.2,0.2,3.1,'grey',0.45,-0.1,0.45);
for(const z of [-0.75,0.5]) k.box(6.2,0.02,0.07,'black',0.45,0.005,z);
for(const x of [-2.3,3.2]) for(const z of [-0.8,1.7]) k.cyl(0.16,0.16,'rubber',x,-0.28,z,'y');
k.box(0.45,2.3,1.1,'blue',-2.025,1.25,zc);
k.box(0.8,0.12,1.4,'blue',-2.1,0.06,zc);
for(const x of [-2.38,-1.76]) for(const z of [-0.85,0.35]) k.cyl(0.06,0.1,'darkSteel',x,0.16,z,'y');
const bar=k.box(3.4,0.6,0.14,'steel',0,yb,zf-0.07);
const backs=[];
for(const s of [-1,1]){
  k.box(0.6,1.15,0.3,'darkSteel',s*1.5,yb,zf+0.15);
  backs.push(k.box(0.6,1.15,0.3,'darkSteel',s*1.5,yb,zf-0.29));
  for(const a of [-0.17,0.17]) for(const b of [-0.4,0.4]){
    k.cyl(0.075,0.08,'steel',s*1.5+a,yb+b,zf+0.34,'z');
    k.cyl(0.035,0.02,'black',s*1.5+a,yb+b,zf+0.385,'z');
  }
}
k.box(0.25,1.2,1,'darkSteel',1.925,yb,zc);
k.cyl(0.2,0.14,'steel',2.1,yb,zc,'x');
k.cyl(0.13,0.6,'steel',2.3,yb,zc,'x');
k.cyl(0.37,0.8,'blue',2.9,yb,zc,'x');
for(const x of [2.5,3.3]) k.box(0.14,0.9,0.9,'darkSteel',x,yb,zc);
for(const a of [-0.36,0.36]) for(const b of [-0.36,0.36]){
  k.cyl(0.035,1.05,'steel',2.9,yb+a,zc+b,'x');
  k.cyl(0.065,0.07,'black',3.4,yb+a,zc+b,'x');
}
k.box(0.75,1.15,0.7,'grey',2.9,0.6,zc);
k.box(1.1,0.1,1.2,'grey',2.9,0.05,zc);
for(const x of [2.44,3.36]) for(const z of [-0.7,0.2]) k.cyl(0.055,0.1,'darkSteel',x,0.13,z,'y');
for(const x of [2.7,3.1]){
  k.cyl(0.07,0.16,'brass',x,yb+0.42,zc,'y');
  k.tube([[x,yb+0.5,zc],[x,yb+0.62,zc-0.15],[x+0.05,yb+0.4,zc-0.65],[x+0.05,0.7,zc-0.75],[x+0.05,0.06,zc-0.75]],0.05,'rubber');
}
const g=k.group(0,yb,zf);
k.box(0.72,0.3,0.012,'yellow',0,0,0.007,g);
for(let i=0;i<8;i++){
  k.box(0.42,0.013,0.01,'copper',-0.1,(i-3.5)*0.03,0.018,g);
  if(i<7) k.box(0.014,0.043,0.01,'copper',i%2?0.103:-0.303,(i-3)*0.03,0.018,g);
}
k.box(0.18,0.28,0.03,'white',0.56,0,0.016,g);
for(const s of [-1,1]){
  k.box(0.16,0.08,0.01,'copper',0.2,s*0.09,0.018,g);
  k.box(0.13,0.09,0.012,'copper',0.56,s*0.075,0.036,g);
  k.sphere(0.028,'steel',0.24,s*0.09,0.028,g);
  k.sphere(0.03,'steel',0.56,s*0.075,0.048,g);
  k.tube([[0.24,s*0.09,0.03],[0.4,s*0.09,0.07],[0.56,s*0.075,0.05]],0.009,'copper',g);
}
k.box(1.7,0.06,1,'green',-0.75,0.24,1.25);
for(const x of [-1.5,0]) for(const z of [0.83,1.67]){k.cyl(0.045,0.21,'brass',x,0.105,z,'y'); k.cyl(0.055,0.04,'steel',x,0.29,z,'y');}
for(let i=0;i<3;i++){
  const z=0.98+i*0.27, x=-0.85;
  k.cyl(0.075,0.42,'white',x,0.36,z,'x');
  k.cyl(0.015,0.74,'steel',x,0.36,z,'x');
  ['orange','green','black','gold'].forEach((m,j)=>k.cyl(0.079,0.035,m,x-0.14+j*0.09,0.36,z,'x'));
  for(const s of [-1,1]) k.cyl(0.015,0.1,'steel',x+s*0.365,0.315,z,'y');
}
k.box(0.2,0.16,0.7,'blue',-0.12,0.35,1.25);
for(let i=0;i<4;i++) k.cyl(0.05,0.03,'brass',-0.12,0.44,1+i*0.165,'y');
const curve=(a,b,c,d)=>{const r=[]; for(let i=0;i<=30;i++){const s=i/30,q=1-s; r.push([0,1,2].map(j=>q*q*q*a[j]+3*q*q*s*b[j]+3*q*s*s*c[j]+s*s*s*d[j]));} return r;};
const leadA=curve([0.56,yb+0.075,zf+0.05],[1.15,yb+0.05,0.35],[0.75,0.4,0.6],[-0.08,0.45,1]);
const leadB=curve([0.56,yb-0.075,zf+0.05],[0.95,yb-0.15,0.35],[0.65,0.35,0.75],[-0.08,0.45,1.165]);
k.tube(leadA,0.022,'red');
k.tube(leadB,0.022,'black');
k.tube(curve([-0.08,0.45,1.33],[0.25,0.55,1.33],[0.4,0.4,1.25],[0.72,0.4,1.2]),0.022,'green');
k.tube(curve([-0.08,0.45,1.495],[0.25,0.55,1.5],[0.4,0.4,1.45],[0.72,0.4,1.4]),0.022,'white');
k.box(1.3,0.7,0.7,'grey',1.35,0.4,1.3);
k.box(1.2,0.6,0.03,'black',1.35,0.4,1.66);
k.box(0.68,0.3,0.02,'glow:#8fe3c0',1.15,0.48,1.68);
k.cyl(0.11,0.08,'darkSteel',1.74,0.48,1.71,'z');
k.box(0.02,0.09,0.02,'white',1.74,0.52,1.755);
for(let i=0;i<4;i++) k.cyl(0.035,0.04,i?'grey':'red',0.9+i*0.17,0.2,1.69,'z');
for(const x of [0.85,1.85]) for(const z of [1.05,1.55]) k.cyl(0.05,0.06,'rubber',x,0.03,z,'y');
const dots=k.dots(16,0.036,'glow:#ffb030');
const arr=k.arrow(0.06,0.9,'orange',2.3,2.42,zc,'x');
k.label('Strain gauge',-0.1,yb+0.05,zf+0.03);
k.label('Steel bar',-0.8,yb+0.08,zf);
k.label('Hydraulic cylinder',2.9,yb+0.2,zc+0.32);
k.label('Three fixed resistors',-0.9,0.43,1.25);
const out=k.label('',1.15,0.48,1.7);
return (t,v,o)=>{
  const th=0.14*v.d/6;
  bar.scale.set(1,v.w/30,v.d/6);
  bar.position.z=zf-th/2;
  backs.forEach(b=>{b.position.z=zf-th-0.15;});
  dots.forEach((d,i)=>{
    const n=dots.length/2, up=i<n;
    const s=((t*(0.08+0.03*v.Vs)+(i%n)/n)%1)*30;
    const path=up?leadA:leadB, q=up?30-s:s;
    const a=Math.min(29,Math.floor(q)), f=q-a, A=path[a], B=path[a+1];
    d.position.set(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f);
  });
  arr.visible=v.F>0;
  arr.position.x=2.3+0.1*Math.sin(t*2);
  out.write('Output '+fmt(o.Vo,3)+' mV');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=330, cy=210, r=140;
const T=[cx,cy-r], B=[cx,cy+r], L=[cx-r,cy], R=[cx+r,cy];
path([T,[80,cy-r],[80,cy-8]],C.ink,2.5);
path([B,[80,cy+r],[80,cy+8]],C.ink,2.5);
line(50,cy-8,110,cy-8,C.ink,3);
line(66,cy+8,94,cy+8,C.ink,6);
text(fmt(v.Vs,1)+' V',122,cy+6,C.b,18);
const arm=(p,q,col)=>{
  const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, a=Math.atan2(q[1]-p[1],q[0]-p[0]);
  const ux=Math.cos(a)*32, uy=Math.sin(a)*32;
  line(p[0],p[1],mx-ux,my-uy,C.ink,2.5);
  line(mx+ux,my+uy,q[0],q[1],C.ink,2.5);
  ctx.save(); ctx.translate(mx,my); ctx.rotate(a);
  ctx.strokeStyle=col; ctx.lineWidth=2.5; ctx.strokeRect(-32,-12,64,24);
  ctx.restore();
};
arm(L,T,C.ink); arm(L,B,C.ink); arm(T,R,C.ink); arm(R,B,C.c);
arrow(400,cy+114,400,cy+28,C.c,2.5);
line(L[0],cy,cx-30,cy,C.d,2.5);
line(cx+30,cy,R[0],cy,C.d,2.5);
circle(cx,cy,30,C.d,'none');
text('V',cx,cy+8,C.d,22,'center');
text('+',cx+48,cy-8,C.d,20,'center');
text(fmt(o.Vo,3)+' mV',cx,cy-42,C.d,19,'center');
for(const p of [T,B,L,R]) circle(p[0],p[1],5,C.ink,C.ink);
text('350 Ω',220,cy-76,C.ink,18,'right');
text('350 Ω',220,cy+90,C.ink,18,'right');
text('350 Ω',440,cy-76,C.ink,18);
text('Gauge '+fmt(350+o.dR,2)+' Ω',440,cy+84,C.c,18);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const T=5, load=tt=>0.5-0.5*Math.cos(2*Math.PI*tt/T);
const s=load(t), yc=120, x0=60;
const Lb=340+80*Math.sqrt(Math.min(1,o.eps/2500))*s;
const hb=60-(Lb-340)*0.08;
hatch(34,72,26,96);
line(60,72,60,168,C.ink,3);
metal(x0,yc-hb/2,Lb,hb);
const gx=x0+Lb*0.38, gw=Lb*0.24;
box(gx-8,yc-20,gw+16,40,C.a,'#f6dfa4',3);
const zig=[];
for(let i=0;i<8;i++){
  const y=yc-14+i*4, a=[gx,y], b=[gx+gw,y];
  if(i%2) zig.push(a,b); else zig.push(b,a);
}
path(zig,C.c,1.6);
if(v.F>0) arrow(x0+Lb+8,yc,x0+Lb+30+88*v.F/40*s,yc,C.a,5);
text('Stretch drawn larger than real',34,50,C.dim,16);
text('Pull '+fmt(v.F*s,1)+' kN',610,50,C.a,19,'right');
const gx0=96, gx1=515, gy0=365, gy1=232;
const top=[0.1,0.2,0.5,1,2,5,10,20].find(n=>n>=o.Vo)||20;
const at=tt=>{const x=v.GF*o.eps*1e-6*load(tt); return v.Vs*1000*x/(4+2*x);};
const Y=q=>gy0-(gy0-gy1)*Math.min(1,q/top);
line(gx0,gy1,gx1,gy1,C.grid,1.5);
line(gx0,(gy0+gy1)/2,gx1,(gy0+gy1)/2,C.grid,1.5);
line(gx0,gy0,gx1,gy0,C.ink,2);
line(gx0,gy0,gx0,gy1,C.ink,2);
const pts=[];
for(let i=0;i<=120;i++) pts.push([gx0+(gx1-gx0)*i/120,Y(at(t-9*(1-i/120)))]);
path(pts,C.d,3);
const now=at(t);
circle(gx1,Y(now),6,C.d,C.d);
text(fmt(now,3)+' mV',gx1+13,Y(now)+6,C.d,17);
text('Bridge output',gx0,214,C.d,18);
text(top+' mV',gx0-8,gy1+6,C.dim,16,'right');
text('0',gx0-8,gy0+6,C.dim,16,'right');
text('Time',gx1,392,C.dim,16,'right');
};
