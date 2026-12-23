window.PROJECT={
 "title": "Drone gripper: set the load down, then let go",
 "summary": "A drone must carry a ladder, a tank and a radio to a fire scene. Nothing may be dropped, so each load has to touch the ground before release. This is my gripper design for a student drone team.",
 "none": "not possible",
 "hero": {
  "title": "One flight, three gentle releases",
  "text": "Watch the drone lower the ladder, wait until it touches the pad, and only then open the claws. The tank and the radio have their own holders."
 },
 "drawing": {
  "title": "What one claw must do",
  "text": "The motor turns both fingers through gears. The rubber pads squeeze the ladder, and friction holds the weight."
 },
 "motion": {
  "title": "The release sequence",
  "text": "The claws stay shut until the pad carries the weight. The bar shows how much weight is still on the claws."
 },
 "graph": {
  "title": "Long fingers need a stronger motor",
  "text": "Below a safety factor of 1, the load slips. I aim for 1.5 or more."
 },
 "inputs": [
  {
   "key": "m",
   "label": "Load mass",
   "unit": "kg",
   "min": 0.5,
   "max": 3,
   "step": 0.1,
   "value": 3
  },
  {
   "key": "n",
   "label": "Pull-up strength (1 is hovering)",
   "unit": "g",
   "min": 1,
   "max": 3,
   "step": 0.1,
   "value": 1.5
  },
  {
   "key": "mu",
   "label": "Grip of the rubber pads",
   "unit": "",
   "min": 0.2,
   "max": 0.9,
   "step": 0.05,
   "value": 0.6
  },
  {
   "key": "L",
   "label": "Finger length, pivot to pad",
   "unit": "mm",
   "min": 40,
   "max": 140,
   "step": 5,
   "value": 70
  },
  {
   "key": "T",
   "label": "Motor strength",
   "unit": "kg·cm",
   "min": 5,
   "max": 40,
   "step": 1,
   "value": 20
  },
  {
   "key": "G",
   "label": "Gear ratio",
   "unit": "to 1",
   "min": 1,
   "max": 4,
   "step": 0.5,
   "value": 2
  },
  {
   "key": "c",
   "label": "Number of claws",
   "unit": "",
   "min": 1,
   "max": 2,
   "step": 1,
   "value": 2
  },
  {
   "key": "d",
   "label": "Load position from the centre",
   "unit": "mm",
   "min": 0,
   "max": 300,
   "step": 10,
   "value": 50
  }
 ],
 "outputs": [
  {
   "key": "W",
   "label": "Force pulling on the load",
   "unit": "N",
   "digits": 1
  },
  {
   "key": "N",
   "label": "Squeeze needed at each pad",
   "unit": "N",
   "digits": 1
  },
  {
   "key": "need",
   "label": "Turning force needed at the fingers",
   "unit": "kg·cm",
   "digits": 1
  },
  {
   "key": "SF",
   "label": "Safety factor against slipping",
   "unit": "",
   "digits": 2
  },
  {
   "key": "shift",
   "label": "Balance point moves by",
   "unit": "mm",
   "digits": 1
  }
 ],
 "assumptions": "The drone weighs 9 kg without the load, which is my assumption. Gravity is 9.81 m/s². All claws share the load equally.",
 "steps": [
  {
   "title": "Pull on the load",
   "text": "When the drone climbs quickly, the load feels heavier than when it hovers.",
   "tex": "W=m\\,g\\,n",
   "key": "W"
  },
  {
   "title": "Squeeze at each pad",
   "text": "Each claw has two pads. Friction at all the pads together must hold the load.",
   "tex": "N=\\frac{W}{2\\,c\\,\\mu}",
   "key": "N"
  },
  {
   "title": "Turning force",
   "text": "One motor drives both fingers, so it must supply the force for two pads.",
   "tex": "T_{need}=2\\,N\\,L",
   "key": "need"
  },
  {
   "title": "Safety factor",
   "text": "Compare what the motor and gears can give with what the claw needs.",
   "tex": "SF=\\frac{T_{motor}\\,G}{T_{need}}",
   "key": "SF"
  },
  {
   "title": "Balance",
   "text": "A load that hangs off-centre moves the balance point of the whole drone.",
   "tex": "x=\\frac{m\\,d}{m+M_{drone}}",
   "key": "shift"
  }
 ],
 "plot": {
  "x": "L",
  "y": "SF"
 },
 "limits": "This is a design proposal, not a tested product. The calculation leaves out losses in the gears, bending of the fingers, wind and swinging. If the fingers hook under a rung, the ladder can hang on them without any friction, which is safer.",
 "cases": [
  {
   "name": "Ladder, gentle flight",
   "set": {},
   "text": "The heaviest load, with short fingers and a 2 to 1 gear."
  },
  {
   "name": "Ladder, sudden climb",
   "set": {
    "n": 3
   },
   "text": "A sudden climb makes the ladder feel three times heavier."
  },
  {
   "name": "Ladder, one claw",
   "set": {
    "c": 1
   },
   "text": "One claw carries everything."
  },
  {
   "name": "Wet pads",
   "set": {
    "mu": 0.3
   },
   "text": "Water cuts the friction in half in this example."
  },
  {
   "name": "Long fingers, no gear",
   "set": {
    "L": 120,
    "G": 1
   },
   "text": "Long fingers reach further, but they work against the motor."
  },
  {
   "name": "Radio only",
   "set": {
    "m": 0.5,
    "c": 1
   },
   "text": "A light load is easy, so a simple clip is enough."
  }
 ],
 "verdict": [
  {
   "when": [
    "SF",
    "<",
    1
   ],
   "text": "The load slips. The claw needs more grip, shorter fingers or a stronger motor.",
   "tone": "bad"
  },
  {
   "when": [
    "SF",
    "<",
    1.5
   ],
   "text": "It holds, but with little to spare.",
   "tone": "bad"
  },
  {
   "text": "It holds, with room to spare.",
   "tone": "ok"
  }
 ],
 "real": [
  "Rescue drones often lower a load instead of dropping it, so that people and equipment stay safe.",
  "Factory robots use the same calculation to choose a gripper."
 ],
 "mistakes": [
  "Using the weight at hover only. Quick moves can double the force.",
  "Choosing a claw by its size. The maximum load on the product page matters more."
 ],
 "sources": [
  [
   "Engineering ToolBox, friction coefficients",
   "https://www.engineeringtoolbox.com/friction-coefficients-d_778.html",
   "typical grip values for rubber and other materials"
  ],
  [
   "OnRobot, how to choose a gripper",
   "https://onrobot.com/en/products",
   "examples of real grippers and their load limits"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const W=v.m*9.81*v.n,N=W/(2*v.c*v.mu),need=2*N*v.L/1000/.0980665;
return {W,N,need,SF:v.T*v.G/need,shift:v.m*v.d/(v.m+9)};
};

// The release story, used by the 3D model and the moving picture. One round takes 12 seconds.
const story=t=>{const c=(t%12)/12,s=(a,b)=>{const q=Math.max(0,Math.min(1,(c-a)/(b-a)));return q*q*(3-2*q)};
 return {high:1-s(.08,.34)+s(.64,.86),load:1-s(.34,.44),open:s(.48,.6),gone:c>.6,back:s(.95,1),c}};

window.PROJECT.model=function(k,v,o){
k.view(.12,.55,1);
k.box(15,.2,10.5,'green',0,-.1,-1.6);
const pad=(x,z,m)=>{k.box(4.1,.08,4.1,'white',x,.04,z);k.ring(1.75,.06,m,x,.1,z,'y')};pad(0,0,'orange');pad(-4.6,-4.2,'blue');pad(4.6,-4.2,'red');
// 1 unit is 20 cm. The drone:
const D=k.group(0,0,0),props=[];
k.box(3,.06,1,'steel',0,0,0,D);k.cyl(.75,.09,'black',0,.42,0,'y',D);k.cyl(.75,.09,'black',0,.78,0,'y',D);k.box(.9,.24,.55,'grey',0,.6,0,D);k.sphere(.13,'white',0,.95,0,D);
for(const x of [-.5,.5])for(const z of [-.3,.3])k.cyl(.04,.4,'brass',x,.2,z,'y',D);
for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,c=Math.cos(a),s=Math.sin(a);k.tube([[.6*c,.6,.6*s],[2.35*c,.72,2.35*s]],.07,'black',D);k.cyl(.15,.24,'darkSteel',2.35*c,.86,2.35*s,'y',D);const p=k.group(2.35*c,1.02,2.35*s,D);k.box(1.5,.025,.11,'grey',0,0,0,p);props.push(p)}
for(const z of [-1,1])for(const x of [-1.42,1.42])k.box(.07,.35,.07,'steel',x,-.18,z*.42,D);
// the two claws under the plate: each has a motor, two gears and two fingers
const claws=[-.75,.75].map(x=>{const g=k.group(x,-.12,0,D);k.box(.42,.3,.34,'black',0,-.05,-.28,g);k.box(.72,.34,.06,'steel',0,-.13,-.06,g);
 const f=[-1,1].map(s=>{const q=k.group(s*.15,-.2,.04,g);k.gear(.15,12,.08,'brass',0,0,0,q);k.plate([[0,.05],[s*.24,-.14],[s*.24,-.44],[s*.05,-.6],[s*.02,-.55],[s*.15,-.42],[s*.15,-.18],[-s*.03,-.05]],.13,'blue',0,0,0,q);k.box(.035,.24,.17,'rubber',s*.135,-.34,0,q);return {q,s}});return {g,f}});
// the ladder, 120 x 60 x 15 cm
const A=k.group(0,0,0);for(const z of [-1.4,1.4])k.box(6,.26,.12,'yellow',0,0,z,A);for(let i=0;i<8;i++)k.cyl(.1,2.8,'yellow',-2.6+i*5.2/7,0,0,'z',A);
// the tank in its band clamp, already on its pad
k.cyl(.36,1.25,'orange',-4.6,.72,-4.2,'y');k.bowl(.36,'orange',-4.6,1.34,-4.2);k.cyl(.09,.2,'brass',-4.6,1.75,-4.2,'y');
const band=k.group(-4.6,.8,-4.2);k.pipe(.45,.37,.2,'rubber',0,0,0,'y',band);k.pipe(.49,.45,.16,'steel',0,0,0,'y',band);k.box(.3,.26,.26,'black',.62,0,0,band);k.cyl(.05,.36,'brass',.55,0,.2,'z',band);
// the radio in its clip
k.box(.38,1,.38,'black',4.6,.58,-4.2);k.cyl(.03,.5,'darkSteel',4.72,1.33,-4.2,'y');k.box(.2,.16,.02,'glow:#59d185',4.6,.8,-4);
const clip=k.group(4.6,0,-4.2);k.box(.07,.6,.3,'steel',-.25,1,0,clip);k.box(.07,.6,.3,'steel',.25,1,0,clip);k.box(.57,.07,.3,'steel',0,1.33,0,clip);k.cyl(.035,.75,'brass',0,1.17,.17,'x',clip);
const ll=k.label('Ladder',2.4,.3,1.4);k.label('Tank with a motor-driven band',-4.6,1,-3.7);k.label('Radio with a clip and pin',4.6,1.1,-4);const lab=k.label('Two claws',.75,1,.2);k.label('Landing pad',-1.7,.1,1.75);
return (t,v,o)=>{const s=story(t),y=1.12+2.5*s.high+.05*Math.sin(t*2.2)*s.high;D.position.y=y;props.forEach((p,i)=>p.rotation.y=t*(i%2?-23:23)+i);
 const down=.23,hung=y-.6;A.position.y=s.gone&&s.c>.6?down:Math.max(down,hung);A.scale.setScalar(s.c>.93?Math.max(.001,1-(s.c-.93)*30):s.c<.04?Math.max(.001,s.c*25):1);
 claws.forEach((c,i)=>{c.g.visible=v.c===2||i===0;c.g.position.x=v.c===2?(i?.75:-.75)*.99:0;c.f.forEach(f=>f.q.rotation.z=f.s*.75*(s.c>.9?1-s.back:s.open))});
 ll.position.set(2.4,A.position.y+.1,1.4);ll.write(A.scale.x>.5?'Load, '+fmt(v.m,1)+' kg':'Load delivered');
 // the claws grip the two rungs that sit closest to them
 A.position.x=v.c===2?0:.3714;claws.forEach((c,i)=>{if(v.c===2)c.g.position.x=(i?1:-1)*1.1143});
 lab.position.set(v.c===2?1.11:0,y-.45,.2);lab.write(s.gone?'Claws open':s.load<.5?'The pad carries the load':'Claws shut')};
};

window.PROJECT.draw=function(g){
const {ctx,v,o,C,line,arrow,text,box,circle,path,metal,dim,fmt}=g,cx=300,py=120,L=50+v.L*1.15,y=py+L;
metal(cx-120,42,240,22,false,3);text('Plate under the drone',cx,32,C.ink,16,'center');
box(cx-44,64,88,34,C.ink,'#3a424a',4);text('Motor',cx-54,88,C.ink,16,'right');
for(const s of [-1,1]){const x=cx+s*30;path([[x,py],[x+s*64,py+L*.32],[x+s*64,y-14],[x+s*18,y+26],[x+s*10,y+18],[x+s*44,y-20],[x+s*44,py+L*.38],[x-s*6,py+12]],C.ink,2,'#9cc3e4');box(s>0?x+10:x-22,y-24,12,48,C.ink,'#3a424a',2);
 circle(x,py,29,C.ink,'#e6c978');for(let i=0;i<12;i++){const a=i*Math.PI/6;line(x+25*Math.cos(a),py+25*Math.sin(a),x+31*Math.cos(a),py+31*Math.sin(a),C.ink,3)}circle(x,py,5,C.ink,C.ink)}
circle(cx,y,39,C.ink,'#f0d264');text('Rung',cx,y+6,C.ink,16,'center');
const q=26+Math.min(70,o.N);for(const s of [-1,1])arrow(cx+s*(112+q),y,cx+s*106,y,C.b,5);text(fmt(o.N,1)+' N',cx+130+q,y+6,C.b,18);text('Squeeze',cx-130-q,y+6,C.b,17,'right');
const w=26+Math.min(60,o.W*.5);arrow(cx,y+42,cx,Math.min(408,y+42+w),C.c,6);text('Pull '+fmt(o.W,1)+' N',cx+16,Math.min(402,y+44+w),C.c,18);
line(cx+34,py,cx+262,py,C.dim,1);line(cx+232,y,cx+262,y,C.dim,1);dim(cx+250,py,cx+250,y,fmt(v.L,0)+' mm');
text('Safety factor',20,370,C.ink,17);text(fmt(o.SF,2),20,402,o.SF<1?C.c:o.SF<1.5?C.a:C.d,26);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,C,line,arrow,text,box,circle,path,metal,fmt}=g,s=story(t),gy=350,x=250,y=118+(1-s.high)*118+3*Math.sin(t*2.2)*s.high,down=gy-34,ly=s.gone?down:Math.min(down,y+80);
line(20,gy,620,gy,C.ink,3);box(x-135,gy-9,270,9,C.ink,'#f3f3ef');text('Landing pad',x,gy+26,C.dim,16,'center');
for(const q of [-1,1]){line(x,y-18,x+q*128,y-26,C.ink,7);const r=48*Math.abs(Math.sin(t*19+q));path([[x+q*128-r,y-42],[x+q*128+r,y-42]],C.dim,4);box(x+q*128-7,y-42,14,16,C.ink,'#3a424a',2)}
box(x-40,y-34,80,24,C.ink,'#3a424a',5);metal(x-74,y-6,148,9,false,2);
const rungs=v.c===2?[-52,52]:[0];rungs.forEach(d=>{const a=(s.c>.9?1-s.back:s.open)*.8;for(const q of [-1,1]){ctx.save();ctx.translate(x+d+q*9,y+12);ctx.rotate(-q*a);path([[0,0],[q*16,20],[q*16,58],[q*3,82]],C.b,7);ctx.restore();circle(x+d+q*9,y+12,8,C.ink,'#e6c978')}});
const show=s.c<.93;if(show){ctx.globalAlpha=Math.min(1,s.c*20);box(x-150,ly-7,300,14,C.ink,'#f0d264',3);[-104,-52,0,52,104].forEach(d=>circle(x+d,ly,8,C.ink,'#e0b83a'));ctx.globalAlpha=1}
const w=s.gone?0:s.load;text('Weight on the claws',540,96,C.ink,16,'center');box(515,110,50,200,C.ink,'#fff',4);if(w>.005)box(515,310-200*w,50,200*w,'none',w>.5?C.a:C.d,3);text(fmt(v.m*9.81*w,1)+' N',540,334,C.ink,17,'center');
const n=s.c<.34?'1. Come down slowly':s.c<.46?'2. The ladder touches the pad':s.c<.62?'3. Open the claws':'4. Fly away, nothing was dropped';text(n,30,38,C.ink,21);
};
