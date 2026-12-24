// Film: how a clear plate of glass carries a picture to the eye. Numbers from the page: glass index 1.8, light 530 nm, plate 0.7 mm.
// Critical angle 33.7 degrees, angle in the glass 49.5 degrees, fine lines 387 nm apart, one bounce every 1.64 mm.
window.FILM={title:'A picture inside clear glass',music:'wonder',mood:'deep',accent:'#7dffc8',small:'A study model. Not linked to any company.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE,pop}=u,TAU=2*PI,s={},RAD=PI/180,GR='#7dffb4';
 const N=1.8,TH=49.53*RAD,TC=Math.asin(1/N),add=(c,g)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(g),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:2});
 s.TC=TC;s.TH=TH;
 // ---------- 1. the glasses ----------
 k.set('glasses',()=>{s.gls=k.glasses({words:['LAKE','5 min walk']});s.gl=k.light(.9,3.4,2.4,'#cfeaff');s.gw=k.light(2.6,2.6,1.6,GR)});
 // ---------- 2. the plate from the side: 1 unit = 1 mm ----------
 const D=.7,Y0=3.2,Y1=Y0+D,HOP=2*D*Math.tan(TH),X0=-4.1;
 k.set('plate',()=>{const L=10.8,Z=2.5,x=.1;k.box(L,D,Z,'clear:#a9dcf5:.13',x,Y0+D/2,0);
  const e=[],a=x-L/2,b=x+L/2,z=Z/2;for(const y of [Y0,Y1])for(const q of [-z,z])e.push([[a,y,q],[b,y,q]]);for(const y of [Y0,Y1])for(const q of [a,b])e.push([[q,y,-z],[q,y,z]]);for(const q of [a,b])for(const w of [-z,z])e.push([[q,Y0,w],[q,Y1,w]]);k.put(k.geo.bars(e,.02),'neon:#8fdcff:.75',0,0,0);
  // the two fields of fine lines, on the lower face
  const lines=(x0,x1,n)=>{const c=k.many(n,k.geo.box(.03,.035,Z*.86,.004),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));for(let i=0;i<n;i++)c.put(i,mix(x0,x1,i/(n-1)),Y0-.02,0,{col:GR,gain:.5});return {n,x0,x1,set(q){for(let i=0;i<n;i++)c.put(i,mix(x0,x1,i/(n-1)),Y0-.02,0,{col:GR,gain:.45+2.2*q})}}};
  s.gin=lines(X0-.55,X0+.55,22);s.gout=lines(.2,4.75,74);
  // projector: a small metal block with a lens that looks up
  const p=k.group(X0,1.15,0);k.round(1.5,1.35,1.5,.14,'paint:#26313d:.35',0,-.15,0,p);k.round(1.2,.12,1.2,.05,'metal:#aab4be:.3',0,.56,0,p);k.cyl(.44,.34,'darkSteel',0,.72,0,'y',p);k.ring(.41,.035,'metal:#d9b25a:.3',0,.89,0,'y',p);k.cyl(.35,.05,'neon:'+GR+':2.6',0,.87,0,'y',p);for(let i=0;i<5;i++)k.box(.05,.8,1.52,'darkSteel',-.5+i*.25,-.2,0,p);k.tube([[-.75,-.45,0],[-1.2,-.5,0],[-1.7,-.9,-.3],[-2.6,-1.1,-.6]],.09,'black',p);
  s.pl=k.light(X0,2.6,1.4,GR);
  // the light: up into the glass, bouncing, and out in three thin beams
  s.a=k.pulse([[X0,2.05,0],[X0,Y0,0]],.05,GR,{n:1.2,gain:7,base:.9,len:.8,front:.6});
  const q=[];for(let i=0;i<=10;i++)q.push([X0+i*HOP/2,i%2?Y1:Y0,0]);s.zig=q;s.b=k.pulse(q,.045,GR,{n:7,gain:7,base:.9,len:.8,front:.6,type:'catmullrom',tension:0,seg:900,sides:8});s.bn=s.b.mesh.geometry.index.count;
  s.hit=k.smoke(10,GR,{add:true,gain:2});s.out=[3,4,5].map(i=>{const x=X0+i*HOP;return {x,p:k.pulse([[x,Y0,0],[x,i===4?.55+.93*Math.cos(.55):-.6,i===4?.93*Math.sin(.55):0]],i===4?.045:.03,GR,{n:1.4,gain:i===4?7:3.2,base:i===4?.9:.35,len:.8,front:.6})}});
  // the eye looks up at the plate
  const E=k.group(X0+4*HOP,.55,0);E.rotation.x=.55;k.shell(1.15,'porcelain',0,0,0,E,[0,TAU,.6,PI-.6]);k.sphere(.9,'black',0,-.1,0,E);const iris=k.group(0,0,0,E);const f=k.face(1.3,1.3,(c,w,h)=>{c.clearRect(0,0,w,h);const g=c.createRadialGradient(w/2,h/2,w*.1,w/2,h/2,w*.5);g.addColorStop(0,'#1a3f38');g.addColorStop(.45,'#3f8f86');g.addColorStop(.85,'#2f6f86');g.addColorStop(1,'#10252e');c.fillStyle=g;c.beginPath();c.arc(w/2,h/2,w*.49,0,7);c.fill();c.strokeStyle='rgba(210,255,240,.35)';c.lineWidth=2;for(let i=0;i<90;i++){const a=i/90*TAU;c.beginPath();c.moveTo(w/2+Math.cos(a)*w*.2,h/2+Math.sin(a)*w*.2);c.lineTo(w/2+Math.cos(a)*w*(.4+.06*Math.sin(i*7)),h/2+Math.sin(a)*w*(.4+.06*Math.sin(i*7)));c.stroke()}c.fillStyle='#030507';c.beginPath();c.arc(w/2,h/2,w*.19,0,7);c.fill()},{px:512,clear:true,p:iris});f.mesh.rotation.x=-PI/2;f.mesh.position.y=.93;f.mesh.renderOrder=3;const cap=k.shell(.78,'clear:#dff6ff:.2',0,.55,0,E,[0,TAU,0,PI*.36]);cap.renderOrder=4;s.el=k.light(X0+4*HOP,2.6,1.8,'#dff3ff')});
 // ---------- 3. the fine lines, very close. 1 unit = 387 nm ----------
 const LA=530/387.05,LG=LA/N,S3=Math.sin(TH),C3=Math.cos(TH);s.LA=LA;s.LG=LG;
 k.set('lines',()=>{const X=4.6,H=3.3;k.box(2*X,H,3.4,'clear:#a9dcf5:.1',0,3+H/2,0);const e=[];for(const y of [3,3+H])for(const q of [-1.7,1.7])e.push([[-X,y,q],[X,y,q]]);for(const q of [-X,X])for(const w of [-1.7,1.7])e.push([[q,3,w],[q,3+H,w]]);for(const y of [3,3+H])for(const q of [-X,X])e.push([[q,y,-1.7],[q,y,1.7]]);k.put(k.geo.bars(e,.022),'neon:#8fdcff:.6',0,0,0);
  const r=k.many(9,k.geo.box(.5,.42,3.4,.03),'clear:#c9f1ff:.42');for(let i=0;i<9;i++)r.put(i,i-4,2.8,0);const t=k.many(9,k.geo.box(.5,.03,3.4,.006),'neon:#bfffe0:1.1');for(let i=0;i<9;i++)t.put(i,i-4,2.585,0);
  s.air=k.many(8,k.geo.box(1,1,1,.01),add(GR,.42));s.gla=k.many(26,k.geo.box(1,1,1,.01),add(GR,.36));s.ar1=k.arrow(.07,1.5,'neon:#e8fff4:2.6',0,.3,1.9,'y');s.ar2=k.group(1.4,4.35,1.9);k.arrow(.07,1.9,'neon:#e8fff4:2.6',0,0,0,'y',s.ar2);s.ar2.rotation.z=-TH});
 // flat waves: they rise in the air, and inside the glass they run sideways. One new wave for every line and every beat.
 s.waves=(ph,q)=>{const X=4.3;for(let i=0;i<8;i++){const y=2.58-((i-(ph%1)+1)*LA);if(y<-1.2||y>2.58)s.air.put(i,0,-99,0,{s:0});else s.air.put(i,0,y,0,{sx:2*X,sy:.05,sz:1.1,col:'#ffffff',gain:clamp((y+1.2)/1.4)})}
  for(let i=0;i<26;i++){const c=(i-12+(ph%1))*LG,pt=[];const X1=4.5,Y=3.25;for(const x of [-X1,X1]){const y=(c-x*S3)/C3;if(y>=0&&y<=Y)pt.push([x,y])}for(const y of [0,Y]){const x=(c-y*C3)/S3;if(x>-X1&&x<X1)pt.push([x,y])}if(pt.length<2||q<=0){s.gla.put(i,0,-99,0,{s:0});continue}const [a,b]=pt,l=Math.hypot(a[0]-b[0],a[1]-b[1]);s.gla.put(i,(a[0]+b[0])/2,3+(a[1]+b[1])/2,0,{sx:l,sy:.05,sz:1.1,rz:Math.atan2(b[1]-a[1],b[0]-a[0]),col:'#ffffff',gain:q})}};
 // ---------- 4. one bounce, very large ----------
 const T=5.2,B=1.5,H=T-B;s.T=T;
 k.set('angle',()=>{k.box(14,H,2.6,'clear:#a9dcf5:.11',0,(T+B)/2,0);const e=[];for(const y of [B,T])for(const q of [-1.3,1.3])e.push([[-7,y,q],[7,y,q]]);k.put(k.geo.bars(e,.03),'neon:#8fdcff:.8',0,0,0);
  const n=k.many(17,k.geo.box(.035,.16,.035,.005),'neon:#ffffff:.9');for(let i=0;i<17;i++)n.put(i,0,T-2.5+i*.27,.02);
  s.wedge=k.slice('#ff5a4f',null,.34);s.wedge.make(.02,2.35,-PI/2-TC,-PI/2+TC,0);s.wedge.mesh.position.set(0,T,-.02);
  s.m1=add(GR,5);s.m2=add(GR,5);s.m3=add('#ff6a4f',5);s.r1=k.line(s.m1);s.r2=k.line(s.m2);s.r3=k.line(s.m3);s.dt=k.many(30,k.geo.ball(.1,14,10),add('#ffffff',3));s.star=k.smoke(3,GR,{add:true,gain:2.2})});
 // th = angle from the dashed line. Below the critical angle a part goes out (Snell and Fresnel).
 s.bounce=(th,T0,lit=1)=>{const st=Math.sin(th),ct=Math.cos(th),L=Math.min(H/ct,7/st),sn=N*st,out=sn<1,to=out?Math.asin(sn):0;let R=1;if(out){const rs=((N*ct-Math.cos(to))/(N*ct+Math.cos(to)))**2,rp=((ct-N*Math.cos(to))/(ct+N*Math.cos(to)))**2;R=(rs+rp)/2}
  s.r1.make([[-st*L,T-ct*L,0],[0,T,0]],.055,8);s.r2.make([[0,T,0],[st*L,T-ct*L,0]],.055,8);s.m1.color.set(GR).multiplyScalar(4*lit);s.m2.color.set(GR).multiplyScalar(4*lit*Math.max(.05,R));s.r3.mesh.visible=out;if(out){const M=4.2;s.r3.make([[0,T,0],[Math.sin(to)*M,T+Math.cos(to)*M,0]],.055,8);s.m3.color.set('#ff6a4f').multiplyScalar(4.4*lit*(1-R))}
  for(let i=0;i<30;i++){const g=i%3,u=((i/30*3.3+T0*.55)%1);if(g===0)s.dt.put(i,-st*L*(1-u),T-ct*L*(1-u),0,{s:lit});else if(g===1)s.dt.put(i,st*L*u,T-ct*L*u,0,{s:lit*Math.sqrt(R)});else if(out)s.dt.put(i,Math.sin(to)*4.2*u,T+Math.cos(to)*4.2*u,0,{s:lit*Math.sqrt(1-R)});else s.dt.put(i,0,-99,0,{s:0})}
  s.star.put(0,0,T,.1,.8,.55*lit);return {R,out}};
 // ---------- 5. what you see ----------
 k.set('world',()=>{const w=[];for(let i=0;i<=30;i++){const t=i/30,x=1.5*Math.sin(t*3.4)*(1-.2*t),z=8-t*17;w.push([x-(.95-.62*t),z])}for(let i=30;i>=0;i--){const t=i/30,x=1.5*Math.sin(t*3.4)*(1-.2*t),z=8-t*17;w.push([x+(.95-.62*t),z])}const pth=k.plate(w,.05,'matte:#b79b74:.95',0,0,0);pth.rotation.x=PI/2;pth.position.y=.02;
  const lake=k.cyl(5.6,.04,'water',5.6,.03,-7.2,'y');lake.scale.z=.5;const c=k.group(-3.1,0,-6.4);k.box(1.9,1.15,1.5,'matte:#6b4a32:.8',0,.57,0,c);for(const e of [-1,1]){const r=k.box(1.3,.09,1.9,'matte:#39434d:.7',e*.52,1.45,0,c);r.rotation.z=-e*.62}for(const x of [-.5,.5])k.box(.36,.36,.03,'neon:#ffcf8a:3',x,.68,.76,c);k.box(.4,.75,.04,'matte:#3d2a1c:.8',0,.4,.76,c);
  const r=seeded(4);for(let i=0;i<14;i++)k.sphere(.1+.16*r(),'matte:#8a8f8a:.9',(r()<.5?-1:1)*(1.8+2*r()),.05,6-10*r())});
 s.v3=(x,y,z)=>new THREE.Vector3(x,y,z);
 return s},
