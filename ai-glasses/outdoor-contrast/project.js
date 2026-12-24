window.PROJECT={
 "title": "AI glasses outdoors: can you read the text?",
 "summary": "A see-through display adds light on top of the real scene. This page shows how background light, lens darkness and display brightness decide whether the text can be read.",
 "hero": {
  "title": "The glasses and the scene",
  "text": "The glasses face a small outdoor scene with a sun and an electrical panel. The green text floats in the view. It fades when the background is too bright and gets stronger when the display wins."
 },
 "drawing": {
  "title": "Two kinds of light reach the eye",
  "text": "The lens blocks part of the background light, shown in orange. The display adds its own light, shown in green. A thicker band means more light."
 },
 "motion": {
  "title": "When the sun comes out",
  "text": "A cloud moves off the sun and the background rises to the value you set. The display stays the same, so the contrast drops and the text gets harder to read."
 },
 "graph": {
  "title": "Darker lenses help",
  "text": "The curve shows contrast against lens transmission. A darker lens lets less background light through, so the same display gives a much higher contrast."
 },
 "inputs": [
  {
   "key": "Lb",
   "label": "Background luminance",
   "unit": "cd/m²",
   "min": 50,
   "max": 10000,
   "step": 50,
   "value": 2000
  },
  {
   "key": "Ld",
   "label": "Display luminance at the eye",
   "unit": "cd/m²",
   "min": 200,
   "max": 6000,
   "step": 50,
   "value": 2500
  },
  {
   "key": "T",
   "label": "Lens transmission",
   "unit": "%",
   "min": 10,
   "max": 90,
   "step": 1,
   "value": 60
  },
  {
   "key": "A",
   "label": "Lit part of the picture",
   "unit": "%",
   "min": 1,
   "max": 40,
   "step": 1,
   "value": 12
  },
  {
   "key": "Pw",
   "label": "Display power at full white",
   "unit": "W",
   "min": 0.5,
   "max": 3,
   "step": 0.1,
   "value": 1.5
  }
 ],
 "outputs": [
  {
   "key": "CR",
   "label": "Contrast ratio (to 1)",
   "unit": "",
   "digits": 2
  },
  {
   "key": "Lneed",
   "label": "Display luminance needed for 4.5 to 1",
   "unit": "cd/m²",
   "digits": 0
  },
  {
   "key": "Leye",
   "label": "Background light reaching the eye",
   "unit": "cd/m²",
   "digits": 0
  },
  {
   "key": "P",
   "label": "Display power",
   "unit": "mW",
   "digits": 0
  }
 ],
 "assumptions": "The display can only add light, so a black pixel is simply clear. The target contrast ratio is 4.5 to 1, the usual minimum for normal text in the web accessibility guidelines (WCAG). The largest luminance of this example display is 6000 cd/m², and power rises in proportion to luminance and lit area. Typical background values are 700 cd/m² for an overcast outdoor scene, 2000 for an average cloudy sky, 5000 for a scene in full sunlight and 8000 for an average clear sky. Display luminance is the value at the eye, so lens transmission is not applied to it. 1 W is 1000 mW.",
 "steps": [
  {
   "title": "Background light at the eye",
   "text": "The lens lets only part of the background light through.",
   "tex": "L_{eye}=L_b\\cdot\\frac{T}{100}",
   "key": "Leye"
  },
  {
   "title": "Contrast ratio",
   "text": "Compare a lit pixel, which has both kinds of light, with a clear pixel, which has only the background.",
   "tex": "CR=\\frac{L_{eye}+L_d}{L_{eye}}",
   "key": "CR"
  },
  {
   "title": "Luminance needed",
   "text": "Turn the formula around to find the display light that gives 4.5 to 1.",
   "tex": "L_{need}=(4.5-1)\\,L_{eye}",
   "key": "Lneed"
  },
  {
   "title": "Display power",
   "text": "Power depends on how much of the picture is lit and how bright it is.",
   "tex": "P=1000\\,P_{white}\\cdot\\frac{A}{100}\\cdot\\frac{L_d}{6000}",
   "key": "P"
  }
 ],
 "plot": {
  "x": "T",
  "y": "CR"
 },
 "cases": [
  {
   "name": "Overcast, dark lens",
   "set": {
    "Lb": 700,
    "Ld": 2500,
    "T": 30
   },
   "text": "Little background light gets through, so the text is easy to read."
  },
  {
   "name": "Full sunlight, clear lens",
   "set": {
    "Lb": 5000,
    "Ld": 6000,
    "T": 85
   },
   "text": "Even at its largest luminance, the display stays below 4.5 to 1."
  },
  {
   "name": "Clear sky, very dark lens",
   "set": {
    "Lb": 8000,
    "Ld": 4500,
    "T": 15
   },
   "text": "The dark lens brings the contrast just above 4.5 to 1 against a bright sky."
  }
 ],
 "verdict": [
  {
   "when": [
    "Lneed",
    ">",
    6000
   ],
   "text": "This display cannot reach 4.5 to 1 here, so a darker lens or a darker background is needed.",
   "tone": "bad"
  },
  {
   "when": [
    "CR",
    "<",
    4.5
   ],
   "text": "The contrast is below 4.5 to 1, but a brighter display setting can fix it.",
   "tone": "bad"
  },
  {
   "text": "The contrast reaches 4.5 to 1, the usual minimum for normal text.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Dividing display light by background light and stopping there. The background also shines through the lit pixels, so the ratio is one higher.",
  "Forgetting the lens. Only the background light that passes through it counts.",
  "Planning black text or a black box. A black pixel adds no light, so it is simply clear."
 ],
 "limits": "The background is treated as one even brightness. Reflections on the lens, text size, colour and how the eye adapts are left out. The power covers the display only, not the processor or radio."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Leye=v.Lb*v.T/100;
const CR=(Leye+v.Ld)/Leye;
const Lneed=(4.5-1)*Leye;
const P=v.Pw*1000*(v.A/100)*(v.Ld/6000);
return {CR,Lneed,Leye,P};
};

window.PROJECT.model=function(k,v,o){
k.view(-0.95,0.36,1);
const R=-Math.PI/2;
k.box(6.4,0.16,2.9,'green',0,-0.08,0);
k.box(6.5,0.16,3,'concrete',0,-0.24,0);
// glasses, built facing local -z and turned to face the scene
const G=k.group(-1.9,1.4,0); G.rotation.y=R;
const outline=[];
for(let i=0;i<28;i++){
  const a=i*2*Math.PI/28, c=Math.cos(a), s=Math.sin(a);
  outline.push([0.43*Math.sign(c)*Math.pow(Math.abs(c),0.62),0.33*Math.sign(s)*Math.pow(Math.abs(s),0.62)]);
}
const layers=[];
for(const s of [-1,1]){
  const pts=outline.map(q=>[s*0.53+q[0],q[1],0]); pts.push(pts[0].slice());
  k.tube(pts,0.05,'black',G);
  for(let j=0;j<4;j++){
    const l=k.plate(outline,0.012,'glass',s*0.53,0,-0.03+j*0.02,G);
    layers.push([l,j]);
  }
  k.box(0.1,0.16,0.12,'black',s*1.0,0.14,0.03,G);
  k.cyl(0.03,0.18,'steel',s*1.0,0.14,0.11,'y',G);
  for(const y of [0.1,0.18]) k.cyl(0.014,0.02,'steel',s*1.0,y,-0.04,'z',G);
  k.box(0.07,0.13,1.2,'black',s*1.02,0.14,0.72,G);
  k.tube([[s*1.02,0.14,1.28],[s*1.02,0.1,1.45],[s*1.01,-0.04,1.6],[s*1.0,-0.2,1.68]],0.05,'rubber',G);
  const pad=k.sphere(0.06,'rubber',s*0.1,-0.12,0.09,G); pad.scale.set(0.5,1.1,0.7);
  k.tube([[s*0.13,-0.03,0.02],[s*0.12,-0.06,0.07],[s*0.1,-0.12,0.09]],0.012,'steel',G);
}
k.tube([[-0.12,0.1,0],[-0.05,0.15,0],[0.05,0.15,0],[0.12,0.1,0]],0.045,'black',G);
// projector in the right arm
k.box(0.14,0.2,0.55,'darkSteel',1.0,0.14,0.44,G);
k.cyl(0.05,0.08,'steel',0.92,0.14,0.14,'z',G);
k.cyl(0.035,0.02,'glow:#22e06a',0.92,0.14,0.09,'z',G);
for(let i=0;i<4;i++) k.cyl(0.018,0.02,'gold',1.08,0.14,0.28+i*0.1,'x',G);
// stand
k.cyl(0.36,0.07,'darkSteel',-2.02,0.035,0,'y');
k.cyl(0.05,1.1,'steel',-2.02,0.6,0,'y');
k.box(0.12,0.3,0.12,'wood',-2.02,1.22,0);
// floating text, five strengths
const F=k.group(0.1,1.5,0); F.rotation.y=R;
k.box(1.75,1.2,0.012,'glass',0,0,-0.03,F);
const font={'2':'71747','3':'71717','0':'75557','V':'55552','1':'26227','6':'74757','A':'25755'};
const cols=['glow:#cfded3','glow:#a8d9b7','glow:#78d295','glow:#3fca6d','glow:#0dbb47'];
const u=0.075, runs={7:[[0,3]],5:[[0,1],[2,1]],2:[[1,1]],1:[[2,1]],4:[[0,1]],6:[[0,2]]};
const levels=cols.map((m,n)=>{
  const g=k.group(0,0,0,F), th=u*(0.66+0.075*n);
  [['230 V',0.45],['16 A',-0.08]].forEach(row=>{
    for(let c=0;c<row[0].length;c++){
      const f=font[row[0][c]]; if(!f) continue;
      for(let r=0;r<5;r++) for(const q of runs[f[r]])
        k.box(q[1]*u-(u-th),th,0.02,m,-0.71+(c*4+q[0]+q[1]/2)*u,row[1]-(r+0.5)*u,0,g);
    }
  });
  for(const y of [-0.6,0.6]) k.box(1.75,0.018,0.02,m,0,y,0,g);
  for(const x of [-0.87,0.87]) k.box(0.018,1.2,0.02,m,x,0,0,g);
  return g;
});
// electrical panel
const E=k.group(2.3,0,-0.25); E.rotation.y=R;
k.box(1.3,0.14,0.62,'concrete',0,0.07,0,E);
for(const x of [-0.42,0.42]) k.box(0.1,0.32,0.3,'darkSteel',x,0.3,0,E);
k.box(1.1,1.35,0.4,'grey',0,1.12,0,E);
k.box(1.18,0.06,0.5,'darkSteel',0,1.82,0,E);
k.box(1.0,1.24,0.03,'white',0,1.12,0.215,E);
k.box(0.8,0.3,0.03,'darkSteel',0,1.18,0.24,E);
for(let i=0;i<6;i++){
  k.box(0.105,0.24,0.05,'white',-0.31+i*0.124,1.18,0.27,E);
  k.box(0.04,0.08,0.05,'black',-0.31+i*0.124,1.2,0.31,E);
}
k.cyl(0.13,0.05,'black',-0.25,1.54,0.24,'z',E);
k.cyl(0.11,0.02,'white',-0.25,1.54,0.27,'z',E);
const needle=k.box(0.015,0.09,0.012,'red',-0.25,1.55,0.285,E); needle.rotation.z=-0.5;
['red','yellow','green'].forEach((m,i)=>k.cyl(0.04,0.05,m,0.08+i*0.14,1.54,0.25,'z',E));
k.plate([[-0.16,-0.13],[0.16,-0.13],[0,0.15]],0.02,'yellow',-0.2,0.77,0.24,E);
k.box(0.025,0.11,0.012,'black',-0.2,0.77,0.255,E);
k.box(0.05,0.2,0.06,'black',0.38,0.8,0.26,E);
for(const x of [-0.46,0.46]) for(const y of [0.55,1.69]) k.cyl(0.022,0.03,'steel',x,y,0.24,'z',E);
for(const x of [-0.18,0,0.18]) k.cyl(0.04,0.4,'steel',x,0.3,0,'y',E);
// sun
const S=k.group(2.7,2.6,-1); S.rotation.y=R;
k.sphere(0.27,'glow:#ffc93c',0,0,0,S);
for(let i=0;i<12;i++){
  const a=i*Math.PI/6, ray=k.cyl(0.022,0.17,'glow:#ffc93c',0.43*Math.cos(a),0.43*Math.sin(a),0,'x',S);
  ray.rotation.z+=a;
}
// tree and bushes
k.cyl(0.07,0.7,'wood',2.75,0.35,1.05,'y');
k.sphere(0.34,'green',2.75,0.92,1.05); k.sphere(0.25,'green',2.62,1.2,1.0); k.sphere(0.22,'green',2.9,1.12,1.18);
for(let i=0;i<4;i++) k.sphere(0.15+0.03*(i%2),'green',0.9+i*0.24,0.1,-1.15);
const light=k.dots(20,0.028,'glow:#ffb01f');
k.label('See-through lens',-1.9,1.3,0.62);
k.label('Projector in the arm',-2.35,1.54,1.0);
k.label('Electrical panel',2.1,1.35,-0.25);
k.label('Sun',2.7,2.6,-1);
const read=k.label('',0.1,2.1,0.2);
return (t,v,o)=>{
  const n=o.CR<1.5?0:o.CR<2.5?1:o.CR<4.5?2:o.CR<8?3:4;
  levels.forEach((g,i)=>{g.visible=i===n;});
  F.position.y=1.5+0.025*Math.sin(t*1.4);
  const dark=Math.round((90-v.T)/80*3);
  layers.forEach(q=>{q[0].visible=q[1]<=dark;});
  const b=Math.max(0,Math.min(1,Math.log(v.Lb/50)/Math.log(200)));
  const s=0.65+0.45*b; S.scale.set(s,s,s); S.rotation.z=t*0.15;
  const shown=4+Math.round(16*b);
  light.forEach((d,i)=>{
    const q=(t*0.22+i/light.length)%1, a=q*1.16;
    d.position.set(2.7-4.6*a,2.6-1.2*a,-1+0.47*a);
    const rank=(i*7)%20;
    d.visible=rank<shown*(a>1?v.T/100:1);
  });
  read.write('Contrast '+fmt(o.CR,1)+' to 1');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const band=L=>Math.max(1.5,Math.min(36,L/10000*36));
function beam(x1,x2,y,L,col){
  const h=band(L), e=x2-14;
  box(x1,y-h/2,e-x1,h,'none',col,0);
  path([[e,y-h/2-5],[x2,y],[e,y+h/2+5],[e,y-h/2-5]],col,1,col);
}
text('Side view of the light path',40,42,C.ink,20);
const ya=180, yd=220;
beam(44,290,ya,v.Lb,C.a);
box(298,84,24,212,C.ink,'#dcebf2',5);
box(298,84,24,212,C.ink,'rgba(35,45,55,'+(0.7*(1-v.T/100)).toFixed(3)+')',5);
beam(326,488,ya,o.Leye,C.a);
beam(326,488,yd,v.Ld,C.d);
metal(330,84,70,34,false,4);
path([[330,101],[320,101],[301,118],[319,135],[301,152],[319,169],[301,186],[319,203],[310,212],[326,220]],C.d,2.5);
circle(542,200,38,C.ink,'#ffffff');
ctx.save();
ctx.beginPath(); ctx.arc(514,200,17,0.62*Math.PI,1.38*Math.PI); ctx.fillStyle='#ffffff'; ctx.fill();
ctx.strokeStyle=C.ink; ctx.lineWidth=2; ctx.stroke();
ctx.beginPath(); ctx.ellipse(517,200,6,15,0,0,Math.PI*2); ctx.fillStyle='#cfe3ee'; ctx.fill(); ctx.stroke();
ctx.beginPath(); ctx.arc(542,200,33,-0.36*Math.PI,0.36*Math.PI); ctx.strokeStyle=C.c; ctx.lineWidth=3; ctx.stroke();
ctx.restore();
text('Background '+fmt(v.Lb,0)+' cd/m²',44,146,C.a,17);
text('After lens '+fmt(o.Leye,0)+' cd/m²',340,146,C.a,17);
text('Projector',410,107,C.dim,17);
text('Display '+fmt(v.Ld,0)+' cd/m²',340,266,C.d,17);
text('Eye',542,266,C.dim,17,'center');
text('Lens lets '+fmt(v.T,0)+' % through',310,324,C.dim,17,'center');
text('Contrast = ('+fmt(o.Leye,0)+' + '+fmt(v.Ld,0)+') / '+fmt(o.Leye,0)+' = '+fmt(o.CR,1),320,380,C.ink,20,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const f=0.1+0.9*(0.5-0.5*Math.cos(t*0.9));
const Lnow=v.Lb*f, bg=Math.max(0.01,Lnow*v.T/100), cr=(bg+v.Ld)/bg;
// screen colours keep the same contrast ratio as the calculation
const enc=x=>Math.round(255*(x<=0.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-0.055));
const s=1/(bg+v.Ld/0.715), n=enc(Math.min(1,bg*s));
const back='rgb('+n+','+n+','+n+')', lit='rgb('+n+',255,'+n+')';
text('View through the lens',320,40,C.ink,20,'center');
box(40,58,560,190,C.ink,back,36);
text('230 V  16 A',240,170,lit,48,'center');
const sx=520, sy=120;
circle(sx,sy,26,C.ink,'#ffc93c');
for(let i=0;i<10;i++){
  const a=i*Math.PI/5+t*0.2;
  line(sx+32*Math.cos(a),sy+32*Math.sin(a),sx+(34+8*f)*Math.cos(a),sy+(34+8*f)*Math.sin(a),'#ffc93c',3);
}
const cx=sx-76*(f-0.1)/0.9;
ctx.save();
ctx.fillStyle='#c3cad0';
ctx.beginPath(); ctx.arc(cx-20,sy+8,18,0,Math.PI*2); ctx.fill();
ctx.beginPath(); ctx.arc(cx+2,sy-4,25,0,Math.PI*2); ctx.fill();
ctx.beginPath(); ctx.arc(cx+22,sy+8,18,0,Math.PI*2); ctx.fill();
ctx.fillRect(cx-20,sy+6,42,20);
ctx.restore();
const x0=170, w=300;
text('Background',40,296,C.a,17);
box(x0,280,w,20,'none','#e3e5e7',4);
box(x0,280,Math.max(1,w*Math.min(1,Lnow/10000)),20,'none',C.a,4);
text(fmt(Lnow,0)+' cd/m²',484,296,C.a,17);
const ok=cr>=4.5, col=ok?C.d:C.c;
text('Contrast',40,351,col,17);
box(x0,335,w,20,'none','#e3e5e7',4);
box(x0,335,Math.max(1,w*Math.min(1,cr/10)),20,'none',col,4);
text(fmt(cr,cr>=100?0:1)+' to 1',484,351,col,17);
const mx=x0+w*0.45;
line(mx,329,mx,365,C.ink,2);
text('Minimum 4.5 to 1',mx,388,C.ink,17,'center');
};
