window.PROJECT={
 "title": "Bridge rectifier: AC to smooth DC",
 "summary": "Four diodes turn an alternating voltage into pulses of one direction, and a capacitor fills the gaps between them. This page shows how the capacitor and the load set the ripple that is left.",
 "hero": {
  "title": "The circuit board",
  "text": "The transformer on the left feeds four diodes. The tall capacitor stores charge at each voltage peak and feeds the load resistor between peaks. The moving dots show the current, slowed down."
 },
 "drawing": {
  "title": "Which diodes conduct",
  "text": "The circuit shows only the charging moments near each voltage peak, first through D1 and D3, then through D2 and D4. Between peaks, all four diodes are off and the capacitor feeds the load."
 },
 "motion": {
  "title": "Filling the gaps",
  "text": "The grey wave is the rectified voltage without a capacitor. The blue line is the voltage with the capacitor, which rises near each peak and then falls slowly until the next one."
 },
 "graph": {
  "title": "Capacitor size and ripple",
  "text": "A larger capacitor gives less ripple. The curve is steep at first and then flattens, so each extra microfarad helps less."
 },
 "inputs": [
  {
   "key": "Vs",
   "label": "Transformer output (RMS)",
   "unit": "V",
   "min": 6,
   "max": 24,
   "step": 0.5,
   "value": 12
  },
  {
   "key": "f",
   "label": "AC frequency",
   "unit": "Hz",
   "min": 50,
   "max": 400,
   "step": 10,
   "value": 50
  },
  {
   "key": "R",
   "label": "Load resistance",
   "unit": "Ω",
   "min": 50,
   "max": 1000,
   "step": 10,
   "value": 120
  },
  {
   "key": "C",
   "label": "Capacitance",
   "unit": "µF",
   "min": 220,
   "max": 4700,
   "step": 10,
   "value": 1000
  }
 ],
 "outputs": [
  {
   "key": "Vp",
   "label": "Peak output voltage",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "Vr",
   "label": "Ripple, peak to peak",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "Vdc",
   "label": "Average DC voltage",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "Idc",
   "label": "Average load current",
   "unit": "mA",
   "digits": 0
  },
  {
   "key": "rp",
   "label": "Ripple compared with average",
   "unit": "%",
   "digits": 1
  }
 ],
 "assumptions": "Each silicon diode drops a constant 0.7 V, and two diodes conduct at a time. The capacitor is assumed to discharge at a steady rate for a full half cycle. The load is a plain resistor, and the transformer and capacitor have no internal resistance.",
 "steps": [
  {
   "title": "Peak voltage",
   "text": "Change the RMS value to a peak value, then subtract two diode drops of 0.7 V each.",
   "tex": "V_p=\\sqrt{2}\\,V_s-2V_D",
   "key": "Vp"
  },
  {
   "title": "Ripple voltage",
   "text": "The capacitor is refilled twice per cycle, so the ripple frequency is 2f. Use C in farads.",
   "tex": "V_r=\\frac{V_p}{2fRC}",
   "key": "Vr"
  },
  {
   "title": "Average voltage",
   "text": "The voltage falls almost in a straight line, so the average is half the ripple below the peak.",
   "tex": "V_{dc}=V_p-\\frac{V_r}{2}",
   "key": "Vdc"
  },
  {
   "title": "Load current",
   "text": "Ohm's law gives the average current. The factor 1000 changes amperes to milliamperes.",
   "tex": "I_{dc}=\\frac{V_{dc}}{R}\\times 1000",
   "key": "Idc"
  },
  {
   "title": "Ripple share",
   "text": "Compare the peak-to-peak ripple with the average voltage.",
   "tex": "r=\\frac{V_r}{V_{dc}}\\times 100",
   "key": "rp"
  }
 ],
 "plot": {
  "x": "C",
  "y": "Vr"
 },
 "cases": [
  {
   "name": "Small capacitor",
   "set": {
    "Vs": 12,
    "f": 50,
    "R": 120,
    "C": 220
   },
   "text": "The capacitor empties quickly, so the output dips far between peaks."
  },
  {
   "name": "Large capacitor",
   "set": {
    "Vs": 12,
    "f": 50,
    "R": 120,
    "C": 4700
   },
   "text": "The output stays close to the peak and is nearly flat."
  },
  {
   "name": "Low AC voltage",
   "set": {
    "Vs": 6,
    "f": 50,
    "R": 120,
    "C": 1000
   },
   "text": "The two diode drops now take about one sixth of the AC peak."
  }
 ],
 "verdict": [
  {
   "when": [
    "rp",
    ">",
    20
   ],
   "text": "The ripple is large, and the simple formula reads too high here.",
   "tone": "bad"
  },
  {
   "when": [
    "rp",
    ">",
    10
   ],
   "text": "The ripple is noticeable, and a larger capacitor would reduce it.",
   "tone": "bad"
  },
  {
   "text": "The ripple is at most a tenth of the average voltage, so the output is fairly smooth.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Subtracting only one diode drop. In a bridge, the current always passes through two diodes.",
  "Using the AC frequency as the ripple frequency. A full-wave rectifier refills the capacitor twice per cycle.",
  "Using the RMS voltage as the peak. The peak of a sine wave is about 1.41 times larger."
 ],
 "limits": "The ripple formula works best when the ripple is small. It gives a slightly high value because the real discharge ends before the next peak. Real diode drops change with current, and transformer resistance lowers the voltage under load."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Vd=0.7;
const Vp=Math.SQRT2*v.Vs-2*Vd;
const Vr=Vp/(2*v.f*v.R*v.C*1e-6);
const Vdc=Vp-Vr/2;
const Idc=Vdc/v.R*1000;
const rp=Vr/Vdc*100;
return {Vp,Vr,Vdc,Idc,rp};
};

window.PROJECT.model=function(k,v,o){
k.view(0.15,0.72,1);
k.box(6.2,0.1,3.1,'darkSteel',0,-0.4,0);
k.box(6,0.12,2.9,'green',0,-0.06,0);
for(const x of [-2.82,2.82]) for(const z of [-1.28,1.28]){
  k.cyl(0.08,0.23,'brass',x,-0.235,z,'y');
  k.cyl(0.11,0.07,'steel',x,0.035,z,'y');
  k.box(0.15,0.02,0.035,'black',x,0.075,z);
}
const tf=k.group(-1.7,0,0); tf.scale.set(0.85,0.85,0.85);
k.box(1.75,0.1,0.95,'steel',0,0.05,0,tf);
for(let i=0;i<7;i++){
  const z=-0.3+i*0.1, m=i%2?'steel':'darkSteel';
  k.box(1.6,0.22,0.09,m,0,1.54,z,tf);
  k.box(1.6,0.22,0.09,m,0,0.26,z,tf);
  k.box(0.2,1.06,0.09,m,-0.7,0.9,z,tf);
  k.box(0.2,1.06,0.09,m,0.7,0.9,z,tf);
  k.box(0.4,1.06,0.09,m,0,0.9,z,tf);
}
for(const x of [-0.7,0.7]) for(const y of [0.26,1.54]) k.cyl(0.06,0.84,'brass',x,y,0,'z',tf);
k.cyl(0.45,1.0,'copper',0,0.9,0,'y',tf);
k.coil(0.49,0.42,11,0.018,'copper',0,1.16,0,'y',tf);
k.coil(0.48,0.42,7,0.028,'copper',0,0.64,0,'y',tf);
for(const y of [0.39,0.9,1.41]) k.pipe(0.57,0.42,0.04,'white',0,y,0,'y',tf);
function terminal(x,m){
  k.box(0.4,0.3,1.1,m,x,0.15,0);
  for(const z of [-0.27,0.27]){k.cyl(0.13,0.05,'steel',x,0.32,z,'y'); k.box(0.2,0.02,0.04,'black',x,0.35,z);}
}
terminal(-2.72,'black');
terminal(2.72,'blue');
k.tube([[-2.72,0.15,-0.27],[-2.72,0.15,-0.72],[-2.3,0.5,-0.68],[-1.85,1.0,-0.39]],0.04,'red');
k.tube([[-2.72,0.15,0.27],[-2.72,0.15,0.72],[-2.3,0.45,0.68],[-1.85,0.9,0.39]],0.04,'black');
k.tube([[-1.55,0.62,-0.39],[-1.2,0.55,-0.62],[-0.95,0.4,-0.68],[-0.84,0.02,-0.65]],0.04,'yellow');
k.tube([[-1.55,0.5,0.39],[-1.15,0.5,0.55],[-0.8,0.42,0.3],[-0.6,0.02,0]],0.04,'yellow');
const tr=(x1,z1,x2,z2)=>k.box(Math.abs(x2-x1)+0.14,0.02,Math.abs(z2-z1)+0.14,'copper',(x1+x2)/2,0.01,(z1+z2)/2);
const pad=(x,z)=>{k.cyl(0.1,0.03,'copper',x,0.02,z,'y'); k.cone(0.085,0.04,0.08,'steel',x,0.07,z,'y');};
tr(-0.84,-1.05,-0.84,1.05);
tr(-0.6,-0.35,-0.6,0.35);
for(const s of [-1,1]){
  tr(-0.84,s*1.05,-0.6,s*1.05);
  tr(0.6,s*0.35,0.6,s*1.05); tr(0.6,s*1.05,2.72,s*1.05);
  tr(1.32,s*0.25,1.32,s*1.05); tr(2.72,s*0.4,2.72,s*1.05);
}
pad(-0.84,-0.65); pad(-0.6,0);
const zs=[-1.05,-0.35,0.35,1.05], glow=[];
zs.forEach((z,i)=>{
  k.cyl(0.16,0.56,'black',0,0.25,z,'x');
  k.cyl(0.165,0.08,'white',i<2?0.17:-0.17,0.25,z,'x');
  for(const s of [-1,1]){
    k.tube([[s*0.26,0.25,z],[s*0.46,0.25,z],[s*0.57,0.2,z],[s*0.6,0.02,z]],0.04,'steel');
    pad(s*0.6,z);
  }
  glow.push(k.ring(0.18,0.03,'glow:#ff9a3c',0,0.25,z,'x'));
});
const cap=k.group(1.32,0,0);
k.cyl(0.54,1.4,'blue',0,0.76,0,'y',cap);
k.cyl(0.56,0.08,'black',0,0.05,0,'y',cap);
k.ring(0.53,0.025,'blue',0,0.2,0,'y',cap);
k.cyl(0.48,0.03,'steel',0,1.47,0,'y',cap);
k.box(0.7,0.012,0.03,'darkSteel',0,1.488,0,cap);
k.box(0.03,0.012,0.7,'darkSteel',0,1.488,0,cap);
k.box(0.2,1.2,0.04,'white',0,0.78,0.535,cap);
for(let i=0;i<4;i++) k.box(0.1,0.04,0.02,'black',0,0.38+i*0.27,0.56,cap);
k.box(0.4,0.4,1.15,'white',2.16,0.45,0);
for(const s of [-1,1]){
  k.tube([[2.16,0.45,s*0.56],[2.16,0.45,s*0.82],[2.16,0.37,s*1.0],[2.16,0.02,s*1.05]],0.04,'steel');
  pad(2.16,s*1.05);
}
const mk=pts=>{
  const L=[0]; for(let i=1;i<pts.length;i++) L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));
  return s=>{const d=s*L[L.length-1]; let i=1; for(let n=1;n<L.length-1;n++) if(L[n]<d) i=n+1;
    const q=(d-L[i-1])/(L[i]-L[i-1]); return [0,1,2].map(j=>pts[i-1][j]+(pts[i][j]-pts[i-1][j])*q);};
};
const h=0.09, up=0.5;
const across=[[0.6,h,-1.05],[1.32,h,-1.05],[1.32,h,-0.35],[1.32,h,0.35],[1.32,h,1.05],[0.6,h,1.05]];
const pathA=mk([[-0.84,h,-0.65],[-0.84,h,-1.05],[-0.6,h,-1.05],[-0.45,up,-1.05],[0.45,up,-1.05],...across,[0.6,h,0.35],[0.45,up,0.35],[-0.45,up,0.35],[-0.6,h,0.35],[-0.6,h,0]]);
const pathB=mk([[-0.6,h,0],[-0.6,h,-0.35],[-0.45,up,-0.35],[0.45,up,-0.35],[0.6,h,-0.35],...across,[0.45,up,1.05],[-0.45,up,1.05],[-0.6,h,1.05],[-0.84,h,1.05],[-0.84,h,-0.65]]);
const pathL=mk([[1.32,h,-1.05],[2.16,h,-1.05],[2.16,0.72,-0.7],[2.16,0.72,0.7],[2.16,h,1.05],[1.32,h,1.05]]);
const charge=k.dots(26,0.05,'glow:#ff9a3c');
const load=k.dots(14,0.045,'glow:#ffe08a');
k.label('Transformer',-1.7,1.4,0.2);
k.label('Four diodes',-0.2,0.3,1.19);
k.label('Smoothing capacitor',1.32,1.22,-0.25);
k.label('Load resistor',2.16,0.65,-0.4);
const out=k.label('',2.72,0.2,0.55);
return (t,v,o)=>{
  const s=0.75+0.33*Math.sqrt(v.C/4700); cap.scale.set(s,s,s);
  const c=t/2, half=Math.floor(c)%2, ph=c%1, on=ph>0.22&&ph<0.52;
  glow.forEach((g,i)=>{g.visible=on&&(half?(i===1||i===3):(i===0||i===2));});
  const P=half?pathB:pathA;
  charge.forEach((d,i)=>{d.visible=on; const p=P((t*0.25+i/charge.length)%1); d.position.set(p[0],p[1],p[2]);});
  load.forEach((d,i)=>{const p=pathL((t*0.12+i/load.length)%1); d.position.set(p[0],p[1],p[2]);});
  out.write('Output '+fmt(o.Vdc,1)+' V DC');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const top=90, bot=330, x1=200, x2=290, xc=410, xr=510, ya=170, yb=250;
const half=Math.floor(t/3)%2;
const hop=[]; for(let i=0;i<=10;i++){const a=Math.PI-i*Math.PI/10; hop.push([x1+9*Math.cos(a),yb-9*Math.sin(a)]);}
const wa=[[80,ya],[x1,ya]], wb=[[80,yb],...hop,[x2,yb]];
path(wa,C.ink,2); path(wb,C.ink,2);
line(x1,top,x1,bot,C.ink,2); line(x2,top,x2,bot,C.ink,2);
line(x1,top,xr,top,C.ink,2); line(x1,bot,xr,bot,C.ink,2);
line(xc,top,xc,203,C.ink,2); line(xc,217,xc,bot,C.ink,2);
line(xr,top,xr,175,C.ink,2); line(xr,245,xr,bot,C.ink,2);
const rev=a=>a.slice().reverse();
const outer=[[xr,top],[xr,bot]];
const loop=half?[...wb,[x2,top],...outer,[x1,bot],[x1,ya],...rev(wa)]:[...wa,[x1,top],...outer,[x2,bot],...rev(wb)];
path(loop,C.a,4);
line(xc,top,xc,203,C.a,4); line(xc,217,xc,bot,C.a,4);
box(xr-13,175,26,70,C.ink,C.paper,0);
line(xc-24,203,xc+24,203,C.ink,4); line(xc-24,217,xc+24,217,C.ink,4);
const diode=(x,y,on)=>{const c=on?C.a:C.ink;
  path([[x-14,y+12],[x+14,y+12],[x,y-12],[x-14,y+12]],c,2.5,C.paper);
  line(x-14,y-12,x+14,y-12,c,3);};
diode(x1,130,!half); diode(x2,130,!!half); diode(x2,290,!half); diode(x1,290,!!half);
for(const p of [[x1,ya],[x2,yb],[x2,top],[x2,bot],[xc,top],[xc,bot]]) circle(p[0],p[1],4,C.ink,C.ink);
ctx.strokeStyle=C.ink; ctx.lineWidth=2;
for(let i=0;i<4;i++){
  ctx.beginPath(); ctx.arc(80,ya+10+i*20,10,Math.PI/2,Math.PI*1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(38,ya+10+i*20,10,-Math.PI/2,Math.PI/2); ctx.stroke();
}
line(56,ya,56,yb,C.ink,2); line(62,ya,62,yb,C.ink,2);
line(24,ya,38,ya,C.ink,2); line(24,yb,38,yb,C.ink,2);
const L=[0]; for(let i=1;i<loop.length;i++) L.push(L[i-1]+Math.hypot(loop[i][0]-loop[i-1][0],loop[i][1]-loop[i-1][1]));
const all=L[L.length-1];
for(let n=0;n<12;n++){
  const d=((t*0.08+n/12)%1)*all; let i=1; for(let j=1;j<L.length-1;j++) if(L[j]<d) i=j+1;
  const q=(d-L[i-1])/Math.max(0.001,L[i]-L[i-1]);
  circle(loop[i-1][0]+(loop[i][0]-loop[i-1][0])*q,loop[i-1][1]+(loop[i][1]-loop[i-1][1])*q,4.5,C.a,'#ffffff');
}
text(half?'Charging, negative half cycle':'Charging, positive half cycle',320,50,C.a,20,'center');
text(fmt(v.Vs,1)+' V RMS',24,142,C.b,17);
text('D1',x1+22,136,C.ink,17);
text('D2',x2+22,136,C.ink,17);
text('D4',x1+22,296,C.ink,17);
text('D3',x2+22,296,C.ink,17);
text(fmt(v.C,0)+' µF',xc-32,216,C.ink,17,'right');
text(fmt(v.R,0)+' Ω',xr+24,216,C.ink,17);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=66, xe=600, y0=310, hgt=200, wide=135, off=t*0.35;
const Vp=Math.max(0.1,o.Vp), Y=u=>y0-hgt*Math.max(0,Math.min(1,u/Vp));
const hAt=x=>((x-x0)/wide+off)%1;
const rect=h=>Math.max(0,(Vp+1.4)*Math.abs(Math.cos(Math.PI*h))-1.4);
const dis=h=>Vp-o.Vr*h;
for(let i=0;i<=4;i++) line(x0,y0-i*50,xe,y0-i*50,C.grid,1);
const raw=[], cap=[];
for(let x=x0;x<=xe;x+=2){const h=hAt(x), r=rect(h); raw.push([x,Y(r)]); cap.push([x,Y(Math.max(r,dis(h)))]);}
path([[x0,y0],...raw,[xe,y0]],'none',0,'rgba(120,130,140,0.12)');
path(raw,C.dim,2);
ctx.save(); ctx.setLineDash([8,6]); line(x0,Y(o.Vdc),xe,Y(o.Vdc),C.d,2); line(66,390,92,390,C.d,2); ctx.restore();
path(cap,C.b,4);
line(x0,96,x0,y0,C.ink,2); line(x0,y0,xe,y0,C.ink,2);
line(x0-5,y0-hgt,x0,y0-hgt,C.ink,2); line(x0-5,y0,x0,y0,C.ink,2);
const px=336, h=hAt(px), charging=h>0.5&&rect(h)>=dis(h);
const py=Y(Math.max(rect(h),dis(h)));
line(px,py,px,y0,charging?C.a:C.b,1.5);
circle(px,py,8,C.ink,charging?C.a:C.b);
text(charging?'Diodes conduct and fill the capacitor':'The capacitor feeds the load',320,46,charging?C.a:C.b,20,'center');
text('Voltage (V)',24,84,C.ink,16);
text(fmt(o.Vp,1),x0-9,y0-hgt+6,C.ink,16,'right');
text('0',x0-9,y0+6,C.ink,16,'right');
text('Time (ms), one cycle = '+fmt(1000/v.f,1)+' ms',xe,334,C.ink,16,'right');
line(66,360,92,360,C.dim,2); text('Rectified wave',100,365,C.dim,16);
line(270,360,296,360,C.b,4); text('Capacitor voltage, ripple '+fmt(o.Vr,2)+' V',304,365,C.b,16);
text('Average '+fmt(o.Vdc,1)+' V',100,395,C.d,16);
};
