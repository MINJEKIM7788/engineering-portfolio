// Film: why words on smart glasses fade in the sun. Numbers from the page: street 5,000 nits, words 2,500 nits.
// A lens that lets 60 percent through gives 1.8 to 1. A lens that lets 14 percent through gives 4.6 to 1. The goal is 4.5 to 1.
window.FILM={title:'Words against the sun',music:'bright',mood:'lab',accent:'#7dffa8',small:'A study model. Not linked to any company.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE}=u,s={},GR='#4dff93',SUN='#ffc45a',SC=.00075;s.SC=SC;
 // ---------- 1. a street, from night to noon ----------
 k.set('street',()=>{const r=seeded(6);k.box(7.4,.06,40,'matte:#3b4046:.95',0,0,-9);
  for(const e of [-1,1]){k.box(2.5,.16,40,'matte:#9aa1a6:.9',e*4.95,.05,-9);k.box(.16,.2,40,'matte:#c7ccd0:.8',e*3.68,.06,-9)}
  const d=k.many(12,k.geo.box(.14,.02,1.1,.005),'matte:#f2f2ee:.7');for(let i=0;i<12;i++)d.put(i,0,.045,-4-i*2.1);
  const z=k.many(8,k.geo.box(.5,.02,2,.005),'matte:#f6f6f2:.7');for(let i=0;i<8;i++)z.put(i,-2.95+i*.84,.045,-1);
  const cols=['#b56a4c','#c9b28a','#7f94a8','#a85b5b','#8fa58a','#c79a5e'],W=[];let last=-1;
  for(const e of [-1,1])for(let i=0;i<8;i++){const h=2.9+2*r(),w=3.1,x=e*7.7,zz=2.4-i*3.45,g=k.group(x,0,zz);let c=Math.floor(r()*6);if(c===last)c=(c+1)%6;last=c;k.box(3,h,w,'matte:'+cols[c]+':.85',0,h/2,0,g);k.box(3.3,.16,w+.2,'matte:#3d444c:.8',0,h+.05,0,g);k.box(.06,1.05,.62,'matte:#4a3426:.7',-e*1.5,.58,.95,g);const n=Math.floor((h-.4)/1.25);for(let a=0;a<n;a++)for(let b=0;b<3;b++)if(a||b<2)W.push([x-e*1.51,.95+a*1.22,zz-.95+b*.95])}
  s.W=W;s.win=k.many(W.length,k.geo.box(.05,.68,.46,.01),new THREE.MeshBasicMaterial({color:'#ffffff'}));
  const tr=k.many(12,k.geo.ball(.85,18,12),'matte:#4f7d43:.95'),tk=k.many(12,k.geo.rod(.08,.06,1.5,10),'matte:#5a4030:.9');for(let i=0;i<12;i++){const e=i%2?1:-1,x=e*5.35,zz=1-Math.floor(i/2)*4.1+(e>0?1.4:0),q=.8+.35*r();tk.put(i,x,.8,zz);tr.put(i,x,1.9,zz,{sx:q,sy:q*(1+.2*r()),sz:q,ry:r()*6})}
  s.lp=[];s.bulb=k.many(10,k.geo.ball(.13,14,10),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));for(let i=0;i<10;i++){const e=i%2?1:-1,x=e*4.1,zz=2.6-Math.floor(i/2)*5.2+(e>0?-2.6:0);k.cyl(.045,3.3,'darkSteel',x,1.65,zz);k.tube([[x,3.2,zz],[x-e*.15,3.42,zz],[x-e*.75,3.44,zz]],.035,'darkSteel');k.box(.42,.07,.18,'darkSteel',x-e*.85,3.44,zz);s.lp.push([x-e*.88,3.36,zz])}
  s.ll=[[-3.2,3,-2.6],[3.2,3,-5.2],[-3.2,3,-8]].map(q=>k.light(...q,'#ffcf94'));
  // a small car that comes towards us
  const c=s.car=k.group(-1.8,.05,-12);k.round(1.5,.44,3.1,.16,'paint:#c8452f:.35',0,.48,0,c);k.round(1.28,.44,1.6,.18,'paint:#1b2228:.15',0,.88,-.15,c);k.round(1.2,.06,1.35,.03,'paint:#c8452f:.35',0,1.1,-.15,c);for(const e of [-1,1])for(const q of [-1,1])k.cyl(.3,.2,'black',e*.7,.3,q*1,'x',c);s.hd=new THREE.MeshBasicMaterial({color:'#ffffff',fog:false});for(const e of [-1,1])k.put(k.geo.ball(.1,12,8),s.hd,e*.5,.52,1.55,c);
  const A=new THREE.Color(),B=new THREE.Color();s.day=(q,T)=>{const n=1-smooth(q*1.6);W.forEach((w,i)=>{const on=(i*7%11)>3;A.set(on?'#ffc27a':'#1a2430').multiplyScalar(on?2.1:1);B.set('#54707f');s.win.put(i,...w,{col:A.lerp(B,1-n)})});s.lp.forEach((w,i)=>s.bulb.put(i,...w,{col:A.set('#ffdca8').multiplyScalar(mix(.75,6,n))}));s.ll.forEach(l=>l.intensity=26*n);s.hd.color.set('#fff3da').multiplyScalar(mix(1,9,n));s.car.position.z=-32+((T*2.6)%29)}});
 // ---------- 2. two glass tubes. The height of the balls is the brightness ----------
 k.set('jars',()=>{const R=.98,rb=.105,hex=[];for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){const x=(a+b/2)*.213,z=b*.1845;if(Math.hypot(x,z)<R-rb-.05)hex.push([x,z])}
  k.round(8.4,.7,3.4,.09,'paint:#1d2530:.35',0,-.35,0);k.box(8,.03,.05,'neon:#8fa6ff:1.4',0,-.68,1.72);k.text('the world',2.6,.44,'#ffd890',-2,-.36,1.72);k.text('the world + the words',3.7,.44,'#a4ffc6',2,-.36,1.72);
  const M=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.24,clearcoat:.5});M.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor*.62;')};const cw=new THREE.Color(SUN),cg=new THREE.Color(GR);
  const jar=(x,layers,seed)=>{const r=seeded(seed),g=k.group(x,0,0),P=[],n=hex.length*layers;for(let j=0;j<layers;j++)for(const [a,b] of hex){const t=j*2.4,c=Math.cos(t),d=Math.sin(t);P.push([a*c-b*d+(r()-.5)*.02,.13+rb+j*.177+(r()-.5)*.03,a*d+b*c+(r()-.5)*.02])}
   const b=k.many(n,k.geo.ball(rb,12,9),M,g),st=new Int8Array(n).fill(-2);const tube=k.pipe(R+.03,R,1,'clear:#d6ecff:.12',0,0,0,'y',g),top=k.ring(R+.015,.022,'neon:#cfe6ff:1.5',0,1,0,'y',g);k.pipe(R+.16,R+.02,.16,'metal:#aab4be:.3',0,.08,0,'y',g);
   return {g,x,high(h){tube.scale.y=h;tube.position.y=h/2;top.position.y=h},fill(warm,total,v=0){for(let i=0;i<n;i++){const p=P[i],a=clamp((total-p[1]+.13)/.4),w=p[1]-.13<warm?1:2,key=a<=0?0:a>=1||v<.004?w:-1;if(key===st[i]&&key>=0)continue;st[i]=key;if(!key){b.put(i,0,-99,0,{s:0});continue}b.put(i,p[0],p[1]+(1-a)**2*2.6*v,p[2],{col:w===1?cw:cg})}}}};
  s.ja=jar(-2,14,3);s.jb=jar(2,39,5);
  s.b1=k.beam([-2,11,0],[-2,0,0],.5,1.05,'#ffd58a',.2);s.b2=k.beam([2,14,0],[2,0,0],.5,1.05,'#ffd58a',.2);s.b3=k.beam([5.6,11,1.5],[2,1,0],.12,.8,'#58ff9c',.3);
  s.r1=k.ring(1.16,.03,'neon:#ff5a4f:4',2,10.25,0,'y');s.r2=k.ring(1.16,.03,'neon:#ffffff:2.4',2,6.88,0,'y');s.g1=k.light(-2,3,2.4,'#ffd08a');s.g2=k.light(2.6,3.4,2.6,'#8dffba')});
 // ---------- 3. the glasses in the street ----------
 k.set('glasses',()=>{const g=s.pg=k.group(0,1.72,5.2);g.scale.setScalar(.3);s.gls=k.glasses({y:0,p:g,words:['','']})});
 s.words=(h,f,g,x=1010,y=372)=>{if(g<=0)return;const c=h.ctx,d=6*Math.sin(f.T*3);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,g);c.strokeStyle=c.shadowColor='#7dffa8';c.shadowBlur=18*g;c.lineWidth=17;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x-150,y+44);c.lineTo(x-150,y-20);c.quadraticCurveTo(x-150,y-60,x-190,y-60);c.lineTo(x-262-d,y-60);c.moveTo(x-228-d,y-96);c.lineTo(x-264-d,y-60);c.lineTo(x-228-d,y-24);c.stroke();c.restore();h.glow('Turn left',x-90,y-16,{size:80,gain:g,align:'left',halo:18*g});h.glow('in 40 m',x-88,y+48,{size:48,gain:g,align:'left',weight:600,halo:14*g})};
 // the lens takes away a part of the light
 s.lens=(h,T)=>{const c=h.ctx;c.save();c.globalAlpha=1-Math.pow(T,1/2.2);c.fillStyle='#04070a';c.fillRect(0,0,h.W,h.H);c.restore()};
 return s},
