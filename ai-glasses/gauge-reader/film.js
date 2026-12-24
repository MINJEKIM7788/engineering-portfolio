// Film: a small neural network reads a gauge. project.js holds the real network of the page (52,082 numbers) and its drawing program.
// Everything on the tiles is what the layers really see for the gauge in this film (10 bar, needle at 6.4 bar).
// PT = the 16 real test photos: the two outputs of the network for each photo. 9 are sure (0.9 or more), average error 3.5 percent. The other 7 would be 18.5 percent wrong.
window.FILM={title:'The network that can say no',music:'wonder',mood:'deep',accent:'#7dffb4',small:'A study model, not for safety decisions. Not linked to any company.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE,pop}=u,TAU=2*PI,s={},N=window.NET,GR='#7dffb4',NB=String.fromCharCode(160),cv=w=>{const c=document.createElement('canvas');c.width=c.height=w;return c},F0=.64;
 const PT=[[-.604,-.794],[-.222,.94],[.675,.76],[-.451,-.749],[.665,-.682],[.302,-.926],[.804,-.553],[.764,-.197],[.195,-.944],[-.454,-.72],[.278,-.941],[-.118,-.549],[.548,.356],[-.269,-.853],[.257,-.284],[-.226,.994]];
 const gauge=(f,q={})=>Object.assign(N.randomGauge(N.random(2392),.3),{size:.93,x:0,y:0,shake:0,dirt:0,glare:0,grain:3,tilt:0,roll:0,shade:0,light:1,blur:0,second:-1,f},q),c1=cv(160),x1=c1.getContext('2d',{willReadFrequently:true}),read=p=>{N.paint(x1,160,p);const small=N.shrink(c1,p);return {small,...N.run(N.level(small))}};
 const near=s.near=read(gauge(F0)),far=s.far=read(gauge(F0,{size:.3,blur:2.4,grain:14}));s.NB=NB;s.val=(near.f*10).toFixed(1);s.sure=far.sure<.9;
 // the dial without its needle, cut out as a round picture
 const dial=need=>(c,w,h)=>{const p=gauge(F0),t=cv(w);p.size=1/(.92*(1-p.rim));if(!need){p.needle='rgba(0,0,0,0)';p.shadow=0}N.paint(t.getContext('2d'),w,p);c.clearRect(0,0,w,h);c.save();c.beginPath();c.arc(w/2,h/2,w/2-2,0,7);c.clip();c.drawImage(t,0,0,w,h);c.restore()};
 // ---------- 1. a gauge on a pipe, and the figure with the glasses ----------
 k.set('pipe',()=>{const B='paint:#3f6f8c:.34',B2='paint:#345d76:.36';k.cyl(.55,17,B,0,1.05,-1.75,'x');for(const x of [-5,1.7,6]){for(const e of [0,.2])k.cyl(.74,.16,B2,x+e,1.05,-1.75,'x');k.bolts(Array.from({length:10},(_,i)=>{const a=i*TAU/10;return [x-.1,1.05+.64*Math.cos(a),-1.75+.64*Math.sin(a)]}),.05,.08,'steel',null,'x')}for(const x of [-3.4,3.6])k.box(.5,.55,1,'darkSteel',x,.27,-1.75);
  k.cyl(.26,8,'paint:#b4483a:.36',4.6,4,-3.1,'y');k.cyl(.36,8,'metal:#9aa6b1:.36',-4.3,4,-3.2,'y');k.cyl(.18,17,'metal:#9aa6b1:.36',0,5.3,-3.1,'x');for(const y of [2.2,4.4])k.cyl(.36,.14,'paint:#9c3c30:.36',4.6,y,-3.1,'y');
  const W=k.group(3.2,2.55,-1.75);k.cyl(.12,1.1,'steel',0,-.55,0,'y',W);k.put(new THREE.TorusGeometry(.62,.07,16,64).rotateX(PI/2),'paint:#d2392e:.35',0,.05,0,W);for(let i=0;i<3;i++){const b=k.box(1.2,.05,.09,'paint:#d2392e:.35',0,.05,0,W);b.rotation.y=i*PI/3}k.cyl(.12,.14,'brass',0,.07,0,'y',W);
  const A=s.ry=.66,Q=s.q=k.group(-1.7,2.95,-1.2);Q.rotation.y=A;s.n=[Math.sin(A),0,Math.cos(A)];k.cyl(.15,1,'brass',0,-1.4,-.28,'y',Q);k.cyl(.24,.2,'brass',0,-1.24,-.28,'y',Q);k.cyl(1.08,.46,'metal:#8f9aa5:.34',0,0,-.25,'z',Q);k.put(new THREE.TorusGeometry(1.045,.105,22,110),'metal:#e3e9ee:.18',0,0,.02,Q);k.face(1.98,1.98,dial(false),{px:1000,clear:true,glow:.86,z:.02,p:Q});
  s.nd=k.group(0,0,.12,Q);k.plate([[-.012,.79],[.012,.79],[.05,0],[.036,-.24],[-.036,-.24],[-.05,0]],.018,'paint:#d2201a:.3',0,0,0,s.nd);k.cyl(.11,.08,'darkSteel',0,0,.13,'z',Q);k.cyl(.98,.015,'clear:#e8f6ff:.06',0,0,.22,'z',Q);
  const H=s.fig=k.group(-1.7+4.5*s.n[0],2.95,-1.2+4.5*s.n[2]);H.rotation.y=A+PI;H.scale.setScalar(.36);k.head({y:0,p:H});s.gls=k.glasses({y:0,p:H,words:[s.val,'bar']});s.gls.open(0);
  // the camera frame around the gauge and its four rays
  const add=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});s.fr=k.group(0,0,.3,Q);const Z=1.32,L=.42;for(const a of [-1,1])for(const b of [-1,1]){k.box(L,.035,.02,'neon:'+GR+':2.2',a*(Z-L/2),b*Z,0,s.fr);k.box(.035,L,.02,'neon:'+GR+':2.2',a*Z,b*(Z-L/2),0,s.fr)}
  s.rm=add(GR,.4);s.rays=[[-Z,-Z],[Z,-Z],[Z,Z],[-Z,Z]].map(([a,b])=>{const l=k.line(s.rm,Q);l.make([[a,b,.3],[-1.93*.36,.5*.36,4.5-.06]],.008,3);return l});s.bar=k.box(2.5,.025,.02,'neon:'+GR+':2.6',0,0,.34,Q);
  s.p1=k.light(-3.2,5.6,3.6,'#e6f0ff');s.p2=k.light(3.6,4.6,3.4,'#cfe0ff');s.p3=k.light(-.4,3.4,1.2,GR)});
 s.pipe=(f,q,T)=>{s.nd.rotation.z=-(f-.5)*270*PI/180+.004*Math.sin(T*21);const e=pop(q);s.fr.scale.setScalar(mix(1.5,1,e));s.fr.visible=q>.01;s.rm.opacity=.32*q;s.rays.forEach(r=>r.mesh.visible=q>.01);s.bar.visible=q>.6;s.bar.position.y=1.2*Math.sin(T*2.6);s.p1.intensity=26;s.p2.intensity=22;s.p3.intensity=7*q};
 // ---------- 2. through the network: every tile is a real answer of a real filter ----------
 k.set('net',()=>{const Y=2.8,RY=.44;s.X=[-5.6,-2.9,-.55,1.5,3.15,4.45,6.5];const G0=s.pic=k.group(s.X[0],Y,0);G0.rotation.y=RY;k.box(2.72,2.72,.08,'matte:#101b26:.7',0,0,-.06,G0);const bl=k.many(4096,new THREE.BoxGeometry(.0375,.0375,1),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}),G0);s.blk=q=>{for(let i=0;i<4096;i++){const v=near.small[i]/255,a=i%64,b=Math.floor(i/64),e=smooth(clamp(q*1.7-(a+b)/180)),h=.02+.26*(1-v)*e;bl.put(i,(a-31.5)*.0405,(31.5-b)*.0405,h/2,{sz:h,col:'rgb('+[0,1,2].map(()=>Math.round(255*(.03+.83*v**1.5*e))).join()+')'})}};s.blk(1);
  const lay=(i,x,cols,q,gap)=>{const m=near.maps[i],G=k.group(x,Y,0),R=Math.ceil(m.n/cols),r=seeded(i+3);G.rotation.y=RY;return Array.from({length:m.n},(_,f)=>{const g=k.group((f%cols-(cols-1)/2)*(q+gap),((R-1)/2-Math.floor(f/cols))*(q+gap),0,G);k.box(q+gap*.55,q+gap*.55,.06,'matte:#1d2d3c:.55',0,0,-.035,g);let mx=1e-6;for(let a=f;a<m.data.length;a+=m.n)mx=Math.max(mx,m.data[a]);
    const F=k.face(q,q,(c,w,h)=>{const e=cv(m.side),d=e.getContext('2d'),im=d.createImageData(m.side,m.side);for(let a=0;a<m.side*m.side;a++){const v=clamp(m.data[a*m.n+f]/mx)**.8,c0=[7,20,33],c1=[34,196,150],c2=[214,255,234],w=v<.6?v/.6:(v-.6)/.4,A=v<.6?c0:c1,B=v<.6?c1:c2;for(let z=0;z<3;z++)im.data[a*4+z]=mix(A[z],B[z],w);im.data[a*4+3]=255}d.putImageData(im,0,0);c.imageSmoothingEnabled=false;c.drawImage(e,0,0,w,h)},{px:Math.max(64,m.side*5),glow:1.35,z:.003,p:g});return {g,F,m:F.mesh.material,c:F.mesh.material.color?F.mesh.material.color.clone():null,o:r(),w:new THREE.Vector3()}})};
  s.L=[lay(0,s.X[1],3,.61,.09),lay(1,s.X[2],4,.41,.07),lay(2,s.X[3],4,.3,.055),lay(3,s.X[4],4,.3,.055)];
  const G5=k.group(s.X[5],Y,0);G5.rotation.y=RY;s.dn=k.many(64,k.geo.box(.11,.11,.11,.02),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}),G5);const dv=near.maps[4].data,dm=Math.max(...dv);s.dv=Array.from(dv,v=>v/dm);s.dp=i=>[(i%4-1.5)*.17,(7.5-Math.floor(i/4))*.17,0];
  const C=s.cir=k.group(s.X[6],Y,0);C.rotation.y=.12;k.cyl(1.5,.1,'matte:#0d1822:.9',0,0,-.12,'z',C);s.R=1.2;s.dl=k.face(2.16,2.16,dial(true),{px:700,clear:true,glow:.34,z:-.05,p:C});k.put(new THREE.TorusGeometry(s.R,.022,12,128),'neon:'+GR+':1.5',0,0,.02,C);for(let i=0;i<=10;i++){const a=(i/10-.5)*270*PI/180,g=k.group(0,0,.02,C);g.rotation.z=-a;k.box(.025,.13,.02,'glow:#d9fff0',0,s.R+.1,0,g)}
  s.ln=k.group(0,0,.09,C);s.ln1=k.box(.035,1,.03,'neon:#ffffff:2',0,.5,0,s.ln);s.ball=k.sphere(.13,'neon:'+GR+':3.4',0,0,.1,C);s.pt=[near.point[1]*s.R,near.point[0]*s.R];s.ln.rotation.z=-Math.atan2(s.pt[0],s.pt[1]);
  // light that carries the answers from layer to layer
  const M=80,r=seeded(12),d=s.d=k.many(M*6,k.geo.ball(.032,10,8),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));const v3=(g,p)=>{g.updateWorldMatrix(true,false);return new THREE.Vector3(...p).applyMatrix4(g.matrixWorld)},pickT=l=>{const t=s.L[l][Math.floor(r()*s.L[l].length)];return v3(t.g,[(r()-.5)*.2,(r()-.5)*.2,.02])},pickP=()=>{let i=0,w=0;do{i=Math.floor(r()*4096)}while(near.small[i]>120&&w++<40);return v3(G0,[(i%64-31.5)*.0405,(31.5-Math.floor(i/64))*.0405,.25])},pickD=()=>v3(G5,s.dp(Math.floor(r()*64))),end=v3(C,[s.pt[0],s.pt[1],.1]);
  s.go=[];for(let j=0;j<6;j++)for(let i=0;i<M;i++)s.go.push({j,a:j===0?pickP():j<5?pickT(j-1):pickD(),b:j<4?pickT(j):j===4?pickD():end,o:r(),h:(r()-.5)*.8});
  s.n1=k.light(-5,5.4,4.4,'#dfeeff');s.n2=k.light(5.6,5,4,'#dfeeff')});
 // T = start time of each step
 s.net=(t,T)=>{s.go.forEach((g,i)=>{const q=(t-T[g.j]-g.o*.45)/.62;if(q<=0||q>=1){s.d.put(i,0,-99,0,{s:0});return}const e=smooth(q),a=Math.sin(PI*q);s.d.put(i,mix(g.a.x,g.b.x,e),mix(g.a.y,g.b.y,e)+g.h*a*.5,mix(g.a.z,g.b.z,e)+.35*a,{s:.7+.7*a,col:GR,gain:2.6})});
  s.L.forEach((L,l)=>L.forEach(q=>{const on=smooth(clamp((t-T[l]-.5-q.o*.35)/.4)),fl=Math.exp(-Math.max(0,t-T[l]-.6-q.o*.35)*2.2)*on;q.g.scale.setScalar(.86+.14*on);if(q.c)q.m.color.copy(q.c).multiplyScalar(.1+.8*on+.9*fl)}));
  const d=smooth(clamp((t-T[4]-.5)/.5));for(let i=0;i<64;i++){const [x,y,z]=s.dp(i),v=s.dv[i];s.dn.put(i,x,y,z,{s:.8+.5*v*d,col:'#7dffb4',gain:.08+2.4*v*d})}
  const e=pop(clamp((t-T[5]-.75)/.6));s.ball.visible=s.ln.visible=e>.01;s.ball.position.set(s.pt[0]*e,s.pt[1]*e,.1);s.ln1.scale.y=Math.max(.01,Math.hypot(...s.pt)*e);s.ln1.position.y=Math.hypot(...s.pt)*e/2;s.n1.intensity=20;s.n2.intensity=20};
 // ---------- 3. a wall of drawings from the real drawing program ----------
 k.set('wall',()=>{const r=seeded(8);s.tl=[];for(let i=0;i<19;i++)for(let j=0;j<7;j++){const a=(i-9)*.114,g=k.group(9.2*Math.sin(a),.6+j*1.05,6.2-9.2*Math.cos(a));g.rotation.y=-a;const q=k.group(0,0,0,g);k.box(1,1,.07,'matte:#0f1820:.7',0,0,-.045,q);k.face(.96,.96,(c,w)=>N.paint(c,w,N.randomGauge(N.random(900+i*131+j*17),1.2)),{px:170,glow:.92,z:.002,p:q});s.tl.push({q,o:Math.hypot(i-9,(j-3)*1.4)*.11+r()*.25})}s.w1=k.light(0,5,3.4,'#dfeeff')});
 s.wall=t=>{s.tl.forEach(q=>{const e=pop(clamp((t-q.o)/.5));q.q.scale.setScalar(Math.max(.001,e));q.q.rotation.y=(1-smooth(clamp((t-q.o)/.6)))*2.4});s.w1.intensity=20};
 // ---------- 4. the answers for 16 real photos ----------
 k.set('dish',()=>{const D=s.dd=k.group(0,2.9,0);D.rotation.x=-.44;const R=2.55;k.cyl(3.1,.2,'matte:#0b1520:.9',0,0,-.11,'z',D);k.put(new THREE.TorusGeometry(3.1,.055,16,140),'metal:#aab4be:.28',0,0,-.02,D);k.slice('#35c57f',D,.34).make(.9*R,1.13*R,0,TAU,.012);k.put(new THREE.TorusGeometry(.9*R,.018,10,140),'neon:'+GR+':1.3',0,0,.02,D);k.cyl(.07,.06,'glow:#dfeaf4',0,0,.02,'z',D);let a=0,b=0;
  s.bl=PT.map(([c,q])=>{const ok=Math.hypot(c,q)>=.9,x=q*R,y=c*R,m=new THREE.MeshPhysicalMaterial({color:ok?'#4fdc93':'#ff9a4a',emissive:new THREE.Color(ok?'#2fd07f':'#ff7a24'),emissiveIntensity:.55,roughness:.25,clearcoat:.8}),g=k.group(x,y,0,D);k.sphere(.16,m,0,0,0,g);const l=k.group(0,0,.03,D);l.rotation.z=Math.atan2(y,x);const L=Math.hypot(x,y),bar=k.box(L,.022,.012,'neon:'+(ok?GR:'#ff9a4a')+':.9',L/2,0,0,l);return {ok,x,y,g,l,bar,m,i:ok?a++:b++}});s.d1=k.light(-3,6.4,4.4,'#dfeeff');s.d2=k.light(2.4,3.4,4,'#ffffff')});
 s.dish=(t1,t2)=>{s.bl.forEach(q=>{const t=(q.ok?t1:t2)-q.i*(q.ok?.2:.24),e=clamp(t/.5),b=t>.5?.35*Math.exp(-(t-.5)*6)*Math.abs(Math.sin((t-.5)*9)):0;q.g.visible=t>0;q.g.position.z=.17+5*(1-e*e)+b;q.l.visible=t>.5;q.l.scale.x=Math.max(.01,smooth(clamp((t-.5)/.4)));q.m.emissiveIntensity=.5+2.4*Math.exp(-Math.max(0,t-.5)*4)*(t>.5?1:0)});s.d1.intensity=30;s.d2.intensity=9};
 return s},
