// Film: the fuel is its own brake. The two curves come from the reactor simulator on the page: start at 60 percent, push of 0.6 mk.
// Without the brake the power reaches 110 percent after 37.5 seconds. With it the power is 75 percent after 30 seconds.
window.FILM={title:'The fuel is its own brake',music:'tension',mood:'night',accent:'#ff9a4a',small:'A simple study simulator, not a real plant.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE,pop}=u,TAU=2*PI,s={},A=[[0,60],[.05,65.8],[.25,66.3],[.5,66.8],[1,67.6],[1.5,68.4],[2,69.1],[3,70.3],[4,71.5],[5,72.7],[6,73.8],[8,75.9],[10,77.9],[12,80],[14,82],[16,84],[18,86],[20,88],[22,90.1],[24,92.2],[26,94.4],[28,96.6],[30,98.9],[32,101.3],[34,103.7],[36,106.2],[37,107.5],[37.5,108.2],[40,111.5]],
  B=[[0,60],[.05,65.8],[.25,66.2],[.5,66.7],[1,67.3],[1.5,67.9],[2,68.4],[3,69.2],[4,69.8],[5,70.4],[6,70.8],[8,71.6],[10,72.2],[12,72.6],[14,73],[16,73.3],[18,73.6],[20,73.9],[22,74.1],[24,74.4],[26,74.6],[28,74.9],[30,75.1],[32,75.3],[34,75.6],[36,75.8],[38,76],[40,76.2]];
 const val=(L,t)=>{if(t<=0)return L[0][1];for(let i=1;i<L.length;i++)if(t<=L[i][0])return mix(L[i-1][1],L[i][1],(t-L[i-1][0])/(L[i][0]-L[i-1][0]));return L[L.length-1][1]};s.A=t=>val(A,t);s.B=t=>val(B,t);
 // after the safety rods drop: a fast fall, then the slow tail of the late neutrons and the leftover heat
 s.stop=t=>t<=0?108.2:8+100.2*(.12*Math.exp(-t/9)+.88*Math.exp(-t/.28));
 // ---------- 1. a reactor that stands on a giant laptop ----------
 k.set('lap',()=>{const LZ=-3.3;k.round(12.6,.34,7.2,.16,'metal:#aeb8c2:.34',0,.2,0);k.round(11.9,.03,6.5,.1,'metal:#8f9ba6:.42',0,.385,0);
  // keys
  const key=k.many(60,k.geo.box(.62,.09,.42,.05),'matte:#121a22:.6');let n=0;for(let r=0;r<4;r++)for(let i=0;i<15;i++)key.put(n++,(i-7)*.74,.42,1.15+r*.52);
  k.round(12.6,7.9,.24,.16,'metal:#aeb8c2:.34',0,4.4,LZ-.32).rotation.x=-.1;const S=k.group(0,4.42,LZ-.16);S.rotation.x=-.1;k.round(12.1,7.4,.06,.1,'black',0,0,-.02,S);s.scr=k.face(11.7,7,()=>{},{px:1500,glow:.95,x:0,y:0,z:.04,p:S});k.cyl(.17,10.8,'darkSteel',0,.42,LZ+.02,'x');
  // the model reactor
  const R=k.group(-3.4,.36,-.35);R.scale.setScalar(.66);s.r=k.reactor({p:R});k.cyl(2.75,.12,'metal:#2a3644:.4',-3.4,.44,-.35,'y');k.put(new THREE.TorusGeometry(2.72,.035,12,120).rotateX(PI/2),'neon:#ff9a4a:1.5',-3.4,.52,-.35);
  s.l1=k.light(-4,6.5,4.6,'#dfeeff');s.l2=k.light(4.6,4,4.6,'#cfe0ff');s.red=k.light(-3,5.2,2.6,'#ff4a30')});
 // t = seconds in the simulation, which = curves to show
 s.hd=1;s.lap=(tA,tB,stop,T,alarm)=>{s.scr.paint((g,W,H)=>{const w=g.createLinearGradient(0,0,0,H);w.addColorStop(0,'#0a1a28');w.addColorStop(1,'#07111b');g.fillStyle=w;g.fillRect(0,0,W,H);const L=W*.46,Rr=W*.965,To=H*.12,Bo=H*.87,X=t=>L+(Rr-L)*t/45,Y=p=>Bo-(Bo-To)*p/120;g.strokeStyle='rgba(150,190,220,.14)';g.lineWidth=2;for(let p=0;p<=120;p+=20){g.beginPath();g.moveTo(L,Y(p));g.lineTo(Rr,Y(p));g.stroke()}for(let t=0;t<=45;t+=5){g.beginPath();g.moveTo(X(t),To);g.lineTo(X(t),Bo);g.stroke()}
   g.font='600 '+H*.04+'px "Avenir Next",sans-serif';g.fillStyle='#8fa9bf';g.textAlign='right';g.textBaseline='middle';for(let p=0;p<=100;p+=20)g.fillText(p+'%',L-W*.012,Y(p));g.textAlign='center';for(let t=0;t<=40;t+=10)g.fillText(t+' s',X(t),Bo+H*.05);g.textAlign='left';g.fillStyle='#dbe8f4';g.font='600 '+H*.05+'px "Avenir Next",sans-serif';g.globalAlpha=s.hd;g.fillText('Reactor power',L,To-H*.055);g.globalAlpha=1;g.font='600 '+H*.04+'px "Avenir Next",sans-serif';
   g.setLineDash([26,16]);g.strokeStyle='#ff5a48';g.lineWidth=5;g.beginPath();g.moveTo(L,Y(110));g.lineTo(Rr,Y(110));g.stroke();g.setLineDash([]);g.fillStyle='#ff7a68';g.textAlign='left';g.globalAlpha=s.hd;g.fillText('Safety limit',L+W*.015,Y(110)-H*.035);g.globalAlpha=1;
   const draw=(fn,t,col,dim)=>{if(t<=0)return;g.save();g.globalAlpha=dim?.5:1;g.strokeStyle=col;g.lineWidth=dim?7:12;g.lineJoin=g.lineCap='round';if(!dim){g.shadowColor=col;g.shadowBlur=26}g.beginPath();const n=220;for(let i=0;i<=n;i++){const q=t*i/n;i?g.lineTo(X(q),Y(fn(q))):g.moveTo(X(q),Y(fn(q)))}g.stroke();if(!dim){g.fillStyle='#ffffff';g.beginPath();g.arc(X(t),Y(fn(t)),13,0,7);g.fill()}g.restore()};
   draw(q=>q<37.5?s.A(q):s.stop(q-37.5),tA,'#ff8a5c',tB>0);draw(s.B,tB,'#57e39a',false)});
  const p=tB>0?s.B(tB):tA<37.5?s.A(tA):s.stop(tA-37.5);s.pw=p;s.r.power(clamp((p-40)/70));s.r.rods(.1);s.r.stop(stop);s.r.dots(T,clamp((p-30)/80));s.red.intensity=alarm*(26+20*Math.sin(T*14));s.l1.intensity=26;s.l2.intensity=16};
 // ---------- 2. inside the fuel: cold atoms sit still, hot atoms shake and catch more ----------
 k.set('fuel',()=>{const r=seeded(9),PO=[];for(let i=0;i<6;i++)for(let j=0;j<3;j++)for(let m=0;m<2;m++)PO.push([(i-2.5)*1.95+(j%2-.5)*.7+(m-.5)*.8,1.15+j*1.62,(m-.5)*2.3+((i+j)%2-.5)*.4]);s.PO=PO;const n=PO.length,m=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.32,clearcoat:.5});m.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=max(vColor-vec3(.62),vec3(0.))*1.4;')};
  const at=k.many(n,k.geo.ball(.36,30,20),m),fu=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color('#ff8a3c')},g:{value:1}},vertexShader:'varying vec3 N;varying vec3 P;void main(){vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);P=q.xyz;N=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 c;uniform float g;varying vec3 N;varying vec3 P;void main(){float f=1.-abs(dot(normalize(N),normalize(-P)));gl_FragColor=vec4(c*g*(.035+.8*f*f*f),1.);}'});s.net=fu;
  const halo=new THREE.InstancedMesh(k.geo.ball(1,30,20),fu,n);halo.frustumCulled=false;(at.mesh.parent||null).add(halo);const O=new THREE.Object3D(),c0=new THREE.Color('#7f97ad'),c1=new THREE.Color('#ff7a34'),C=new THREE.Color();
  const NN=70,nb=k.many(NN,k.geo.ball(.075,12,9),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false})),tr=k.many(NN,k.geo.ball(.05,8,6),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false,transparent:true,opacity:.35,depthWrite:false})),J=Array.from({length:NN},()=>[r(),.5+r()*4.6,(r()-.5)*3.4,r(),(r()-.5)*.25,(r()-.5)*.25]);
  s.gu=k.smoke(NN,'#c58bff',{add:true,gain:3.4});s.f1=k.light(-3,6.2,4,'#dfeeff');s.f2=k.light(1,2.6,4,'#ff8a4a');
  // heat 0 to 1: the atoms shake more, their reach grows, and more neutrons are caught
  s.fuel=(t,heat,T)=>{const reach=mix(.5,.86,heat),sh=mix(.012,.13,heat);fu.uniforms.g.value=mix(.25,1.15,heat);const now=[];for(let i=0;i<n;i++){const q=PO[i],a=T*(9+i%5)+i*1.9,x=q[0]+sh*Math.sin(a*2.1),y=q[1]+sh*Math.sin(a*2.7+1),z=q[2]+sh*Math.sin(a*2.3+2);C.copy(c0).lerp(c1,heat*(.75+.25*Math.sin(i*3.1)));C.multiplyScalar(1+.5*heat);at.put(i,x,y,z,{col:C});O.position.set(x,y,z);O.scale.setScalar(reach);O.updateMatrix();halo.setMatrixAt(i,O.matrix)}halo.instanceMatrix.needsUpdate=true;
   for(let i=0;i<NN;i++){const [p,y,z,w,dy,dz]=J[i],life=2.6,ph=t/life+p,run=Math.floor(ph),q=ph-run,x0=-6.6,x1=6.6,yy=u=>y+dy*(u-.5)*4,zz=u=>z+dz*(u-.5)*4,seed=(i*.618+run*.377)%1;let hit=9;const pc=mix(.12,.62,heat);if(seed<pc){let best=9;for(let j=0;j<n;j++){const u=(PO[j][0]-x0)/(x1-x0),d=Math.hypot(PO[j][1]-yy(u),PO[j][2]-zz(u));if(d<reach*1.05&&u<best&&u>seed/pc*.7)best=u}hit=best}
    const u=q*1.02,alive=u<hit&&u<1;const x=mix(x0,x1,Math.min(u,hit)),Y=yy(Math.min(u,hit)),Z=zz(Math.min(u,hit));nb.put(i,x,Y,Z,{s:alive?1:0,col:'#d6efff',gain:3.2});tr.put(i,x-.38,Y,Z,{sx:alive?7.5:0,sy:alive?.9:0,sz:alive?.9:0,col:'#9fd8ff',gain:1.8});const e=(u-hit)*life;s.gu.put(i,x,Y,Z,.3+1.1*Math.max(0,e),hit<2&&e>0?.9*Math.exp(-e*4.5):0)}
   s.f1.intensity=30;s.f2.intensity=30*heat}});
 return s},
