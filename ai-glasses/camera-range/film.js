// Film: can smart glasses read a small label? Numbers from the page: letters 8 mm high, camera 3,000 pixels wide, 80 degree view.
// 0.6 m gives 23.8 pixels per letter, 2 m gives 7.2, the limit of 16 pixels is at 0.89 m. A head turn of 30 degrees per second smears 7.8 pixels.
window.FILM={title:'Can the glasses read it?',music:'bright',mood:'hall',accent:'#6fd0ff',small:'A study model. Not linked to any company.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE}=u,s={},Y=2.45,F=1500/Math.tan(40*PI/180),BL='#6fd0ff';s.px=d=>.008/d*F;s.ppd=F*PI/180;
 k.set('lab',()=>{// 1 unit = 20 cm. The label is at x = 0 and looks to the left.
  const b='paint:#1f64a8:.36',M=k.group(1.02,Y,0);k.cyl(.86,2.1,b,0,0,0,'z',M);const fins=k.many(34,k.geo.box(.15,.036,1.86,.008),b,M);for(let i=0;i<34;i++){const a=i/34*2*PI;if(Math.abs(a-PI)<.52){fins.put(i,0,-99,0,{s:0});continue}fins.put(i,Math.cos(a)*.91,Math.sin(a)*.91,0,{rz:a})}
  for(const z of [-1.06,1.06])k.cyl(1,.15,'darkSteel',0,0,z,'z',M);k.cone(.84,.5,.24,b,0,0,1.25,'z',M);k.cyl(.16,.8,'steel',0,0,1.72,'z',M);k.box(.07,.06,.42,'darkSteel',0,.16,1.82,M);k.cyl(.93,.5,'darkSteel',0,0,-1.38,'z',M);k.bolts(Array.from({length:8},(_,i)=>{const a=(i+.5)*PI/4;return [.9*Math.cos(a),.9*Math.sin(a),1.16]}),.05,.08,'steel',M,'z');
  k.round(.66,.38,.78,.04,b,0,1.05,.1,M);k.box(.72,.06,.84,'darkSteel',0,1.26,.1,M);k.tube([[.36,1.05,.1],[.8,.98,.05],[1.05,.4,-.2],[1.08,-.9,-.5],[1.1,-2.3,-.9]],.05,'black',M);for(const x of [-1,1])for(const z of [-.66,.66]){k.box(.24,.5,.42,b,x*.62,-.78,z,M);k.box(.46,.1,.52,b,x*.74,-1.06,z,M)}
  k.round(3,1.1,3.4,.05,'concrete',1.15,.79,0);k.box(3.3,.24,3.7,'darkSteel',1.15,.12,0);
  // the label
  k.box(.22,.86,1.36,b,.14,Y,0);k.box(.03,.76,1.24,'metal:#c9d0d6:.35',.015,Y,0);const lab=k.group(-.004,Y,0);lab.rotation.y=-PI/2;const line=(c,t,x,y,q,a='left')=>{c.font='700 '+q+'px "Avenir Next",sans-serif';c.textAlign=a;c.fillText(t,x,y)};k.face(1.2,.72,(c,w,h)=>{c.fillStyle='#d5dbe0';c.fillRect(0,0,w,h);c.strokeStyle='#2a3440';c.lineWidth=5;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#1b242e';line(c,'MOTOR',40,h*.24,h*.13);line(c,'60 Hz',w-40,h*.24,h*.1,'right');line(c,'7.5 kW',w/2,h*.6,h*.27,'center');line(c,'600 V',40,h*.87,h*.12);line(c,'1,760 rpm',w-40,h*.87,h*.12,'right')},{px:640,p:lab});for(const y of [-.32,.32])for(const z of [-.56,.56])k.cyl(.03,.03,'brass',-.01,Y+y,z,'x');
  // the measuring rail
  k.round(11.4,.16,.62,.03,'metal:#9aa6b1:.35',-5.6,.42,0);for(let i=0;i<6;i++)k.box(.2,.36,.8,'darkSteel',-.8-i*1.95,.18,0);const tk=k.many(22,k.geo.box(.02,.03,.18,.004),'neon:#ffffff:1.4');for(let i=0;i<22;i++)tk.put(i,-i*.5,.505,.2,{sz:i%5?1:1.9});[[.5,'0.5 m'],[1,'1 m'],[1.5,'1.5 m'],[2,'2 m']].forEach(([d,t])=>k.text(t,1.1,.24,'#ffffff',-d*5,.2,.42));
  s.zone=k.round(4.45,.03,.5,.01,'neon:#5fe39a:1.1',-2.225,.515,0);
  // the figure with the glasses, on a stand that rolls along the rail
  const S=s.st=k.group(-3,0,0);k.round(.9,.18,.8,.05,'darkSteel',0,.6,0,S);k.cyl(.09,1.1,'steel',-.75,1.1,0,'y',S);k.cyl(.3,.08,'darkSteel',-.75,.72,0,'y',S);const T=s.turn=k.group(-.78,Y,0,S),g=k.group(.78,0,0,T);g.scale.setScalar(.3);g.rotation.y=PI/2;const hd=k.head({y:0,p:g,bust:false});s.gls=k.glasses({y:0,p:g,words:['','']});s.gls.open(0);s.gls.wg.mesh.visible=false;s.gls.txt.mesh.visible=false;s.gls.ray.mesh.visible=false;
  // what the camera can see
  s.cam=k.group(1.93,.5,.1,g);const add=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:2,fog:false});const A=.839,B=.47,ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-A,-B,1,A,-B,1,0,0,0,A,-B,1,A,B,1,0,0,0,A,B,1,-A,B,1,0,0,0,-A,B,1,-A,-B,1],3));s.pyr=k.put(ge,add(BL,.075),0,0,0,s.cam);s.pyr.renderOrder=6;s.edge=[[-A,-B],[A,-B],[A,B],[-A,B]].map(()=>k.line(add(BL,.8),s.cam));s.rect=[0,1,2,3].map(()=>k.line(add(BL,.9),s.cam));s.AB=[A,B];
  s.tb=k.line(add('#eafaff',.55));s.gl=k.light(-1.4,Y+1.5,2.2,'#dff1ff');s.g2=k.light(-.6,Y+.2,1.2,BL)});
 // place the figure d metres from the label, with the head turned by a degrees
 s.put=(d,a=0,lit=1)=>{s.st.position.x=-d*5-.02;s.turn.rotation.y=a*PI/180;const L=Math.max(.5,d*5-.1)/.3,[A,B]=s.AB;s.pyr.scale.setScalar(L);const c=[[-A,-B],[A,-B],[A,B],[-A,B]];s.edge.forEach((e,i)=>e.make([[0,0,0],[c[i][0]*L,c[i][1]*L,L]],.016,3));s.rect.forEach((e,i)=>{const a=c[i],b=c[(i+1)%4];e.make([[a[0]*L,a[1]*L,L],[b[0]*L,b[1]*L,L]],.02,3);e.mesh.visible=lit>0});s.pyr.visible=lit>0;s.edge.forEach(e=>e.mesh.visible=lit>0);s.gl.intensity=9;s.g2.intensity=5*lit};
 // the real pixels: the label drawn with n pixels per letter and a smear of b pixels
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},IW=600,IH=330,hi=cv(IW,IH),lo=cv(IW,IH),hx=hi.getContext('2d'),lx=lo.getContext('2d');
 s.see=(h,{n,b=0,a=1,x=1268,y=118,ok=true,read='7.5 kW'})=>{if(a<=0)return;const cap=112,cell=cap/n;const K=Math.max(1,Math.round(b*2.5));if(!s.base){const e=s.base=cv(IW+240,IH),bx=e.getContext('2d');bx.fillStyle='#d3d9de';bx.fillRect(0,0,IW+240,IH);bx.fillStyle='#4a545f';bx.fillRect(0,17,IW+240,7);bx.fillStyle='#141c25';bx.font='700 '+cap/.708+'px "Avenir Next",sans-serif';bx.textAlign='center';bx.fillText('7.5 kW',IW/2+120,IH/2+cap/2+12)}for(let i=0;i<K;i++){hx.globalAlpha=1/(i+1);hx.drawImage(s.base,-120+(K>1?i/(K-1)-.5:0)*b*cell,0)}hx.globalAlpha=1;
  const w=Math.max(4,Math.round(IW/cell)),q=Math.max(3,Math.round(IH/cell));lx.imageSmoothingEnabled=true;lx.imageSmoothingQuality='high';lx.clearRect(0,0,IW,IH);lx.drawImage(hi,0,0,w,q);
  const c=h.ctx;c.save();c.globalAlpha=a;h.pill(x-22,y-66,IW+44,IH+158,24);h.font(30,600);c.fillStyle=h.C.dim;c.textAlign='left';c.fillText('What the camera sees',x+2,y-22);c.imageSmoothingEnabled=false;c.drawImage(lo,0,0,w,q,x,y,IW,IH);c.imageSmoothingEnabled=true;h.font(38,700);c.fillStyle=ok?h.C.good:h.C.danger;c.fillText(ok?'It reads: '+read:'It has to guess',x+2,y+IH+58);c.restore()};
 return s},
