window.PROJECT={
 "title": "House service size: from loads to amperes",
 "summary": "A house service must carry the loads that are likely to run together. This page adds up the calculated load of one single dwelling on a 120/240 V service and turns it into a current.",
 "hero": {
  "title": "The equipment",
  "text": "Power comes down the mast, through the meter and into the panel. From there, breakers feed the vehicle charger, the air conditioner and the other circuits. The parts are shown side by side on one wall, and the moving dots show the direction of power."
 },
 "drawing": {
  "title": "One-line diagram",
  "text": "One line stands for all the wires of a circuit. Each branch shows the load that is counted in the calculation, which can be less than the rating on the appliance."
 },
 "motion": {
  "title": "Adding the loads",
  "text": "Each bar starts where the last one ended, so the loads add up from top to bottom. The dashed line is the minimum for this living area. The result is the larger of the sum and the minimum."
 },
 "graph": {
  "title": "What a vehicle charger adds",
  "text": "The line is flat until the sum of the loads passes the minimum. After that, each extra kilowatt of charger adds about 4.2 A. If the other loads already pass the minimum, there is no flat part."
 },
 "inputs": [
  {
   "key": "A",
   "label": "Living area above ground",
   "unit": "m²",
   "min": 60,
   "max": 400,
   "step": 5,
   "value": 210
  },
  {
   "key": "R",
   "label": "Electric range rating",
   "unit": "kW",
   "min": 8,
   "max": 20,
   "step": 0.5,
   "value": 14
  },
  {
   "key": "ac",
   "label": "Air conditioning",
   "unit": "kW",
   "min": 0,
   "max": 8,
   "step": 0.5,
   "value": 5
  },
  {
   "key": "ev",
   "label": "Vehicle charger",
   "unit": "kW",
   "min": 0,
   "max": 11.5,
   "step": 0.1,
   "value": 9.6
  },
  {
   "key": "oth",
   "label": "Other loads, total rating",
   "unit": "kW",
   "min": 0,
   "max": 20,
   "step": 0.5,
   "value": 11
  }
 ],
 "outputs": [
  {
   "key": "Pb",
   "label": "Basic load",
   "unit": "W",
   "digits": 0
  },
  {
   "key": "Pr",
   "label": "Range load",
   "unit": "W",
   "digits": 0
  },
  {
   "key": "Po",
   "label": "Other loads after 25% factor",
   "unit": "W",
   "digits": 0
  },
  {
   "key": "P",
   "label": "Calculated load",
   "unit": "W",
   "digits": 0
  },
  {
   "key": "I",
   "label": "Minimum service current",
   "unit": "A",
   "digits": 1
  }
 ],
 "assumptions": "The method is for a single dwelling in the Canadian code, as used in Ontario. The basic load is 5000 W for the first 90 m² of living area, plus 1000 W for each additional 90 m² or part of it. One electric range counts as 6000 W up to a 12 kW rating, plus 40% of the part above 12 kW. Air conditioning and the vehicle charger count at 100%. Other loads, such as a clothes dryer and a storage water heater, count at 25% of their rating because an electric range is present. The result is not less than 24000 W when the area without the basement is 80 m² or more, and not less than 14400 W when it is smaller. The current is the load divided by 240 V.",
 "steps": [
  {
   "title": "Basic load",
   "text": "The living area sets the load for lights and general outlets. The brackets mean round up to a whole number.",
   "tex": "P_b=5000+1000\\left\\lceil\\frac{A-90}{90}\\right\\rceil",
   "key": "Pb"
  },
  {
   "title": "Range load",
   "text": "A range rarely runs with everything on, so it counts as 6000 W. Only 40% of the part above 12 kW is added.",
   "tex": "P_r=6000+0.4\\times 1000\\,\\max(0,\\,R-12)",
   "key": "Pr"
  },
  {
   "title": "Other loads",
   "text": "The dryer, water heater and similar loads count at a quarter of their total rating.",
   "tex": "P_o=0.25\\times 1000\\,R_{other}",
   "key": "Po"
  },
  {
   "title": "Calculated load",
   "text": "Add all parts, with air conditioning and the charger at full rating. Then compare the sum with the minimum and keep the larger value.",
   "tex": "P=\\max\\left(P_b+P_r+P_{ac}+P_{ev}+P_o,\\;P_{min}\\right)",
   "key": "P"
  },
  {
   "title": "Service current",
   "text": "Divide the load by the 240 V between the two hot wires.",
   "tex": "I=\\frac{P}{240}",
   "key": "I"
  }
 ],
 "plot": {
  "x": "ev",
  "y": "I"
 },
 "cases": [
  {
   "name": "Small home",
   "set": {
    "A": 70,
    "R": 10,
    "ac": 0,
    "ev": 0,
    "oth": 6
   },
   "text": "The loads add up to 12500 W, so the 14400 W minimum sets the result."
  },
  {
   "name": "House without charger",
   "set": {
    "A": 150,
    "R": 12,
    "ac": 3,
    "ev": 0,
    "oth": 10
   },
   "text": "The loads add up to 17500 W, so the 24000 W minimum sets the result."
  },
  {
   "name": "Large house with charger",
   "set": {
    "A": 320,
    "R": 16,
    "ac": 7,
    "ev": 11.5,
    "oth": 16
   },
   "text": "The loads add up to 38100 W, well above the minimum."
  }
 ],
 "verdict": [
  {
   "when": [
    "I",
    ">",
    100
   ],
   "text": "The load needs more than 100 A, so a 100 A service would be too small.",
   "tone": "bad"
  },
  {
   "when": [
    "I",
    ">=",
    100
   ],
   "text": "The result is 100 A, which matches the 24000 W minimum.",
   "tone": "ok"
  },
  {
   "text": "The result is below 100 A, which is only possible when the living area is under 80 m².",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Rounding the extra area down. Any part of an additional 90 m² counts as a full step of 1000 W.",
  "Adding the dryer and water heater at full rating. With an electric range they count at 25%.",
  "Stopping at the sum. The result must also be compared with the minimum load."
 ],
 "limits": "Electric heating is left out, so the result is too low for a house that uses it. The page covers one single dwelling with one electric range. It gives the minimum current only and does not choose wires or breakers."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const extra=Math.max(0,Math.ceil((v.A-90)/90));
const Pb=5000+1000*extra;
const Pr=6000+0.4*1000*Math.max(0,v.R-12);
const Po=0.25*1000*v.oth;
const sum=Pb+Pr+1000*v.ac+1000*v.ev+Po;
const min=v.A>=80?24000:14400;
const P=Math.max(sum,min);
const I=P/240;
return {Pb,Pr,Po,P,I};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.3,1);
k.box(7.6,3.5,0.2,'white',0,0.15,-0.1);
k.box(7.6,0.2,2.1,'concrete',0,-1.7,0.85);
k.box(2,2.8,0.04,'wood',-0.7,0.15,0.0);
const mx=-2.85;
k.box(0.9,1.3,0.35,'grey',mx,0.2,0.175);
k.cyl(0.38,0.1,'steel',mx,0.25,0.4,'z');
k.cyl(0.29,0.06,'white',mx,0.25,0.47,'z');
k.box(0.32,0.12,0.03,'black',mx,0.32,0.51);
k.box(0.2,0.05,0.02,'darkSteel',mx,0.14,0.51);
k.cyl(0.33,0.26,'glass',mx,0.25,0.57,'z');
for(const sx of [-1,1]) for(const sy of [-1,1]) k.cyl(0.03,0.04,'darkSteel',mx+sx*0.38,0.2+sy*0.58,0.36,'z');
k.pipe(0.11,0.08,1.45,'steel',mx,1.57,0.17,'y');
k.cyl(0.15,0.12,'darkSteel',mx,0.9,0.17,'y');
k.box(0.42,0.08,0.06,'darkSteel',mx,1.35,0.03);
k.cyl(0.17,0.2,'grey',mx,2.35,0.2,'y');
k.sphere(0.17,'grey',mx,2.45,0.2);
const cols=['black','red','white'];
for(let i=0;i<3;i++){
  const d=(i-1)*0.09;
  k.tube([[mx+d,2.33,0.3],[mx+d,2.2,0.5],[mx+d-0.1,2.16,0.75],[mx+d*1.6-0.3,2.3,1.15],[mx+d*2-0.5,2.42,1.6]],0.028,cols[i]);
  k.cyl(0.045,0.08,'rubber',mx+d,2.33,0.36,'z');
}
k.pipe(0.1,0.075,0.95,'steel',-1.93,0.7,0.18,'x');
for(const x of [-2.36,-1.5]) k.cyl(0.14,0.07,'darkSteel',x,0.7,0.18,'x');
const px=-0.7, py=0.15;
k.box(1.5,2.5,0.04,'grey',px,py,0.04);
for(const s of [-1,1]){ k.box(0.05,2.5,0.38,'grey',px+s*0.725,py,0.21); k.box(1.5,0.05,0.38,'grey',px,py+s*1.225,0.21); }
for(const s of [-1,1]) k.box(0.09,1.75,0.05,'copper',px+s*0.1,-0.1,0.09);
k.box(0.52,0.4,0.2,'black',px,1.0,0.17);
k.box(0.14,0.2,0.1,'darkSteel',px,1.0,0.31);
for(const s of [-1,1]) k.cyl(0.045,0.06,'brass',px+s*0.14,1.17,0.28,'z');
k.tube([[-1.42,0.72,0.2],[-1.2,1.12,0.22],[-0.98,1.31,0.24],[-0.84,1.2,0.27]],0.032,'black');
k.tube([[-1.42,0.68,0.24],[-1.12,1.08,0.28],[-0.8,1.33,0.3],[-0.56,1.2,0.27]],0.032,'red');
k.tube([[-1.42,0.66,0.16],[-1.34,0.58,0.18],[-1.32,0.42,0.15]],0.032,'white');
for(const s of [-1,1]){
  k.box(0.07,1.1,0.07,'brass',px+s*0.62,-0.1,0.1);
  for(let i=0;i<9;i++) k.cyl(0.02,0.03,'steel',px+s*0.62,0.36-i*0.115,0.145,'z');
  for(let i=0;i<8;i++){
    const y=0.6-i*0.19;
    k.box(0.4,0.16,0.15,'black',px+s*0.22,y,0.19);
    k.box(0.1,0.06,0.07,'white',px+s*0.14,y,0.29);
    const e=px+s*(0.5+0.006*i);
    k.tube([[px+s*0.41,y,0.2],[e,y-0.02,0.22],[e+s*0.02,y-0.14,0.23],[e+s*0.02,-1.04,0.2+0.008*i]],0.014,i%2?'red':'black');
  }
}
const door=k.group(-1.45,py,0.41); door.rotation.y=-1.7;
k.box(1.44,2.44,0.04,'grey',0.73,0,0,door);
k.box(0.8,1.3,0.01,'white',0.73,0.2,-0.026,door);
for(let i=0;i<7;i++) k.box(0.66,0.02,0.01,'darkSteel',0.73,0.7-i*0.16,-0.034,door);
k.box(0.08,0.24,0.06,'black',1.34,0,0.04,door);
for(const s of [-1,1]) k.cyl(0.035,0.25,'steel',-1.45,py+s*0.8,0.41,'y');
for(const x of [-1.1,-0.7,-0.3]){ k.pipe(0.07,0.05,0.5,'steel',x,-1.35,0.2,'y'); k.cyl(0.1,0.05,'darkSteel',x,-1.13,0.2,'y'); }
k.pipe(0.06,0.04,0.75,'steel',0.42,0.5,0.14,'x');
k.cyl(0.09,0.05,'darkSteel',0.08,0.5,0.14,'x');
const cx=1.12;
k.box(0.68,0.95,0.26,'darkSteel',cx,0.5,0.14);
k.box(0.56,0.82,0.05,'black',cx,0.5,0.28);
const lamp=k.box(0.36,0.05,0.03,'glow:#35d07f',cx,0.75,0.315);
k.cyl(0.1,0.1,'rubber',cx,0.32,0.33,'z');
k.box(0.14,0.12,0.24,'darkSteel',cx,-0.18,0.12);
for(let i=0;i<4;i++) k.ring(0.34+0.012*i,0.032,'black',cx,-0.5,0.09+i*0.065,'z');
k.tube([[cx-0.2,0.05,0.15],[cx-0.26,-0.08,0.18],[cx-0.33,-0.3,0.18],[cx-0.34,-0.5,0.15]],0.032,'black');
k.tube([[cx+0.34,-0.5,0.28],[cx+0.4,-0.2,0.38],[cx+0.3,0.12,0.5],[cx+0.05,0.25,0.48]],0.032,'black');
k.cyl(0.075,0.24,'black',cx,0.31,0.45,'z');
k.pipe(0.055,0.035,2.6,'steel',1.35,1.22,0.12,'x');
k.sphere(0.075,'steel',2.65,1.22,0.12);
k.pipe(0.055,0.035,0.42,'steel',2.65,1.0,0.12,'y');
for(const x of [0.45,1.3,2.1]) k.box(0.05,0.2,0.08,'darkSteel',x,1.22,0.05);
k.box(0.42,0.6,0.22,'grey',2.65,0.5,0.11);
k.box(0.08,0.26,0.08,'red',2.9,0.52,0.14);
k.tube([[2.65,0.2,0.12],[2.68,0.02,0.16],[2.95,-0.1,0.22],[3.05,-0.32,0.4]],0.045,'rubber');
const ax=2.65, ay=-0.86;
k.box(1.6,1.16,0.62,'grey',ax,ay,0.62);
k.box(1.66,0.05,0.68,'darkSteel',ax,ay+0.6,0.62);
for(const s of [-1,1]) k.box(0.16,0.15,0.75,'rubber',ax+s*0.55,-1.52,0.62);
const fx=2.42;
k.cyl(0.49,0.03,'black',fx,ay,0.935,'z');
const fan=k.group(fx,ay,0.99);
k.cyl(0.09,0.07,'darkSteel',0,0,0,'z',fan);
for(let i=0;i<5;i++){ const b=k.group(0,0,0,fan); b.rotation.z=i*2*Math.PI/5; const bl=k.box(0.33,0.17,0.02,'steel',0.25,0,0,b); bl.rotation.x=0.35; }
for(const r of [0.16,0.27,0.38,0.49]) k.ring(r,0.01,'darkSteel',fx,ay,1.08,'z');
for(let i=0;i<4;i++){ const g=k.group(fx,ay,1.08); g.rotation.z=i*Math.PI/4; k.box(0.98,0.014,0.014,'darkSteel',0,0,0,g); }
for(let i=0;i<9;i++) k.box(0.36,0.03,0.03,'darkSteel',3.19,ay+0.4-i*0.1,0.94);
k.label('Meter',mx,0.25,0.68);
k.label('Main breaker',px,1.0,0.36);
k.label('Vehicle charger',cx+0.2,0.6,0.3);
k.label('Air conditioner',3.2,-0.6,0.95);
const cur=k.label('',mx,1.75,0.28);
const mk=(pts)=>{ const L=[0]; for(let i=1;i<pts.length;i++) L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2])); const T=L[L.length-1];
  return s=>{ const d=s*T; let i=1; for(let n=1;n<pts.length-1;n++){ if(d>L[n]) i=n+1; } const f=(d-L[i-1])/(L[i]-L[i-1]); return [0,1,2].map(j=>pts[i-1][j]+(pts[i][j]-pts[i-1][j])*f); }; };
