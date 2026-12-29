window.PROJECT={
 "title": "Radiation shielding: distance and thickness",
 "summary": "Gamma rays get weaker with distance and when they pass through dense material. This page shows how both effects set the dose rate at a detector.",
 "hero": {
  "title": "The test bench",
  "text": "A small gamma source sits in a heavy holder that lets out one beam. The shield block stops part of the beam, and the detector on its stand reads what is left. Lengths along the rail are not to scale."
 },
 "drawing": {
  "title": "Half-value layers in the shield",
  "text": "Each stripe in the shield is one half-value layer, and the orange beam is drawn half as thick after each one. This cut view is not to scale and leaves out the spreading of the beam with distance."
 },
 "motion": {
  "title": "Rays on their way to the detector",
  "text": "Each grey dot marks where the shield stops one of the 27 rays drawn, and rays that pass either reach the detector or miss it. The moving orange dots are photons in flight, and a detector farther away catches fewer of them."
 },
 "graph": {
  "title": "More thickness, less dose",
  "text": "The curve drops fast at first and then flattens. Each extra half-value layer cuts the remaining dose rate in half, so it never reaches exactly zero."
 },
 "inputs": [
  {
   "key": "D1",
   "label": "Dose rate at 1 m, no shield",
   "unit": "mSv/h",
   "min": 0.1,
   "max": 50,
   "step": 0.1,
   "value": 10
  },
  {
   "key": "d",
   "label": "Distance from source",
   "unit": "m",
   "min": 0.5,
   "max": 10,
   "step": 0.1,
   "value": 2
  },
  {
   "key": "x",
   "label": "Shield thickness",
   "unit": "cm",
   "min": 0,
   "max": 40,
   "step": 0.5,
   "value": 10
  },
  {
   "key": "mat",
   "label": "Shield: 1 Lead, 2 Steel, 3 Concrete",
   "unit": "",
   "min": 1,
   "max": 3,
   "step": 1,
   "value": 2
  },
  {
   "key": "src",
   "label": "Source: 1 Cs-137, 2 Co-60",
   "unit": "",
   "min": 1,
   "max": 2,
   "step": 1,
   "value": 2
  }
 ],
 "outputs": [
  {
   "key": "n",
   "label": "Number of half-value layers",
   "unit": "",
   "digits": 2
  },
  {
   "key": "weak",
   "label": "Times weaker with the shield",
   "unit": "times",
   "digits": 1
  },
  {
   "key": "dose",
   "label": "Dose rate behind the shield",
   "unit": "µSv/h",
   "digits": 2
  },
  {
   "key": "T1",
   "label": "Time to receive 1 mSv",
   "unit": "h",
   "digits": 2
  }
 ],
 "assumptions": "A half-value layer (HVL) is the thickness that lets half of the gamma radiation through. Published OSHA values are used. Cs-137: lead 0.7 cm, steel 1.6 cm, concrete 4.8 cm. Co-60: lead 1.2 cm, steel 2.1 cm, concrete 6.6 cm. The source is treated as a point, and 1 mSv equals 1000 µSv. The usual limit for the public in Canada is 1 mSv per year, and one year is 8760 hours.",
 "steps": [
  {
   "title": "Count the half-value layers",
   "text": "Divide the shield thickness by the half-value layer for this source and material.",
   "tex": "n=\\frac{x}{HVL}",
   "key": "n"
  },
  {
   "title": "Effect of the shield",
   "text": "Every layer halves the radiation, so the reduction doubles with each one.",
   "tex": "F=2^{n}",
   "key": "weak"
  },
  {
   "title": "Dose rate at the detector",
   "text": "Distance divides the dose rate by d squared, and the shield divides it by F. The 1000 changes mSv to µSv.",
   "tex": "\\dot{H}=\\frac{1000\\,D_1}{d^2}\\cdot 0.5^{x/HVL}",
   "key": "dose"
  },
  {
   "title": "Time to receive 1 mSv",
   "text": "Divide 1 mSv, which is 1000 µSv, by the dose rate.",
   "tex": "t=\\frac{1000}{\\dot{H}}",
   "key": "T1"
  }
 ],
 "plot": {
  "x": "x",
  "y": "dose"
 },
 "cases": [
  {
   "name": "No shield",
   "set": {
    "D1": 10,
    "d": 2,
    "x": 0,
    "mat": 2,
    "src": 2
   },
   "text": "Only distance helps, and 1 mSv is reached in 24 minutes."
  },
  {
   "name": "Twice the distance",
   "set": {
    "D1": 10,
    "d": 4,
    "x": 10,
    "mat": 2,
    "src": 2
   },
   "text": "Moving from 2 m to 4 m cuts the dose rate to one quarter."
  },
  {
   "name": "Thick lead",
   "set": {
    "D1": 10,
    "d": 2,
    "x": 20,
    "mat": 1,
    "src": 2
   },
   "text": "Almost 17 half-value layers leave only a tiny part of the beam."
  }
 ],
 "verdict": [
  {
   "when": [
    "T1",
    "<",
    1
   ],
   "text": "A person at this point would receive 1 mSv in less than one hour.",
   "tone": "bad"
  },
  {
   "when": [
    "T1",
    "<",
    8760
   ],
   "text": "A person who stayed here all year would receive more than 1 mSv.",
   "tone": "bad"
  },
  {
   "text": "In this simple model, a full year at this point gives no more than 1 mSv.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Halving the dose rate when the distance doubles. It falls to one quarter, because distance is squared.",
  "Using one half-value layer for every source. Co-60 needs a thicker shield than Cs-137.",
  "Mixing mSv and µSv. One mSv is 1000 µSv."
 ],
 "limits": "The half-value layers are narrow beam values. Scattered radiation (buildup) is left out, so the real dose rate can be higher. This is a study page and not a safety calculation."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const HVL=[[0.7,1.6,4.8],[1.2,2.1,6.6]];
const m=Math.min(3,Math.max(1,Math.round(v.mat)))-1;
const s=Math.min(2,Math.max(1,Math.round(v.src)))-1;
const n=v.x/HVL[s][m];
const weak=Math.pow(2,n);
const dose=1000*v.D1*Math.pow(0.5,n)/(v.d*v.d);
const T1=1000/dose;
return {n,weak,dose,T1};
};

window.PROJECT.model=function(k,v,o){
k.view(0.5,0.42,1.2);
const by=0.35;
// bench
k.box(7,0.16,2,'grey',0,-0.98,0);
for(const x of [-3.2,3.2]) for(const z of [-0.82,0.82]){k.box(0.16,0.8,0.16,'darkSteel',x,-1.46,z); k.cyl(0.13,0.06,'black',x,-1.89,z,'y');}
for(const z of [-0.82,0.82]) k.box(6.24,0.1,0.08,'darkSteel',0,-1.6,z);
for(const x of [-3.2,3.2]) k.box(0.08,0.1,1.48,'darkSteel',x,-1.6,0);
// rails and ruler
for(const z of [-0.35,0.35]){k.cyl(0.05,6.8,'steel',0,-0.84,z,'x'); for(const x of [-3.43,3.43]) k.box(0.1,0.14,0.16,'black',x,-0.83,z);}
k.box(6.6,0.02,0.12,'white',0,-0.89,0.93);
for(let i=0;i<=20;i++) k.box(0.015,0.01,i%5===0?0.11:0.06,'black',-3.2+i*0.32,-0.877,0.93);
// source holder
const sx=-2.9;
k.box(1.1,0.12,1,'darkSteel',sx,-0.78,0);
for(const x of [-0.45,0.45]) for(const z of [-0.42,0.42]) k.cyl(0.045,0.08,'black',sx+x,-0.69,z,'y');
for(const x of [-0.25,0.25]) k.box(0.14,0.76,0.7,'blue',sx+x,-0.36,0);
k.pipe(0.5,0.13,0.9,'darkSteel',sx,by,0,'x');
k.cyl(0.42,0.08,'steel',sx-0.48,by,0,'x');
k.pipe(0.515,0.49,0.12,'yellow',sx,by,0,'x');
k.pipe(0.6,0.13,0.1,'steel',sx+0.48,by,0,'x');
for(let i=0;i<8;i++){const a=i*Math.PI/4+0.2; k.cyl(0.04,0.06,'black',sx+0.55,by+0.46*Math.sin(a),0.46*Math.cos(a),'x');}
k.cyl(0.08,0.3,'brass',sx+0.28,by,0,'x');
k.sphere(0.07,'glow:#ffb000',sx+0.44,by,0);
k.tube([[sx-0.25,by+0.46,0],[sx-0.22,by+0.62,0],[sx+0.22,by+0.62,0],[sx+0.25,by+0.46,0]],0.04,'black');
// shield tray
const hx=-0.9;
k.box(1.8,0.12,1.72,'darkSteel',hx,-0.78,0);
for(const z of [-0.82,0.82]) k.box(1.8,0.16,0.06,'steel',hx,-0.66,z);
for(const x of [-0.75,0,0.75]) for(const z of [-0.87,0.87]) k.cyl(0.04,0.06,'black',hx+x,-0.66,z,'z');
// three shield blocks, one unit thick, scaled along x, taller than the holder
const lead=k.group(hx,0,0), steel=k.group(hx,0,0), conc=k.group(hx,0,0);
for(let i=0;i<5;i++){
  const y=-0.72+0.2125+i*0.425;
  const row=i%2?[[-0.5625,0.36],[0,0.735],[0.5625,0.36]]:[[-0.375,0.735],[0.375,0.735]];
  for(const b of row) k.box(1,0.41,b[1],'darkSteel',0,y,b[0],lead);
}
for(let i=0;i<8;i++) k.box(0.116,2.12,1.5,'steel',-0.4375+i*0.125,0.34,0,steel);
for(let i=0;i<2;i++) k.box(1,1.05,1.5,'concrete',0,-0.195+i*1.065,0,conc);
const blocks=[lead,steel,conc], names=['Lead','Steel','Concrete'];
// detector on stand
const det=k.group(1.2,0,0);
k.box(0.9,0.12,1,'darkSteel',0,-0.78,0,det);
for(const x of [-0.36,0.36]) for(const z of [-0.42,0.42]) k.cyl(0.045,0.08,'black',x,-0.69,z,'y',det);
k.cyl(0.24,0.1,'steel',0,-0.67,0,'y',det);
k.cyl(0.06,0.85,'steel',0,-0.25,0,'y',det);
k.box(0.2,0.14,0.5,'black',0,0.12,0,det);
k.cyl(0.2,0.8,'steel',0.05,by,0,'x',det);
k.pipe(0.23,0.16,0.12,'black',-0.39,by,0,'x',det);
k.cyl(0.16,0.04,'copper',-0.38,by,0,'x',det);
k.cyl(0.13,0.12,'black',0.5,by,0,'x',det);
k.box(0.1,0.25,0.1,'black',0,0.64,0,det);
k.box(0.72,0.46,0.22,'yellow',0,0.96,0,det);
k.box(0.52,0.2,0.02,'glow:#bfe8c8',0,1.03,0.115,det);
for(const x of [-0.18,0,0.18]) k.cyl(0.035,0.04,'black',x,0.83,0.12,'z',det);
k.tube([[0.55,by,0],[0.72,0.42,0],[0.74,0.8,0],[0.36,0.95,0]],0.03,'rubber',det);
// gamma rays
const N=60, dots=k.dots(N,0.035,'glow:#ffb000');
k.label('Source in holder',sx,by+0.5,0.1);
// anchor on the top face of the shield, above the holder
const shieldLabel=k.label('Shield',hx,1.39,-0.45);
k.label('Detector',0.35,by,0.2,undefined,det);
const reading=k.label('Dose rate',0.2,1.1,0.12,undefined,det);
// bare rail between the carriage's last position and the end stop
k.label('Slide rail',3.27,-0.8,0.38);
return (t,v,o)=>{
  const m=Math.min(3,Math.max(1,Math.round(v.mat)))-1;
  const th=v.x*0.04;
  blocks.forEach((b,i)=>{b.visible=(i===m&&v.x>0); b.scale.set(Math.max(0.01,th),1,1);});
  const dx=0.9+(v.d-0.5)/9.5*1.8;
  det.position.x=dx;
  const x0=sx+0.55, x1=dx-0.45, left=hx-th/2;
  dots.forEach((p,i)=>{
    const s=(t*0.35+i/N)%1, rank=(((i*37)%N)+0.5)/N;
    const x=x0+(x1-x0)*s;
    const layers=Math.log2(1/rank);
    const stop=layers<o.n ? left+th*layers/o.n : Infinity;
    const r=(0.05+0.1*s)*Math.sqrt(((i*23)%N)/N), a=i*2.4;
    p.position.set(x,by+r*Math.sin(a),r*Math.cos(a));
    p.visible=x<stop;
  });
  shieldLabel.write(v.x>0?names[m]+' shield, '+fmt(v.x,1)+' cm':'No shield');
  reading.write('Dose rate '+(o.dose<0.01?'< 0.01':fmt(o.dose,o.dose<100?2:0))+' µSv/h');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const m=Math.min(3,Math.max(1,Math.round(v.mat)))-1, s=Math.min(2,Math.max(1,Math.round(v.src)))-1;
const HVL=[[0.7,1.6,4.8],[1.2,2.1,6.6]][s][m];
const mat=['Lead','Steel','Concrete'][m], src=['Cs-137','Co-60'][s];
const shade=[['#a3adbb','#8c97a7'],['#d5dce3','#bcc6d0'],['#e0dcd3','#cdc8bd']][m];
const cy=190, x0=200, px=5.5, w=v.x*px, h=HVL*px, top=110, ht=160, face=540;
// shield, one stripe for each half-value layer
if(w>0){
  for(let i=0;i*h<w-0.001;i++) box(x0+i*h,top,Math.min(h,w-i*h),ht,'none',shade[i%2],0);
}
// beam, thickness shows its strength
const up=[], dn=[], b0=20;
up.push([75,cy-b0]); dn.push([75,cy+b0]);
for(let i=0;i<=60;i++){const x=x0+w*i/60, b=b0*Math.pow(0.5,o.n*i/60); up.push([x,cy-b]); dn.push([x,cy+b]);}
const be=b0/o.weak;
up.push([face,cy-be]); dn.push([face,cy+be]);
path(up.concat(dn.reverse()),'none',1,C.a);
if(w>0) box(x0,top,w,ht,C.ink,'none',0);
// source holder in section
hatch(35,140,90,30); hatch(35,210,90,30); hatch(35,170,20,40);
path([[35,140],[125,140],[125,170],[55,170],[55,210],[125,210],[125,240],[35,240],[35,140]],C.ink,2);
circle(75,cy,10,C.ink,C.c);
text(src+' source',80,126,C.ink,17,'center');
// detector
metal(face,162,70,56);
box(face,162,70,56,C.ink,'none',4);
text('Detector',575,148,C.ink,17,'center');
// headings
const pc=100/o.weak;
text(mat+': each '+fmt(HVL,1)+' cm lets half through',320,46,C.ink,20,'center');
text('This shield lets '+(pc<0.01?'less than 0.01':fmt(pc,pc<10?2:0))+'% through',320,76,C.a,18,'center');
// thickness dimension
if(w>0){
  line(x0,top+ht+4,x0,312,C.dim,1); line(x0+w,top+ht+4,x0+w,312,C.dim,1);
  if(w>=40) dim(x0,304,x0+w,304,'');
  else {arrow(x0-32,304,x0,304,C.dim,1.5); arrow(x0+w+32,304,x0+w,304,C.dim,1.5);}
  text('x = '+fmt(v.x,1)+' cm',x0+w/2,334,C.ink,17,'center');
} else text('No shield',x0+110,304,C.dim,17,'center');
// distance dimension
line(75,244,75,376,C.dim,1); line(face,222,face,376,C.dim,1);
dim(75,368,face,368,'');
text('d = '+fmt(v.d,1)+' m',308,394,C.ink,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cy=165, sx=60, x0=190, w=v.x*4, end=612, S=0.2, lip=108;
const m=Math.min(3,Math.max(1,Math.round(v.mat)))-1;
const fill=['#a3adbb','#d0d8df','#dcd8ce'][m];
const xd=375+(v.d-0.5)/9.5*175, dw=56, dh=44;
if(w>0) box(x0,cy-66,w,132,C.ink,fill,2);
// 27 fixed rays; ray r passes if its rank is below the passing share
const N=27, stops=[], photons=[];
for(let r=0;r<N;r++){
  const j=(14+r*17)%N, slope=(j/(N-1)*2-1)*S;
  const layers=Math.log2(N/(r+0.5));
  let stop=end;
  if(layers<o.n){
    const pad=Math.min(3,w/2);
    stop=Math.min(x0+w-pad,Math.max(x0+pad,x0+w*layers/o.n));
    stops.push([stop,cy+slope*(stop-sx)]);
  } else if(Math.abs(slope*(xd-sx))<dh/2) stop=xd;
  line(sx,cy,stop,cy+slope*(stop-sx),C.a,1.1);
  // photons in flight, always on their own ray line
  for(let q=0;q<4;q++){
    const X=sx+((t*110+j*71)%180)+180*q;
    if(X>lip && X<stop-3) photons.push([X,cy+slope*(X-sx)]);
  }
}
for(const p of photons) circle(p[0],p[1],3,'none',C.a);
for(const p of stops) circle(p[0],p[1],2.8,'#ffffff',C.dim);
// leader and solid detector, rays that hit end at its front face
line(xd+dw/2,cy+dh/2,xd+dw/2,279,C.dim,1.2);
metal(xd,cy-dh/2,dw,dh);
box(xd,cy-dh/2,dw,dh,C.ink,'none',4);
// source holder in section, its opening limits the cone
hatch(30,cy-42,78,32); hatch(30,cy+10,78,32); hatch(30,cy-10,16,20);
path([[30,cy-42],[lip,cy-42],[lip,cy-10],[46,cy-10],[46,cy+10],[lip,cy+10],[lip,cy+42],[30,cy+42],[30,cy-42]],C.ink,2);
circle(sx,cy,8,C.ink,C.c);
text('Source',69,230,C.ink,17,'center');
text('Shield, '+fmt(v.x,1)+' cm',x0+w/2,252,C.ink,17,'center');
text('Detector, '+fmt(v.d,1)+' m away',Math.min(xd+dw/2,525),296,C.ink,17,'center');
const pc=100/o.weak;
text('Rays that pass the shield: '+(pc<0.01?'less than 0.01':fmt(pc,pc<10?2:0))+'%',320,40,C.ink,20,'center');
const show=a=>(a<0.01?'< 0.01':fmt(a,a<100?2:0))+' µSv/h';
const bare=1000*v.D1/(v.d*v.d);
text('No shield',30,339,C.c,17); box(130,324,300,20,'none','#e4e4e0',4); box(130,324,300,20,'none',C.c,4);
text(show(bare),444,339,C.c,17);
text('With shield',30,379,C.d,17); box(130,364,300,20,'none','#e4e4e0',4);
const bw=300/o.weak; if(bw>0.5) box(130,364,bw,20,'none',C.d,Math.min(4,bw/2));
text(show(o.dose),444,379,C.d,17);
};
