// Draws a gauge the way a camera on glasses would see it. The network learned only from these drawings.
export const random=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=(r,a)=>a[Math.floor(r()*a.length)],mix=(r,a,b)=>a+(b-a)*r(),chance=(r,p)=>r()<p;
export const UNITS=[['psi',[60,100,160,200,300]],['bar',[4,6,10,16,25]],['kPa',[250,400,600,1000]],['°C',[100,120,160,200]],['V',[150,300,600,750]],['A',[50,100,200,400]]];

// A random gauge in a random place. level 0 is an easy picture, 1 is as hard as in training.
export function randomGauge(r,level=1){const dark=chance(r,.2),L=level,[unit,maxes]=pick(r,UNITS),max=pick(r,maxes),fits=[3,4,5,6,8,10,12].filter(n=>[1,2,2.5,3,4,5].includes(+(max/n/10**Math.floor(Math.log10(max/n)+1e-9)).toFixed(3))),shape=pick(r,['taper','taper','bar','arrow','thin']);
 return {f:r(),unit,max,sweep:pick(r,[270,270,270,270,240,300,260]),start:0,
  roll:mix(r,-.3,.3)*L,tilt:mix(r,0,.62)*L,tiltDir:r()*6.283,x:mix(r,-.07,.07)*L,y:mix(r,-.07,.07)*L,size:mix(r,.74,1.02),
  face:dark?pick(r,['#15181b','#202428','#1b2430']):pick(r,['#ffffff','#f6f3e6','#eef1f2','#f8f8f4','#e6e1cc']),ink:dark?'#f2f2ee':pick(r,['#111111','#1c2126','#2a2a2a','#16305a']),
  bezel:pick(r,['steel','black','brass','steel','grey','red']),rim:mix(r,.07,.17),major:pick(r,fits),minor:pick(r,[2,4,5,5,10]),tick:mix(r,.09,.18),tickAt:mix(r,.8,.93),ring:chance(r,.45),
  numbers:chance(r,.88),numAt:mix(r,.6,.7),numSize:mix(r,.1,.17),font:pick(r,['Arial','Helvetica','Georgia','Verdana','Courier New']),label:chance(r,.75),labelY:pick(r,[.34,-.3,.42]),
  zones:chance(r,.35),needle:dark?pick(r,['#ffffff','#ff8a1f','#ff3b30','#f5e050']):pick(r,['#111111','#111111','#d2201a','#1c1c1c','#e0561a','#143a8c']),shape,long:mix(r,.62,.9),wide:mix(r,.022,.06),tail:mix(r,.05,.3),hub:mix(r,.05,.13),hubDark:chance(r,.6),
  second:shape!=='thin'&&chance(r,.16)?r():-1,secondColour:pick(r,['#d2201a','#1f8a3b','#e8b400']),
  glare:chance(r,.5)?mix(r,.1,.85)*L:0,glareX:mix(r,-.6,.6),glareY:mix(r,-.7,.3),glareTurn:mix(r,-1.2,1.2),glareLong:mix(r,.4,1.3),shade:mix(r,0,.6)*L,shadeDir:r()*6.283,light:1+mix(r,-.45,.35)*L,shadow:mix(r,0,.05),blur:mix(r,0,1)**2*1.7*L,shake:chance(r,.3)?mix(r,0,.05)*L:0,shakeDir:r()*3.14,dirt:chance(r,.2)?mix(r,.05,.3)*L:0,grain:mix(r,0,16)*L,
  wall:pick(r,['#8d959b','#c9cdd0','#5b646b','#b9ad98','#39424a','#7f8f7f','#a45f3c','#dfe3e6']),scene:Math.floor(r()*1e9)}}

// The angle of the needle on the dial, clockwise from the top.
export const angle=(p,f)=>((f-.5)*p.sweep)*Math.PI/180;

