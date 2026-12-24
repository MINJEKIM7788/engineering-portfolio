// Film: xenon after a reactor shutdown. Same formulas and numbers as the page: 85 percent power, 12 mk of restart reserve.
// Start level 27.7 mk, peak 117.7 mk after 10.1 hours. The reserve is used up after 31 minutes, and is enough again after 36 hours.
window.FILM={title:'Half an hour, or a day and a half',music:'tension',mood:'deep',accent:'#c58bff',small:'A simple study model with one average point, not a real plant.',
build(k,u){const {PI,mix,smooth,clamp,seeded,THREE}=u,TAU=2*PI,s={},PU='#b46bff',OR='#ffa64a';
 const lI=Math.LN2/6.585,lX=Math.LN2/9.169,b=14*lX*.85,X0=30*b/(b+lX),I0=.955*30*b/lI,X=t=>X0*Math.exp(-lX*t)+I0*lI/(lX-lI)*(Math.exp(-lI*t)-Math.exp(-lX*t)),I=t=>I0*Math.exp(-lI*t);Object.assign(s,{X,I,X0,I0,lim:X0+12});
 const cross=(a,c)=>{for(let i=0;i<50;i++){const m=(a+c)/2;(X(a)-s.lim)*(X(m)-s.lim)<=0?c=m:a=m}return (a+c)/2};s.t1=cross(0,3);s.t2=cross(15,70);
 // ---------- 1. the reactor ----------
 k.set('core',()=>{s.r=k.reactor();s.kl=k.light(-3.5,7,6,'#dfeeff')});
 // ---------- 2. inside the fuel: what a neutron meets ----------
 k.set('atoms',()=>{const r=seeded(7),P=[];for(let i=0;i<5;i++)for(let j=0;j<3;j++)for(let q=0;q<3;q++)if(!(j===1&&q===1&&(i===1||i===3)))P.push([(i-2)*2.1+(r()-.5)*.5,2.6+(j-1)*1.5+(r()-.5)*.4,(q-1)*1.6+(r()-.5)*.4]);const c=k.many(P.length,k.geo.ball(.17,24,18),'paint:#8fa8bd:.35');P.forEach((q,i)=>c.put(i,...q));
  s.xe=[[-2.1,2.6,0],[2.1,2.6,0]].map(q=>{k.sphere(.2,'paint:#a24dff:.3',...q);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uC:{value:new THREE.Color(PU)},uG:{value:1}},vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;uniform vec3 uC;uniform float uG;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(uC*(.1+1.5*pow(f,2.4))*uG,1.);}'});const h=k.sphere(1.15,m,...q);h.castShadow=false;h.renderOrder=6;return {q,m}});
  const N=46,d=k.many(N,k.geo.ball(.07,12,9),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false})),J=Array.from({length:N},()=>[2.6+(r()-.5)*3.6,(r()-.5)*3.6,r(),.16+.05*r()]);
  s.fly=t=>{let hit=[0,0];for(let i=0;i<N;i++){const j=J[i],v=(t*j[3]+j[2])%1,x=-6.5+13*v;let o=1,g=2.6,y=j[0],z=j[1];s.xe.forEach(({q},w)=>{const R=Math.hypot(y-q[1],z-q[2]);if(R<1.12){const e=q[0]-Math.sqrt(1.3-R*R);if(x>e){const a=clamp((x-e)/.7);y=mix(y,q[1],a);z=mix(z,q[2],a);if(x>e+.75)o=0;else hit[w]=Math.max(hit[w],1-Math.abs(a-.6))}}});d.put(i,o?x:0,o?y:-99,z,{s:o,col:'#bfe6ff',gain:g})}s.xe.forEach((e,i)=>e.m.uniforms.uG.value=.8+1.1*hit[i])};s.al=k.light(0,5,4,'#cfe4ff')});
 // ---------- 3. two tanks: iodine flows into xenon ----------
 const HI=.0165;s.H=HI;
 k.set('tanks',()=>{k.round(9.4,.34,3.4,.07,'darkSteel',0,.17,0);const liq=(x,c,top)=>{const m=new THREE.MeshPhysicalMaterial({color:c,emissive:new THREE.Color(c),emissiveIntensity:.35,roughness:.12,clearcoat:1}),h=k.put(new THREE.CylinderGeometry(1.12,1.12,1,64),m,x,1,0),t=k.ring(1.12,.03,'neon:'+top+':2.2',x,1,0,'y');k.pipe(1.2,1.14,4.7,'clear:#d6ecff:.13',x,2.75,0,'y');k.pipe(1.34,1.16,.16,'metal:#aab4be:.3',x,.44,0,'y');k.ring(1.19,.025,'neon:#cfe6ff:1.1',x,5.1,0,'y');return v=>{const H=Math.max(.02,v*HI);h.scale.y=H;h.position.y=.42+H/2;t.position.y=.42+H}};
  s.li=liq(-2.5,'#e07a1c','#ffc27a');s.lx=liq(1.7,'#8a3be8','#d9a8ff');k.text('iodine',1.7,.46,'#ffc27a',-2.5,.17,1.72);k.text('xenon',1.6,.46,'#d9a8ff',1.7,.17,1.72);
  // pipes: iodine to xenon, xenon away, and the burning by neutrons
  const T='clear:#e6f2ff:.2';k.tube([[-1.3,.72,0],[-.4,.72,0],[-.05,1.1,0],[-.05,5.3,0],[.4,5.75,0],[1.3,5.75,0],[1.7,5.35,0]],.13,T,null,{tension:.2});s.p1=k.pulse([[-1.3,.72,0],[-.4,.72,0],[-.05,1.1,0],[-.05,5.3,0],[.4,5.75,0],[1.3,5.75,0],[1.7,5.35,0],[1.7,.9,0]],.06,OR,{n:7,gain:5,base:.25,type:'catmullrom',tension:.2,seg:260});
  k.tube([[2.9,.72,0],[3.7,.72,0],[4.05,.45,.2],[4.2,-.05,.4]],.08,T);s.p2=k.pulse([[2.9,.72,0],[3.7,.72,0],[4.05,.45,.2],[4.2,-.05,.4]],.04,PU,{n:2,gain:4,base:.2});
  k.tube([[2.9,1.35,0],[3.9,1.35,0],[4.6,1.75,0],[4.75,2.5,0],[4.75,3.2,0]],.15,T);s.p3=k.pulse([[2.9,1.35,0],[3.9,1.35,0],[4.6,1.75,0],[4.75,2.5,0],[4.75,3.3,0]],.085,'#d9a8ff',{n:3,gain:7,base:.5});s.v=k.cyl(.27,.1,'paint:#e23b30:.35',3.6,1.35,0,'x');s.fire=k.smoke(16,'#7cc4ff',{add:true,gain:1.8});s.fl=k.light(4.7,3.7,1.4,'#7cc4ff');s.tl=k.light(-.5,4.6,4,'#fff0dc')});
 s.tank=(t,run,T)=>{s.li(I(t));s.lx(X(t));s.p1.run(T*.42,1);s.p1.color(OR,.25);const a=I(t)/I0;s.p1.uK=a;s.p2.run(T*.5,X(t)/110);s.p3.mesh.visible=run>.02;s.p3.run(T*.9,run);s.v.scale.set(run>.5?.35:1.4,1,1);s.v.position.y=1.35+(run>.5?.32:0);for(let i=0;i<16;i++){const v=(T*.8+i/16)%1;s.fire.put(i,4.75+.12*Math.sin(i*2.3),3.35+.9*v,.05*Math.cos(i*3.1),.5*(1-.5*v),.5*run*Math.sin(PI*v))}s.fl.intensity=14*run*(.85+.15*Math.sin(T*23));s.tl.intensity=11};
 // ---------- 4. the xenon mountain: 48 hours from left to right ----------
 const WX=.235,HX=.034,x0=-5.4;s.px=t=>x0+t*WX;s.py=v=>.1+v*HX;
 k.set('hill',()=>{const n=240,P=[],N=[],C=[],J=[],Z=1.25,lo=new THREE.Color('#3f1f7a'),hi=new THREE.Color('#e3c4ff'),c=new THREE.Color();for(let i=0;i<=n;i++){const t=48*i/n,v=X(t),h=s.py(v),d=(X(t+.05)-X(t-.05))/.1*HX/WX,l=Math.hypot(1,d),q=clamp((v-20)/98);c.copy(lo).lerp(hi,q**1.4);P.push(s.px(t),h,-Z,s.px(t),h,Z,s.px(t),0,Z,s.px(t),h,Z);N.push(-d/l,1/l,0,-d/l,1/l,0,0,0,1,0,0,1);C.push(c.r,c.g,c.b,c.r,c.g,c.b,lo.r*.5,lo.g*.5,lo.b*.5,c.r,c.g,c.b);if(i<n){const a=i*4;J.push(a,a+1,a+4,a+1,a+5,a+4,a+2,a+6,a+3,a+3,a+6,a+7)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(J);s.hill=k.put(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.35,clearcoat:.4,side:2}),0,0,0);s.gn=n;
  s.edge=k.pulse(Array.from({length:97},(_,i)=>[s.px(i/2),s.py(X(i/2))+.015,Z]),.035,'#f0dcff',{n:1.5,gain:2,base:1.7,type:'catmullrom',seg:400});
  s.gate=k.group(0,s.py(s.lim),0);k.box(48*WX,.02,2.9,'clear:#5fe39a:.2',s.px(24),0,0,s.gate);k.put(k.geo.bars([[[s.px(0),0,1.45],[s.px(48),0,1.45]],[[s.px(0),0,-1.45],[s.px(48),0,-1.45]]],.035),'neon:#5fe39a:2.2',0,0,0,s.gate);
  k.round(48*WX+.6,.1,3.2,.03,'darkSteel',s.px(24),-.05,0);[[0,'stop'],[10,'10 h'],[24,'24 h'],[36,'36 h'],[48,'48 h']].forEach(([t,q])=>{k.text(q,1.1,.34,'#ffffff',s.px(t),-.36,1.7);k.box(.03,.12,.05,'neon:#ffffff:1.6',s.px(t),-.1,1.62)});
  s.ball=k.sphere(.17,'neon:#fff0c8:3',0,0,0);s.bl=k.light(0,0,0,'#ffe2a8');s.hl=k.light(-3,6.5,4,'#e6dcff')});
 s.at=(t,run)=>{const v=X(t);s.ball.position.set(s.px(t),s.py(v)+.18,.75);s.bl.position.set(s.px(t),s.py(v)+.8,1.4);s.bl.intensity=7;s.hl.intensity=26};
 return s},
