window.PROJECT={
 "title": "HVDC converter: turning AC into high-voltage DC",
 "summary": "Long power links often use direct current, so the AC from the grid must be converted first. This page shows how two thyristor bridges in series make the DC voltage, and what the firing angle does to it.",
 "hero": {
  "title": "The valve hall",
  "text": "Three thyristor towers hang from the roof beams, and the lit strips show in slow motion which valves carry current. Outside, the blue star transformer feeds the upper bridge and the green delta transformer feeds the lower one."
 },
 "drawing": {
  "title": "Two bridges in series",
  "text": "Each bridge has six valves, and the two DC voltages add up. One transformer has a star winding and the other a delta winding, so the bridges work 30 degrees apart and the DC is smoother."
 },
 "motion": {
  "title": "DC made from pieces of AC",
  "text": "The thin blue waves are the voltages between the AC phases, and the thick orange line is the DC voltage of one bridge. The bars show which valves conduct. Where two bars overlap during a handover, the DC voltage dips."
 },
 "graph": {
  "title": "Firing later lowers the voltage",
  "text": "The curve is almost flat at small firing angles and falls faster at larger ones. This is the shape of the cosine in the voltage equation."
 },
 "inputs": [
  {
   "key": "V",
   "label": "Valve-side voltage, line to line",
   "unit": "kV",
   "min": 100,
   "max": 250,
   "step": 5,
   "value": 210
  },
  {
   "key": "alpha",
   "label": "Firing angle",
   "unit": "°",
   "min": 5,
   "max": 35,
   "step": 1,
   "value": 15
  },
  {
   "key": "Xc",
   "label": "Commutating reactance per phase",
   "unit": "Ω",
   "min": 4,
   "max": 20,
   "step": 0.5,
   "value": 10
  },
  {
   "key": "Id",
   "label": "DC current",
   "unit": "kA",
   "min": 0.2,
   "max": 3,
   "step": 0.1,
   "value": 1.5
  }
 ],
 "outputs": [
  {
   "key": "Vd",
   "label": "DC voltage, both bridges",
   "unit": "kV",
   "digits": 1
  },
  {
   "key": "P",
   "label": "DC power",
   "unit": "MW",
   "digits": 0
  },
  {
   "key": "u",
   "label": "Overlap angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "Q",
   "label": "Reactive power from the AC grid",
   "unit": "Mvar",
   "digits": 0
  }
 ],
 "assumptions": "Two equal six-pulse bridges in series make one twelve-pulse converter. The voltage factor is 1.35, which is 3√2/π rounded, and V is the line-to-line RMS voltage on the valve side. The commutation drop of one bridge is (3/π) times Xc times Id. The overlap angle follows from cos(α + u) = cos(α) − 2·Xc·Id/(√2·V). The power factor is approximated as the DC voltage of one bridge divided by 1.35·V, and Q = P·tan(acos(power factor)). The DC current is perfectly smooth and losses are zero.",
 "steps": [
  {
   "title": "DC voltage",
   "text": "Find the voltage of one bridge, subtract the commutation drop, and double it for two bridges.",
   "tex": "V_d=2\\left(1.35\\,V\\cos\\alpha-\\frac{3}{\\pi}X_c I_d\\right)",
   "key": "Vd"
  },
  {
   "title": "DC power",
   "text": "Kilovolts multiplied by kiloamperes give megawatts.",
   "tex": "P=V_d I_d",
   "key": "P"
  },
  {
   "title": "Overlap angle",
   "text": "The current needs time to move from one valve to the next. This angle is the length of that handover.",
   "tex": "u=\\arccos\\left(\\cos\\alpha-\\frac{2X_c I_d}{\\sqrt{2}\\,V}\\right)-\\alpha",
   "key": "u"
  },
  {
   "title": "Reactive power",
   "text": "The power factor is close to the real DC voltage divided by the ideal one. It gives the reactive power.",
   "tex": "Q=P\\tan\\left(\\arccos\\frac{V_d}{2\\times 1.35\\,V}\\right)",
   "key": "Q"
  }
 ],
 "plot": {
  "x": "alpha",
  "y": "Vd"
 },
 "cases": [
  {
   "name": "Light load",
   "set": {
    "V": 210,
    "alpha": 15,
    "Xc": 10,
    "Id": 0.3
   },
   "text": "The handover is short and very little voltage is lost."
  },
  {
   "name": "Late firing",
   "set": {
    "V": 210,
    "alpha": 35,
    "Xc": 10,
    "Id": 1.5
   },
   "text": "The DC voltage falls and the converter takes much more reactive power."
  },
  {
   "name": "Slow handover",
   "set": {
    "V": 210,
    "alpha": 15,
    "Xc": 20,
    "Id": 3
   },
   "text": "High reactance and high current make the overlap long and lower the DC voltage."
  }
 ],
 "verdict": [
  {
   "when": [
    "u",
    ">=",
    60
   ],
   "text": "The overlap is too long for this simple method, so the numbers are not reliable.",
   "tone": "bad"
  },
  {
   "when": [
    "u",
    ">=",
    30
   ],
   "text": "The overlap is long, and the commutation drop clearly lowers the DC voltage.",
   "tone": "bad"
  },
  {
   "text": "The overlap is moderate, and the simple method fits this operating point.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using the phase voltage in the equation. The factor 1.35 belongs to the line-to-line RMS voltage.",
  "Doubling twice. The DC voltage shown here already includes both bridges.",
  "Leaving out the commutation drop, which makes the DC voltage too high under load."
 ],
 "limits": "The method holds for an overlap below 60 degrees. Above that, extra valves conduct together and the equations change. Valve losses, harmonics, AC filters and changes in the grid voltage are left out."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const a=v.alpha*Math.PI/180;
const clamp=x=>Math.max(-1,Math.min(1,x));
const Vb=1.35*v.V*Math.cos(a)-(3/Math.PI)*v.Xc*v.Id;
const Vd=2*Vb;
const P=2*Vb*v.Id;
const u=Math.acos(clamp(Math.cos(a)-2*v.Xc*v.Id/(Math.SQRT2*v.V)))*180/Math.PI-v.alpha;
const pf=clamp(Vb/(1.35*v.V));
const Q=P*Math.tan(Math.acos(pf));
return {Vd,P,u,Q};
};

window.PROJECT.model=function(k,v,o){
k.view(-0.24,0.24,1);
// floor and building, with dark edges
k.box(7.8,0.14,1.87,'concrete',0,-2.07,-0.32);
k.box(7.8,0.15,0.04,'darkSteel',0,-2.07,0.63);
k.box(4.05,4,0.08,'grey',0.475,0,-1.15);
k.box(0.1,4,1.5,'grey',-1.55,0,-0.4);
k.box(0.1,4,1.5,'grey',2.5,0,-0.4);
for(const x of [-1.55,2.5]) k.box(0.13,4,0.05,'darkSteel',x,0,0.36);
for(const x of [-0.1,1.155]) k.box(0.08,3.9,0.08,'darkSteel',x,0,-1.08);
k.box(3.95,0.08,0.06,'darkSteel',0.475,-1.95,-1.08);
for(const z of [-0.34,0.34]) k.box(4.05,0.12,0.12,'darkSteel',0.475,1.95,z);
for(let i=0;i<6;i++) k.box(0.09,0.1,1.55,'darkSteel',-1.5+i*0.79,2.06,-0.375);
// valve towers
const xs=[-0.72,0.53,1.78];
const lights=[];
for(let p=0;p<3;p++){
  const g=k.group(xs[p],0,0); lights.push([]);
  for(const sx of [-0.33,0.33]) for(const sz of [-0.34,0.34]){
    k.cyl(0.026,0.62,'rubber',sx,1.6,sz,'y',g);
    for(let s=0;s<4;s++) k.cyl(0.07,0.035,'white',sx,1.42+s*0.12,sz,'y',g);
    k.cyl(0.022,2.56,'orange',sx*1.12,-0.02,sz,'y',g);
  }
  k.box(0.84,0.06,0.82,'darkSteel',0,1.27,0,g);
  k.box(0.84,0.06,0.82,'darkSteel',0,-1.31,0,g);
  for(let j=0;j<5;j++){
    const y=1.26-j*0.64;
    k.tube([[-0.36,y,0.46],[0,y,0.46],[0.36,y,0.46],[0.46,y,0.36],[0.46,y,0],[0.46,y,-0.36],[0.36,y,-0.46],[0,y,-0.46],[-0.36,y,-0.46],[-0.46,y,-0.36],[-0.46,y,0],[-0.46,y,0.36],[-0.36,y,0.46]],0.032,'steel',g);
  }
  const pipe=[];
  for(let i=0;i<8;i++){
    const y=1.1-i*0.32;
    k.box(0.8,0.045,0.78,'darkSteel',0,y-0.05,0,g);
    k.cyl(0.05,0.66,'copper',0,y+0.06,0.26,'x',g);
    for(let q=0;q<4;q++) k.box(0.06,0.15,0.15,'steel',-0.27+q*0.18,y+0.06,0.26,g);
    k.box(0.62,0.13,0.2,'black',0,y+0.04,-0.2,g);
    const l=k.box(0.74,0.05,0.03,'glow:#ffb020',0,y-0.05,0.41,g);
    lights[p].push(l);
    const s=i%2?1:-1;
    pipe.push([0.42,y,s*0.28],[0.42,y,-s*0.28]);
  }
  k.tube(pipe,0.016,'blue',g);
  k.cyl(0.035,0.18,'copper',0,-1.38,0,'y',g);
  k.cyl(0.03,0.16,'copper',0,1.35,0,'y',g);
}
// DC buses: high voltage below, neutral above, both run through the right wall
k.cyl(0.04,3.72,'copper',1.14,-1.45,0,'x');
k.cyl(0.03,3.72,'copper',1.14,1.42,0,'x');
k.cyl(0.025,2.5,'copper',0.53,-0.02,0,'x');
for(const y of [-1.45,1.42]){
  k.cyl(0.06,0.64,'rubber',2.62,y,0,'x');
  k.cyl(0.16,0.17,'darkSteel',2.5,y,0,'x');
  k.cyl(0.11,0.035,'white',2.36,y,0,'x');
  for(let s=0;s<4;s++) k.cyl(0.11,0.035,'white',2.64+s*0.08,y,0,'x');
}
// two converter transformers: star unit (blue) and delta unit (green)
const zv=[0.1,-0.4,-0.9], zl=[0.3,-0.2,-0.7];
const units=[[-3.45,'blue'],[-2.4,'green']];
const bushing=(x,z)=>{
  k.cyl(0.085,0.16,'darkSteel',x,-0.83,z,'y');
  k.cyl(0.04,0.46,'rubber',x,-0.57,z,'y');
  for(let s=0;s<4;s++) k.cyl(0.075,0.035,'white',x,-0.71+s*0.09,z,'y');
  k.sphere(0.045,'copper',x,-0.34,z);
};
for(const n of units){
  const tx=n[0];
  k.box(0.75,0.96,1.5,n[1],tx,-1.44,-0.35);
  k.box(0.81,0.06,1.56,'darkSteel',tx,-0.93,-0.35);
  for(const s of [-0.24,0.24]) k.box(0.1,0.1,1.56,'darkSteel',tx+s,-1.95,-0.35);
  for(let f=0;f<5;f++) k.box(0.05,0.66,0.14,'steel',tx-0.24+f*0.12,-1.42,0.46);
  for(const y of [-1.1,-1.74]) k.cyl(0.03,0.6,'darkSteel',tx,y,0.45,'x');
  for(const z of zl) bushing(tx-0.2,z);
  for(const z of zv) bushing(tx+0.2,z);
  // AC gantry post and arm behind and above each unit
  k.box(0.09,3.85,0.09,'darkSteel',tx,-0.075,-1.2);
  k.box(0.09,0.09,1.64,'darkSteel',tx,1.85,-0.42);
  for(const z of zl){
    k.cyl(0.024,0.5,'rubber',tx,1.58,z,'y');
    for(let s=0;s<4;s++) k.cyl(0.07,0.035,'white',tx,1.71-s*0.1,z,'y');
    k.tube([[tx-0.2,1.33,z],[tx-0.2,0.8,z],[tx-0.2,0.2,z],[tx-0.2,-0.34,z]],0.02,'black');
  }
}
k.box(1.05,0.09,0.09,'darkSteel',-2.925,1.85,-1.2);
for(const z of zl) k.cyl(0.028,1.46,'black',-3.02,1.33,z,'x');
// bushings through the left wall
const yS=[0.5,0.65,0.8], yD=[-0.8,-0.65,-0.5];
for(let i=0;i<3;i++){
  const z=zv[i];
  for(const y of [yS[i],yD[i]]){
    k.cyl(0.04,0.62,'rubber',-1.66,y,z,'x');
    k.cyl(0.11,0.18,'darkSteel',-1.55,y,z,'x');
    for(const x of [-1.89,-1.8,-1.71,-1.41]) k.cyl(0.08,0.035,'white',x,y,z,'x');
    for(const x of [-1.97,-1.35]) k.sphere(0.045,'copper',x,y,z);
  }
  // transformer to wall
  k.tube([[-3.25,-0.34,z],[-3.02,0,z],[-2.55,yS[i]-0.14,z],[-1.97,yS[i],z]],0.026,'copper');
  k.tube([[-2.2,-0.34,z],[-2.07,-0.42,z],[-1.97,yD[i],z]],0.026,'copper');
}
// wall to towers, one phase to each tower
for(const c of [[yS,0.62],[yD,-0.66]]){
  const y=c[0], e=c[1];
  k.tube([[-1.35,y[0],0.1],[-1.27,(y[0]+e)/2,0.06],[-1.18,e,0]],0.026,'copper');
  k.tube([[-1.35,y[1],-0.4],[-1.15,y[1],-0.63],[-0.6,y[1],-0.65],[-0.25,y[1],-0.6],[0.07,e,-0.2]],0.026,'copper');
  k.tube([[-1.35,y[2],-0.9],[-1.1,y[2],-0.9],[0.5,y[2],-0.9],[1.05,y[2],-0.75],[1.32,e,-0.2]],0.026,'copper');
}
// DC line mast
const mx=3.5;
for(const a of [-0.12,0.12]) for(const b of [-0.12,0.12]) k.cyl(0.02,3.75,'darkSteel',mx+a,-0.08,b,'y');
for(let i=0;i<8;i++){
  const y=-1.95+i*0.45, s=i%2?1:-1;
  k.tube([[mx-0.12*s,y,0.12],[mx+0.12*s,y+0.45,0.12]],0.012,'darkSteel');
  k.tube([[mx-0.12,y,-0.12*s],[mx-0.12,y+0.45,0.12*s]],0.012,'darkSteel');
}
k.box(0.42,0.12,0.42,'concrete',mx,-1.95,0);
k.box(0.09,0.09,0.72,'darkSteel',mx,1,0.24);
k.box(0.09,0.09,0.72,'darkSteel',mx,1.7,-0.24);
k.cyl(0.024,1.14,'rubber',mx,0.4,0.5,'y');
for(let s=0;s<8;s++) k.cyl(0.08,0.04,'white',mx,0.84-s*0.11,0.5,'y');
k.box(0.16,0.09,0.11,'darkSteel',mx,-0.19,0.5);
k.cyl(0.02,0.4,'rubber',mx,1.47,-0.5,'y');
for(let s=0;s<3;s++) k.cyl(0.07,0.035,'white',mx,1.57-s*0.09,-0.5,'y');
// high-voltage DC line: one unbroken conductor from the wall bushing to the mast
k.sphere(0.06,'copper',2.98,-1.45,0);
k.tube([[2.96,-1.45,0],[3.08,-1.28,0.06],[3.14,-0.7,0.3],[3.5,-0.2,0.5],[3.9,-0.2,0.5]],0.04,'copper');
// neutral conductor
k.tube([[2.98,1.42,0],[3.2,1.34,-0.25],[3.5,1.27,-0.5],[3.9,1.27,-0.5]],0.022,'black');
k.label('Transformers',-3.77,-1.8,0.4);
k.label('AC supply',-3.72,1.33,0.3);
k.label('Hanging insulators',2.11,1.6,0.34);
k.label('Thyristor valve tower',2.1,0.73,0.39);
const dc=k.label('DC line',3.78,-0.2,0.5);
const upper=[1,3,5], lower=[4,6,2];
return (t,v,o)=>{
  const th=t*40, len=120+Math.max(0,Math.min(60,o.u));
  const on=(n,shift)=>((((th-(n-1)*60-shift)%360)+360)%360)<len;
  for(let p=0;p<3;p++){
    const st=[on(lower[p],0),on(upper[p],0),on(lower[p],30),on(upper[p],30)];
    for(let i=0;i<8;i++) lights[p][i].visible=st[Math.floor(i/2)];
  }
  dc.write('DC line '+fmt(o.Vd,0)+' kV');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cols=[270,320,370];
const thy=(x,y)=>{
  path([[x-10,y+9],[x+10,y+9],[x,y-8],[x-10,y+9]],C.ink,2,C.paper);
  line(x-10,y-9,x+10,y-9,C.ink,2.5);
  line(x+4,y-8,x+15,y-2,C.ink,1.6);
};
const star=(x,y)=>{line(x,y,x,y+9,C.b,2); line(x,y,x-8,y-6,C.b,2); line(x,y,x+8,y-6,C.b,2);};
const delta=(x,y)=>path([[x-8,y+7],[x+8,y+7],[x,y-8],[x-8,y+7]],C.b,2,'none');
// AC grid
circle(48,210,20,C.b,'none');
wave(36,210,24,8,0,1,C.b);
line(68,210,90,210,C.b,2.5);
line(90,125,90,295,C.b,2.5);
text('AC grid',48,256,C.b,17,'center');
[[55,195,'star'],[225,365,'delta']].forEach(b=>{
  const top=b[0], bot=b[1], m=(top+bot)/2;
  line(90,m,128,m,C.b,2.5);
  for(let i=0;i<3;i++) line(101+i*6,m+7,107+i*6,m-7,C.b,1.5);
  circle(150,m,22,C.ink,'none');
  circle(180,m,22,C.ink,'none');
  star(144,m);
  if(b[2]==='star') star(186,m); else delta(186,m);
  cols.forEach((x,i)=>{
    const y=m+(i-1)*12, x0=180+Math.sqrt(22*22-(y-m)*(y-m));
    line(x,top,x,bot,C.ink,2);
    line(x0,y,x,y,C.b,1.8);
    circle(x,y,3.5,C.ink,C.ink);
    thy(x,top+27);
    thy(x,bot-27);
  });
  arrow(430,bot-6,430,top+6,C.dim,2);
  text(fmt(o.Vd/2,1)+' kV',440,m+6,C.ink,17);
});
text('Star winding',165,88,C.dim,17,'center');
text('Delta winding',165,258,C.dim,17,'center');
// DC side
line(270,55,608,55,C.a,3);
line(270,195,370,195,C.a,3);
line(270,225,370,225,C.a,3);
line(320,195,320,225,C.a,3);
line(270,365,608,365,C.a,3);
circle(612,55,4,C.a,C.paper);
circle(612,365,4,C.a,C.paper);
arrow(400,55,470,55,C.a,3);
text('DC current '+fmt(v.Id,1)+' kA',400,38,C.a,17);
arrow(532,359,532,61,C.a,2.5);
text(fmt(o.Vd,1)+' kV',541,216,C.a,18);
text('Each triangle is one thyristor valve',320,398,C.dim,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=60, x1=615, now=430, base=225, dpp=0.75;
const th0=t*45, al=v.alpha, u=Math.max(0,Math.min(60,o.u));
const amp=160*v.V/250;
const rad=Math.PI/180, mod=(a,b)=>((a%b)+b)%b;
const e=(i,th)=>Math.sin((th-120*i)*rad);
const ang=x=>th0+(x-now)*dpp;
const rail=(ph,first,th)=>{
  const n=Math.floor(ph/120), c=mod(n+first,3), p=mod(n+first-1,3);
  return (ph-120*n)<u ? (e(c,th)+e(p,th))/2 : e(c,th);
};
const vd=th=>{const ph=th-30-al; return (rail(ph,0,th)-rail(ph-60,2,th))/Math.sqrt(3);};
text('One bridge: '+fmt(o.Vd/2,1)+' kV average',60,38,C.ink,20);
line(x0,base,x1,base,C.dim,1.5);
// the six line-to-line voltages, positive half only
for(let n=0;n<6;n++){
  let pts=[];
  for(let x=x0;x<=x1;x+=3){
    const s=Math.sin((ang(x)+30+60*n)*rad);
    if(s>=0) pts.push([x,base-amp*s]);
    else {if(pts.length>1) path(pts,C.b,1.2,'none'); pts=[];}
  }
  if(pts.length>1) path(pts,C.b,1.2,'none');
}
// DC voltage up to the present moment
const out=[];
for(let x=x0;x<=now;x+=1.5) out.push([x,base-amp*vd(ang(x))]);
path(out,C.a,4,'none');
// valve bars
text('Valves that conduct',60,254,C.ink,17);
for(let n=1;n<=6;n++){
  const y=266+(n-1)*22, start=30+al+(n-1)*60;
  const on=mod(th0-start,360)<120+u;
  text(String(n),38,y+13,on?C.a:C.dim,17,'center');
  box(x0,y,x1-x0,14,'none',C.grid,3);
  const m0=Math.floor((th0-start)/360);
  for(let m=m0-1;m<=m0;m++){
    const s=start+360*m;
    const a=Math.max(x0,now+(s-th0)/dpp), b=Math.min(now,now+(s+120+u-th0)/dpp);
    if(b-a>0.5) box(a,y,b-a,14,'none',b>=now-0.01?C.a:C.steel,2);
  }
}
line(now,56,now,394,C.ink,1.8);
circle(now,base-amp*vd(th0),6,C.ink,C.a);
};
