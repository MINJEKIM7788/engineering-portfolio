window.PROJECT={
 "title": "Symmetrical components: three uneven currents as three simple sets",
 "summary": "Any uneven set of three currents is the sum of a positive, a negative and a zero sequence set. This page splits three phase currents into those sets and shows what each one means for a power system.",
 "hero": {
  "title": "The equipment",
  "text": "Three phase conductors and a neutral pass through current transformers. Thin wires carry a small copy of each current to the protection relay, which can work out the three sets."
 },
 "drawing": {
  "title": "The three sets side by side",
  "text": "The curved arrows from a to b turn one way in the positive set and the opposite way in the negative set, while all three zero arrows point the same way. Small sets are enlarged by the factor written under the circle."
 },
 "motion": {
  "title": "Adding the sets tip to tail",
  "text": "All arrows turn the same way, and a grey positive, a green negative and a dark zero arrow add up to each thick phase current. The picture pauses at the instant of the side-by-side drawing, then makes one full turn. The × in a label shows how much that part is enlarged."
 },
 "graph": {
  "title": "Phase b and the negative sequence",
  "text": "At the start values, the negative sequence current is lowest when Ib is near 700 A. It does not reach zero there, because the angles are uneven too."
 },
 "inputs": [
  {
   "key": "Ia",
   "label": "Size of Ia (angle 0°)",
   "unit": "A",
   "min": 100,
   "max": 1000,
   "step": 10,
   "value": 620
  },
  {
   "key": "Ib",
   "label": "Size of Ib",
   "unit": "A",
   "min": 0,
   "max": 1000,
   "step": 10,
   "value": 380
  },
  {
   "key": "Ic",
   "label": "Size of Ic",
   "unit": "A",
   "min": 0,
   "max": 1000,
   "step": 10,
   "value": 450
  },
  {
   "key": "angB",
   "label": "Angle of Ib",
   "unit": "°",
   "min": -180,
   "max": -60,
   "step": 1,
   "value": -105
  },
  {
   "key": "angC",
   "label": "Angle of Ic",
   "unit": "°",
   "min": 60,
   "max": 180,
   "step": 1,
   "value": 140
  }
 ],
 "outputs": [
  {
   "key": "I0",
   "label": "Zero sequence current I0",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "I1",
   "label": "Positive sequence current I1",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "I2",
   "label": "Negative sequence current I2",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "In",
   "label": "Neutral current",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "unb",
   "label": "I2 as a share of I1",
   "unit": "%",
   "digits": 1
  }
 ],
 "assumptions": "The operator a is 1 at 120 degrees, and Ia is the reference at 0 degrees. The phase order is a, b, c, so a balanced set has angles 0, -120 and +120 degrees and contains only I1. The current in the neutral or ground is 3 times I0, and I0 needs a neutral or ground path. I2 heats generator rotors because its field turns backwards against the rotor. The result messages change at 5 % for I2 and 20 A for the neutral. These levels were picked for this page and are not limits from a standard.",
 "steps": [
  {
   "title": "Zero sequence",
   "text": "Add the three currents with their angles and divide by three.",
   "tex": "I_0=\\frac{1}{3}\\left|\\mathbf{I}_a+\\mathbf{I}_b+\\mathbf{I}_c\\right|",
   "key": "I0"
  },
  {
   "title": "Positive sequence",
   "text": "Turn Ib by 120 degrees and Ic by 240 degrees before adding. A balanced set then lines up fully.",
   "tex": "I_1=\\frac{1}{3}\\left|\\mathbf{I}_a+a\\,\\mathbf{I}_b+a^2\\,\\mathbf{I}_c\\right|",
   "key": "I1"
  },
  {
   "title": "Negative sequence",
   "text": "Swap the two turns. A balanced set now cancels to zero.",
   "tex": "I_2=\\frac{1}{3}\\left|\\mathbf{I}_a+a^2\\,\\mathbf{I}_b+a\\,\\mathbf{I}_c\\right|",
   "key": "I2"
  },
  {
   "title": "Neutral current",
   "text": "The zero sequence currents of all three phases return together through the neutral or ground.",
   "tex": "I_n=3I_0",
   "key": "In"
  },
  {
   "title": "Share of negative sequence",
   "text": "Compare the negative set with the positive set.",
   "tex": "\\frac{I_2}{I_1}\\times 100",
   "key": "unb"
  }
 ],
 "plot": {
  "x": "Ib",
  "y": "I2"
 },
 "cases": [
  {
   "name": "Balanced load",
   "set": {
    "Ia": 500,
    "Ib": 500,
    "Ic": 500,
    "angB": -120,
    "angC": 120
   },
   "text": "Only the positive set is left, and the neutral carries no current."
  },
  {
   "name": "Only phase a",
   "set": {
    "Ia": 900,
    "Ib": 0,
    "Ic": 0,
    "angB": -120,
    "angC": 120
   },
   "text": "All three sets have the same size, and the full phase current returns through the neutral or ground."
  },
  {
   "name": "Phase c open",
   "set": {
    "Ia": 500,
    "Ib": 500,
    "Ic": 0,
    "angB": -180,
    "angC": 120
   },
   "text": "The current goes out in a and back in b, so the neutral carries nothing, but I2 is as large as I1."
  }
 ],
 "verdict": [
  {
   "when": [
    "unb",
    ">",
    5
   ],
   "text": "There is a clear negative sequence current, which would heat a generator rotor.",
   "tone": "bad"
  },
  {
   "when": [
    "In",
    ">",
    20
   ],
   "text": "The negative sequence is small, but current flows in the neutral or ground.",
   "tone": "bad"
  },
  {
   "text": "The three currents are close to a balanced set.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Adding only the sizes of the currents. The angles must be included at every step.",
  "Swapping a and a squared, which swaps I1 and I2.",
  "Taking I0 as the neutral current. The neutral carries three times I0."
 ],
 "limits": "The method uses steady sine-wave currents at one frequency. Harmonics, the short offset at the start of a fault and current transformer errors are left out."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const r=Math.PI/180;
const m=[v.Ia,v.Ib,v.Ic], th=[0,v.angB*r,v.angC*r];
const size=s=>{
  let x=0,y=0;
  for(let i=0;i<3;i++){const a=th[i]+s*i*120*r; x+=m[i]*Math.cos(a); y+=m[i]*Math.sin(a);}
  return Math.sqrt(x*x+y*y)/3;
};
const I0=size(0), I1=size(1), I2=size(-1);
const In=3*I0;
const unb=I1>0?I2/I1*100:0;
return {I0,I1,I2,In,unb};
};

window.PROJECT.model=function(k,v,o){
k.view(0.55,0.62,1);
k.box(7,0.2,4.8,'concrete',0,-1.3,-0.1);
const zs=[-1.5,-0.5,0.5,1.5], cols=['red','orange','blue','white'];
for(let i=0;i<4;i++){
  const z=zs[i], cx=-1.2+0.8*i;
  k.cyl(0.1,6.5,'copper',0,0,z,'x');
  k.cyl(0.15,5.7,cols[i],0,0,z,'x');
  for(const s of [-1,1]){
    k.box(0.34,0.08,0.3,'copper',s*3.2,0,z);
    k.cyl(0.06,0.2,'steel',s*3.22,0,z,'y');
    const x=s*2.6;
    k.cyl(0.12,0.95,'white',x,-0.72,z,'y');
    for(let j=0;j<4;j++) k.cyl(0.21,0.06,'white',x,-1.02+j*0.2,z,'y');
    k.cyl(0.24,0.06,'darkSteel',x,-1.17,z,'y');
    k.box(0.2,0.09,0.5,'steel',x,-0.2,z);
    k.pipe(0.2,0.15,0.18,'steel',x,0,z,'x');
    for(const q of [-1,1]) k.cyl(0.035,0.12,'darkSteel',x,-0.13,z+q*0.21,'y');
  }
  k.pipe(0.42,0.24,0.4,'black',cx,0,z,'x');
  for(const s of [-1,1]) k.pipe(0.45,0.23,0.05,'darkSteel',cx+s*0.21,0,z,'x');
  k.box(0.3,0.8,0.44,'darkSteel',cx,-0.81,z);
  k.box(0.56,0.06,0.6,'steel',cx,-1.17,z);
  for(const s of [-1,1]) k.cyl(0.04,0.08,'black',cx+s*0.22,-1.12,z+0.2,'y');
  k.box(0.28,0.14,0.26,'grey',cx,0.47,z);
  for(const s of [-1,1]) k.cyl(0.035,0.1,'brass',cx+s*0.07,0.58,z,'y');
  const tx=-0.75+0.5*i;
  k.tube([[cx,0.58,z],[cx,0.85,z-0.12],[cx,0.92,-1.85],[tx,0.8,-2.05],[tx,0.62,-2.1]],0.028,cols[i]);
}
k.tube([[-3.2,-0.02,1.5],[-3.25,-0.4,1.5],[-3.2,-0.9,1.5],[-3.2,-1.2,1.5]],0.045,'green');
k.cyl(0.08,0.08,'brass',-3.2,-1.17,1.5,'y');
k.box(3.6,3.4,0.12,'grey',0,0.5,-2.3);
for(const x of [-1.65,1.65]) for(const y of [-1.0,2.05]) k.cyl(0.05,0.06,'darkSteel',x,y,-2.22,'z');
k.box(2.2,0.18,0.14,'white',0,0.62,-2.17);
for(let i=0;i<8;i++) k.cyl(0.04,0.05,'brass',-0.875+i*0.25,0.62,-2.09,'z');
k.box(1.7,1.1,0.4,'darkSteel',0,1.45,-2.05);
k.box(1.8,1.2,0.05,'steel',0,1.45,-2.2);
k.box(1.56,0.96,0.04,'black',0,1.45,-1.84);
k.box(0.8,0.46,0.03,'glow:#9fe8c0',-0.28,1.62,-1.81);
for(let i=0;i<4;i++) k.sphere(0.04,'glow:#58d878',0.32,1.8-i*0.13,-1.81);
for(let i=0;i<5;i++) k.cyl(0.055,0.06,'grey',-0.58+i*0.18,1.18,-1.8,'z');
for(let i=0;i<2;i++) k.cyl(0.07,0.06,i?'red':'green',0.6,1.3+i*0.3,-1.8,'z');
const n=10, dots=k.dots(n*4,0.045,'glow:#fff2a8');
k.label('Three phase conductors',2.0,0.15,-0.5);
k.label('Current transformer',0.4,0.42,0.5);
const neutral=k.label('Neutral',-1.6,0.1,1.62);
const relay=k.label('Protection relay',0.6,1.9,-1.83);
return (t,v,o)=>{
  const r=Math.PI/180, m=[v.Ia,v.Ib,v.Ic], th=[0,v.angB*r,v.angC*r];
  const top=Math.max(v.Ia,v.Ib,v.Ic,1);
  const mv=[0,1,2].map(i=>0.18*m[i]/top*Math.sin(t*3+th[i]));
  mv.push(-(mv[0]+mv[1]+mv[2]));
  dots.forEach((d,q)=>{const i=Math.floor(q/n), j=q%n; d.position.set(-1.89+j*0.42+mv[i],0.16,zs[i]);});
  neutral.write('Neutral '+fmt(o.In,0)+' A');
  relay.write('Relay: I2 is '+fmt(o.unb,0)+' % of I1');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const r=Math.PI/180, m=[v.Ia,v.Ib,v.Ic], th=[0,v.angB*r,v.angC*r];
const ang=s=>{let x=0,y=0; for(let i=0;i<3;i++){const a=th[i]+s*i*120*r; x+=m[i]*Math.cos(a); y+=m[i]*Math.sin(a);} return Math.atan2(y,x);};
const arr=(x1,y1,x2,y2,col,w,h,b)=>{
  const d=Math.hypot(x2-x1,y2-y1); if(d<0.5) return;
  const ux=(x2-x1)/d, uy=(y2-y1)/d, hl=Math.min(h,d*0.6), hx=x2-ux*hl, hy=y2-uy*hl;
  line(x1,y1,hx,hy,col,w);
  path([[x2,y2],[hx-uy*b,hy+ux*b],[hx+uy*b,hy-ux*b],[x2,y2]],col,0.5,col);
};
const factors=[1,2,3,4,5,6,8,10,15,20,30,40,60,100];
const cols=[C.c,C.a,C.b], cy=200, R=80, Lmax=70, Rc=90;
const top=Math.max(o.I0,o.I1,o.I2,1), sc=Lmax/top;
const sets=[[115,1,o.I1,'Positive I1 = '],[320,-1,o.I2,'Negative I2 = '],[525,0,o.I0,'Zero I0 = ']];
for(const [cx,s,I,name] of sets){
  circle(cx,cy,R,C.grid,'none');
  line(cx-R,cy,cx+R,cy,C.grid,1);
  line(cx,cy-R,cx,cy+R,C.grid,1);
  text(name+fmt(I,0)+' A',cx,70,C.ink,17,'center');
  if(I<top*0.005){
    text('Too small to draw',cx,325,C.dim,17,'center');
  } else {
    let kf=1;
    for(const q of factors) if(I*sc*q<=Lmax+0.01) kf=q;
    const L=I*sc*kf, f=ang(s);
    for(let i=0;i<3;i++){
      const a=f-s*i*120*r, off=s===0?(i-1)*12:0;
      const x0=cx+off*Math.sin(a), y0=cy+off*Math.cos(a);
      arr(x0,y0,x0+L*Math.cos(a),y0-L*Math.sin(a),cols[i],3,11,4.5);
    }
    if(s!==0){
      const pt=d=>[cx+Rc*Math.cos(f-s*d*r),cy-Rc*Math.sin(f-s*d*r)];
      const pts=[];
      for(let d=6;d<=104;d+=7) pts.push(pt(d));
      path(pts,C.dim,2,'none');
      const p=pts[pts.length-1], e=pt(115);
      arr(p[0],p[1],e[0],e[1],C.dim,2,11,5);
    }
    if(kf>1) text('Drawn ×'+kf,cx,325,C.dim,17,'center');
  }
  circle(cx,cy,3,C.ink,C.ink);
}
['Phase a','Phase b','Phase c'].forEach((s,i)=>{
  const x=125+i*150;
  line(x,374,x+30,374,cols[i],4);
  text(s,x+40,380,cols[i],17);
});
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const r=Math.PI/180, m=[v.Ia,v.Ib,v.Ic], th=[0,v.angB*r,v.angC*r];
const ang=s=>{let x=0,y=0; for(let i=0;i<3;i++){const a=th[i]+s*i*120*r; x+=m[i]*Math.cos(a); y+=m[i]*Math.sin(a);} return Math.atan2(y,x);};
const arr=(x1,y1,x2,y2,col,w,h,b)=>{
  const d=Math.hypot(x2-x1,y2-y1); if(d<0.5) return;
  const ux=(x2-x1)/d, uy=(y2-y1)/d, hl=Math.min(h,d*0.6), hx=x2-ux*hl, hy=y2-uy*hl;
  line(x1,y1,hx,hy,col,w);
  path([[x2,y2],[hx-uy*b,hy+ux*b],[hx+uy*b,hy-ux*b],[x2,y2]],col,0.5,col);
};
const factors=[1,2,3,4,5,6,8,10,15,20,30,40,60,100];
const cols=[C.c,C.a,C.b];
const tc=t%9, w=tc<3?0:(tc-3)/6*2*Math.PI;
const top=Math.max(o.I0,o.I1,o.I2,1), Lmax=41, small=Lmax/top;
const sets=[
  {s:1,I:o.I1,y:75,n:'Positive ',col:C.dim},
  {s:-1,I:o.I2,y:200,n:'Negative ',col:C.d},
  {s:0,I:o.I0,y:325,n:'Zero ',col:C.ink}
];
for(const q of sets){
  q.f=ang(q.s)+w;
  circle(72,q.y,46,C.grid,'none');
  let kf=1;
  if(q.I>=top*0.005){
    for(const g of factors) if(q.I*small*g<=Lmax+0.01) kf=g;
    const L=q.I*small*kf;
    for(let i=0;i<3;i++){
      const a=q.f-q.s*i*120*r, off=q.s===0?(i-1)*9:0;
      const x0=72+off*Math.sin(a), y0=q.y+off*Math.cos(a);
      arr(x0,y0,x0+L*Math.cos(a),y0-L*Math.sin(a),cols[i],2.5,8,3.5);
    }
  }
  circle(72,q.y,2.5,C.ink,C.ink);
  text(q.n+fmt(q.I,0)+' A'+(kf>1?', ×'+kf:''),126,q.y+6,q.col,16);
}
const cx=435, cy=165, R=135, sum=Math.max(1,o.I0+o.I1+o.I2), big=R/sum;
circle(cx,cy,R,C.grid,'none');
line(cx-R,cy,cx+R,cy,C.grid,1);
line(cx,cy-R,cx,cy+R,C.grid,1);
const chains=[0,1,2].map(i=>{
  const pts=[[cx,cy]];
  for(const q of sets){
    const a=q.f-q.s*i*120*r, p=pts[pts.length-1];
    pts.push([p[0]+q.I*big*Math.cos(a),p[1]-q.I*big*Math.sin(a)]);
  }
  return pts;
});
chains.forEach((p,i)=>{
  if(Math.hypot(p[3][0]-cx,p[3][1]-cy)>4) arr(cx,cy,p[3][0],p[3][1],cols[i],5,12,6);
});
chains.forEach(p=>{
  sets.forEach((q,j)=>{
    if(q.I*big>2) arr(p[j][0],p[j][1],p[j+1][0],p[j+1][1],q.col,2,6,2.8);
  });
  let left=(t%3)/3*sum*big;
  for(let j=0;j<3;j++){
    const len=sets[j].I*big;
    if(left<=len||j===2){
      const g=len>0?Math.min(1,left/len):0;
      circle(p[j][0]+(p[j+1][0]-p[j][0])*g,p[j][1]+(p[j+1][1]-p[j][1])*g,3.5,C.ink,'#ffffff');
      break;
    }
    left-=len;
  }
});
circle(cx,cy,4,C.ink,C.ink);
const A=chains[0];
const mx=(A[1][0]+A[2][0]+A[3][0])/3, my=(A[1][1]+A[2][1]+A[3][1])/3;
const far=Math.max(...[1,2,3].map(j=>Math.hypot(A[j][0]-mx,A[j][1]-my)));
const M=far>3?Math.min(4,Math.floor(88/far+0.001)/2):0;
if(M>=1.5){
  const ix=565, iy=318, ir=55;
  const z=A.map(p=>[ix+(p[0]-mx)*M,iy+(p[1]-my)*M]);
  circle(mx,my,ir/M,C.dim,'none');
  circle(ix,iy,ir,C.dim,C.paper);
  ctx.save();
  ctx.beginPath(); ctx.arc(ix,iy,ir-1,0,2*Math.PI); ctx.clip();
  arr(z[0][0],z[0][1],z[3][0],z[3][1],cols[0],5,13,6);
  sets.forEach((q,j)=>{
    if(q.I*big*M>3) arr(z[j][0],z[j][1],z[j+1][0],z[j+1][1],q.col,2.5,9,3.8);
  });
  ctx.restore();
  text('Tip of phase a, ×'+M,500,344,C.dim,16,'right');
}
['Phase a','Phase b','Phase c'].forEach((s,i)=>{
  const x=285+i*115;
  line(x,390,x+22,390,cols[i],5);
  text(s,x+30,396,cols[i],16);
});
};
