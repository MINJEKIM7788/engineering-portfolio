// Film: battery and heat in smart glasses. Numbers from the page: 210 mAh at 3.85 V, 0.9 W active, 0.03 W asleep.
// Always on: 0.81 hours. Awake 15 percent of the time: 0.16 W on average and 4.5 hours.
// Arm temperature in 25 degree air: 41.4 degrees with 55 square centimetres, 37 degrees with 75.
window.FILM={title:'A computer on your face',music:'deep',mood:'studio',accent:'#ff9a5a',small:'A study model. Not linked to any company.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE}=u,TAU=2*PI,s={};
 // ---------- 1. the open glasses, with wires of light from the battery ----------
 k.set('glasses',()=>{s.a=k.glasses({words:['12:30','bus in 4 min']});const G=s.a.G,w=(p,o)=>k.pulse(p,.016,'#ffb45a',{n:1.6,gain:8,base:.35,in:G,...o});
  s.w=[w([[2.52,.93,-1.62],[2.6,1.12,-1.45],[2.52,.98,-1.28]]),w([[2.52,.86,-2.52],[2.62,1.0,-2.64],[2.52,.8,-2.76]]),w([[2.49,.93,-.3],[2.5,1.0,.12],[2.34,.86,.56],[2.21,.7,.82]]),w([[2.44,.66,-.4],[2.3,.42,-.25],[1.86,.27,-.16]])];
  s.gl=k.light(3.4,3.6,1.8,'#ffb27a');s.gc=k.light(2.9,3.2,-.8,'#ff7a3a');
  // sound rings at the speaker, a glow on the chip
  s.lamp=[[s.a.camM,3,'#e9fff4',2.4],[s.a.proj,1,'#a8ffd0',3]].map(([g,i,c,v])=>{const m=g.children[i].material.clone();g.children[i].material=m;return q=>m.color.set(c).multiplyScalar(.05+v*q)});s.snd=[0,1,2].map(()=>k.ring(1,.012,'neon:#ffd9a8:2',0,0,0,'x',G));s.chip=k.smoke(6,'#ff8a4a',{add:true,gain:1.4,in:G})});
 s.run=(f,q)=>{s.lamp.forEach(l=>l(q));s.w.forEach((w,i)=>{w.mesh.visible=true;w.run(f.T*1.5+i*.2,q);w.color('#ffb45a',.06+.4*q)});s.gc.intensity=16*q;s.a.ray.run(f.T,q);s.a.ray.color('#9dffcf',.05+.45*q);s.a.wg.mesh.material.opacity=q;s.a.txt.mesh.material.opacity=q;s.snd.forEach((r,i)=>{const v=((f.T*.9+i/3)%1);r.position.set(2.62+v*.7,.62,-2.95);r.scale.setScalar(Math.max(.001,(.08+.34*v)*q));r.visible=q>.05});for(let i=0;i<6;i++)s.chip.put(i,2.56+.02*i,.98+.12*i+.05*Math.sin(f.T*2+i),-.62,.55+.12*i,.2*q*(1-i/6))};
 s.wires=on=>{s.w.forEach(w=>w.mesh.visible=on);s.snd.forEach(r=>r.visible=on&&r.visible);if(!on)s.chip.hide()};
 // ---------- 2. twenty blocks against one ----------
 k.set('bat',()=>{const M=(c)=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:.6,emissive:new THREE.Color(c),emissiveIntensity:.55});return m};s.mb=M('#5fe39a');s.ms=M('#ffb45a');
  const p=k.group(-1.15,.05,0);k.round(4.1,.16,3.4,.07,'paint:#232b35:.3',0,.08,0,p);s.cells=[];for(let i=0;i<20;i++){const x=-1.6+(i%5)*.8,z=-1.2+Math.floor(i/5)*.8;s.cells.push(k.round(.7,.34,.7,.06,s.mb,x,.34,z,p))}k.round(4.1,.05,3.4,.02,'clear:#cfe8ff:.05',0,.56,0,p);
  const q=k.group(2.75,.05,.55);k.round(.95,.16,.95,.07,'paint:#232b35:.3',0,.08,0,q);s.one=k.round(.7,.34,.7,.06,s.ms,0,.34,0,q);k.round(.95,.05,.95,.02,'clear:#cfe8ff:.05',0,.56,0,q);s.bl=k.light(2.75,2,1.2,'#ffc27a');s.bg=k.light(-1.2,2.8,1,'#8dffc0')});
 // ---------- 3. the same glasses, seen by a heat camera. Colour 0 = 22 degrees, colour 1 = 45 degrees ----------
 const PAL='vec3 heat(float t){t=clamp(t,0.,1.);vec3 a=vec3(.018,.012,.1),b=vec3(.2,.02,.36),c=vec3(.72,.09,.24),d=vec3(1.,.44,.04),e=vec3(1.,.95,.6);return t<.25?mix(a,b,t*4.):t<.5?mix(b,c,t*4.-1.):t<.75?mix(c,d,t*4.-2.):mix(d,e,t*4.-3.);}';
 const U=s.U={uQ:{value:0},uS:{value:0}},hot=skin=>new THREE.ShaderMaterial({uniforms:U,side:2,vertexShader:'varying vec3 w,n,v;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);v=cameraPosition-w;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:PAL+'varying vec3 w,n,v;uniform float uQ,uS;void main(){vec3 N=normalize(n),V=normalize(v);float f=abs(dot(N,V));float spot=exp(-dot(w-vec3(2.02,2.28,-.95),w-vec3(2.02,2.28,-.95))/1.1);float T;'+(skin?'T=33.4-1.6*smoothstep(3.2,4.6,w.y)-1.2*smoothstep(-1.,-.2,w.z)*smoothstep(1.4,.2,abs(w.x))*smoothstep(1.9,1.2,w.y)+.9*exp(-(w.x*w.x+(w.y-1.9)*(w.y-1.9))*.6)*step(-1.4,w.z)+uQ*mix(6.,2.6,uS)*exp(-dot(w-vec3(1.8,2.3,-1.2),w-vec3(1.8,2.3,-1.2))*.9);':'float arm=smoothstep(1.55,2.05,w.x)*smoothstep(.35,-.35,w.z);float body=mix(.25+1.*arm,.42+.58*arm,uS);T=26.+uQ*mix(15.4,11.,uS)*mix(body,1.,arm*.4)+uQ*(1.-uS)*3.2*spot*arm;')+'vec3 c=heat((T-22.)/23.)*(.55+.45*f);gl_FragColor=vec4(c*1.25,1.);}'});
 k.set('heat',()=>{const b=s.b=k.glasses({words:['','']}),H=hot(false),S=hot(true);[b.pcb,b.bat,b.spk,b.wg.mesh,b.txt.mesh,b.ray.mesh].forEach(m=>m.visible=false);b.G.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh)m.material=H});
  // a simple head, like a shop figure
  const g=new THREE.SphereGeometry(1,96,72),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const lo=smooth(-y*1.15),nose=z>0?.34*Math.exp(-((x/.11)**2+((y+.1)/.17)**2)):0,brow=z>0?.05*Math.exp(-(((y-.2)/.09)**2+(x/.5)**2)):0,eye=z>0?-.07*(Math.exp(-(((x-.42)/.17)**2+((y-.09)/.1)**2))+Math.exp(-(((x+.42)/.17)**2+((y-.09)/.1)**2))):0,lip=z>0?.045*Math.exp(-(((y+.42)/.05)**2+(x/.22)**2))+.04*Math.exp(-(((y+.66)/.12)**2+(x/.26)**2)):0;p.setXYZ(i,x*1.8*(1-.3*lo),y*2.55,z*2.28*(1-.14*lo)+(nose+brow+eye+lip)*2+.16*lo*Math.max(0,z))}g.computeVertexNormals();
  const h=k.group(0,1.72,-2.62);k.put(g,S,0,0,0,h);k.cyl(.98,2.6,S,0,-2.7,-.45,'y',h);const sh=k.sphere(1,S,0,-4.25,-.5,h);sh.scale.set(3.7,1.25,1.7);for(const e of [-1,1]){const r=k.ring(.36,.12,S,e*1.8,.22,-.1,'x',h);r.scale.set(.8,1.3,.85);r.rotation.y=e*.35}
  s.hz=k.smoke(16,'#ff7a3a',{add:true,gain:.9})});
 s.haze=(f,q)=>{for(let i=0;i<16;i++){const v=(f.T*.32+i/16)%1;s.hz.put(i,2.12+.12*Math.sin(i*2.4+f.T),2.4+v*1.5,-.4-((i*.37)%1)*1.9,.35+.7*v,.13*q*Math.sin(Math.PI*v))}};
 // colour bar of the heat camera
 s.bar=(h,a)=>{const c=h.ctx,x=1772,y=250,H=430;c.save();c.globalAlpha=a;h.pill(x-96,y-60,176,H+104,22);const g=c.createLinearGradient(0,y+H,0,y);[['#25216a',0],['#7a2aa0',.25],['#e0555a',.5],['#ffb04a',.75],['#fff6cf',1]].forEach(([q,t])=>g.addColorStop(t,q));c.fillStyle=g;c.beginPath();c.roundRect(x+20,y,30,H,15);c.fill();c.textAlign='right';h.font(28,600);c.fillStyle='#e9eff5';for(const t of [25,30,35,40,45])c.fillText(t+'°',x+4,y+H-(t-22)/23*H+10);c.restore()};
 return s},