shots:[
 {say:['At night, the words on smart glasses are easy to read.','At noon, they almost disappear.'],show:'street',place:['hills',{trees:260,high:.85,flat:1.7,level:0,x:0,z:-4,r:9,seed:5}],size:12,blur:.005,hold:1,focus:[0,1.5,-5],mood:(s,f)=>['night','day',f.smooth((f.since(1)+1.1)/2)],fx:[['rise',1,-.6,.7]],
  cam:[[.35,1.95,6.6,.25,2.25,-4,40],[.2,1.95,5,.15,2.3,-5,40]],
  act(s,f){s.q=f.smooth((f.since(1)+1.1)/2);s.day(s.q,f.T+3)},
  draw(h,f,s){s.lens(h,.6);h.rim(1);s.words(h,f,f.on(0,.7,.5)*f.mix(1,.2,s.q),1010,560);h.title('Words against the sun','Why smart glasses fade outside',3.6)}},
 {say:['Why? Let us count the light.','Left is the world. Right is the world, plus the words on top.'],show:'jars',size:9,blur:.007,hold:.4,fx:[['ping',0,.5,.6],['tick',1,2,.6]],
  cam:[[-1.8,3.5,12,0,1.2,0,34],[.5,3.3,11.2,0,1.15,0,34]],
  act(s,f){const v=f.clamp((f.t-.5)/2.2),g=2500*s.SC*f.smooth(v);s.ja.high(5.1);s.jb.high(5.1);s.ja.fill(.1,.1);s.jb.fill(.1,Math.max(.1,g),4*v*(1-v));s.b1.set(.02);s.b2.set(.02);s.b3.set(.34);s.r1.visible=s.r2.visible=false;s.g1.intensity=2;s.g2.intensity=9},
  draw(h,f,s){h.tag('Night: almost empty',[-2,.35,.9],{on:1,off:.3,dx:-300,dy:-190,col:'#ffd890'});h.tag('Words: 2,500 nits',[2.6,1.5,.8],{on:1,off:1.9,dx:170,dy:-150,col:'#8dffba'})}},
 {say:['In full sun, light from the world fills both tubes.','Now the words are only {1.8|one point eight} times brighter than the street.','For easy reading, we want {4.5|four point five}.'],show:'jars',size:9,blur:.007,hold:.6,fx:[['water',0,.3,.45],['ping',1,1,.6]],
  cam:[[.5,3.3,11.2,0,1.15,0,34],[2.6,3.9,11.9,.5,1.55,0,34]],
  act(s,f){const v=f.clamp((f.t-.4)/2.6),w=f.mix(.1,3000*s.SC,f.smooth(v)),r=4*v*(1-v);s.ja.high(5.1);s.jb.high(5.1);s.ja.fill(w,w,r);s.jb.fill(w,w+2500*s.SC,r);s.b1.set(.02+.09*w);s.b2.set(.02+.09*w);s.b3.set(.2);s.r1.visible=s.r2.visible=false;s.g1.intensity=2+4*w;s.g2.intensity=8},
  draw(h,f,s){h.tag('3,000 nits through the lens',[-2.4,1.5,.9],{on:0,off:1.9,dx:-140,dy:-210,col:'#ffd890'});h.big('1.8 to 1','the contrast at noon',{on:1,off:.5,x:1800,y:210,align:'right',col:h.C.danger});h.note('Goal: 4.5 to 1',{x:1800,y:366,align:'right',size:40,on:2,off:.2,col:'#8dffba'})}},
 {say:['More power?','The words alone would need ten thousand five hundred. This display stops at six thousand.'],show:'jars',size:12,blur:.006,hold:.6,fx:[['rise',0,.2,.8],['clunk',1,3.4,.8]],
  cam:[[2.6,3.9,11.9,.5,1.55,0,34],[4.6,6.8,15,1.2,5.2,0,38],[4.9,7.4,16.2,1.4,5.5,0,38]],
  act(s,f){const v=f.clamp((f.t-.7)/3.2),w=3000*s.SC,g=f.mix(2500,6000,f.smooth(v))*s.SC;s.ja.high(5.1);s.jb.high(f.mix(5.1,11,f.smooth(f.t/1.1)));s.ja.fill(w,w);s.jb.fill(w,w+g,4*v*(1-v));s.b1.set(.2);s.b2.set(.2);s.b3.set(.4);s.r1.visible=f.t>1.2;s.r2.visible=f.on(1,.2,2.6)>.5;s.g1.intensity=8;s.g2.intensity=12},
  draw(h,f,s){h.tag('Needed: 10,500 nits',[3,10.25,.5],{on:1,off:.2,dx:150,dy:-30,col:h.C.danger});h.tag('Maximum: 6,000 nits',[3,6.88,.5],{on:1,off:2.6,dx:160,dy:60})}},
 {say:['So change the lens. Make the glass darker, like sunglasses.'],show:['street','glasses'],mood:'day',place:['hills',{trees:260,high:.85,flat:1.7,level:0,x:0,z:-4,r:9,seed:5}],size:3,blur:.011,hold:.6,focus:[0,1.72,5.2],fx:[['hum',0,1.6,.5]],
  cam:[[-.75,1.95,7.1,0,1.68,5.1,33],[.45,1.86,6.95,.02,1.68,5.1,33]],
  act(s,f){s.day(1,f.t+4);s.gls.open(0);s.gls.ray.mesh.visible=false;s.gls.wg.mesh.visible=false;s.gls.txt.mesh.visible=false;s.k=f.smooth((f.t-1.5)/2);s.gls.tint(.05+.86*s.k);s.pg.rotation.y=.12*Math.sin(f.t*.5)},
  draw(h,f,s){h.big(h.fmt(f.mix(60,14,s.k))+'%','of the light gets through',{on:0,off:.6,x:110,y:200,col:'#8dffba'})}},
 {say:['Less sun gets in, and the words stand out again. {4.6|four point six} to one.'],show:'jars',size:9,blur:.007,hold:.6,fx:[['good',0,3.2,.7]],
  cam:[[2.8,3.8,12,.5,1.4,0,34],[-.4,3.2,11,.3,1.1,0,34]],
  act(s,f){s.k=f.smooth((f.t-.5)/2.4);const w=f.mix(3000,700,s.k)*s.SC;s.ja.high(5.1);s.jb.high(5.1);s.ja.fill(w,w);s.jb.fill(w,w+2500*s.SC);s.b1.set(.03+.07*w);s.b2.set(.03+.07*w);s.b3.set(.3);s.r1.visible=s.r2.visible=false;s.g1.intensity=2+3*w;s.g2.intensity=11},
  draw(h,f,s){const L=f.mix(3000,700,s.k),c=(L+2500)/L;h.big(h.fmt(c,1)+' to 1',c>=4.5?'easy to read':'the contrast',{on:0,off:-.2,x:1800,y:210,align:'right',col:c>=4.5?'#8dffba':h.C.danger});h.tag('700 nits',[-2.4,.42,.9],{on:0,off:2.7,dx:-230,dy:-190,col:'#ffd890'})}},
 {say:['Now you can read the words, and still see the street.','Do not fight the sun. Shade it.'],show:'street',mood:'day',place:['hills',{trees:260,high:.85,flat:1.7,level:0,x:0,z:-4,r:9,seed:5}],size:12,blur:.005,hold:1.8,focus:[0,1.5,-5],
  cam:[[.3,1.95,6.2,.2,2.25,-4,40],[.15,1.95,4.6,.1,2.3,-5,40]],
  act(s,f){s.day(1,f.t+3)},
  draw(h,f,s){s.lens(h,.3+.3*(1-f.smooth((f.t-.1)/.9)));h.rim(1);s.words(h,f,.95,1010,520);h.end('Do not fight the sun. Shade it.',1)}}
]};