const flows=[
  {d:k.dots(22,0.04,'yellow'),f:mk([[mx,2.25,0.31],[mx,0.7,0.31],[-1.45,0.7,0.31],[-1.1,1.15,0.36],[-0.85,1.05,0.34]])},
  {d:k.dots(6,0.035,'yellow'),f:mk([[0.06,0.5,0.23],[0.78,0.5,0.23]])},
  {d:k.dots(16,0.035,'yellow'),f:mk([[0.06,1.22,0.2],[2.65,1.22,0.2],[2.65,0.8,0.2]])}
];
return (t,v,o)=>{
  const on=[true,v.ev>0,v.ac>0], sp=[0.1+o.I/900,0.45,0.12];
  flows.forEach((q,j)=>q.d.forEach((b,i)=>{ b.visible=on[j]; const c=q.f((t*sp[j]+i/q.d.length)%1); b.position.set(c[0],c[1],c[2]); }));
  fan.rotation.z=v.ac>0?-t*7:0;
  lamp.visible=v.ev>0;
  cur.write('Service wires '+fmt(o.I,0)+' A');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const bus=250, my=210;
const brk=(x1,x2,y,col)=>{
  const r=(x2-x1)/2, c=(x1+x2)/2, pts=[];
  for(let i=0;i<=16;i++){ const a=Math.PI*(1-i/16); pts.push([c+(r+2)*Math.cos(a),y-5-r*0.75*Math.sin(a)]); }
  path(pts,col,2.5,'none');
  circle(x1,y,3.5,col,C.paper); circle(x2,y,3.5,col,C.paper);
};
line(24,my,52,my,C.ink,3);
circle(80,my,28,C.ink,'none');
text('kWh',80,my+6,C.ink,17,'center');
line(108,my,156,my,C.ink,3);
brk(160,194,my,C.ink);
line(198,my,bus,my,C.ink,3);
text('Main breaker',177,my+42,C.dim,16,'center');
text('Service '+fmt(o.I,1)+' A',30,150,C.b,20);
line(bus,62,bus,358,C.copper,8);
const rows=[
  ['Basic load',o.Pb/1000],
  ['Range',o.Pr/1000],
  ['Air conditioning',v.ac],
  ['Vehicle charger',v.ev],
  ['Other at 25%',o.Po/1000]
];
rows.forEach((r,i)=>{
  const y=90+i*60, col=r[1]>0?C.ink:C.dim;
  line(bus+4,y,284,y,col,2.5);
  brk(288,314,y,col);
  line(318,y,342,y,col,2.5);
  box(342,y-14,40,28,col,'none',2);
  text(r[0]+' '+fmt(r[1],2)+' kW',394,y+6,col,17);
});
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=160, full=460, sc=full/45, h=24;
const min=v.A>=80?24:14.4;
const rows=[
  ['Basic load',o.Pb/1000,C.b],
  ['Range',o.Pr/1000,C.c],
  ['Air conditioning',v.ac,C.d],
  ['Vehicle charger',v.ev,C.a],
  ['Other at 25%',o.Po/1000,C.copper]
];
const step=1.2, p=t%9.6;
const ease=q=>{ const s=Math.max(0,Math.min(1,q)); return s*s*(3-2*s); };
let start=0, sum=0;
rows.forEach((r,i)=>{
  const y=62+i*46, g=ease((p-i*step)/(step*0.85));
  text(r[0],24,y+18,C.ink,16);
  box(x0,y,full,h,'none','#e6e9ed',3);
  const w=r[1]*g*sc;
  if(w>1) box(x0+start*sc,y,w,h,'none',r[2],2);
  if(p>=(i+0.85)*step){ const xe=x0+(start+r[1])*sc; line(xe,y+h,xe,y+46,C.dim,1.5); }
  sum+=r[1]*g; start+=r[1];
});
const yr=302, gr=ease((p-5*step)/step);
text('Result',24,yr+20,C.ink,17);
box(x0,yr,full,28,'none','#e6e9ed',3);
const wr=o.P/1000*gr*sc;
if(wr>1) box(x0,yr,wr,28,'none',C.ink,2);
const xm=x0+min*sc;
ctx.save(); ctx.setLineDash([7,5]); line(xm,52,xm,340,C.c,2); ctx.restore();
text('Minimum '+fmt(min,1)+' kW',xm,40,C.c,17,'center');
if(p<5*step) text('Sum so far '+fmt(sum,2)+' kW',320,382,C.ink,20,'center');
else text('Calculated load '+fmt(o.P/1000,2)+' kW, or '+fmt(o.I,1)+' A',320,382,C.ink,20,'center');
};
