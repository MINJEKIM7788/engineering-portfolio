window.PROJECT={
 "title": "See-through display: a picture carried inside glass",
 "summary": "In AI glasses, a thin clear plate can carry a picture from a small projector to the eye. This page shows how total internal reflection keeps the light inside and what limits the width of the picture.",
 "hero": {
  "title": "The glasses",
  "text": "A projector at the hinge shines into the input grating. The light bounces inside the glass until the output grating sends it to the eye. The plate is drawn much thicker than real so the bounces are easy to see."
 },
 "drawing": {
  "title": "The angles that fit",
  "text": "All angles are measured from the dashed line. The whole picture must fit in the shaded wedge, between the critical angle and the largest usable angle. Each edge of the picture in air has the same colour as its ray in the glass."
 },
 "motion": {
  "title": "Light bouncing to the eye",
  "text": "Light enters on the left, reflects from both faces and leaves at the output grating. The angle and the thickness are drawn to scale, and the light is slowed down so you can follow it."
 },
 "graph": {
  "title": "Higher index, wider picture",
  "text": "A higher refractive index lowers the critical angle and bends light more strongly. This leaves room for a wider picture."
 },
 "inputs": [
  {
   "key": "n",
   "label": "Refractive index of the glass",
   "unit": "",
   "min": 1.5,
   "max": 2.0,
   "step": 0.01,
   "value": 1.8
  },
  {
   "key": "lam",
   "label": "Wavelength of the light",
   "unit": "nm",
   "min": 450,
   "max": 650,
   "step": 5,
   "value": 530
  },
  {
   "key": "A",
   "label": "Largest angle in the glass",
   "unit": "°",
   "min": 65,
   "max": 85,
   "step": 1,
   "value": 75
  },
  {
   "key": "d",
   "label": "Glass thickness",
   "unit": "mm",
   "min": 0.4,
   "max": 1.5,
   "step": 0.05,
   "value": 0.7
  }
 ],
 "outputs": [
  {
   "key": "tc",
   "label": "Critical angle",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "fov",
   "label": "Field of view",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "per",
   "label": "Grating period",
   "unit": "nm",
   "digits": 0
  },
  {
   "key": "tm",
   "label": "Angle in the glass, picture centre",
   "unit": "°",
   "digits": 1
  },
  {
   "key": "hop",
   "label": "Distance between bounces",
   "unit": "mm",
   "digits": 2
  }
 ],
 "assumptions": "The glass is one flat plate in air, and air has a refractive index of 1. Light stays inside when its angle is larger than the critical angle, asin(1/n). The grating follows n·sin(angle in glass) = sin(angle in air) + wavelength/period. The whole picture must fit between the critical angle and the chosen largest angle, and its centre enters straight on. The bounce distance is measured on the same face for the centre of the picture. The words narrow (below 30°) and wide (45° or more) are only labels chosen for this page.",
 "steps": [
  {
   "title": "Critical angle",
   "text": "Light that hits the surface at a larger angle than this stays inside the glass.",
   "tex": "\\theta_c=\\arcsin\\left(\\frac{1}{n}\\right)",
   "key": "tc"
  },
  {
   "title": "Field of view",
   "text": "This is the widest picture that fits between the critical angle and the largest angle.",
   "tex": "FOV=2\\arcsin\\left(\\frac{n\\sin\\theta_{max}-1}{2}\\right)",
   "key": "fov"
  },
  {
   "title": "Grating period",
   "text": "This line spacing puts the picture in the middle of the usable range.",
   "tex": "\\Lambda=\\frac{2\\lambda}{1+n\\sin\\theta_{max}}",
   "key": "per"
  },
  {
   "title": "Angle of the picture centre",
   "text": "The grating bends light that enters straight on to this angle.",
   "tex": "\\theta_m=\\arcsin\\left(\\frac{\\lambda}{\\Lambda n}\\right)",
   "key": "tm"
  },
  {
   "title": "Distance between bounces",
   "text": "Light crosses the plate twice before it meets the same face again.",
   "tex": "s=2d\\tan\\theta_m",
   "key": "hop"
  }
 ],
 "plot": {
  "x": "n",
  "y": "fov"
 },
 "cases": [
  {
   "name": "Low index glass",
   "set": {
    "n": 1.5,
    "lam": 530,
    "A": 75,
    "d": 0.7
   },
   "text": "The usable range of angles is small, so the picture is only about 26° wide."
  },
  {
   "name": "High index glass",
   "set": {
    "n": 2.0,
    "lam": 530,
    "A": 75,
    "d": 0.7
   },
   "text": "The same shape in denser glass carries a picture about 56° wide."
  },
  {
   "name": "Thick plate",
   "set": {
    "n": 1.8,
    "lam": 530,
    "A": 75,
    "d": 1.5
   },
   "text": "The bounces move farther apart, but the field of view stays the same."
  }
 ],
 "verdict": [
  {
   "when": [
    "fov",
    "<",
    30
   ],
   "text": "The picture is narrow. A higher index or a larger usable angle makes it wider.",
   "tone": "bad"
  },
  {
   "when": [
    "fov",
    "<",
    45
   ],
   "text": "The picture has a medium width for this single plate and single colour.",
   "tone": "ok"
  },
  {
   "text": "The picture is wide, because the glass keeps a large range of angles inside.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Measuring the angle from the glass surface. It must be measured from the line at right angles to the surface.",
  "Expecting thicker glass to give a wider picture. Thickness only changes the distance between bounces.",
  "Taking the range of angles inside the glass as the field of view. The angles change when the light goes out into air."
 ],
 "limits": "This is for one colour, one flat glass plate and one direction. The gratings are assumed to work the same at every angle, so brightness and colour errors are not included."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const r=Math.PI/180;
const s=v.n*Math.sin(v.A*r);
const tc=Math.asin(1/v.n)/r;
const fov=s>1?2*Math.asin((s-1)/2)/r:NaN;
const per=2*v.lam/(1+s);
const tmr=Math.asin(v.lam/(per*v.n));
const tm=tmr/r;
const hop=2*v.d*Math.tan(tmr);
return {tc,fov,per,tm,hop};
};

window.PROJECT.model=function(k,v,o){
k.view(-0.35,0.65,1);
const A=1.4, B=0.95, CX=1.8, XI=2.75, XO=1.5;
function outline(cx,a,b,n){
  const pts=[];
  for(let i=0;i<n;i++){
    const q=i*2*Math.PI/n, c=Math.cos(q), s=Math.sin(q);
    pts.push([cx+a*Math.sign(c)*Math.pow(Math.abs(c),0.6), b*Math.sign(s)*Math.pow(Math.abs(s),0.6)]);
  }
  return pts;
}
const fronts=[], backs=[], plates=[];
for(const s of [-1,1]){
  const pg=k.group(s*CX,0,0);
  k.plate(outline(0,A,B,48),1,'glass',0,0,0,pg);
  plates.push(pg);
  const ring=outline(s*CX,A+0.03,B+0.03,48).map(p=>[p[0],p[1],0]);
  ring.push(ring[0].slice());
  const f=k.group(0,0,0), b=k.group(0,0,0);
  k.tube(ring,0.085,'black',f); k.tube(ring,0.085,'black',b);
  fronts.push(f); backs.push(b);
  k.box(0.3,0.44,0.62,'black',s*3.33,0.3,-0.12);
  k.box(0.12,0.34,0.2,'steel',s*3.36,0.3,-0.48);
  k.cyl(0.045,0.5,'steel',s*3.4,0.3,-0.52,'y');
  for(const y of [0.18,0.42]) k.cyl(0.035,0.03,'steel',s*3.33,y,0.2,'z');
  k.box(0.16,0.42,1.75,'black',s*3.4,0.3,-1.45);
  k.box(0.03,0.06,1.4,'grey',s*3.49,0.3,-1.45);
  k.tube([[s*3.4,0.3,-2.25],[s*3.39,0.27,-2.6],[s*3.35,0.05,-2.95],[s*3.28,-0.3,-3.2]],0.09,'rubber');
  k.tube([[s*0.42,-0.15,-0.2],[s*0.34,-0.2,-0.4],[s*0.3,-0.3,-0.46]],0.025,'steel');
  const pad=k.sphere(0.15,'rubber',s*0.28,-0.33,-0.48); pad.scale.set(0.45,1.1,0.7);
}
k.tube([[-0.42,0.3,0],[-0.2,0.42,0.03],[0.2,0.42,0.03],[0.42,0.3,0]],0.1,'black');
k.box(0.62,0.56,0.5,'darkSteel',XI,0,-1.05);
for(let i=0;i<6;i++) k.box(0.04,0.1,0.44,'steel',XI-0.25+i*0.1,0.32,-1.05);
k.cyl(0.21,0.3,'black',XI,0,-0.67,'z');
k.ring(0.19,0.025,'steel',XI,0,-0.52,'z');
k.cyl(0.16,0.03,'glass',XI,0,-0.52,'z');
k.box(0.32,0.16,0.3,'darkSteel',3.19,0.12,-1.05);
for(let i=0;i<4;i++) k.box(0.05,0.03,0.06,'gold',XI-0.18+i*0.12,-0.2,-1.32);
k.tube([[XI,-0.12,-1.3],[XI+0.1,-0.1,-1.55],[3.2,0.1,-1.7],[3.32,0.2,-1.9]],0.035,'copper');
const gr=k.group(0,0,0);
for(let i=-3;i<=3;i++){const h=2*Math.sqrt(0.25*0.25-Math.pow(i*0.065,2)); k.box(0.025,h,0.015,'gold',XI+i*0.065,0,0,gr);}
for(let i=0;i<17;i++) k.box(0.02,0.9,0.015,'gold',1.0+i*1.1/16,0,0,gr);
const eye=k.group(XO,0,-1.75);
k.sphere(0.55,'white',0,0,0,eye);
k.cyl(0.25,0.05,'blue',0,0,0.49,'z',eye);
k.cyl(0.11,0.05,'black',0,0,0.51,'z',eye);
const sets=['#2f6bff','#19c34a','#f0b400','#f0322a'].map(c=>{
  const a=[];
  for(let i=0;i<14;i++){const g=k.group(0,0,0); k.cyl(0.024,1,'glow:'+c,0,0,0,'x',g); g.visible=false; a.push(g);}
  return a;
});
const dots=k.dots(14,0.045,'glow:#ffffff');
function place(g,a,b){
  const dx=b[0]-a[0], dz=b[1]-a[1];
  g.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);
  g.rotation.y=Math.atan2(-dz,dx);
  g.scale.set(Math.max(0.001,Math.hypot(dx,dz)),1,1);
  g.visible=true;
}
k.label('Projector',XI,0.25,-0.85);
k.label('Input grating',XI,-0.18,-0.15);
k.label('Output grating',1.15,-0.4,-0.15);
k.label('Eye',XO,0.35,-1.7);
const glass=k.label('',2.1,-0.75,0.15);
return (t,v,o)=>{
  const T=0.28+0.2*(v.d-0.4)/1.1, h=T/2;
  plates.forEach(p=>p.scale.set(1,1,T));
  fronts.forEach(f=>{f.position.z=h;}); backs.forEach(b=>{b.position.z=-h;});
  gr.position.z=-h-0.01;
  const half=T*Math.tan(o.tm*Math.PI/180);
  const zig=[[XI,-h]], hits=[];
  for(let j=1;j<=5;j++){
    const x=XI-2*half*j;
    if(x<1.0) break;
    zig.push([x+half,h]); zig.push([x,-h]);
    if(x<=2.1) hits.push(x);
  }
  let best=hits.length?hits[0]:XO;
  hits.forEach(x=>{if(Math.abs(x-XO)<Math.abs(best-XO)) best=x;});
  eye.position.x=best;
  const segs=[[[XI,-0.5],[XI,-h]]];
  for(let i=1;i<zig.length;i++) segs.push([zig[i-1],zig[i]]);
  hits.forEach(x=>segs.push([[x,-h],[x,-1.2]]));
  const ci=v.lam<490?0:v.lam<565?1:v.lam<600?2:3;
  sets.forEach((a,c)=>a.forEach((g,i)=>{ if(c===ci&&i<segs.length) place(g,segs[i][0],segs[i][1]); else g.visible=false; }));
  const way=[[XI,-0.5]];
  for(const p of zig){way.push(p); if(p[1]<0&&Math.abs(p[0]-best)<1e-6) break;}
  way.push([best,-1.2]);
  const len=[]; let L=0;
  for(let i=1;i<way.length;i++){const q=Math.hypot(way[i][0]-way[i-1][0],way[i][1]-way[i-1][1]); len.push(q); L+=q;}
  dots.forEach((d,i)=>{
    let s=((t*0.22+i/dots.length)%1)*L, j=0;
    for(let q=0;q<len.length-1&&s>len[q];q++){s-=len[q]; j=q+1;}
    const f=Math.min(1,s/Math.max(1e-6,len[j]));
    d.position.set(way[j][0]+(way[j+1][0]-way[j][0])*f,0,way[j][1]+(way[j+1][1]-way[j][1])*f);
  });
  glass.write('Glass plate, FOV '+fmt(o.fov,0)+'°');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const r=Math.PI/180, X=150, Y=300, R=190;
box(40,90,560,210,C.ink,'#e4f0f5',0);
const at=(deg,q)=>[X+q*Math.sin(deg*r),Y-q*Math.cos(deg*r)];
const wedge=[[X,Y]];
for(let i=0;i<=24;i++) wedge.push(at(o.tc+(v.A-o.tc)*i/24,R));
wedge.push([X,Y]);
path(wedge,'none',1,'rgba(60,150,90,0.22)');
for(let y=100;y<Y;y+=14) line(X,y,X,Math.min(Y,y+8),C.dim,1.5);
const rays=[[o.tc,C.c,'Critical angle ',130],[o.tm,C.d,'Picture centre ',190],[v.A,C.a,'Largest angle ',250]];
for(const q of rays){
  const e=at(q[0],R);
  arrow(X,Y,e[0],e[1],q[1],3);
  line(e[0]+5,e[1]-2,380,q[3]-6,C.dim,1);
  text(q[2]+fmt(q[0],1)+'°',388,q[3],q[1],18);
}
for(let i=0;i<10;i++) box(X-53+i*11,Y,6,8,C.ink,C.steel,0);
const half=(isFinite(o.fov)?o.fov:0)/2, dx=75*Math.tan(half*r);
arrow(X-dx,387,X,312,C.a,2.5);
arrow(X+dx,387,X,312,C.c,2.5);
arrow(X,387,X,312,C.d,2.5);
const arc=[];
for(let i=0;i<=16;i++){const q=(-half+2*half*i/16)*r; arc.push([X+58*Math.sin(q),312+58*Math.cos(q)]);}
path(arc,C.ink,1.5);
text('Cut through the glass plate',40,50,C.ink,20);
text('Glass',52,120,C.dim,17);
text('Air',52,335,C.dim,17);
text('Grating period '+fmt(o.per,0)+' nm',225,338,C.ink,18);
text('Field of view '+fmt(o.fov,1)+'°',225,372,C.b,20);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const S=90, bot=230, top=bot-v.d*S, x0=70, hop=o.hop*S;
const col=v.lam<490?'#2f6bff':v.lam<565?'#1fa84a':v.lam<600?'#d99a00':'#d8342b';
const m=Math.max(1,Math.floor(485/hop)), ex=x0+m*hop;
text('Light bounces at '+fmt(o.tm,1)+'° inside the glass',320,46,C.ink,20,'center');
text('Glass '+fmt(v.d,2)+' mm thick',600,top-12,C.dim,17,'right');
box(40,top,560,bot-top,C.ink,'#e4f0f5',0);
for(let i=0;i<6;i++) box(x0-28+i*10,bot,5,7,C.ink,C.steel,0);
for(let i=0;i<8;i++) box(ex-38+i*10,bot,5,7,C.ink,C.steel,0);
const pts=[[x0,318],[x0,bot]];
for(let j=0;j<m;j++){pts.push([x0+(j+0.5)*hop,top]); pts.push([x0+(j+1)*hop,bot]);}
pts.push([ex,305]);
ctx.save(); ctx.globalAlpha=0.4; path(pts,col,4); ctx.restore();
const len=[]; let L=0;
for(let i=1;i<pts.length;i++){const q=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); len.push(q); L+=q;}
const N=Math.max(4,Math.round(L/70));
for(let i=0;i<N;i++){
  let s=(t*110+i*L/N)%L, j=0;
  for(let q=0;q<len.length-1&&s>len[q];q++){s-=len[q]; j=q+1;}
  const f=Math.min(1,s/Math.max(1e-6,len[j]));
  circle(pts[j][0]+(pts[j+1][0]-pts[j][0])*f,pts[j][1]+(pts[j+1][1]-pts[j][1])*f,6,'#ffffff',col);
}
dim(x0,262,x0+hop,262,'');
text('Bounce spacing '+fmt(o.hop,2)+' mm',98,290,C.ink,17);
metal(40,318,60,34,false,4);
text('Projector',40,376,C.dim,17);
circle(ex,335,30,C.ink,'#ffffff');
circle(ex,314,9,C.ink,C.b);
circle(ex,311,4,'none',C.ink);
text('Eye',ex,388,C.dim,17,'center');
};
