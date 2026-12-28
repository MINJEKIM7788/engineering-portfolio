window.PROJECT={
 "title": "Current transformer saturation: when a CT shows too little current",
 "summary": "A current transformer (CT) gives a protection relay a small copy of the line current. This page shows when a large fault fills the iron core with flux, so that the relay sees less current than it should.",
 "hero": {
  "title": "The equipment",
  "text": "The thick copper bar carries the line current through an iron ring. The winding on the ring sends a small copy of that current through two wires to the relay. Part of the casing and part of the winding are left out to show the bare iron core."
 },
 "drawing": {
  "title": "Where the current can go",
  "text": "The iron core acts like a branch beside the burden, which is the relay and its wires. The core turns red when the saturation number passes 20, because it then takes current that should reach the relay."
 },
 "motion": {
  "title": "Flux rises, current loses its top",
  "text": "The DC offset of the fault pushes the flux up over several cycles. When the flux reaches the limit of the iron, the relay current drops out, and a red area shows what is missing. Raise the burden or fault current until the saturation number passes 20 to see this."
 },
 "graph": {
  "title": "Fault current and allowed burden",
  "text": "The curve shows the largest burden the CT can feed without saturation. When the fault current doubles, the allowed burden is cut in half."
 },
 "inputs": [
  {
   "key": "IF",
   "label": "Fault current",
   "unit": "kA",
   "min": 2,
   "max": 40,
   "step": 0.5,
   "value": 12
  },
  {
   "key": "Ip",
   "label": "CT primary rating",
   "unit": "A",
   "min": 600,
   "max": 3000,
   "step": 100,
   "value": 1200
  },
  {
   "key": "XR",
   "label": "X/R ratio of the fault path",
   "unit": "",
   "min": 1,
   "max": 30,
   "step": 1,
   "value": 12
  },
  {
   "key": "ZB",
   "label": "Total burden, relay and wires",
   "unit": "ohm",
   "min": 0.1,
   "max": 4,
   "step": 0.05,
   "value": 0.5
  },
  {
   "key": "cls",
   "label": "CT class (1 = C100, 2 = C200, 3 = C400, 4 = C800)",
   "unit": "",
   "min": 1,
   "max": 4,
   "step": 1,
   "value": 4
  }
 ],
 "outputs": [
  {
   "key": "Is",
   "label": "Ideal secondary fault current",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "Ns",
   "label": "Saturation number",
   "unit": "",
   "digits": 1
  },
  {
   "key": "share",
   "label": "Share of the limit 20",
   "unit": "%",
   "digits": 0
  },
  {
   "key": "Zmax",
   "label": "Largest burden without saturation",
   "unit": "ohm",
   "digits": 2
  },
  {
   "key": "Imax",
   "label": "Largest fault current without saturation",
   "unit": "kA",
   "digits": 1
  }
 ],
 "assumptions": "The CT secondary is rated 5 A. A class C CT must not saturate at 20 times its rated current (100 A) into its standard burden. The standard burden in ohm is the class voltage divided by 100. CT class setting 1 is C100 with 1 ohm, 2 is C200 with 2 ohm, 3 is C400 with 4 ohm and 4 is C800 with 8 ohm. The rule for no saturation is (1 + X/R) times If times Zb at or below 20. Here If is the fault current divided by the CT primary rating, and Zb is the total burden divided by the standard burden. The moving picture assumes 60 Hz, a fault current with full DC offset, a resistive burden, no flux in the core at the start, and iron that stops at a sharp limit.",
 "steps": [
  {
   "title": "Secondary current",
   "text": "The CT ratio scales the fault current down to a 5 A base. This is the current a perfect CT would give.",
   "tex": "I_s=5\\cdot\\frac{1000\\,I_F}{I_p}",
   "key": "Is"
  },
  {
   "title": "Saturation number",
   "text": "Multiply the DC offset factor, the fault current ratio and the burden ratio.",
   "tex": "N_s=\\left(1+\\frac{X}{R}\\right)\\cdot\\frac{1000\\,I_F}{I_p}\\cdot\\frac{Z_B}{Z_{std}}",
   "key": "Ns"
  },
  {
   "title": "Share of the limit",
   "text": "Compare the number with 20. Above 100 percent, saturation is expected.",
   "tex": "s=\\frac{N_s}{20}\\times 100",
   "key": "share"
  },
  {
   "title": "Largest burden",
   "text": "Set the number to 20 and solve for the burden in ohm.",
   "tex": "Z_{max}=\\frac{20\\,Z_{std}}{\\left(1+\\frac{X}{R}\\right)\\frac{1000\\,I_F}{I_p}}",
   "key": "Zmax"
  },
  {
   "title": "Largest fault current",
   "text": "Set the number to 20 again and solve for the fault current in kA.",
   "tex": "I_{max}=\\frac{20\\,I_p}{1000\\left(1+\\frac{X}{R}\\right)\\frac{Z_B}{Z_{std}}}",
   "key": "Imax"
  }
 ],
 "plot": {
  "x": "IF",
  "y": "Zmax"
 },
 "cases": [
  {
   "name": "Clean copy",
   "set": {
    "IF": 12,
    "Ip": 1200,
    "XR": 12,
    "ZB": 0.5,
    "cls": 4
   },
   "text": "The C800 CT uses about 41 percent of its limit."
  },
  {
   "name": "Just inside the limit",
   "set": {
    "IF": 12,
    "Ip": 1200,
    "XR": 12,
    "ZB": 1.2,
    "cls": 4
   },
   "text": "A larger burden brings the number to 19.5, just below 20."
  },
  {
   "name": "CT class too small",
   "set": {
    "IF": 12,
    "Ip": 1200,
    "XR": 12,
    "ZB": 0.5,
    "cls": 1
   },
   "text": "The same fault with a C100 CT gives 65, more than three times the limit."
  }
 ],
 "verdict": [
  {
   "when": [
    "Ns",
    ">",
    20
   ],
   "text": "The CT is expected to saturate, so the relay sees too little current.",
   "tone": "bad"
  },
  {
   "when": [
    "share",
    ">",
    80
   ],
   "text": "No saturation is expected, but less than a fifth of the limit is left.",
   "tone": "ok"
  },
  {
   "text": "No saturation is expected, and there is margin left.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Leaving out the factor 1 + X/R. The DC offset can make the flux many times larger.",
  "Using the burden in ohm directly in the rule. It must first be divided by the standard burden of the CT class.",
  "Counting only the relay and forgetting the wires. Both are part of the total burden."
 ],
 "limits": "Flux left in the core from an earlier fault is not included, and it can make saturation come sooner. The rule tells if saturation is expected, but not how much current the relay still gets. The moving picture is a simplified model, because real iron saturates gradually."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
// v.cls is an index: 1=C100, 2=C200, 3=C400, 4=C800.
// NOT FULLY FIXED HERE: the slider label now explains each position, but the value itself still reads 1 to 4.
// The META format has no field for value names. To show 'C800' as the value, the page code that prints
// the slider value must use ['C100','C200','C400','C800'][value-1] for the input 'cls'.
const idx=Math.min(4,Math.max(1,Math.round(v.cls)))-1;
const Zstd=[1,2,4,8][idx];
const If=v.IF*1000/v.Ip;
const Zb=v.ZB/Zstd;
const f=1+v.XR;
const Is=5*If;
const Ns=f*If*Zb;
const share=Ns/20*100;
const Zmax=20*Zstd/(f*If);
const Imax=20*v.Ip/(f*Zb)/1000;
return {Is,Ns,share,Zmax,Imax};
};

window.PROJECT.model=function(k,v,o){
k.view(0.85,0.42,1);
const ct=k.group(-1.4,0.25,0);
k.pipe(1.3,0.85,0.5,'steel',0,0,0,'z',ct);
const nT=18;
for(let i=0;i<nT;i++){
  const g=k.group(0,0,0,ct); g.rotation.z=(-2+i*114/(nT-1))*Math.PI/180;
  k.tube([[0.78,0,-0.2],[0.78,0,0.2],[0.86,0,0.31],[1.29,0,0.31],[1.37,0,0.2],[1.37,0,-0.2],[1.29,0,-0.31],[0.86,0,-0.31],[0.78,0,-0.2]],0.034,'copper',g);
}
for(let i=0;i<18;i++){
  const g=k.group(0,0,0,ct); g.rotation.z=(185+10*i)*Math.PI/180;
  k.box(0.82,0.28,0.9,'black',1.1,0,0,g);
}
k.cyl(0.4,3.9,'copper',0,0,0,'z',ct);
k.pipe(0.5,0.4,1.7,'rubber',0,0,0,'z',ct);
for(const s of [-1,1]){
  k.box(0.7,0.2,0.75,'copper',0,0,s*2.2,ct);
  for(const x of [-0.18,0.18]) for(const z of [2.12,2.4]) k.cyl(0.06,0.36,'steel',x,0,s*z,'y',ct);
}
k.pipe(0.5,0.4,0.25,'steel',0,0,-1.45,'z',ct);
k.cyl(0.16,1.4,'white',-1.4,-0.88,-1.45,'y');
for(let i=0;i<5;i++) k.cone(0.29,0.18,0.1,'white',-1.4,-1.3+i*0.23,-1.45,'y');
k.cyl(0.34,0.1,'darkSteel',-1.4,-1.53,-1.45,'y');
for(const x of [-2.1,-0.7]){
  k.box(0.4,0.7,0.6,'steel',x,-1.25,0);
  k.box(0.6,0.08,1.1,'steel',x,-1.54,0);
  for(const z of [-0.43,0.43]) k.cyl(0.06,0.12,'darkSteel',x,-1.46,z,'y');
}
k.box(0.34,0.6,0.6,'black',0.2,-0.1,0);
for(const z of [-0.15,0.15]){
  k.cyl(0.055,0.24,'brass',0.45,-0.1,z,'x');
  k.cyl(0.09,0.05,'brass',0.4,-0.1,z,'x');
  k.tube([[-0.05,0.33,z],[0.08,0.32,z],[0.2,0.18,z]],0.034,'copper');
}
const wire=(s,z)=>[0.5+1.37*s,-0.1-0.2*s-1.2*s*(1-s),z];
for(const z of [-0.15,0.15]){
  const pts=[]; for(let i=0;i<=12;i++) pts.push(wire(i/12,z));
  k.tube(pts,0.04,z>0?'red':'black');
}
k.box(1.8,0.28,1.1,'darkSteel',2.7,-1.44,0);
k.box(1.5,1.9,0.8,'grey',2.7,-0.35,0);
k.box(1.36,1.74,0.05,'black',2.7,-0.35,0.42);
k.box(0.86,0.4,0.04,'glow:#8fe0b0',2.58,0.2,0.46);
for(let i=0;i<5;i++) k.sphere(0.04,i===0?'glow:#4be07a':'red',3.22,0.36-i*0.1,0.46);
for(let r=0;r<2;r++) for(let c=0;c<4;c++) k.box(0.16,0.1,0.05,'white',2.25+c*0.24,-0.2-r*0.18,0.46);
k.box(1.2,0.34,0.06,'grey',2.7,-0.86,0.46);
for(let i=0;i<6;i++) k.cyl(0.055,0.05,'brass',2.2+i*0.2,-0.86,0.51,'z');
for(const x of [2.08,3.32]) for(const y of [-1.14,0.45]) k.cyl(0.035,0.05,'steel',x,y,0.45,'z');
k.box(0.1,0.4,0.6,'black',1.92,-0.3,0);
for(const z of [-0.15,0.15]) k.cyl(0.055,0.16,'brass',1.84,-0.3,z,'x');
k.box(6.8,0.2,2.7,'concrete',0.3,-1.68,-0.5);
const nS=7;
const cur=[-0.15,0.15].map(z=>({z,d:k.dots(nS,0.062,'glow:#ffd24a')}));
const core=k.label('Iron core',-2.28,0.87,0.25);
k.label('Secondary winding',-0.77,1.15,0.34);
k.label('Primary conductor',-1.4,0.65,1.5);
k.label('Relay',2.7,0.6,0);
const lab=k.label('',1.18,-0.5,0.15);
const names=['C100','C200','C400','C800'];
return (t,v,o)=>{
  const amp=o.Ns>20?0.06:0.2;
  cur.forEach((w,j)=>w.d.forEach((d,i)=>{
    const s=(((i+0.5)/nS+(j?1:-1)*amp*Math.cos(t*2))%1+1)%1;
    const q=wire(s,w.z); d.position.set(q[0],q[1],q[2]);
  }));
  core.write('Iron core, '+names[Math.min(4,Math.max(1,Math.round(v.cls)))-1]+' CT');
  lab.write('Ideal current '+fmt(o.Is,1)+' A');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const sat=o.Ns>20, top=90, bot=240, ic=sat?C.c:C.ink;
const names=['C100','C200','C400','C800'];
const name=names[Math.min(4,Math.max(1,Math.round(v.cls)))-1];
const coil=(x,col,left)=>{
  ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=2.5;
  for(let i=0;i<4;i++){ctx.beginPath(); ctx.arc(x,120+30*i,15,-Math.PI/2,Math.PI/2,left); ctx.stroke();}
  ctx.restore();
  line(x,top,x,105,col,2.5); line(x,225,x,bot,col,2.5);
};
line(110,66,110,264,C.copper,7);
arrow(110,215,110,150,C.a,4);
text('Fault current '+fmt(v.IF,1)+' kA',30,48,C.a,17);
coil(160,C.ink,true);
line(160,top,500,top,C.ink,2.5); line(160,bot,500,bot,C.ink,2.5);
arrow(205,top,260,top,C.b,4);
text('Ideal copy '+fmt(o.Is,1)+' A',180,76,C.b,17);
coil(340,ic,false);
line(362,106,362,224,ic,2); line(368,106,368,224,ic,2);
circle(340,top,4,'none',C.ink); circle(340,bot,4,'none',C.ink);
text('Iron core',324,171,sat?C.c:C.dim,17,'right');
line(500,top,500,125,C.ink,2.5); line(500,205,500,bot,C.ink,2.5);
box(484,125,32,80,C.ink,'none',0);
text('Burden',530,160,C.ink,17);
text(fmt(v.ZB,2)+' ohm',530,183,C.ink,17);
text('Saturation number '+fmt(o.Ns,1)+' with a '+name+' CT',60,300,C.ink,18);
box(60,320,520,24,'none','#e3e6ea',0);
box(60,320,Math.max(2,520*Math.min(1,o.Ns/40)),24,'none',sat?C.c:C.d,0);
line(320,313,320,353,C.ink,2.5);
text('Limit 20',320,375,C.ink,17,'center');
text('40 or more',580,375,C.dim,16,'right');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cycles=12, n=1440, end=cycles*2*Math.PI, dth=end/n;
const kf=o.Ns/(1+v.XR);
const x0=30, x1=610, yF=135, sF=65/20, yI=333, sI=42;
const ideal=[], real=[], flux=[];
let lam=0, satAt=-1;
for(let i=0;i<=n;i++){
  const th=i*dth, ip=Math.exp(-th/v.XR)-Math.cos(th);
  let next=lam+kf*ip*dth;
  if(next>20){next=20; if(satAt<0) satAt=th;}
  if(next<-20) next=-20;
  const is=(next-lam)/(kf*dth);
  lam=next;
  const x=x0+(x1-x0)*i/n;
  ideal.push([x,yI-sI*ip]); real.push([x,yI-sI*is]); flux.push([x,yF-sF*lam]);
}
const p=Math.min(1,(t%9)/7.5), m=Math.max(2,Math.round(p*n));
let msg='The flux stays below the limit of the iron', col=C.d;
if(satAt>=0){msg='The iron reaches its limit after '+fmt(satAt/(2*Math.PI*60)*1000,1)+' ms'; col=C.c;}
else if(o.Ns>20){msg='The flux is still rising towards the limit'; col=C.a;}
text(msg,320,34,col,19,'center');
text('Flux in the iron',30,61,C.a,17);
text('Limit of the iron',610,61,C.c,17,'right');
line(x0,70,x1,70,C.c,2);
line(x0,yF,x1,yF,C.grid,1.5);
path(flux.slice(0,m+1),C.a,2.5);
text('Current to the relay',30,232,C.b,17);
text('Perfect copy',610,232,C.dim,17,'right');
line(x0,yI,x1,yI,C.grid,1.5);
const a=ideal.slice(0,m+1), b=real.slice(0,m+1);
path(a.concat(b.slice().reverse()),'none',0,'rgba(214,64,52,0.22)');
path(ideal,C.dim,1);
path(b,C.b,2.5);
const e=Math.min(m,n);
circle(flux[e][0],flux[e][1],5,'none',C.a);
circle(real[e][0],real[e][1],5,'none',C.b);
text('12 cycles at 60 Hz, 0.2 s in total',320,400,C.dim,16,'center');
};
