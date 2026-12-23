window.PROJECT={
 "title": "Pelton wheel: bucket speed, flow and power",
 "summary": "A Pelton wheel must deliver a set shaft power at a set speed. This page finds the water flow and head it needs, and shows how close the wheel is to its best speed.",
 "hero": {
  "title": "The machine",
  "text": "Water comes through the pipe and valve, and the nozzle turns it into one fast jet. The jet pushes the buckets, and the shaft carries the power to the generator behind the wheel."
 },
 "drawing": {
  "title": "Wheel and jet size",
  "text": "The jet points along the pitch circle, the circle through the bucket centres. Wheel and jet share one scale, but jets thicker than 350 mm are drawn at 350 mm."
 },
 "motion": {
  "title": "Where the water goes after the bucket",
  "text": "The drops show how the water moves after it leaves the bucket, seen from above. At the best wheel speed they have almost no speed left along the jet, so little energy is wasted."
 },
 "graph": {
  "title": "Distance from the best speed",
  "text": "The curve shows how much more power the same jet could give at the best wheel speed. It touches zero where the jet is twice as fast as the bucket."
 },
 "inputs": [
  {
   "key": "D",
   "label": "Pitch circle diameter",
   "unit": "m",
   "min": 1,
   "max": 2,
   "step": 0.05,
   "value": 1.5
  },
  {
   "key": "N",
   "label": "Wheel speed",
   "unit": "rpm",
   "min": 300,
   "max": 600,
   "step": 10,
   "value": 450
  },
  {
   "key": "ratio",
   "label": "Jet speed divided by bucket speed",
   "unit": "",
   "min": 1.4,
   "max": 3,
   "step": 0.05,
   "value": 2.5
  },
  {
   "key": "P",
   "label": "Shaft power needed",
   "unit": "kW",
   "min": 200,
   "max": 2000,
   "step": 50,
   "value": 1200
  }
 ],
 "outputs": [
  {
   "key": "u",
   "label": "Bucket speed",
   "unit": "m/s",
   "digits": 1
  },
  {
   "key": "v1",
   "label": "Jet speed",
   "unit": "m/s",
   "digits": 1
  },
  {
   "key": "Q",
   "label": "Water flow",
   "unit": "m³/s",
   "digits": 3
  },
  {
   "key": "H",
   "label": "Net head",
   "unit": "m",
   "digits": 0
  },
  {
   "key": "gain",
   "label": "Extra power at the best speed",
   "unit": "%",
   "digits": 1
  }
 ],
 "assumptions": "The bucket turns the water through 168 degrees, the nozzle velocity coefficient is 0.97 and the mechanical efficiency is 0.94. Water density is 1000 kg/m³ and gravity is 9.81 m/s². All the water goes through one round jet, and the head is the net head at the nozzle.",
 "steps": [
  {
   "title": "Bucket speed",
   "text": "The wheel size and speed set how fast the buckets move.",
   "tex": "u=\\frac{\\pi D N}{60}",
   "key": "u"
  },
  {
   "title": "Jet speed",
   "text": "The jet is faster than the bucket by the chosen ratio r.",
   "tex": "v_1=r\\,u",
   "key": "v1"
  },
  {
   "title": "Water flow",
   "text": "Divide the shaft power by the power that each cubic metre per second gives.",
   "tex": "Q=\\frac{P}{\\eta_m\\,\\rho\\,u\\,(v_1-u)(1-\\cos\\theta)}",
   "key": "Q"
  },
  {
   "title": "Net head",
   "text": "This is the head needed to make a jet of that speed.",
   "tex": "H=\\frac{(v_1/C_v)^2}{2g}",
   "key": "H"
  },
  {
   "title": "Extra power at the best speed",
   "text": "Keep the same jet and let the buckets move at half its speed. Then compare the two powers.",
   "tex": "\\left(\\frac{(v_1/2)^2}{u\\,(v_1-u)}-1\\right)\\times 100",
   "key": "gain"
  }
 ],
 "plot": {
  "x": "ratio",
  "y": "gain"
 },
 "limits": "Friction in the buckets and air drag on the wheel are left out, so a real wheel needs more water. If the wheel is less than about 10 times as wide as the jet, one jet is too thick and the flow should be shared between several nozzles.",
 "cases": [
  {
   "name": "Best speed in theory",
   "set": {
    "ratio": 2
   },
   "text": "The bucket moves at half the jet speed."
  },
  {
   "name": "Wheel too slow",
   "set": {
    "ratio": 3
   },
   "text": "The water leaves the bucket with speed it did not give up."
  },
  {
   "name": "Wheel too fast",
   "set": {
    "ratio": 1.4
   },
   "text": "The bucket almost runs away from the water."
  }
 ],
 "verdict": [
  {
   "when": [
    "gain",
    ">",
    8
   ],
   "text": "Much energy stays in the water. A better wheel speed would help.",
   "tone": "bad"
  },
  {
   "when": [
    "gain",
    ">",
    1
   ],
   "text": "Close to the best speed, with a little power left to gain.",
   "tone": "ok"
  },
  {
   "text": "This is the best speed for the ideal wheel.",
   "tone": "ok"
  }
 ],
 "real": [
  "In practice the best bucket speed is a little below half, about 0.46 of the jet speed, because bearing and air losses grow with speed."
 ],
 "mistakes": [
  "Using the jet speed for the wheel speed. The bucket must move at about half of it."
 ],
 "sources": [
  [
   "NPTEL, hydraulic turbines",
   "https://archive.nptel.ac.in/content/storage2/courses/112104117/chapter_7/7_5.html",
   "the 0.46 speed ratio"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const g=9.81, rho=1000, th=168*Math.PI/180, Cv=0.97, etam=0.94;
const u=Math.PI*v.D*v.N/60;
const v1=v.ratio*u;
const perQ=rho*u*(v1-u)*(1-Math.cos(th));
const Q=v.P*1000/(etam*perQ);
const H=Math.pow(v1/Cv,2)/(2*g);
const gain=(Math.pow(v1/2,2)/(u*(v1-u))-1)*100;
return {u,v1,Q,H,gain};
};

window.PROJECT.model=function(k,v,o){
k.view(0.95,0.5,1.05);
const wheel=k.group(0,0,0);
k.cyl(1.12,0.16,'darkSteel',0,0,0,'z',wheel);
k.pipe(1.24,1.02,0.26,'steel',0,0,0,'z',wheel);
k.cyl(0.36,0.44,'steel',0,0,0,'z',wheel);
k.cyl(0.2,0.56,'darkSteel',0,0,0,'z',wheel);
for(let i=0;i<8;i++){const a=i*Math.PI/4; k.cyl(0.05,0.24,'black',0.62*Math.cos(a),0.62*Math.sin(a),0,'z',wheel);}
const n=20;
for(let i=0;i<n;i++){
  const b=k.group(0,0,0,wheel); b.rotation.z=i*2*Math.PI/n;
  k.box(0.36,0.1,0.13,'steel',1.3,0.02,0,b);
  k.cyl(0.035,0.32,'black',1.14,0.02,0,'z',b);
  k.box(0.34,0.1,0.03,'brass',1.6,0.04,0,b);
  for(const s of [-1,1]){const c=k.bowl(0.18,'brass',1.6,0.02,s*0.17,b); c.scale.set(1.15,0.8,1);}
}
k.cyl(0.13,3,'steel',0,0,-1.3,'z');
for(const z of [-0.8,-1.6]){
  k.box(0.8,0.56,0.3,'blue',0,0,z);
  k.cyl(0.3,0.34,'blue',0,0.1,z,'z');
  k.box(0.56,1.7,0.26,'grey',0,-1.13,z);
  k.box(1,0.14,0.34,'darkSteel',0,-2.03,z);
  for(const x of [-0.33,0.33]){k.cyl(0.05,0.12,'black',x,0.33,z,'y'); k.cyl(0.045,0.1,'black',x*1.25,-1.92,z,'y');}
}
for(const z of [-1.98,-2.1]) k.cyl(0.32,0.1,'darkSteel',0,0,z,'z');
for(let i=0;i<6;i++){const a=i*Math.PI/3; k.cyl(0.035,0.32,'steel',0.24*Math.cos(a),0.24*Math.sin(a),-2.04,'z');}
k.cyl(0.72,1.4,'green',0,0,-3.1,'z');
for(const z of [-2.4,-3.8]) k.cyl(0.78,0.12,'darkSteel',0,0,z,'z');
for(let i=0;i<14;i++){
  const a=i*2*Math.PI/14, f=k.group(0,0,-3.1); f.rotation.z=a;
  k.box(0.1,0.04,1.22,'green',0.75,0,0,f);
}
k.box(1.2,1.4,1.2,'grey',0,-1.4,-3.1);
k.box(0.3,0.44,0.6,'grey',0.9,0.1,-3.1);
['red','yellow','blue'].forEach((c,i)=>{const z=-2.92-i*0.18; k.tube([[0.95,-0.1,z],[1.15,-0.5,z],[1.25,-1.2,z],[1.28,-2.08,z]],0.045,c);});
k.box(6.6,0.3,5.4,'concrete',-1,-2.25,-1.5);
k.box(3,0.04,1.2,'water',0.4,-2.07,0.15);
for(const z of [-0.5,0.8]) k.box(3.2,0.16,0.1,'concrete',0.4,-2.03,z);
const y=-1.6;
k.tube([[-3.2,y,0],[-3.6,y,-0.08],[-3.85,y,-0.5],[-3.88,y,-1.4],[-3.88,y,-3.8]],0.28,'blue');
for(const z of [-1.5,-3.2]){k.box(0.8,0.24,0.2,'grey',-3.88,-1.98,z); k.ring(0.3,0.04,'darkSteel',-3.88,y,z,'z');}
k.pipe(0.32,0.26,1.2,'blue',-2.7,y,0,'x');
k.sphere(0.4,'blue',-2.72,y,0);
k.cyl(0.18,0.5,'blue',-2.72,y+0.5,0,'y');
k.cyl(0.26,0.08,'darkSteel',-2.72,y+0.76,0,'y');
k.cyl(0.05,0.5,'steel',-2.72,y+1.02,0,'y');
k.ring(0.32,0.04,'red',-2.72,y+1.25,0,'y');
k.box(0.62,0.04,0.05,'red',-2.72,y+1.25,0);
k.box(0.05,0.04,0.62,'red',-2.72,y+1.25,0);
for(const x of [-3.24,-2.14]){
  k.cyl(0.44,0.1,'darkSteel',x,y,0,'x');
  for(let i=0;i<8;i++){const a=i*Math.PI/4+0.2; k.cyl(0.035,0.2,'steel',x,y+0.38*Math.cos(a),0.38*Math.sin(a),'x');}
}
k.cone(0.33,0.17,0.7,'steel',-1.74,y,0,'x');
k.pipe(0.2,0.16,0.08,'brass',-1.38,y,0,'x');
const jet=k.cyl(1,1.35,'water',-0.72,y,0,'x');
const drops=k.dots(48,0.045,'water');
k.label('Water valve',-2.72,-0.35,0.3);
k.label('Nozzle',-1.75,-1.4,0.18);
k.label('Buckets',-0.5,1.52,0.2);
k.label('Generator',0.45,0.55,-2.9);
const flow=k.label('',-0.85,-1.55,0.08);
return (t,v,o)=>{
  wheel.rotation.z=t*Math.min(5,v.N/130);
  const d=Math.sqrt(4*o.Q/(Math.PI*Math.max(1,o.v1)));
  const r=Math.max(0.05,Math.min(0.15,1.6*d/v.D)); jet.scale.set(1,r,r);
  const back=(o.u-0.978*(o.v1-o.u))/Math.max(1,o.v1);
  drops.forEach((p,i)=>{const s=(t*1.2+i/drops.length)%1, side=i%2?1:-1; p.position.set(1.4*back*s+0.14*Math.sin(i*7),y-0.42*s*s,side*(0.3+0.4*s));});
  flow.write('Jet flow '+fmt(o.Q,2)+' m³/s');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const S=115, cx=330, cy=205, R=S*v.D/2, jy=cy+R;
const d=Math.sqrt(4*o.Q/(Math.PI*Math.max(1,o.v1)));
const h=Math.max(1.5,Math.min(20,S*d/2));
text('Side view of the wheel',30,42,C.ink,20);
box(118,jy-h,cx-118,2*h,'none',C.water,0);
path([[30,jy-h-9],[80,jy-h-9],[118,jy-h-2],[118,jy+h+2],[80,jy+h+9],[30,jy+h+9],[30,jy-h-9]],C.ink,2,C.steel);
for(let i=0;i<20;i++){
  ctx.save(); ctx.translate(cx,cy); ctx.rotate(i*Math.PI/10);
  ctx.beginPath(); ctx.moveTo(0.8*R,0); ctx.lineTo(1.16*R,0);
  ctx.bezierCurveTo(1.15*R,-0.14*R,0.93*R,-0.16*R,0.8*R,-0.06*R); ctx.closePath();
  ctx.fillStyle='#d3b264'; ctx.fill(); ctx.strokeStyle=C.ink; ctx.lineWidth=1.3; ctx.stroke(); ctx.restore();
}
circle(cx,cy,0.82*R,C.ink,C.steel);
circle(cx,cy,0.3*R,C.ink,C.paper);
circle(cx,cy,0.13*R,C.ink,C.steel);
for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8; circle(cx+0.55*R*Math.cos(a),cy+0.55*R*Math.sin(a),0.045*R,C.ink,C.paper);}
ctx.save(); ctx.setLineDash([9,4,2,4]); ctx.strokeStyle=C.c; ctx.lineWidth=1.6;
ctx.beginPath(); ctx.arc(cx,cy,R,0,2*Math.PI); ctx.stroke(); ctx.restore();
text('Pitch circle',30,96,C.c,18);
line(134,91,cx-0.707*R,cy-0.707*R,C.c,1.3);
const dx=cx+1.2*R+30;
line(cx+0.72*R,cy-R,dx+7,cy-R,C.dim,1.2);
line(cx+0.72*R,cy+R,dx+7,cy+R,C.dim,1.2);
arrow(dx,cy,dx,cy-R,C.ink,1.6);
arrow(dx,cy,dx,cy+R,C.ink,1.6);
text('D = '+fmt(v.D,2)+' m',dx+12,cy+6,C.ink,18);
text('v1 = '+fmt(o.v1,1)+' m/s',30,jy-h-20,C.b,18);
text('Jet d = '+fmt(d*1000,0)+' mm',30,jy+h+31,C.b,18);
const uy=cy+1.2*R+14;
arrow(cx,uy,cx+70,uy,C.a,4);
text('u = '+fmt(o.u,1)+' m/s',cx+82,uy+6,C.a,18);
text('Wheel to jet ratio D/d = '+fmt(v.D/d,1),30,397,C.ink,17);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const y=185, th=168*Math.PI/180, V=160, T=3, p=t%T;
const v1=Math.max(1,o.v1), ub=V*o.u/v1, w=V-ub;
const ax=ub+w*Math.cos(th), ay=w*Math.sin(th);
const bx=200+ub*p;
box(100,y-9,Math.max(0,bx-100),18,'none',C.water,0);
for(let i=0;i<20;i++){const x=100+((t*V+i*24)%480); if(x<bx-6) circle(x,y,3,'none','#ffffff');}
path([[30,y-26],[72,y-26],[104,y-12],[104,y+12],[72,y+26],[30,y+26],[30,y-26]],C.ink,2,C.steel);
for(let q=0;q<p;q+=0.15){
  const age=p-q, x=200+ub*q-8+ax*age;
  for(const s of [-1,1]) circle(x,y+s*(44+ay*age),4,'none',C.water);
}
ctx.save(); ctx.translate(bx,y); ctx.lineCap='round';
for(const s of [-1,1]){
  ctx.beginPath(); ctx.arc(0,s*25,17,-Math.PI/2,Math.PI/2); ctx.lineWidth=9; ctx.strokeStyle=C.water; ctx.stroke();
  ctx.beginPath(); ctx.arc(0,s*25,25,-Math.PI/2,Math.PI/2); ctx.lineWidth=9; ctx.strokeStyle=C.ink; ctx.stroke();
  ctx.lineWidth=6; ctx.strokeStyle='#c49a3f'; ctx.stroke();
}
ctx.restore();
arrow(bx+34,y,bx+34+0.3*ub,y,C.a,4);
const rel=ax/V;
const msg=Math.abs(rel)<0.06?'Best speed: the water has almost stopped':(rel<0?'Slow wheel: the water still flows back':'Fast wheel: the water is carried along');
text(msg,320,42,C.ink,20,'center');
text('Jet '+fmt(o.v1,1)+' m/s',30,148,C.b,17);
text('Nozzle',30,232,C.dim,17);
text('Bucket '+fmt(o.u,1)+' m/s',610,84,C.a,17,'right');
const share=Math.max(0,Math.min(1,2*o.u*(o.v1-o.u)*(1-Math.cos(th))/(v1*v1)));
text('Jet power passed to the bucket',30,350,C.ink,17);
box(30,364,500,20,'none',C.grid,4);
box(30,364,500*share,20,'none',C.d,4);
text(fmt(share*100,1)+' %',545,380,C.d,18);
};