shots:[
 {say:['A round gauge on a pipe.','Could smart glasses read it by themselves?'],show:'pipe',mood:'night',place:['hall',{back:3,gain:.35}],size:9,blur:.011,hold:.9,fx:[['hum',-1,.1,.4],['rise',1,.6,.5],['tick',1,1.5,.6]],
  cam:[[-1.5,3.3,3.1,-3.1,3.35,-1.2,38],[-2.3,3.6,5.2,-1.4,2.9,0,38],[-3.5,4,7.1,.12,2.55,1.3,38]],
  act(s,f){s.fig.visible=true;const q=f.smooth((f.t-f.at[1]-.7)/.7);s.pipe(.3+.34*f.smooth((f.t-.3)/2.2),q,f.T);s.gls.ray.run(f.T,q)},
  draw(h,f,s){h.title('The network that can say no','Smart glasses and an old gauge',2.7)}},
 {say:['A small neural network can try. It turns the picture into edges, then into lines,','and at the end into one point on a circle.'],show:'net',size:11,blur:.007,hold:.5,fx:[['tick',0,.4,.5],['zap',0,2.5,.4],['zap',0,3.8,.4],['zap',1,0,.4],['good',1,2.1,.6]],
  cam:[[-7.7,3.6,4.2,-5.2,2.8,0,38],[-3.6,3.6,6.4,-2.9,2.75,0,38],[1.8,3.7,7.2,1.3,2.7,0,38],[5.9,3.4,6.2,5.7,2.7,0,38]],
  act(s,f){const e=f.at[1];if(f.t<1.6)s.blk(f.clamp(f.t/1.3));else s.blk(1);s.net(f.t,[1.9,3.2,4.2,e-.1,e+.45,e+.95])},
  draw(h,f,s){h.note('What the network really sees',{x:110,y:150,size:38,align:'left',on:0,off:2.4,col:'#bfe9d6'})}},
 {say:['Its place on the circle is the answer. {6.4 bar|Six point four bar}.'],show:'net',size:9,blur:.007,hold:1,fx:[['good',0,2.3,.6]],
  cam:[[5.9,3.4,6.2,5.7,2.7,0,38],[7,3,5.3,5.75,2.7,0,37]],
  act(s,f){s.net(f.t+20,[0,0,0,0,0,0])},
  draw(h,f,s){h.big(s.val+' bar','the needle is at 6.4 bar',{on:0,off:2,x:110,y:210,col:'#7dffb4',box:true})}},
 {say:['It learned only from drawings. A hundred and twenty thousand of them: dirty, tilted, and shiny.'],show:'wall',size:12,blur:.006,hold:.6,fx:[['tick',0,.2,.5],['tick',0,.6,.5],['tick',0,1,.5],['rise',0,1.3,.4]],
  cam:[[-3.4,3.4,2.6,-3.6,3.3,-2.4,44],[0,3.5,5.4,0,3.45,-2.6,44],[.8,3.6,7.6,.1,3.4,-2.6,44]],
  act(s,f){s.wall(f.t)},
  draw(h,f,s){h.big('120,000','drawings to learn from',{on:0,off:2.1,x:110,y:210,col:'#7dffb4',box:true})}},
 {say:['Then came sixteen real photos. Nine answers reached the green ring. Here the network is sure.'],show:'dish',size:9,blur:.007,hold:.6,fx:[['tick',0,2.2,.6],['tick',0,2.6,.6],['tick',0,3,.6],['tick',0,3.4,.6],['tick',0,3.8,.6],['good',0,4.6,.5]],
  cam:[[-3.8,5.6,9.2,-.3,2.5,0,38],[.4,5.6,10.6,.1,2.25,0,38]],
  act(s,f){s.dish(f.t-1.9,-9)},
  draw(h,f,s){h.big(Math.max(0,Math.min(9,Math.floor((f.t-2.35)/.2)+1))+s.NB+'of'+s.NB+'16','sure',{on:0,off:2.2,x:110,y:210,col:'#7dffb4',box:true})}},
 {say:['Seven did not. There it says: I am not sure.'],show:'dish',size:9,blur:.007,hold:.6,fx:[['tick',0,.5,.5],['tick',0,1,.5],['tick',0,1.5,.5],['off',0,3,.4]],
  cam:[[.4,5.6,10.6,.1,2.25,0,38],[2.6,5.7,9.4,.1,2.35,0,38]],
  act(s,f){s.dish(50,f.t-.2)},
  draw(h,f,s){h.big(Math.max(0,Math.min(7,Math.floor((f.t-.65)/.24)+1))+s.NB+'of'+s.NB+'16','not sure',{on:0,off:.5,x:110,y:210,col:'#ff9a4a',box:true})}},
 {say:['Good, because those seven guesses would have been five times more wrong.'],show:'dish',size:9,blur:.007,hold:.7,fx:[['zap',0,1.7,.5]],
  cam:[[2.6,5.7,9.4,.1,2.35,0,38],[3.2,5.5,10,1.5,2.4,0,38]],
  act(s,f){s.dish(50,50)},
  draw(h,f,s){const q=f.smooth((f.t-1)/1.2);h.bars([{label:'Error when sure',value:3.5*q,max:20,text:'3.5%',col:'#7dffb4'},{label:'Error when not sure',value:18.5*q,max:20,text:'18.5%',col:'#ff9a4a'}],{x:1240,y:150,w:560,on:0,off:.5})}},
 {say:['So these glasses do not guess. They ask you to come closer.'],show:'pipe',mood:'night',place:['hall',{back:3,gain:.35}],size:9,blur:.006,hold:4.2,fx:[['off',0,.6,.4],['good',0,3.9,.7]],
  cam(s,f){const q=f.smooth((f.t-1.5)/2.2),d=f.mix(8.6,3.55,q),n=s.n;return [-1.7+d*n[0]+.05*Math.sin(f.T*1.1),2.98+.04*Math.sin(f.T*1.7),-1.2+d*n[2],-1.7+.35*n[2]*q,2.72,-1.2-.35*n[0]*q,f.mix(40,38,q)]},
  act(s,f){s.fig.visible=false;s.pipe(.64,Math.max(.02,f.smooth((f.t-3.4)/.5)),f.T);s.rays.forEach(r=>r.mesh.visible=false);s.bar.visible=false;s.fr.visible=f.t>3.4},
  draw(h,f,s){h.rim(1);const a=f.clamp((f.t-.6)/.3)*(1-f.clamp((f.t-3.1)/.3)),b=f.clamp((f.t-3.8)/.3);h.glow('?',1490,400,{size:170,gain:a});h.glow('Not sure. Come closer.',1490,490,{size:46,gain:a});h.glow(s.val+' bar',1560,420,{size:110,gain:b});h.end('No number is better than a wrong number.',5.9)}}
]};