shots:[
 {say:['Can smart glasses read this small label?','That depends on how you use them.'],show:'lab',place:['hall',{back:1.1}],size:7,blur:.007,hold:.6,fx:[['rise',-1,.2,.6]],
  cam:[[-2.6,2.75,1.5,.1,2.42,0,30],[-4.4,3.1,5.4,-1.5,2.3,0,33],[-2,3.4,10,.2,2.3,0,34]],
  act(s,f){s.put(.6,0,f.smooth((f.t-3.4)/.6));s.zone.visible=false},
  draw(h,f,s){h.title('Can the glasses read it?','Distance, pixels and a steady head',3.2)}},
 {say:['From sixty centimetres, each letter is twenty-four pixels high. Easy.'],show:'lab',place:['hall',{back:1.1}],size:7,blur:.007,hold:.6,fx:[['ping',0,3.6,.7]],
  cam:[[-2,3.4,10,.8,2.35,0,34],[-2.4,3.3,9.6,.8,2.3,0,34]],
  act(s,f){s.put(.6);s.zone.visible=false},
  draw(h,f,s){h.big('24 px','letter height at 0.6 m',{on:0,off:.4,x:110,y:200,col:h.C.good});s.see(h,{n:23.8,a:f.smooth((f.t-.7)/.6)})}},
 {say:['Step back to two metres, and only seven are left. Now the computer has to guess.'],show:'lab',place:['hall',{back:1.1}],size:9,blur:.006,hold:.6,fx:[['spin',0,.5,.5],['off',0,3.1,.7]],
  cam:[[-2.4,3.3,9.6,.8,2.3,0,34],[-5.2,4.6,17,-3.8,2.9,0,38],[-5,4.4,16.6,-3.8,2.85,0,38]],
  act(s,f){s.d=f.mix(.6,2,f.smooth((f.t-.6)/2.4));s.put(s.d);s.zone.visible=false},
  draw(h,f,s){const n=s.px(s.d);h.big(h.fmt(n)+' px','letter height at '+h.fmt(s.d,1)+' m',{on:0,off:-.6,x:110,y:200,col:n>=16?h.C.good:h.C.danger});s.see(h,{n,ok:n>=16})}},
 {say:['The limit is about sixteen pixels. So stay within ninety centimetres.'],show:'lab',place:['hall',{back:1.1}],size:9,blur:.006,hold:.6,fx:[['rise',0,.4,.5],['good',0,3.6,.6]],
  cam:[[-5.2,4.6,17.2,-3.9,2.9,0,38],[-3.2,3.9,11.6,.1,2.4,0,35]],
  act(s,f){s.d=f.mix(2,.89,f.smooth((f.t-.5)/2.8));s.put(s.d);s.zone.visible=true;s.zone.scale.x=Math.max(.001,f.smooth((f.t-1.6)/1.4));s.zone.position.x=-2.225*s.zone.scale.x},
  draw(h,f,s){const n=s.px(s.d);h.big(h.fmt(n)+' px','letter height at '+h.fmt(s.d,1)+' m',{on:0,off:-.6,x:110,y:200,col:n>=15.9?h.C.good:h.C.danger});s.see(h,{n,ok:n>=15.9});h.tag('Green: close enough',[-2.2,.53,.2],{on:0,off:2.6,dx:-330,dy:-170,col:h.C.good})}},
 {say:['Next, movement. Turn your head, and the letters smear.'],show:'lab',place:['hall',{back:1.1}],size:7,blur:.007,hold:.9,fx:[['spin',0,1.1,.5],['spin',0,2.6,.5]],
  cam:[[-3,4.1,10,.7,2.35,0,35],[-2.4,3.9,9.4,.75,2.3,0,35]],
  act(s,f){const w=2.14,t=Math.max(0,f.t-.7),q=f.smooth(t/.7);s.v=30*Math.cos(w*t)*q;s.put(.6,14*Math.sin(w*t)*q);s.b=Math.abs(s.v)/120*s.ppd;s.zone.visible=false},
  draw(h,f,s){h.big(h.fmt(s.b)+' px','smear, at '+h.fmt(Math.abs(s.v))+'° per second',{on:0,off:-.4,x:110,y:200,col:s.b>4?h.C.danger:h.C.good});s.see(h,{n:23.8,b:s.b,ok:s.b<4})}},
 {say:['Good software waits for a calm moment.','Come close. Hold still. Then read.'],show:'lab',place:['hall',{back:1.1}],size:7,blur:.007,hold:1.9,fx:[['good',1,.9,.8]],
  cam:[[-2.4,3.9,9.4,.75,2.3,0,35],[-2,3.3,8.6,.7,2.3,0,34]],
  act(s,f){const q=1-f.smooth((f.t-.2)/2);s.v=30*q;s.b=s.v/120*s.ppd*Math.abs(Math.cos(2.14*f.t));s.put(f.mix(.6,.45,f.smooth((f.t-1)/2)),14*Math.sin(2.14*f.t)*q);s.zone.visible=false;s.tb.mesh.visible=false},
  draw(h,f,s){s.see(h,{n:f.mix(23.8,31.8,f.smooth((f.t-1)/2)),b:s.b,ok:s.b<3});h.end('Come close. Hold still. Then read.',1.2)}}
]};