const metal=(c,kind,R)=>{const g=c.createLinearGradient(-R,-R,R,R),m={steel:['#f1f4f6','#8d979f','#e3e8eb','#6b757d'],black:['#4a4f54','#15181b','#33383d','#0c0e10'],brass:['#f3dc9a','#9a7430','#e4c673','#7a5a20'],grey:['#aab2b8','#6d767d','#9aa3aa','#4f575d'],red:['#d8564a','#8c1d15','#c5392d','#6a130d']}[kind];m.forEach((q,i)=>g.addColorStop(i/3,q));return g};
export function paint(c,S,p){const r=random(p.scene),R=S*.5*p.size*.92;c.save();c.setTransform(1,0,0,1,0,0);c.filter='none';c.globalAlpha=1;
 // the wall, pipes and boxes behind the gauge
 c.fillStyle=p.wall;c.fillRect(0,0,S,S);const n=2+Math.floor(r()*5);for(let i=0;i<n;i++){const w=S*mix(r,.05,.35),x=r()*S,up=chance(r,.5),g=up?c.createLinearGradient(x,0,x+w,0):c.createLinearGradient(0,x,0,x+w),k=mix(r,40,200)|0;g.addColorStop(0,'rgba('+[k*.5|0,k*.52|0,k*.55|0]+',.9)');g.addColorStop(.4,'rgba('+[k,k,k*1.02|0]+',.9)');g.addColorStop(1,'rgba('+[k*.4|0,k*.42|0,k*.45|0]+',.9)');c.fillStyle=g;up?c.fillRect(x,0,w,S):c.fillRect(0,x,S,w)}
 // the camera: moved, rolled, and looking from the side
 c.translate(S*(.5+p.x),S*(.5+p.y));c.rotate(p.tiltDir);c.scale(Math.cos(p.tilt),1);c.rotate(-p.tiltDir);c.rotate(p.roll);
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(R*.05,R*.08,R*1.03,0,7);c.fill();
 c.fillStyle=metal(c,p.bezel,R);c.beginPath();c.arc(0,0,R,0,7);c.fill();const F=R*(1-p.rim);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.arc(0,0,F*1.025,0,7);c.fill();c.fillStyle=p.face;c.beginPath();c.arc(0,0,F,0,7);c.fill();
 const at=(f,q)=>{const a=angle(p,f);return [Math.sin(a)*F*q,-Math.cos(a)*F*q]},arc=(f1,f2,q,w,col)=>{c.strokeStyle=col;c.lineWidth=F*w;c.beginPath();c.arc(0,0,F*q,angle(p,f1)-Math.PI/2,angle(p,f2)-Math.PI/2);c.stroke()};
 if(p.zones){const a=mix(r,.4,.65),b=mix(r,a+.1,.9),q=p.tickAt-p.tick*.55;arc(0,a,q,.06,'rgba(38,160,74,.85)');arc(a,b,q,.06,'rgba(236,190,30,.9)');arc(b,1,q,.06,'rgba(214,45,35,.9)')}
 if(p.ring)arc(0,1,p.tickAt,.012,p.ink);
 c.strokeStyle=p.ink;c.lineCap='butt';const N=p.major*p.minor;for(let i=0;i<=N;i++){const big=i%p.minor===0,l=big?p.tick:p.tick*.55;c.lineWidth=Math.max(.5,F*(big?.022:.009));const [x1,y1]=at(i/N,p.tickAt),[x2,y2]=at(i/N,p.tickAt-l);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
 c.fillStyle=p.ink;c.textAlign='center';c.textBaseline='middle';const step=p.major>8?2:1;
 if(p.numbers){c.font='600 '+F*p.numSize+'px "'+p.font+'"';for(let i=0;i<=p.major;i+=step){const [x,y]=at(i/p.major,p.numAt);c.fillText(String(+(p.max*i/p.major).toFixed(1)),x,y)}}
 if(p.label){c.font='600 '+F*.13+'px "'+p.font+'"';c.fillText(p.unit,0,F*p.labelY)}
 // needles, with a shadow on the dial
 const needle=(f,col,shape,long,wide,tail)=>{const a=angle(p,f),w=F*wide,l=F*long,t=F*tail;c.save();c.rotate(a);c.beginPath();if(shape==='bar'){c.rect(-w*.5,-l,w,l+t)}else if(shape==='thin'){c.rect(-w*.28,-l,w*.56,l+t)}else if(shape==='arrow'){c.moveTo(0,-l);c.lineTo(w*1.3,-l*.8);c.lineTo(w*.4,-l*.8);c.lineTo(w*.4,t);c.lineTo(-w*.4,t);c.lineTo(-w*.4,-l*.8);c.lineTo(-w*1.3,-l*.8)}else{c.moveTo(-w*.12,-l);c.lineTo(w*.12,-l);c.lineTo(w*.75,0);c.lineTo(w*.5,t);c.lineTo(-w*.5,t);c.lineTo(-w*.75,0)}c.closePath();c.fillStyle=col;c.fill();c.restore()};
 if(p.second>=0)needle(p.second,p.secondColour,'thin',p.long*.95,.022,0);
 if(p.shadow>.008){c.save();c.translate(F*p.shadow,F*p.shadow*1.3);needle(p.f,'rgba(0,0,0,.28)',p.shape,p.long,p.wide,p.tail);c.restore()}
 needle(p.f,p.needle,p.shape,p.long,p.wide,p.tail);c.fillStyle=p.hubDark?'#1b1f23':metal(c,'steel',F*p.hub);c.beginPath();c.arc(0,0,F*p.hub,0,7);c.fill();
 // dirt and light on the glass
 c.beginPath();c.arc(0,0,F,0,7);c.clip();if(p.dirt)for(let i=0;i<14;i++){c.fillStyle='rgba(70,58,40,'+p.dirt*r()+')';c.beginPath();c.arc(mix(r,-F,F),mix(r,-F,F),F*mix(r,.02,.22),0,7);c.fill()}
 if(p.glare){c.save();c.translate(F*p.glareX,F*p.glareY);c.rotate(p.glareTurn);c.scale(p.glareLong,.32);const g=c.createRadialGradient(0,0,0,0,0,F);g.addColorStop(0,'rgba(255,255,255,'+p.glare+')');g.addColorStop(.6,'rgba(255,255,255,'+p.glare*.6+')');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,F,0,7);c.fill();c.restore()}
 c.restore();c.save();c.setTransform(1,0,0,1,0,0);
 if(p.shade){const dx=Math.cos(p.shadeDir)*S*.7,dy=Math.sin(p.shadeDir)*S*.7,g=c.createLinearGradient(S/2-dx,S/2-dy,S/2+dx,S/2+dy);g.addColorStop(0,'rgba(0,0,0,'+p.shade+')');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,S,S)}
 if(p.light<1){c.fillStyle='rgba(0,0,0,'+(1-p.light)+')';c.fillRect(0,0,S,S)}else if(p.light>1){c.fillStyle='rgba(255,255,255,'+(p.light-1)+')';c.fillRect(0,0,S,S)}
 // a moving hand or head smears the picture
 if(p.shake>.004){const q=c.canvas;for(let i=1;i<5;i++){c.globalAlpha=1/(i+1);c.drawImage(q,0,0,q.width,q.height,Math.cos(p.shakeDir)*p.shake*S*i/4,Math.sin(p.shakeDir)*p.shake*S*i/4,S,S)}c.globalAlpha=1}
 c.restore()}