shots:[
 {say:['Stop a nuclear reactor, and a hidden clock starts.','You have half an hour. Or you wait a day and a half.'],show:'core',mood:'night',place:['hall',{back:1.8,gain:.35}],size:10,blur:.006,hold:.8,fx:[['hum',-1,.1,.7],['clunk',0,1.7,1],['off',0,1.9,.9],['tick',1,.3,.7],['tick',1,1.3,.7]],
  cam:[[4.8,5.4,8.4,.2,3.3,0,36],[1.2,5.2,12.4,-.4,3.7,0,37]],
  act(s,f){const t=f.t-((f.at[0]||0)+1.7),q=f.smooth(t/.45),a=t<0?1:.06+.94*Math.exp(-t*2.6);s.r.stop(q*q);s.r.rods(0);s.r.power(a);s.r.dots(f.T,a);s.kl.intensity=30},
  draw(h,f,s){if(f.t>3.2)h.title('Half an hour, or a day and a half','Xenon after a reactor shutdown',99)}},
 {say:['The reason is xenon. This atom swallows neutrons, thousands of times better than uranium.'],show:'atoms',mood:'lab',size:8,blur:.007,hold:.6,fx:[['ping',0,.8,.6],['tick',0,2.2,.5],['tick',0,3.3,.5]],
  cam:[[-5.6,3.4,6.6,-.9,2.6,0,35],[.8,3,7.4,.4,2.6,0,35]],
  act(s,f){s.fly(f.T*1.3+4);s.al.intensity=20},
  draw(h,f,s){h.tag('Xenon',[-2.1,3.5,.6],{on:0,off:.9,dx:-60,dy:-170,col:'#d9a8ff'});h.tag('Uranium',[0,4.1,.2],{on:0,off:4.2,dx:150,dy:-110})}},
 {say:['Iodine turns into xenon all the time. While the reactor runs, neutrons burn the xenon away just as fast.'],show:'tanks',size:9,blur:.007,hold:.6,fx:[['water',0,.4,.4]],
  cam:[[-3.4,4.5,11.6,.1,2.1,0,36],[3.2,4.4,11.8,.8,2.1,0,36]],
  act(s,f){s.tank(0,1,f.T)},
  draw(h,f,s){h.tag('Burned by neutrons',[4.75,3.7,.1],{on:0,off:4,dx:-120,dy:-230,col:'#8fd0ff'})}},
 {say:['Now stop the reactor. Nothing burns the xenon any more, but the iodine keeps coming.'],show:'tanks',size:9,blur:.007,hold:.7,fx:[['clunk',0,1.2,.9],['water',0,1.8,.6]],
  cam:[[3.2,4.4,11.8,.8,2.1,0,36],[-.4,4,11.4,.2,2.1,0,36]],
  act(s,f){const t0=1.2;s.t=10*f.clamp((f.t-t0-.3)/(f.d-t0-1.2));s.tank(s.t,1-f.smooth((f.t-t0)/.3),f.T)},
  draw(h,f,s){h.big(h.fmt(s.t,1)+' h','after the stop',{on:0,off:.9,x:110,y:200,col:'#d9a8ff'})}},
 {say:['So the xenon climbs for ten hours, to more than four times its old level.'],show:'hill',size:9,blur:.006,hold:.7,fx:[['rise',0,.3,.8],['ping',0,4.2,.7]],
  cam:[[-7.4,3,7,-4.4,1.7,0,36],[-3.4,5.4,9.4,-2,2.4,0,37]],
  act(s,f){s.t=10.1*f.smooth((f.t-.5)/3.9);s.at(s.t);s.gate.visible=false},
  draw(h,f,s){h.big('× '+h.fmt(s.X(s.t)/s.X0,1),'compared with before',{on:0,off:0,x:110,y:210,col:'#d9a8ff'})}},
 {say:['The control rods can only make up for a little. After half an hour, it is already too much.'],show:'hill',size:9,blur:.006,hold:.8,fx:[['rise',0,.3,.5],['zap',0,4.7,.6]],
  cam:[[-3.4,5.4,9.4,-2,2.4,0,37],[-7,2.6,4.6,-4.9,1.45,.2,34]],
  act(s,f){s.t=Math.min(s.t1*1.6,s.t1*Math.max(0,(f.t-3)/1.8));s.at(s.t);s.gate.visible=true;s.gate.position.y=s.py(s.lim)-1.2*(1-f.smooth((f.t-.3)/1))},
  draw(h,f,s){const m=s.t*60;h.big(h.fmt(m)+' min','after the stop',{on:0,off:2.7,x:110,y:210,col:m>s.t1*60?h.C.danger:h.C.good});h.tag('What the rods can handle',[s.px(3.3),s.py(s.lim),1.45],{on:0,off:1,dx:90,dy:150,col:h.C.good})}},
 {say:['Then everyone waits, for about thirty-six hours, until the xenon is gone.','So plan the restart before you stop.'],show:'hill',size:9,blur:.006,hold:1.9,fx:[['rise',0,.3,.6],['good',0,4.6,.9]],
  cam:[[-6,4.6,8.6,-3.4,2.4,0,36],[1.4,5.6,11.4,.6,2.1,0,37],[2.6,4.4,9.6,1.9,1.8,0,36]],
  act(s,f){s.t=.6+(s.t2-.6)*f.smooth((f.t-.3)/4.4);s.at(s.t);s.gate.visible=true;s.gate.position.y=s.py(s.lim)},
  draw(h,f,s){const ok=s.t>s.t2-.3;h.big(h.fmt(s.t)+' h',ok?'ready to start again':'waiting',{on:0,off:.1,x:1800,y:210,align:'right',col:ok?h.C.good:h.C.danger});h.end('Plan the restart before you stop.',1.1)}}
]};