shots:[
 {say:['These glasses hide a whole computer.','And it has to live on your face.'],show:'glasses',size:5,blur:.008,hold:.7,exposure:1.12,fx:[['spin',-1,.2,.5],['click',0,1.7,.7]],
  cam:[[-3.4,2.9,6.4,.1,2.1,-.6,34],[2.4,3.1,5.7,.9,2.2,-.7,34],[6.3,3.4,2.9,1.55,2.25,-1,33]],
  act(s,f){const q=f.smooth((f.t-1.5)/1.6);s.a.open(q);s.a.G.rotation.y=0;s.run(f,.55*q);s.lamp.forEach(l=>l(1));s.wires(q>.95);s.gl.intensity=16},
  draw(h,f,s){h.title('A computer on your face','Battery and heat in smart glasses',2.9);h.tag('Computer',[2.5,3.05,-.8],{on:1,off:-.2,dx:-240,dy:-190});h.tag('Battery',[2.5,3,-2.1],{on:1,off:.4,dx:150,dy:-190,col:'#ffb45a'});h.tag('Camera',[2.2,2.7,1],{on:1,off:.9,dx:-330,dy:40})}},
 {say:['The battery is tiny. It holds about one twentieth of a phone battery.'],show:'bat',size:6,blur:.008,hold:.6,fx:[['tick',0,.6,.6],['ping',0,2.9,.7]],
  cam:[[1.9,2.5,4.4,2.2,.3,.3,34],[1.4,4.6,7.2,.4,.2,0,35]],
  act(s,f){s.cells.forEach((c,i)=>{const q=f.pop((f.t-1.5-i*.07)/.4);c.scale.setScalar(Math.max(.001,q))});s.one.scale.setScalar(f.pop((f.t-.3)/.4)||.001);s.ms.emissiveIntensity=.6+.2*Math.sin(f.t*3);s.bl.intensity=5;s.bg.intensity=9*f.smooth((f.t-1.5)/1.5)},
  draw(h,f,s){h.tag('Glasses',[2.75,.6,.95],{on:0,off:.6,dx:90,dy:-250,col:'#ffb45a'});h.tag('Phone',[-1.9,.6,.8],{on:0,off:3.1,dx:-250,dy:-270,col:'#8dffc0'})}},
 {say:['Run everything at once, and it is empty in under fifty minutes.'],show:'glasses',size:5,blur:.008,hold:.6,exposure:1.12,fx:[['hum',-1,.1,.7],['off',0,4.4,.8]],
  cam:[[6.5,3.7,1.9,2.1,2.7,-1.1,33],[5.7,4.1,.6,2.2,2.7,-1.4,33]],
  act(s,f){s.k=f.clamp((f.t-.4)/3.9);const on=1-f.smooth((f.t-4.3)/.25);s.a.open(1);s.run(f,on);s.a.camM.scale.setScalar(1);s.gl.intensity=6+12*on},
  draw(h,f,s){const m=48.6*s.k;h.big(h.fmt(m)+' min','everything on',{on:0,off:-.2,x:110,y:220,col:'#ff9a5a'});h.bars([{label:'Battery',value:1-s.k,max:1,text:h.fmt(100*(1-s.k))+'%',col:s.k>.8?h.C.danger:h.C.good}],{x:110,y:380,w:470,on:0,off:0})}},
 {say:['All that power turns into heat, right beside your skin.','The arm settles near forty-one degrees, above the comfort target of forty.'],show:'heat',mood:'night',nofloor:true,size:6,blur:.006,hold:.6,fx:[['steam',0,.4,.4],['boom',1,.4,.35]],
  cam:[[-3.6,2.7,8.4,0,1.75,-1.6,36],[5.2,3,6.4,.6,1.8,-1.5,36],[7.2,3.1,3.2,1,1.95,-1.5,34]],
  act(s,f){s.k=1-Math.exp(-Math.max(0,f.t-.5)/1.6);s.k*=1;s.U.uQ.value=s.k;s.U.uS.value=0;s.haze(f,s.k)},
  draw(h,f,s){s.bar(h,f.smooth((f.t-.4)/.5));const T=25+16.4*s.k;h.big(h.fmt(T,1)+' °C','at the arm',{on:0,off:.5,x:110,y:210,col:T>40?h.C.danger:'#ffb45a'})}},
 {say:['Spread the same heat over a larger arm, and it drops to thirty-seven.'],show:'heat',mood:'night',nofloor:true,size:6,blur:.006,hold:.5,fx:[['rise',0,.5,.5]],
  cam:[[7.2,3.1,3.2,1,1.95,-1.5,34],[5.6,3.3,6,.7,1.85,-1.5,35]],
  act(s,f){s.k=f.smooth((f.t-.6)/2.6);s.U.uQ.value=1;s.U.uS.value=s.k;s.haze(f,1-.6*s.k)},
  draw(h,f,s){s.bar(h,1);const T=f.mix(41.4,37,s.k);h.big(h.fmt(T,1)+' °C','at the arm',{on:0,off:-.5,x:110,y:210,col:T>40?h.C.danger:T>38.5?'#ffb45a':h.C.good})}},
 {say:['But the best trick is sleep.','Wake up, help, and sleep again.'],show:'glasses',size:5,blur:.008,hold:.9,exposure:1.05,mood:'night',fx:[['off',0,.4,.6],['ping',1,.1,.7],['ping',1,2.1,.5]],
  cam:[[-1.6,2.7,6.2,.5,2.42,-.2,33],[2.2,2.6,5.4,.55,2.42,-.1,32]],
  act(s,f){const P=2,t=f.since(1,.1);s.wk=t<0?1-f.smooth((f.t-.4)/.5):(x=>f.smooth(x/.1)*(1-f.smooth((x-.72)/.25)))(t%P);s.a.open(0);s.run(f,s.wk);s.wires(false);s.gl.intensity=5+15*s.wk;s.gc.intensity=0},
  draw(h,f,s){h.big(s.wk>.5?'0.90 W':'0.03 W',s.wk>.5?'awake':'asleep',{on:0,off:-.3,x:110,y:220,col:s.wk>.5?'#ff9a5a':'#8fb8ff'})}},
 {say:['Awake only fifteen percent of the time, the battery lasts four and a half hours.','Good glasses are mostly asleep.'],show:'glasses',size:5,blur:.008,hold:1.8,exposure:1.05,mood:'night',fx:[['good',0,3.4,.7]],
  cam:[[2.2,2.6,5.4,.95,2.45,-.1,33],[-1.2,2.9,7,1.05,2.5,-.4,33]],
  act(s,f){const x=f.t%2;s.wk=f.smooth(x/.08)*(1-f.smooth((x-.26)/.12));s.a.open(0);s.run(f,s.wk);s.wires(false);s.gl.intensity=6+13*s.wk;s.gc.intensity=0},
  draw(h,f,s){const a=f.smooth((f.t-.4)/1),b=f.smooth((f.t-1.4)/2);h.bars([{label:'Always awake',value:.81*a,max:5,text:h.fmt(.8*a,1)+' h',col:h.C.danger},{label:'Awake 15% of the time',value:4.5*b,max:5,text:h.fmt(4.5*b,1)+' h',col:h.C.good}],{x:1200,y:190,w:560,on:0,off:0});h.end('Wake up. Help. Sleep again.',1)}}
]};