shots:[
 {say:['Here is a nuclear reactor inside a computer.','Give it one small push.'],show:'lap',size:12,blur:.006,hold:.5,fx:[['rise',-1,.2,.5],['click',1,.2,.8],['hum',1,.5,.5]],
  cam:[[-9.8,5.2,10.4,-3.9,4.3,-1,38],[-3.4,5.7,13.2,-.5,3.8,-1,38]],
  act(s,f){const t=f.t-f.at[1]-.35;s.hd=f.smooth((f.t-2.9)/.5);s.lap(t>0?t*2.2:0,0,0,f.T,0);s.hd=1},
  draw(h,f,s){h.title('The fuel is its own brake','A push in the reactor simulator',2.7);h.big(h.fmt(s.pw)+'%','power',{on:1,off:.1,x:110,y:210,col:'#ffb45a',box:true})}},
 {say:['First, without any brake. The power climbs and climbs.','In less than forty seconds it is too high, and the safety rods must drop.'],show:'lap',size:12,blur:.006,hold:.7,fx:[['hum',-1,.1,.7],['rise',0,1.2,.9],['boom',1,3.6,.7],['clunk',1,3.75,1],['off',1,4,.7]],
  cam:[[-3.4,5.7,13.2,-.5,3.8,-1,38],[2.6,5.3,12.8,.1,3.8,-1,38]],
  act(s,f){const e=f.at[1]+3.6,t=f.t<e?mix(4,37.5,f.t/e):37.5+(f.t-e)*3.6;function mix(a,b,q){return a+(b-a)*q}s.ts=t;const d=Math.max(0,f.t-e);s.lap(Math.min(t,44.5),0,Math.min(1,(d/.42)**2),f.T,t>34&&d<1.4?1:0)},
  draw(h,f,s){h.big(h.fmt(s.pw)+'%','after '+h.fmt(Math.min(s.ts,44.5))+' s',{on:0,off:0,x:110,y:210,col:s.pw>100?h.C.danger:'#ffb45a',box:true})}},
 {say:['But real fuel has its own brake. When it gets hot, its atoms shake,','and they swallow more neutrons.'],show:'fuel',mood:'deep',size:8,blur:.009,hold:.9,fx:[['rise',0,2.2,.7],['zap',1,.3,.4]],
  cam:[[-5.4,3.6,7.4,-1.2,2.9,0,38],[-.6,3.5,9,.1,2.65,0,38],[2.6,3.9,8.6,.3,2.65,0,38]],
  act(s,f){s.ht=f.smooth((f.t-2.2)/2);s.fuel(f.t,s.ht,f.T)},
  draw(h,f,s){h.note(s.ht<.5?'Cool fuel':'Hot fuel',{x:110,y:190,size:64,align:'left',col:s.ht<.5?'#9fdcff':'#ff9a4a',on:0,off:0})}},
 {say:['Fewer neutrons are left to split atoms. So the reaction slows itself down.'],show:'fuel',mood:'deep',size:8,blur:.009,hold:.6,fx:[['off',0,2.4,.5]],
  cam:[[2.6,3.9,8.6,.3,2.65,0,38],[4.9,4.4,7,.6,2.7,0,38]],
  act(s,f){s.fuel(f.t+7,1,f.T)},draw(h,f,s){h.note('Hot fuel',{x:110,y:190,size:64,align:'left',col:'#ff9a4a',on:0,off:-9})}},
 {say:['Same push again, now with the brake. The power rises a little, and then it almost stops.'],show:'lap',size:12,blur:.006,hold:.9,fx:[['click',0,.3,.8],['hum',-1,.4,.5],['good',0,4.1,.7]],
  cam:[[3.4,5.3,12.6,.3,3.8,-1,38],[-1.2,5.4,12.8,-.1,3.8,-1,38]],
  act(s,f){const t=40*f.clamp((f.t-.5)/4.3);s.ts=t;s.lap(41,Math.max(.01,t),0,f.T,0)},
  draw(h,f,s){h.big(h.fmt(s.pw)+'%','after '+h.fmt(s.ts)+' s',{on:0,off:.4,x:110,y:210,col:h.C.good,box:true})}},
 {say:['No computer does this, and no person. It is physics, and it never sleeps.'],show:'lap',size:12,blur:.006,hold:2.1,fx:[['hum',-1,.1,.4],['good',0,4.6,.6]],
  cam:[[-1.2,5.4,12.8,-.1,3.8,-1,38],[-6.6,4.8,9.2,-1.6,3.3,-1,38]],
  act(s,f){s.lap(41,40,0,f.T,0)},
  draw(h,f,s){h.end('Hot fuel slows the reaction down.',4.2)}}
]};