shots:[
 {say:['These glasses look empty.','But a picture is hidden inside the glass.'],show:'glasses',mood:'studio',size:5,blur:.008,hold:.7,exposure:1.1,fx:[['rise',-1,.3,.7],['ping',1,.5,.7]],
  cam:[[-4.2,2.9,5.9,.1,2.1,-.5,34],[-.4,2.7,6.1,.35,2.1,-.3,32],[1.9,2.45,3.9,.75,2.12,-.1,31]],
  act(s,f){const g=s.gls,on=f.on(1,.8,.1);g.open(0);g.G.rotation.y=f.mix(-.22,.04,f.q);g.ray.run(f.T*.9,on);g.ray.color('#9dffcf',.05+.45*on);g.wg.mesh.material.opacity=on;g.txt.mesh.material.opacity=on;s.gl.intensity=15;s.gw.intensity=7*on},
  draw(h,f,s){h.title('A picture inside clear glass','How smart glasses put words in the air',3)}},
 {say:['A tiny projector shines into a thin, clear plate.'],show:'plate',size:7,blur:.007,hold:.5,fx:[['ping',0,.9,.7]],
  cam:[[-7.6,3.4,6.6,-3.4,2.5,0,34],[-4.3,3.5,7.4,-2.7,2.6,0,34]],
  act(s,f){const q=f.smooth((f.t-.9)/.5),z=f.clamp((f.t-1.5)/2.4);s.a.run(f.T*1.4,1);s.a.mesh.visible=f.t>.9;s.gin.set(q);s.gout.set(0);s.b.mesh.visible=z>0;s.b.mesh.geometry.setDrawRange(0,Math.floor(s.bn*z*.42/3)*3);s.b.run(f.T*1.1,1);s.out.forEach(o=>o.p.mesh.visible=false);s.hit.hide();s.pl.intensity=8*q;s.el.intensity=5},
  draw(h,f,s){h.tag('Projector',[-3.6,1.35,.75],{on:0,off:.5,dx:210,dy:90,col:'#7dffc8'});h.tag('Clear glass, 0.7 mm',[-.6,3.9,1.25],{on:0,off:2,dx:60,dy:-190});h.note('Drawn thicker and shorter than real',{x:110,y:130,size:30,align:'left',col:h.C.dim,on:0,off:1.2})}},
 {say:['Very fine lines bend the light sideways.','About two hundred of them fit across one hair.'],show:'lines',size:7,blur:.007,hold:.4,fx:[['rise',0,.4,.6]],
  cam:[[-3.4,3.4,10.6,-1.3,3.1,0,35],[2.6,4,10.4,-.9,3.2,0,35]],
  act(s,f){const q=f.smooth((f.t-.5)/1);s.waves(f.T*.55,q)},
  draw(h,f,s){h.tag('Fine lines, 387 nm apart',[-1,2.7,1.7],{on:0,off:.6,dx:-420,dy:60,col:'#7dffc8'});h.tag('Light, now sideways',[2.7,5.1,1.7],{on:0,off:1.4,dx:60,dy:-200,col:'#7dffc8'})}},
 {say:['Now the light hits the surface at a flat angle, and it cannot get out.'],show:'angle',size:7,blur:.007,hold:.3,fx:[['click',0,1.3,.7]],
  cam:[[-1.6,4,11.6,-.9,3.9,0,36],[.7,3.8,11,-.7,3.9,0,36]],
  act(s,f){s.bounce(s.TH,f.T,f.smooth(f.t/.5));s.wedge.mesh.visible=false},
  draw(h,f,s){h.big('49.5°','from the dashed line',{on:0,off:.8,col:'#7dffc8'});h.tag('Edge of the glass',[3.6,5.2,1.3],{on:0,off:1.5,dx:40,dy:-150})}},
 {say:['Tilt it too far up, and the glass lets go. The light escapes.'],show:'angle',cut:true,size:7,blur:.007,hold:.5,fx:[['zap',0,2.1,.5]],
  cam:[[.7,3.8,11,-.7,3.9,0,36],[1.5,4.1,11.6,-.5,4.2,0,36]],
  act(s,f){const q=f.smooth((f.t-.3)/2.5);s.th=f.mix(s.TH,25*Math.PI/180,q);s.st=s.bounce(s.th,f.T,1);s.wedge.mesh.visible=true;s.wedge.mesh.material.opacity=.3*f.smooth((f.t-.2)/.6)},
  draw(h,f,s){const d=s.th*180/Math.PI,o=d<33.75;h.big(h.fmt(d,1)+'°',o?'it escapes':'it stays inside',{on:0,off:-.3,col:o?h.C.danger:'#7dffc8'});h.tag('Below 34° it leaks',[.55,3.6,0],{on:0,off:.7,dx:-520,dy:170,col:h.C.danger})}},
 {say:['So it bounces down the plate, again and again.','Near your eye, more fine lines let a little light out at every bounce.'],show:'plate',size:7,blur:.007,hold:.6,fx:[['tick',0,.5,.6],['ping',1,1.7,.8]],
  cam:[[-5.2,3.6,7.6,-2.4,3,0,35],[1.4,3.3,8.4,.9,2.4,0,35],[3.7,2.9,8.2,1.15,2.05,0,35]],
  act(s,f){const z=f.clamp((f.t-.2)/3.1),o=f.on(1,.7,.9);s.a.mesh.visible=true;s.a.run(f.T*1.4,1);s.gin.set(1);s.gout.set(o);s.b.mesh.visible=true;s.b.mesh.geometry.setDrawRange(0,Math.floor(s.bn*Math.max(.02,z)/3)*3);s.b.run(f.T*1.1,1);s.out.forEach((w,i)=>{const v=f.on(1,.4,1.1+i*.35);w.p.mesh.visible=v>.02;w.p.run(f.T*1.3,v)});for(let i=0;i<10;i++){const p=s.zig[i+1],a=z>(i+1)/10?1:0;s.hit.put(i,p[0],p[1],.1,.4,.5*a)}s.pl.intensity=8;s.el.intensity=9},
  draw(h,f,s){h.tag('Fine lines again',[3.9,3.18,1],{on:1,off:1,dx:-60,dy:-260,col:'#7dffc8'});h.tag('Your eye',[3.3,.75,.8],{on:1,off:1.9,dx:190,dy:40})}},
 {say:['You see sharp words in the air, and the real world behind them.','Bend it in. Keep it in. Let it out.'],show:'world',mood:'dusk',place:['hills',{trees:520,high:1.05,flat:1.15,level:0,x:0,z:-1,r:7,seed:11}],size:11,blur:.006,hold:1.8,fx:[['good',0,.8,.7]],focus:[0,1.6,-3],
  cam:[[.1,2.25,10.6,.2,2.35,0,38],[.35,2.15,8.7,.25,2.45,-1,38]],
  act(s,f){},
  draw(h,f,s){h.rim(1);const q=f.on(0,.6,.5),[x,y]=h.p([.9,3.4,-6]),c=h.ctx;h.glow('LAKE',x,y,{size:104,gain:q});h.glow('5 min walk',x,y+66,{size:46,gain:q,weight:600});c.save();c.globalCompositeOperation='lighter';c.globalAlpha=q;c.strokeStyle='#7dffa8';c.shadowColor='#7dffa8';c.shadowBlur=18;c.lineWidth=11;c.lineCap=c.lineJoin='round';const d=8*Math.sin(f.T*3);c.beginPath();c.moveTo(x+190+d,y-66);c.lineTo(x+236+d,y-30);c.lineTo(x+190+d,y+6);c.stroke();c.restore();h.end('Bend it in. Keep it in. Let it out.',1.1)}}
]};
