window.PROJECT={
 "title": "Decay heat: cooling a reactor after shutdown",
 "summary": "A reactor that is switched off still makes heat. This page shows how much heat is left, how slowly it fades, and how much water it could boil away.",
 "hero": {
  "title": "The cooling loop",
  "text": "The vessel is cut open to show the fuel and the inserted control rods. Follow the orange pipe from the vessel, through the pump, to the heat exchanger, and the blue pipe back. Green pipes carry the separate cooling water, and clear sections show the water moving. This is a simplified loop and is not to scale."
 },
 "drawing": {
  "title": "Where the heat goes",
  "text": "Cooled water enters at the side, flows down between the vessel wall and the inner barrel, then turns and rises through the fuel. It leaves as hot water and gives its heat to a separate stream, shown in green, in the heat exchanger."
 },
 "motion": {
  "title": "The heat fades but does not stop",
  "text": "The circle is a cut through a fuel rod, and each flash stands for radioactive decay. The time axis is logarithmic, so minutes and months fit in one picture. The curve starts 36 seconds after shutdown, and the orange ring marks the chosen time."
 },
 "graph": {
  "title": "A longer run leaves more heat",
  "text": "This curve shows the decay heat at the chosen time after shutdown, for runs from 1 to 700 days at power. It climbs fastest at first and then flattens. The fade over time is shown on the logarithmic axis in the moving picture."
 },
 "inputs": [
  {
   "key": "P0",
   "label": "Reactor heat before shutdown",
   "unit": "MW",
   "min": 300,
   "max": 4000,
   "step": 1,
   "value": 2776
  },
  {
   "key": "run",
   "label": "Time at power",
   "unit": "days",
   "min": 1,
   "max": 700,
   "step": 1,
   "value": 365
  },
  {
   "key": "after",
   "label": "Time after shutdown",
   "unit": "h",
   "min": 0.01,
   "max": 2000,
   "step": 0.01,
   "value": 1
  },
  {
   "key": "Tw",
   "label": "Cooling water temperature",
   "unit": "°C",
   "min": 5,
   "max": 60,
   "step": 1,
   "value": 20
  }
 ],
 "outputs": [
  {
   "key": "pct",
   "label": "Decay heat, share of full power",
   "unit": "%",
   "digits": 3
  },
  {
   "key": "Pd",
   "label": "Decay heat",
   "unit": "MW",
   "digits": 2
  },
  {
   "key": "boil",
   "label": "Water boiled away per hour",
   "unit": "t/h",
   "digits": 1
  },
  {
   "key": "kettles",
   "label": "Kettles of 2 kW making the same heat",
   "unit": "thousand",
   "digits": 2
  }
 ],
 "assumptions": "The Way-Wigner formula is used with the constants 0.066 and 0.2, and with both times in seconds. It is an approximation for about 10 seconds to 100 days after shutdown. The reactor ran at constant full power before shutdown. Water heats up to 100 °C at normal air pressure with a specific heat of 4.19 kJ/(kg·K), and boiling it takes 2257 kJ/kg. All the decay heat goes into the water. One kettle uses 2 kW. One day is 86400 seconds and one hour is 3600 seconds.",
 "steps": [
  {
   "title": "Share of full power",
   "text": "Here t is the time after shutdown and T is the time at power, both in seconds.",
   "tex": "p=100\\times 0.066\\left(t^{-0.2}-(t+T)^{-0.2}\\right)",
   "key": "pct"
  },
  {
   "title": "Decay heat",
   "text": "Multiply the share by the reactor heat before shutdown.",
   "tex": "P_d=\\frac{p}{100}\\,P_0",
   "key": "Pd"
  },
  {
   "title": "Water boiled away",
   "text": "The heat first warms the water to 100 °C and then turns it into steam. The factor 3.6 changes kg/s to tonnes per hour.",
   "tex": "m_h=3.6\\times\\frac{1000\\,P_d}{4.19\\,(100-T_w)+2257}",
   "key": "boil"
  },
  {
   "title": "Kettles",
   "text": "Divide the heat in kW by 2 kW per kettle, then by 1000 to count in thousands.",
   "tex": "n=\\frac{1000\\,P_d}{2\\times 1000}",
   "key": "kettles"
  }
 ],
 "plot": {
  "x": "run",
  "y": "pct"
 },
 "cases": [
  {
   "name": "First minutes",
   "set": {
    "run": 365,
    "after": 0.05
   },
   "text": "Three minutes after shutdown, the fuel still makes about 2 percent of full power."
  },
  {
   "name": "One day later",
   "set": {
    "run": 365,
    "after": 24
   },
   "text": "After one day, the heat is down to about 0.5 percent of full power."
  },
  {
   "name": "After 80 days",
   "set": {
    "run": 365,
    "after": 1920
   },
   "text": "The share is below 0.1 percent, but the fuel still gives off heat."
  }
 ],
 "verdict": [
  {
   "when": [
    "pct",
    ">",
    1
   ],
   "text": "The fuel still makes more than 1 percent of full power, so cooling must keep running.",
   "tone": "bad"
  },
  {
   "when": [
    "boil",
    ">=",
    1
   ],
   "text": "The heat has dropped, but it could still boil away at least 1 tonne of water every hour.",
   "tone": "bad"
  },
  {
   "text": "The heat could boil away less than 1 tonne of water per hour, but it has not stopped.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Putting hours or days into the formula. Both times must be in seconds.",
  "Leaving out the time at power. A short run leaves less decay heat than a long one.",
  "Thinking that control rods stop all the heat. They stop the chain reaction, but the fission products keep decaying."
 ],
 "limits": "The formula is a simple approximation. It does not replace a detailed calculation for a real fuel load. Right after shutdown the real value is about 6 to 7 percent of full power, but this page starts 36 seconds later. The boiling result shows what would happen if boiling water were the only way to remove the heat. In normal cooling, pumps and heat exchangers carry the heat away, and backup power can keep the pumps running."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
// NOTE FOR THE PAGE OWNER: the half-width chart is NOT fixed here. Its width is set by the page template,
// and none of these sections has a setting for it. Make the chart container full width or centre it there.
// The equations in steps 3 and 4 are unchanged and still need a full-page capture to confirm them.
const t=v.after*3600, T=v.run*86400;
const pct=100*0.066*(Math.pow(t,-0.2)-Math.pow(t+T,-0.2));
const Pd=pct/100*v.P0;
const boil=3.6*Pd*1000/(4.19*(100-v.Tw)+2257);
const kettles=Pd*1000/2/1000;
return {pct,Pd,boil,kettles};
};

window.PROJECT.model=function(k,v,o){
k.view(0.25,0.3,1);
const vx=-2, px=0.25, hy=-0.45, hotY=0.5, backY=0, lowY=-1.4;
const HOT='glow:#d94a00';
k.box(8,0.2,2.4,'concrete',0,-2,0);
// vessel, cut open at the front
k.pipe(0.92,0.72,0.65,'concrete',vx,-1.575,0,'y');
const low=k.sphere(0.85,'steel',vx,-1.1,0); low.scale.set(1,0.55,1);
const ns=26, span=2*Math.PI-2.2;
for(let i=0;i<ns;i++){
  const a=0.3+1.1+span*i/(ns-1);
  const s=k.box(0.15,2.2,0.12,'steel',vx+0.8*Math.sin(a),0,0.8*Math.cos(a));
  s.rotation.y=a;
}
k.pipe(1,0.74,0.16,'darkSteel',vx,1.15,0,'y');
k.cyl(1,0.14,'steel',vx,1.31,0,'y');
const head=k.sphere(0.84,'steel',vx,1.36,0); head.scale.set(1,0.6,1);
for(let i=0;i<18;i++){const a=i*2*Math.PI/18; k.cyl(0.04,0.5,'black',vx+0.92*Math.cos(a),1.26,0.92*Math.sin(a),'y');}
// core
k.cyl(0.7,0.07,'darkSteel',vx,-0.6,0,'y');
const hot=[];
for(let i=-2;i<=2;i++) for(let j=-2;j<=2;j++){
  if(Math.abs(i)===2&&Math.abs(j)===2) continue;
  const x=vx+i*0.23, z=j*0.23;
  if((i+j)%2===0){
    k.box(0.17,0.95,0.17,'grey',x,-0.09,z);
    for(const y of [-0.45,-0.09,0.27]) k.box(0.19,0.05,0.19,'darkSteel',x,y,z);
  } else hot.push(k.cyl(0.08,0.95,'glow:#ffb066',x,-0.09,z,'y'));
}
// control rods and drives
for(const q of [[0,0],[0.3,0],[-0.3,0],[0,0.3],[0,-0.3]]){
  k.cyl(0.025,1.1,'black',vx+q[0],0.6,q[1],'y');
  k.cyl(0.07,0.6,'grey',vx+q[0],2.0,q[1],'y');
  k.cyl(0.09,0.08,'darkSteel',vx+q[0],2.32,q[1],'y');
}
// solid pipe runs with round elbows, flanged joints and clear sections
const run=(pts,m,win)=>{
  const R=0.24, last=pts.length-1, track=[pts[0]];
  const dir=i=>{const a=pts[i-1], b=pts[i], d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]); return {d,u:a.map((n,j)=>(b[j]-n)/d)};};
  for(let i=1;i<=last;i++){
    const a=pts[i-1], b=pts[i], g=dir(i), u=g.u;
    const s=i>1?R:0, e=i<last?g.d-R:g.d;
    const ax=Math.abs(u[0])>0.5?'x':'y';
    const at=f=>a.map((n,j)=>n+u[j]*f);
    const part=(f0,f1,r,mat)=>{const c=at((f0+f1)/2); k.cyl(r,f1-f0,mat,c[0],c[1],c[2],ax);};
    const flange=f=>part(f-0.035,f+0.035,0.21,'darkSteel');
    if(win.includes(i)){
      const w0=s+0.28*(e-s), w1=s+0.72*(e-s);
      part(s,w0,0.15,m); part(w1,e,0.15,m);
      part(w0,w1,0.08,m); part(w0,w1,0.145,'glass');
      flange(w0); flange(w1);
    } else part(s,e,0.15,m);
    if(i>1) flange(s);
    if(i<last) flange(e);
    track.push(at(e));
    if(i<last){
      const w=dir(i+1).u, arc=[];
      for(let n=0;n<=6;n++){
        const q=n*Math.PI/12;
        arc.push(b.map((c,j)=>c-u[j]*R+w[j]*R-w[j]*R*Math.cos(q)+u[j]*R*Math.sin(q)));
      }
      k.tube(arc,0.15,m);
      for(let n=1;n<=6;n++) track.push(arc[n]);
    }
  }
  return track;
};
const suction=run([[vx+0.78,hotY,0],[px-0.3,hotY,0]],HOT,[1]);
const discharge=run([[px+0.3,hotY,0],[1.41,hotY,0],[1.41,0,0]],HOT,[1]);
const back=run([[1.41,-0.9,0],[1.41,lowY,0],[-0.7,lowY,0],[-0.7,backY,0],[vx+0.78,backY,0]],'blue',[2,3]);
const coolOut=run([[2,0,0],[2,0.55,0],[3.64,0.55,0]],'green',[2]);
const coolIn=run([[3.64,lowY,0],[2.7,lowY,0],[2.7,-0.9,0]],'green',[1]);
// bolted end flanges of the cooling water pipes
for(const y of [0.55,lowY]){
  k.cyl(0.25,0.1,'darkSteel',3.72,y,0,'x');
  for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.025,0.16,'steel',3.72,y+0.2*Math.cos(a),0.2*Math.sin(a),'x');}
}
k.cyl(0.06,0.36,'grey',3.55,-1.72,0,'y');
k.box(0.3,0.05,0.3,'darkSteel',3.55,-1.875,0);
// valve on the return pipe
k.sphere(0.21,'steel',0.86,lowY,0);
k.cyl(0.035,0.36,'steel',0.86,lowY+0.24,0,'y');
k.ring(0.15,0.025,'red',0.86,lowY+0.42,0,'y');
k.box(0.28,0.025,0.03,'red',0.86,lowY+0.42,0);
// vertical pump with the motor on top, on a steel frame
k.cyl(0.34,0.36,'darkSteel',px,hotY,0,'y');
k.cyl(0.26,0.06,'steel',px,hotY+0.2,0,'y');
for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.022,0.06,'black',px+0.22*Math.cos(a),hotY+0.25,0.22*Math.sin(a),'y');}
const shaft=k.group(px,0.84,0);
k.cyl(0.05,0.24,'steel',0,0,0,'y',shaft);
k.cyl(0.12,0.07,'darkSteel',0,0,0,'y',shaft);
for(let i=0;i<4;i++){const a=i*Math.PI/2; k.cyl(0.025,0.11,'brass',0.085*Math.cos(a),0,0.085*Math.sin(a),'y',shaft);}
for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2; k.cyl(0.028,0.24,'steel',px+0.2*Math.cos(a),0.84,0.2*Math.sin(a),'y');}
k.cyl(0.26,0.8,'grey',px,1.35,0,'y');
for(let i=0;i<14;i++){const a=i*2*Math.PI/14; const f=k.box(0.025,0.64,0.05,'grey',px+0.27*Math.sin(a),1.35,0.27*Math.cos(a)); f.rotation.y=a;}
k.cyl(0.29,0.06,'darkSteel',px,0.97,0,'y');
k.cyl(0.28,0.08,'darkSteel',px,1.78,0,'y');
k.box(0.2,0.16,0.14,'darkSteel',px,1.3,0.33);
k.box(0.95,0.1,0.9,'steel',px,0.27,0);
for(const x of [-0.4,0.4]) for(const z of [-0.36,0.36]){
  k.box(0.08,2.12,0.08,'steel',px+x,-0.84,z);
  k.box(0.18,0.04,0.18,'darkSteel',px+x,-1.88,z);
}
// heat exchanger with U-shaped tubes
k.cyl(0.5,0.42,'steel',1.41,hy,0,'x');
const capL=k.sphere(0.5,'steel',1.2,hy,0); capL.scale.set(0.4,1,1);
const capR=k.sphere(0.5,'steel',3.12,hy,0); capR.scale.set(0.4,1,1);
k.pipe(0.5,0.47,1.3,'glass',2.37,hy,0,'x');
for(const x of [1.67,3.07]){
  k.cyl(0.6,0.1,'darkSteel',x,hy,0,'x');
  for(let i=0;i<12;i++){const a=i*Math.PI/6; k.cyl(0.03,0.18,'black',x,hy+0.55*Math.cos(a),0.55*Math.sin(a),'x');}
}
for(const z of [-0.28,-0.14,0,0.14,0.28]) for(const r of [0.12,0.22,0.32]){
  const u=[[1.7,hy+r,z],[2.17,hy+r,z],[2.65,hy+r,z]];
  for(let n=1;n<6;n++){const q=n*Math.PI/6; u.push([2.65+r*Math.sin(q),hy+r*Math.cos(q),z]);}
  u.push([2.65,hy-r,z],[2.17,hy-r,z],[1.7,hy-r,z]);
  k.tube(u,0.03,'copper');
}
for(const x of [2.0,2.3,2.6]) k.cyl(0.44,0.03,'steel',x,hy,0,'x');
k.box(0.16,1.05,0.75,'grey',2,-1.375,0);
for(const z of [-0.32,0.32]) k.box(0.12,1.05,0.12,'grey',3.07,-1.375,z);
// moving water, seen in the clear sections
const walker=pts=>{
  const L=[0];
  for(let i=1;i<pts.length;i++) L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));
  const len=L[L.length-1];
  return {len,at:f=>{
    const s=f*len;
    let i=1;
    for(let m=1;m<L.length-1;m++) if(L[m]<s) i=m+1;
    const q=(s-L[i-1])/(L[i]-L[i-1]);
    return pts[i-1].map((n,j)=>n+(pts[i][j]-n)*q);
  }};
};
const flows=[suction,discharge,back,coolIn,coolOut].map(q=>{
  const w=walker(q); return {w,d:k.dots(Math.max(4,Math.round(w.len/0.28)),0.1,'white')};
});
const rise=k.dots(18,0.035,'water');
// labels, each with a dot on its own part
const tag=(s,x,y,z)=>{k.sphere(0.05,'black',x,y,z); return k.label(s,x,y,z);};
const heat=tag('',vx-0.23,0,0.56);
tag('Cooling pump',px+0.3,1.5,0);
tag('Cooling water out',3.79,0.55,0);
tag('Heat exchanger',3.33,hy,0);
tag('Cooling water in',3.79,lowY,0);
return (t,v,o)=>{
  shaft.rotation.y=t*5;
  const g=0.45+0.55*Math.min(1,Math.sqrt(Math.max(0,o.pct)/3));
  hot.forEach(h=>h.scale.set(g,1,g));
  flows.forEach(f=>f.d.forEach((d,i)=>{const p=f.w.at((t*0.45/f.w.len+i/f.d.length)%1); d.position.set(p[0],p[1],p[2]);}));
  rise.forEach((d,i)=>{const s=(t*0.3+i*0.381)%1; d.position.set(vx-0.5+(i%6)*0.2,-0.5+1.2*s,0.6+0.03*Math.sin(i*5));});
  heat.write('Fuel: '+fmt(o.Pd,1)+' MW');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
// vessel and water
box(50,100,160,250,C.ink,C.steel,60);
box(62,112,136,226,C.ink,C.water,50);
// control rod housings on the vessel head
for(const x of [104,156]){
  box(x-6,48,12,70,C.ink,C.paper,3);
  box(x-8,94,16,8,C.ink,C.steel,1);
}
// inner barrel that separates the downward flow from the fuel
line(62,165,90,165,C.ink,3);
line(170,165,198,165,C.ink,3);
line(90,165,90,300,C.ink,3);
line(170,165,170,300,C.ink,3);
// fuel, support plates and control rods
for(const x of [97,111,149,163]) box(x-4,215,8,75,C.ink,C.a,1);
line(90,295,118,295,C.ink,4);
line(142,295,170,295,C.ink,4);
for(const x of [104,156]) line(x,60,x,284,C.ink,3);
// hot pipe to the pump and heat exchanger
path([[166,180],[320,180]],C.c,6);
path([[370,180],[430,180]],C.c,6);
arrow(225,180,295,180,C.c,5);
arrow(380,180,422,180,C.c,5);
// return pipe into the gap beside the barrel
path([[430,250],[184,250]],C.b,6);
arrow(390,250,290,250,C.b,5);
// down the gap, under the barrel, up through the fuel
arrow(184,250,184,302,C.b,4);
arrow(76,235,76,302,C.b,4);
arrow(174,320,142,320,C.b,4);
arrow(86,320,118,320,C.b,4);
arrow(130,314,130,190,C.c,5);
// pump
circle(345,180,26,C.ink,C.paper);
path([[330,159],[371,180],[330,201]],C.ink,2);
// heat exchanger with a U-shaped tube
box(430,145,150,130,C.ink,C.paper,4);
path([[430,180],[448,180],[458,164],[478,196],[498,164],[518,196],[528,180],[550,180],[550,250],[528,250],[518,234],[498,266],[478,234],[458,266],[448,250],[430,250]],C.ink,2.5);
arrow(565,335,565,277,C.d,4);
arrow(565,143,565,96,C.d,4);
// labels
text('Control rods inserted',225,80,C.ink,16);
line(219,75,166,75,C.dim,1.5);
text('Fuel decay heat '+fmt(o.Pd,1)+' MW',130,382,C.a,16,'center');
text('Hot water',222,164,C.c,16);
text('Pump',345,229,C.ink,16,'center');
text('Cooled water returns',320,278,C.b,16,'center');
text('Heat exchanger',425,300,C.ink,16);
text('Cooling water out',618,84,C.d,16,'right');
text('Cooling water in',618,358,C.d,16,'right');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const a=36, b=7.2e6, T=v.run*86400, span=Math.log(b/a);
const f=s=>6.6*(Math.pow(s,-0.2)-Math.pow(s+T,-0.2));
const X=s=>270+330*Math.log(s/a)/span, Y=p=>330-220*p/3.2;
const now=a*Math.exp(span*Math.min(1,(t%12)/10)), p=f(now);
text('Decay heat after shutdown',320,42,C.ink,20,'center');
// fuel rod cross-section
circle(130,190,94,C.ink,C.steel);
circle(130,190,85,C.ink,'#e9e4da');
const pos=i=>{const r=76*Math.sqrt((i+0.5)/60), q=i*2.39996; return [130+r*Math.cos(q),190+r*Math.sin(q)];};
for(let i=0;i<60;i++){const c=pos(i); circle(c[0],c[1],4,'none','#a9a59c');}
const n=Math.max(1,Math.min(14,Math.round(14*p/3)));
for(let i=0;i<n;i++){
  const s=t*0.8+i*0.37, cyc=Math.floor(s), q=s-cyc, c=pos((i*11+cyc*17)%60);
  ctx.save(); ctx.globalAlpha=1-q;
  circle(c[0],c[1],5,'none',C.a);
  circle(c[0],c[1],5+7*q,C.a,'none');
  ctx.restore();
}
// heat curve on a logarithmic time axis
text('Share of full power (%)',246,88,C.dim,16);
for(let i=0;i<=3;i++){
  if(i>0) line(270,Y(i),600,Y(i),C.grid,1);
  line(264,Y(i),270,Y(i),C.ink,2);
  text(String(i),258,Y(i)+5,C.dim,16,'right');
}
const all=[], done=[];
for(let i=0;i<=80;i++){
  const s=a*Math.exp(span*i/80), c=[X(s),Y(f(s))];
  all.push(c); if(s<now) done.push(c);
}
done.push([X(now),Y(p)]);
path(all,C.grid,3);
if(done.length>1) path(done,C.c,4);
line(270,330,602,330,C.ink,2);
line(270,105,270,330,C.ink,2);
for(const m of [[60,'1 min'],[3600,'1 h'],[86400,'1 day'],[2592000,'30 days']]){
  line(X(m[0]),330,X(m[0]),337,C.ink,2);
  text(m[1],X(m[0]),357,C.dim,16,'center');
}
text('Time after shutdown',435,388,C.dim,16,'center');
const ch=v.after*3600;
circle(X(ch),Y(f(ch)),9,C.a,'none');
line(X(now),Y(p),X(now),330,C.dim,1.5);
circle(X(now),Y(p),6,C.ink,C.c);
const label=now<60?fmt(now,0)+' s':now<3600?fmt(now/60,0)+' min':now<172800?fmt(now/3600,1)+' h':fmt(now/86400,0)+' days';
text('Time: '+label,130,325,C.ink,17,'center');
text('Heat: '+fmt(p,2)+' % of full power',130,357,C.c,16,'center');
};
