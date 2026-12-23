window.PROJECT={
 "title": "Voltage rise from a solar and battery system",
 "summary": "When a site sends solar and battery power back to the grid, the voltage at the site goes up. This page shows how much it rises, and the minimum current rating the inverter breaker needs.",
 "hero": {
  "title": "The equipment",
  "text": "Solar panels and a battery feed one inverter. Its power passes through a safety switch, a breaker panel and a meter, then travels along the service cable to the pole transformer."
 },
 "drawing": {
  "title": "One-line diagram",
  "text": "Each line stands for a full circuit. The small squares are breakers, and the box with a diagonal line is the inverter that joins the solar panels and battery to the bus."
 },
 "motion": {
  "title": "Voltage from sunrise to sunset",
  "text": "The thick line is the voltage along the cable. As the sun climbs, more power flows out and the site end lifts towards the 252 V limit."
 },
 "graph": {
  "title": "More solar, more voltage",
  "text": "The site voltage climbs steadily as solar power grows. A longer cable has more resistance, so it makes the line steeper."
 },
 "inputs": [
  {
   "key": "Ppv",
   "label": "Solar power",
   "unit": "kW",
   "min": 0,
   "max": 20,
   "step": 0.5,
   "value": 10
  },
  {
   "key": "Pb",
   "label": "Battery power (+ discharging, - charging)",
   "unit": "kW",
   "min": -8,
   "max": 8,
   "step": 0.5,
   "value": 4
  },
  {
   "key": "PL",
   "label": "Site load",
   "unit": "kW",
   "min": 0,
   "max": 15,
   "step": 0.5,
   "value": 2
  },
  {
   "key": "L",
   "label": "Cable length, one way",
   "unit": "m",
   "min": 10,
   "max": 120,
   "step": 5,
   "value": 60
  },
  {
   "key": "pf",
   "label": "Inverter power factor (absorbing)",
   "unit": "",
   "min": 0.85,
   "max": 1,
   "step": 0.01,
   "value": 0.98
  }
 ],
 "outputs": [
  {
   "key": "Pnet",
   "label": "Net power sent to the grid",
   "unit": "kW",
   "digits": 1
  },
  {
   "key": "dV",
   "label": "Voltage rise",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "V",
   "label": "Voltage at the site",
   "unit": "V",
   "digits": 1
  },
  {
   "key": "pct",
   "label": "Voltage rise in percent",
   "unit": "%",
   "digits": 2
  },
  {
   "key": "Ib",
   "label": "Minimum breaker current, not rounded",
   "unit": "A",
   "digits": 1
  }
 ],
 "assumptions": "The supply is single-phase and the transformer holds 240 V. Each cable conductor has a resistance of 0.64 Ω/km and a reactance of 0.08 Ω/km, and current flows out and back through two conductors. The load has a power factor of 1. The breaker factor is 1.25, and the breaker current is the exact result, not rounded to a standard size. The upper voltage limit is 252 V, which is 5% above 240 V. In the formulas, power is in watts and length is in kilometres.",
 "steps": [
  {
   "title": "Net power",
   "text": "Add the solar and battery power, then take away what the site uses. A negative result means the site draws power from the grid.",
   "tex": "P_{net}=P_{pv}+P_{b}-P_{L}",
   "key": "Pnet"
  },
  {
   "title": "Voltage rise",
   "text": "Power sent through the cable resistance lifts the voltage. Reactive power absorbed by the inverter lowers it a little.",
   "tex": "\\begin{gathered}\\Delta V=\\frac{P_{net}R-QX}{V_s}\\\\ R=2rL,\\quad X=2xL\\\\ Q=|P_{pv}+P_b|\\tan(\\cos^{-1}pf)\\end{gathered}",
   "key": "dV"
  },
  {
   "title": "Site voltage",
   "text": "Add the rise to the transformer voltage and compare it with the 252 V limit.",
   "tex": "V=V_s+\\Delta V",
   "key": "V"
  },
  {
   "title": "Rise in percent",
   "text": "A percentage makes it easy to compare the rise with a voltage limit.",
   "tex": "\\Delta V_{\\%}=\\frac{\\Delta V}{V_s}\\times 100",
   "key": "pct"
  },
  {
   "title": "Minimum breaker current",
   "text": "Multiply the inverter current by 1.25 to leave a 25% margin. This is the exact value, with no rounding to a standard breaker size.",
   "tex": "I_b=1.25\\,\\frac{|P_{pv}+P_b|}{V_s\\,pf}",
   "key": "Ib"
  }
 ],
 "plot": {
  "x": "Ppv",
  "y": "V"
 },
 "limits": "The voltage formula is an approximation that reads slightly high when the rise is large. It leaves out the transformer impedance, voltage changes in the wider grid and the effect of heat on the cable. A real breaker is sized from the inverter's rated current and also needs a fault current check.",
 "cases": [
  {
   "name": "Sunny, nobody home",
   "set": {
    "Ppv": 20,
    "Pb": 0,
    "PL": 0
   },
   "text": "All the solar power leaves through the cable."
  },
  {
   "name": "Long cable, full power",
   "set": {
    "Ppv": 20,
    "Pb": 8,
    "PL": 0,
    "L": 120
   },
   "text": "A long cable has twice the resistance."
  },
  {
   "name": "Battery takes the peak",
   "set": {
    "Ppv": 20,
    "Pb": -8,
    "PL": 2
   },
   "text": "The battery stores part of the solar power."
  },
  {
   "name": "Evening",
   "set": {
    "Ppv": 0,
    "Pb": 0,
    "PL": 10
   },
   "text": "Now the grid feeds the site."
  }
 ],
 "verdict": [
  {
   "when": [
    "V",
    ">",
    254
   ],
   "text": "Above 254 V. That is past the extreme limit published for a 240 V service in Ontario.",
   "tone": "bad"
  },
  {
   "when": [
    "V",
    ">",
    252
   ],
   "text": "Above the 252 V limit used on this page. The site must send less power or absorb more reactive power.",
   "tone": "bad"
  },
  {
   "when": [
    "Pnet",
    "<",
    0
   ],
   "text": "The site uses more than it makes, so its voltage falls a little.",
   "tone": "ok"
  },
  {
   "text": "The voltage stays inside the 252 V limit.",
   "tone": "ok"
  }
 ],
 "real": [
  "One published Ontario table for a 240 V service gives 250 V as the normal maximum and 254 V as the extreme maximum.",
  "New inverters can absorb reactive power when the voltage gets high. This works well for the rise across a transformer, but less well for the rise along a resistive cable."
 ],
 "mistakes": [
  "Using the cable length once. The current goes out and back, so both conductors count.",
  "Checking only the sunny hours. The evening load pulls the voltage the other way."
 ],
 "sources": [
  [
   "Synergy North, power quality and voltage",
   "https://synergynorth.ca/safety/powerquality/",
   "voltage limits for a 120/240 V service"
  ],
  [
   "NREL, IEEE 1547 voltage and reactive power",
   "https://www.nrel.gov/grid/ieee-standard-1547/voltage-reactive-power-control",
   "what modern inverters must do"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Vs=240, r=0.64, x=0.08;
const R=2*r*v.L/1000, X=2*x*v.L/1000;
const Pinv=v.Ppv+v.Pb;
const Pnet=Pinv-v.PL;
const Q=Math.abs(Pinv)*Math.tan(Math.acos(Math.min(1,v.pf)));
const dV=(Pnet*R-Q*X)*1000/Vs;
const V=Vs+dV;
const pct=dV/Vs*100;
const Ib=1.25*Math.abs(Pinv)*1000/(Vs*v.pf);
return {Pnet,dV,V,pct,Ib};
};

window.PROJECT.model=function(k,v,o){
k.view(-0.35,0.35,1);
k.box(8.2,0.2,2.8,'concrete',0,-0.1,-0.1);
const ax=2.55, wx=-3.4, px=0.6;
const arr=k.group(ax,1,0); arr.rotation.x=0.5;
for(let c=0;c<3;c++) for(let r=0;r<2;r++){
  const x=(c-1)*0.96, z=(r-0.5)*1.14;
  k.box(0.93,0.05,1.11,'steel',x,0,z,arr);
  k.box(0.87,0.02,1.05,'panel',x,0.025,z,arr);
}
for(const z of [-0.85,-0.3,0.3,0.85]) k.box(2.9,0.06,0.06,'steel',0,-0.055,z,arr);
for(const x of [-1.15,0,1.15]){
  k.box(0.07,0.08,2.1,'darkSteel',x,-0.125,0,arr);
  k.box(0.08,0.52,0.08,'steel',ax+x,0.26,0.6);
  k.box(0.08,1.24,0.08,'steel',ax+x,0.62,-0.72);
  for(const z of [0.6,-0.72]){
    k.box(0.26,0.04,0.26,'darkSteel',ax+x,0.02,z);
    for(const s of [-1,1]) k.cyl(0.02,0.05,'black',ax+x+s*0.09,0.06,z,'y');
  }
}
k.box(2.4,2.25,0.1,'wood',wx+0.75,1.15,-0.6);
for(const x of [-0.35,1.85]) k.box(0.1,2.28,0.1,'darkSteel',wx+x,1.14,-0.7);
k.box(2.6,0.05,0.5,'darkSteel',wx+0.75,2.3,-0.5);
k.box(0.6,0.85,0.26,'white',wx,1.3,-0.4);
k.box(0.62,0.06,0.28,'darkSteel',wx,1.7,-0.4);
k.box(0.26,0.14,0.02,'black',wx,1.5,-0.265);
k.box(0.2,0.09,0.01,'glow:#58d6a0',wx,1.5,-0.252);
for(let i=0;i<7;i++) k.box(0.42,0.015,0.03,'grey',wx,1.0+i*0.045,-0.262);
k.box(0.86,0.06,0.46,'darkSteel',wx,0.03,-0.3);
k.box(0.8,0.66,0.4,'white',wx,0.39,-0.3);
k.box(0.74,0.02,0.01,'darkSteel',wx,0.5,-0.097);
const leds=[];
for(let i=0;i<5;i++) leds.push(k.box(0.07,0.04,0.02,'glow:#4fd27a',wx-0.2+i*0.1,0.6,-0.095));
for(const x of [-0.12,0.12]) k.cyl(0.03,0.17,'black',wx+x,0.795,-0.38,'y');
k.box(0.28,0.5,0.2,'grey',wx+0.58,1.3,-0.45);
k.box(0.05,0.24,0.06,'red',wx+0.58,1.33,-0.33);
k.cyl(0.05,0.05,'black',wx+0.58,1.22,-0.33,'z');
k.box(0.5,0.7,0.18,'grey',wx+1.1,1.25,-0.46);
k.box(0.36,0.56,0.02,'darkSteel',wx+1.1,1.25,-0.365);
for(let i=0;i<5;i++) for(const s of [-1,1]){
  k.box(0.13,0.075,0.03,'black',wx+1.1+s*0.08,1.05+i*0.1,-0.345);
  k.box(0.04,0.03,0.03,'white',wx+1.1+s*0.05,1.05+i*0.1,-0.322);
}
const mx=wx+1.65;
k.box(0.36,0.6,0.16,'grey',mx,1.6,-0.47);
k.cyl(0.14,0.1,'white',mx,1.72,-0.35,'z');
k.ring(0.145,0.018,'steel',mx,1.72,-0.32,'z');
k.box(0.14,0.05,0.01,'black',mx,1.75,-0.297);
k.cyl(0.145,0.03,'glass',mx,1.72,-0.28,'z');
for(const g of [[0.37,0.16,1.3],[0.785,0.15,1.3],[1.41,0.14,1.4]]) k.cyl(0.035,g[1],'steel',wx+g[0],g[2],-0.45,'x');
k.cyl(0.04,0.86,'steel',mx,2.3,-0.45,'y');
k.sphere(0.08,'darkSteel',mx,2.74,-0.45);
for(const y of [2.0,2.16]) k.box(0.16,0.03,0.12,'darkSteel',mx,y,-0.5);
const dc=[[1.3,1.2,-0.62],[1.3,0.1,-0.62],[1.3,0.1,-0.3],[-2.85,0.1,-0.3],[-2.85,0.96,-0.3],[-3.1,0.96,-0.3]];
for(let i=0;i<dc.length-1;i++) k.tube([dc[i],dc[i+1]],0.03,'black');
k.cyl(0.1,3.65,'wood',px,1.825,-0.5,'y');
const ix=px+0.14;
k.box(0.1,0.1,1.3,'wood',ix,3.55,-0.5);
for(const z of [-1.05,-0.5,0.05]){
  k.cyl(0.02,0.2,'steel',ix,3.66,z,'y');
  for(let i=0;i<3;i++) k.cyl(0.075-i*0.012,0.035,'white',ix,3.68+i*0.05,z,'y');
  k.cyl(0.016,8.2,'steel',0,3.81,z,'x');
}
k.cyl(0.27,0.72,'grey',px,2.6,-0.08,'y');
k.cyl(0.29,0.05,'darkSteel',px,2.98,-0.08,'y');
k.cyl(0.28,0.04,'darkSteel',px,2.25,-0.08,'y');
for(const y of [2.4,2.8]) k.box(0.18,0.08,0.2,'darkSteel',px,y,-0.38);
k.cyl(0.035,0.28,'white',px,3.13,-0.08,'y');
for(let i=0;i<4;i++) k.cyl(0.065,0.02,'white',px,3.05+i*0.055,-0.08,'y');
k.tube([[px,3.81,0.05],[px,3.55,0.02],[px,3.26,-0.08]],0.014,'black');
const drop=[[0.26,2.75,-0.08],[-0.2,2.6,-0.17],[-0.7,2.53,-0.27],[-1.2,2.58,-0.36],[-1.7,2.74,-0.44]];
for(let j=-1;j<=1;j++){
  k.cyl(0.04,0.14,'white',px-0.3,2.75,-0.08+j*0.13,'x');
  k.tube(drop.map((p,i)=>[p[0],p[1],p[2]+j*0.13*(1-i*0.2)]),0.016,j===0?'steel':'black');
}
const ac=[[-3.1,1.3,-0.4],[-2.08,1.3,-0.4],[-2.05,1.4,-0.4],[mx,1.4,-0.4],[mx,2.74,-0.4]].concat(drop.slice().reverse());
const mk=pts=>{
  const seg=[]; let sum=0;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i]; const d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]); seg.push([a,b,d]); sum+=d;}
  return s=>{
    let q=s*sum;
    for(const e of seg){ if(q<=e[2]&&e[2]>0){const f=q/e[2]; return [0,1,2].map(n=>e[0][n]+(e[1][n]-e[0][n])*f);} q-=e[2]; }
    return pts[pts.length-1];
  };
};
const dcAt=mk(dc), acAt=mk(ac);
const dDots=k.dots(18,0.045,'glow:#ffb02e'), aDots=k.dots(18,0.045,'glow:#ffb02e');
k.label('Solar panels',3.85,1.22,-0.34);
k.label('Battery',-3.7,0.4,-0.1);
k.label('Inverter',-3.62,1.25,-0.27);
k.label('Transformer',0.82,2.6,0.08);
const lab=k.label('Site voltage',mx-0.05,1.76,-0.27);
return (t,v,o)=>{
  dDots.forEach((d,i)=>{const p=dcAt((t*0.13+i/dDots.length)%1); d.position.set(p[0],p[1],p[2]); d.visible=v.Ppv>0;});
  const out=o.Pnet>=0;
  aDots.forEach((d,i)=>{const s=(t*0.15+i/aDots.length)%1; const p=acAt(out?s:1-s); d.position.set(p[0],p[1],p[2]); d.visible=Math.abs(o.Pnet)>0.05;});
  const n=Math.floor(t*2)%5;
  leds.forEach((d,i)=>{d.visible=v.Pb===0?true:(v.Pb>0?i<=4-n:i<=n);});
  lab.write('Site voltage '+fmt(o.V,1)+' V');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const y=175;
circle(55,y,24,C.ink,'none');
const sw=[]; for(let i=0;i<=20;i++) sw.push([41+i*1.4,y-9*Math.sin(i/20*2*Math.PI)]);
path(sw,C.ink,2);
line(79,y,107,y,C.ink,2.5);
circle(125,y,18,C.ink,'none'); circle(147,y,18,C.ink,'none');
line(165,y,225,y,C.ink,2.5);
const z=[[225,y]]; for(let i=0;i<8;i++) z.push([232+i*11,y+(i%2?10:-10)]); z.push([316,y]);
path(z,C.ink,2.5);
line(316,y,400,y,C.ink,2.5);
text('Grid 240 V',100,y+62,C.dim,17,'center');
text('Cable R = '+fmt(2*0.64*v.L/1000,3)+' Ω',270,y-28,C.ink,17,'center');
if(Math.abs(o.Pnet)>0.05){
  if(o.Pnet>0) arrow(345,y+32,205,y+32,C.a,4); else arrow(205,y+32,345,y+32,C.b,4);
}
text((o.Pnet>=0?'To grid ':'From grid ')+fmt(Math.abs(o.Pnet),1)+' kW',275,y+62,o.Pnet>=0?C.a:C.b,17,'center');
line(400,y-60,400,y+175,C.ink,7);
text('Bus '+fmt(o.V,1)+' V',385,y-78,o.V>252?C.c:C.ink,18,'center');
line(400,y,428,y,C.ink,2.5);
box(428,y-9,18,18,C.ink,C.paper,0);
line(446,y,482,y,C.ink,2.5);
box(482,y-25,50,50,C.ink,C.paper,0);
line(482,y+25,532,y-25,C.ink,2);
line(489,y-15,503,y-15,C.ink,2); line(489,y-10,503,y-10,C.ink,2);
const s2=[]; for(let i=0;i<=12;i++) s2.push([510+i*1.3,y+13-4*Math.sin(i/12*2*Math.PI)]);
path(s2,C.ink,2);
text('Breaker '+fmt(o.Ib,1)+' A',414,y-38,C.c,16);
line(532,y,550,y,C.ink,2.5);
line(550,y-55,550,y+55,C.ink,2.5);
line(550,y-55,566,y-55,C.ink,2.5);
box(566,y-72,50,34,C.ink,C.paper,0);
path([[566,y-72],[582,y-55],[566,y-38]],C.ink,2);
text('Solar '+fmt(v.Ppv,1)+' kW',618,y-84,C.a,17,'right');
line(550,y+55,574,y+55,C.ink,2.5);
line(574,y+38,574,y+72,C.ink,2.5); line(582,y+46,582,y+64,C.ink,4);
line(590,y+38,590,y+72,C.ink,2.5); line(598,y+46,598,y+64,C.ink,4);
text('Battery '+fmt(v.Pb,1)+' kW',618,y+97,C.d,17,'right');
line(400,y+145,428,y+145,C.ink,2.5);
box(428,y+136,18,18,C.ink,C.paper,0);
line(446,y+145,480,y+145,C.ink,2.5);
arrow(480,y+145,508,y+145,C.ink,2.5);
text('Load '+fmt(v.PL,1)+' kW',518,y+151,C.b,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const ph=(t/10)%1, sun=Math.sin(Math.PI*ph);
const pv=v.Ppv*sun, pin=pv+v.Pb, net=pin-v.PL;
const R=2*0.64*v.L/1000, X=2*0.08*v.L/1000;
const Q=Math.abs(pin)*Math.tan(Math.acos(Math.min(1,v.pf)));
const V=240+(net*R-Q*X)*1000/240;
const x0=80, x1=460;
const Y=u=>Math.max(92,Math.min(304,212-(u-240)*6));
const sx=x0+(x1-x0)*ph, sy=68-34*sun;
for(let i=0;i<8;i++){const a=i*Math.PI/4+t*0.4; line(sx+14*Math.cos(a),sy+14*Math.sin(a),sx+19*Math.cos(a),sy+19*Math.sin(a),C.a,2);}
circle(sx,sy,10,C.a,C.a);
text('Solar '+fmt(pv,1)+' kW',490,50,C.a,18);
line(x0,92,x0,304,C.dim,1.5);
line(x0,Y(240),x1,Y(240),C.grid,2);
for(let x=x0;x<x1;x+=16) line(x,Y(252),Math.min(x1,x+9),Y(252),C.c,2);
text('252 V limit',x0+10,Y(252)-10,C.c,17);
text('240 V',24,Y(240)+6,C.dim,16);
const col=V>252?C.c:C.b;
path([[x0,Y(240)],[x1,Y(V)]],col,5);
circle(x0,Y(240),5,col,C.paper);
circle(x1,Y(V),7,col,C.paper);
text(fmt(V,1)+' V',x1+18,Y(V)+7,col,20);
line(x0,328,x1,328,C.ink,5);
box(x0-10,318,20,20,C.ink,C.steel,3);
box(x1-10,318,20,20,C.ink,C.steel,3);
const flow=Math.abs(net)>0.05;
if(flow) for(let i=0;i<10;i++){
  const s=(t*0.22+i/10)%1, f=net>0?1-s:s;
  circle(x0+14+(x1-x0-28)*f,328,5,C.ink,net>0?C.a:C.b);
}
text('Transformer',x0,362,C.dim,17,'center');
text('Solar site',x1,362,C.dim,17,'center');
text(!flow?'No power in the cable':(net>0?'Power flows to the grid':'Power comes from the grid'),270,394,C.ink,18,'center');
};
