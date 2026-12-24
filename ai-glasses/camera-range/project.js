window.PROJECT={
 "title": "Can camera glasses read a nameplate?",
 "summary": "A camera in a pair of glasses looks at the metal nameplate on a motor. This page shows how many pixels each letter gets, and how far a head turn smears the letters.",
 "hero": {
  "title": "Glasses, view cone and motor",
  "text": "The blue frame shows how wide the camera sees. The orange lines mark the small part of that view filled by the nameplate. The gap between the glasses and the motor is not to scale."
 },
 "drawing": {
  "title": "From letter to pixels",
  "text": "Lines from the top and bottom of a letter cross in the lens and land upside down on the sensor. A shorter distance or a longer focal length makes the image larger."
 },
 "motion": {
  "title": "Blur during one photo",
  "text": "The sensor collects light while the shutter is open. If the head turns in that time, the letter slides sideways and its edges smear. The green bar shows the 16 pixel minimum at the same zoom."
 },
 "graph": {
  "title": "Letters shrink with distance",
  "text": "Twice the distance gives half the letter height in pixels. The curve drops fast close to the plate and flattens far away."
 },
 "inputs": [
  {
   "key": "d",
   "label": "Distance to the plate",
   "unit": "m",
   "min": 0.3,
   "max": 5,
   "step": 0.05,
   "value": 0.6
  },
  {
   "key": "h",
   "label": "Letter height",
   "unit": "mm",
   "min": 2,
   "max": 30,
   "step": 0.5,
   "value": 8
  },
  {
   "key": "px",
   "label": "Image width",
   "unit": "pixels",
   "min": 1000,
   "max": 4000,
   "step": 100,
   "value": 3000
  },
  {
   "key": "fov",
   "label": "Camera field of view",
   "unit": "°",
   "min": 50,
   "max": 110,
   "step": 1,
   "value": 80
  },
  {
   "key": "spin",
   "label": "Head speed",
   "unit": "°/s",
   "min": 0,
   "max": 60,
   "step": 1,
   "value": 5
  }
 ],
 "outputs": [
  {
   "key": "ppd",
   "label": "Pixels per degree, image centre",
   "unit": "px/°",
   "digits": 1
  },
  {
   "key": "hp",
   "label": "Letter height in the image",
   "unit": "px",
   "digits": 1
  },
  {
   "key": "blur",
   "label": "Blur from head movement",
   "unit": "px",
   "digits": 1
  },
  {
   "key": "dmax",
   "label": "Largest reading distance",
   "unit": "m",
   "digits": 2
  }
 ],
 "assumptions": "The exposure time is fixed at 1/120 s. The guide of a widely used text-recognition library says each character should be at least 16 x 16 pixels, and that more than 24 x 24 pixels does not help. Only the letter height is checked here. The field of view is measured across the image width. The plate faces the camera, sits near the image centre, and the lens has no distortion. The focal length in pixels is f = (image width / 2) / tan(field of view / 2).",
 "steps": [
  {
   "title": "Pixels per degree",
   "text": "Image width and field of view give the focal length f in pixels. One degree near the image centre then covers this many pixels.",
   "tex": "f=\\frac{W/2}{\\tan(\\mathrm{FOV}/2)},\\quad p=f\\,\\frac{\\pi}{180}",
   "key": "ppd"
  },
  {
   "title": "Letter height in pixels",
   "text": "Divide the letter height by the distance, both in the same unit, and multiply by the focal length.",
   "tex": "h_{px}=\\frac{h}{d}\\,f",
   "key": "hp"
  },
  {
   "title": "Blur in pixels",
   "text": "The head turns through a small angle while the shutter is open. Pixels per degree turn that angle into a smear length.",
   "tex": "b=\\omega\\,t_{exp}\\,p,\\quad t_{exp}=\\frac{1}{120}\\,\\mathrm{s}",
   "key": "blur"
  },
  {
   "title": "Largest reading distance",
   "text": "This is the distance where the letter is exactly 16 pixels high.",
   "tex": "d_{max}=\\frac{h\\,f}{16}",
   "key": "dmax"
  }
 ],
 "plot": {
  "x": "d",
  "y": "hp"
 },
 "cases": [
  {
   "name": "At arm's length",
   "set": {
    "d": 0.6,
    "h": 8,
    "px": 3000,
    "fov": 80,
    "spin": 5
   },
   "text": "Each letter is about 24 pixels high and the blur is only about 1 pixel."
  },
  {
   "name": "Across the room",
   "set": {
    "d": 3,
    "h": 8,
    "px": 3000,
    "fov": 80,
    "spin": 5
   },
   "text": "The same letters shrink to about 5 pixels, which is below the minimum."
  },
  {
   "name": "Fast head turn",
   "set": {
    "d": 0.6,
    "h": 8,
    "px": 3000,
    "fov": 80,
    "spin": 60
   },
   "text": "The letters are large enough, but the smear is about two thirds of their height."
  }
 ],
 "verdict": [
  {
   "when": [
    "hp",
    "<",
    16
   ],
   "text": "The letters are below 16 pixels, so move closer or use a camera with more pixels per degree.",
   "tone": "bad"
  },
  {
   "when": [
    "hp",
    "<=",
    24
   ],
   "text": "The letters are large enough to read, as long as the blur stays small next to the letter height.",
   "tone": "ok"
  },
  {
   "text": "The letters are above 24 pixels, so extra size does not help, but blur can still spoil the text.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Dividing image width by field of view to get pixels per degree. That gives an average, and the value at the image centre is lower.",
  "Using the full field of view in the tangent. The formula needs half the angle and half the image width.",
  "Mixing millimetres for the letter with metres for the distance."
 ],
 "limits": "Focus, light level, image noise, reflections on the metal, lens distortion and image compression are left out. A plate seen at an angle has narrower letters. The reading distance uses letter size only and does not include blur."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const f=(v.px/2)/Math.tan(v.fov/2*Math.PI/180);
const ppd=f*Math.PI/180;
const hm=v.h/1000;
const hp=hm/v.d*f;
const blur=v.spin*(1/120)*ppd;
const dmax=hm*f/16;
return {ppd,hp,blur,dmax};
};

window.PROJECT.model=function(k,v,o){
k.view(-0.85,0.45,1);
const floor=-1.08;
k.box(7.3,0.2,4.2,'wood',-0.65,floor-0.1,0);
// motor, shaft along z, nameplate facing the glasses
const cx=1.8;
k.cyl(0.85,2.1,'blue',cx,0,0,'z');
for(let i=0;i<32;i++){
  const a=i*2*Math.PI/32;
  if(Math.abs(a-Math.PI)<0.5) continue;
  const g=k.group(cx,0,0); g.rotation.z=a;
  k.box(0.14,0.035,1.9,'blue',0.88,0,0,g);
}
for(const z of [-1.05,1.05]) k.cyl(0.98,0.14,'darkSteel',cx,0,z,'z');
k.cone(0.8,0.5,0.22,'blue',cx,0,1.23,'z');
k.cyl(0.3,0.1,'darkSteel',cx,0,1.38,'z');
k.cyl(0.15,0.65,'steel',cx,0,1.7,'z');
k.box(0.07,0.06,0.4,'darkSteel',cx,0.15,1.78);
for(let i=0;i<8;i++){const a=(i+0.5)*Math.PI/4; k.cyl(0.045,0.08,'steel',cx+0.89*Math.cos(a),0.89*Math.sin(a),1.15,'z');}
k.cyl(0.9,0.5,'darkSteel',cx,0,-1.36,'z');
k.box(0.62,0.36,0.72,'blue',cx,1.0,0.15);
k.box(0.68,0.06,0.78,'darkSteel',cx,1.2,0.15);
for(const x of [-0.27,0.27]) for(const z of [-0.32,0.32]) k.cyl(0.03,0.04,'steel',cx+x,1.24,0.15+z,'y');
k.cyl(0.08,0.16,'black',cx+0.38,1.0,0.15,'x');
k.tube([[cx+0.44,1.0,0.15],[cx+0.8,0.9,0.1],[cx+1.0,0.3,-0.2],[cx+1.0,-0.7,-0.8],[cx+0.95,-1.03,-1.6]],0.045,'black');
for(const x of [-1,1]) for(const z of [-0.65,0.65]){
  k.box(0.22,0.5,0.4,'blue',cx+x*0.62,-0.75,z);
  k.box(0.42,0.1,0.5,'blue',cx+x*0.74,-1.03,z);
  k.cyl(0.05,0.08,'steel',cx+x*0.86,-0.95,z,'y');
}
// nameplate
k.box(0.24,0.72,1.16,'blue',cx-0.82,0,0);
k.box(0.03,0.62,1.04,'steel',cx-0.955,0,0);
for(const y of [-0.26,0.26]) for(const z of [-0.47,0.47]) k.cyl(0.025,0.03,'brass',cx-0.975,y,z,'x');
for(let r=0;r<4;r++) for(let i=0;i<11;i++){
  if((i*5+r*3)%7===0) continue;
  k.box(0.01,0.075,0.035,'black',cx-0.974,0.19-r*0.125,-0.37+i*0.072);
}
// glasses on a turning stand
k.cyl(0.42,0.08,'darkSteel',-2.18,floor+0.04,-1.02,'y');
const G=k.group(-2.1,-0.12,-1.02);
k.cyl(0.05,0.95,'steel',-0.08,-0.45,0,'y',G);
k.cyl(0.055,0.26,'wood',-0.08,0.03,0,'z',G);
for(const s of [-1,1]){
  k.ring(0.42,0.05,'black',0,0,s*0.5,'x',G);
  k.cyl(0.4,0.025,'glass',0,0,s*0.5,'x',G);
  k.box(0.16,0.2,0.14,'black',0,0.13,s*0.96,G);
  k.cyl(0.03,0.2,'steel',-0.1,0.13,s*1.0,'y',G);
  k.box(1.6,0.12,0.07,'black',-0.9,0.13,s*1.0,G);
  k.box(0.75,0.2,0.12,'black',-0.52,0.12,s*1.0,G);
  k.tube([[-1.65,0.13,s],[-1.88,0.06,s],[-2.02,-0.08,s*0.98],[-2.1,-0.28,s*0.96]],0.05,'black',G);
  const n=k.sphere(0.07,'rubber',-0.07,-0.1,s*0.12,G); n.scale.set(0.6,1.2,0.6);
}
k.tube([[0,0.1,-0.12],[0.02,0.17,0],[0,0.1,0.12]],0.045,'black',G);
k.box(0.26,0.24,0.22,'black',0.05,0.12,1.02,G);
k.cyl(0.09,0.1,'darkSteel',0.22,0.12,1.02,'x',G);
k.ring(0.08,0.015,'steel',0.27,0.12,1.02,'x',G);
k.cyl(0.06,0.03,'glass',0.275,0.12,1.02,'x',G);
k.sphere(0.02,'glow:#4be07a',0.18,0.21,0.94,G);
// camera field of view
const V=k.group(0.3,0.12,1.02,G), vg='glow:#4a9cff';
for(const a of [-1,1]) for(const b of [-1,1]) k.tube([[0,0,0],[1,a,b]],0.013,vg,V);
for(const a of [-1,1]){k.tube([[1,a,-1],[1,a,1]],0.013,vg,V); k.tube([[1,-1,a],[1,1,a]],0.013,vg,V);}
// part of the view filled by the plate
for(const a of [-1,1]) for(const b of [-1,1]) k.tube([[-1.8,0,0],[cx-0.97,a*0.31,b*0.52]],0.01,'glow:#ff9a3c');
const rays=k.dots(14,0.025,'glow:#ffd27a');
k.label('Camera in the frame',-1.95,0.08,0.08);
k.label('Motor',cx,0.35,1.28);
k.label('Metal nameplate',cx-0.97,0.24,-0.3);
const lf=k.label('',-1.3,0.3,0.4);
const ll=k.label('',cx-0.97,-0.15,0.2);
return (t,v,o)=>{
  const L=0.95, hw=L*Math.tan(v.fov/2*Math.PI/180);
  V.scale.set(L,hw*0.75,hw);
  G.rotation.y=0.06*Math.min(1,v.spin/60)*Math.sin(3*t);
  rays.forEach((d,i)=>{const s=(t*0.35+i/rays.length)%1, q=1-s; d.position.set(cx-0.97-(cx-0.97+1.8)*s,q*0.25*Math.sin(i*2.4),q*0.42*Math.cos(i*1.7));});
  lf.write('Field of view '+fmt(v.fov,0)+'°');
  ll.write('Letters '+fmt(o.hp,1)+' px high');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cy=200, lx=400;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const f=(v.px/2)/Math.tan(v.fov/2*Math.PI/180);
const px=290-160*cl((v.d-0.3)/4.7,0,1);
const sx=lx+110+60*cl((f-350)/3940,0,1);
const hh=14+34*cl((v.h-2)/28,0,1);
const ih=hh*(sx-lx)/(lx-px);
text('Side view, not to scale',40,38,C.ink,20);
// camera body
box(lx-12,112,sx-lx+34,176,C.ink,'#eef1f4',8);
// optical axis
ctx.save(); ctx.setLineDash([10,5,2,5]); line(px-30,cy,sx+30,cy,C.dim,1); ctx.restore();
// light through the lens centre
path([[px,cy-hh],[lx,cy],[px,cy+hh]],'none',1,'rgba(60,130,210,0.12)');
path([[sx,cy-ih],[lx,cy],[sx,cy+ih]],'none',1,'rgba(60,130,210,0.12)');
line(px,cy-hh,sx,cy+ih,C.b,1.8);
line(px,cy+hh,sx,cy-ih,C.b,1.8);
// plate and letter
metal(px-16,112,13,176,true,2);
line(px,cy-hh,px,cy+hh,C.a,6);
// lens
ctx.beginPath(); ctx.ellipse(lx,cy,9,46,0,0,Math.PI*2); ctx.fillStyle='rgba(120,185,230,0.45)'; ctx.fill(); ctx.strokeStyle=C.ink; ctx.lineWidth=2; ctx.stroke();
// sensor and image
box(sx+3,120,9,160,C.ink,'#5b6672',1);
line(sx,cy-ih,sx,cy+ih,C.a,6);
text('Letter '+fmt(v.h,1)+' mm',px-8,94,C.a,17,'center');
text('Lens',lx,98,C.dim,17,'center');
text('Image '+fmt(o.hp,1)+' px',sx+36,70,C.a,17,'right');
// dimensions below the parts
line(px,294,px,326,C.dim,1);
line(lx,294,lx,372,C.dim,1);
line(sx,294,sx,372,C.dim,1);
dim(px,320,lx,320,fmt(v.d,2)+' m');
dim(lx,366,sx,366,'f = '+fmt(f,0)+' px');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const hp=o.hp, bl=o.blur, base=275, x0=190;
const s=Math.min(7,200/Math.max(hp,16),380/(0.7*hp+bl+0.01));
const q=Math.min(1,(t%3.6)/2.6);
const squares=s>=4;
text(squares?'One photo: each square is one pixel':'One photo: zoomed out to fit the letter',40,38,C.ink,20);
box(170,60,430,230,C.ink,'#ffffff',2);
if(squares){
  for(let x=170+s;x<599;x+=s) line(x,61,x,289,C.grid,0.7);
  for(let y=base;y>61;y-=s) line(171,y,599,y,C.grid,0.7);
  for(let y=base+s;y<289;y+=s) line(171,y,599,y,C.grid,0.7);
}
// 16 pixel guide at the same zoom
box(88,base-16*s,20,16*s,'none',C.d,1);
line(76,base,120,base,C.dim,1.5);
line(76,base-16*s,120,base-16*s,C.dim,1.5);
text('Minimum 16 px',98,316,C.d,16,'center');
// letter E builds up while the shutter is open
const h=hp*s, w=0.7*h, b=h/5;
const E=x=>[[x,base-h],[x+w,base-h],[x+w,base-h+b],[x+b,base-h+b],[x+b,base-3*b],[x+w*0.85,base-3*b],[x+w*0.85,base-2*b],[x+b,base-2*b],[x+b,base-b],[x+w,base-b],[x+w,base],[x,base]];
const n=24;
ctx.save(); ctx.globalAlpha=0.1; ctx.fillStyle='#1d2733';
for(let i=0;i<n;i++){
  const r=i/(n-1);
  if(r>q) break;
  const pts=E(x0+bl*s*r);
  ctx.beginPath(); pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath(); ctx.fill();
}
ctx.restore();
const now=E(x0+bl*s*q); now.push(now[0]);
path(now,C.a,1.8);
text('Letter '+fmt(hp,1)+' px, blur '+fmt(bl,1)+' px',600,316,C.ink,17,'right');
// exposure time
text('Shutter open',40,366,C.b,17);
box(170,351,340,18,'none','#e1e4e8',4);
if(q>0.02) box(170,351,340*q,18,'none',C.b,4);
text(fmt(q*1000/120,1)+' ms',600,366,C.b,17,'right');
};