// The small grey picture for the network: 64 x 64 points, with the same average and contrast every time.
export const SIDE=64;
let small,soft;
export function shrink(canvas,p){if(!small){small=document.createElement('canvas');small.width=small.height=SIDE;soft=document.createElement('canvas')}
 const x=small.getContext('2d',{willReadFrequently:true}),q=p&&p.blur>.15?Math.max(18,Math.round(SIDE/(1+p.blur*.55))):0;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 if(q){soft.width=soft.height=q;const y=soft.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(canvas,0,0,q,q);x.drawImage(soft,0,0,SIDE,SIDE)}else x.drawImage(canvas,0,0,SIDE,SIDE);
 const d=x.getImageData(0,0,SIDE,SIDE).data,o=new Uint8Array(SIDE*SIDE),g=p&&p.grain||0,r=random((p&&p.scene||1)+7);for(let i=0;i<o.length;i++){let v=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];if(g)v+=(r()+r()+r()-1.5)*g;o[i]=Math.max(0,Math.min(255,Math.round(v)))}return o}
export function level(o){let m=0,v=0;for(const q of o)m+=q;m/=o.length;for(const q of o)v+=(q-m)**2;const s=Math.sqrt(v/o.length)+4,x=new Float32Array(o.length);for(let i=0;i<o.length;i++)x[i]=(o[i]-m)/s;return x}
