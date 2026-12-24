// Film: symmetrical components. Numbers from the page: 620 A at 0, 380 A at -105, 450 A at 140 degrees.
// They are the sum of a forward set (477.4 A), a backward set (108.1 A) and a set that moves together (64.4 A). The neutral wire carries 3 x 64.4 = 193 A.
window.FILM={title:'Three tidy sets',music:'deep',mood:'deep',accent:'#ffd166',small:'A simple study model, not settings for a real relay.',
build(k,u){const {PI,mix,smooth,clamp,THREE,pop}=u,TAU=2*PI,D=PI/180,s={},CO=['#ff6b57','#ffd166','#58b4ff'],SE=['#4fdc93','#ff9f45','#b79bff'];s.CO=CO;s.SE=SE;
 const c=(m,d)=>[m*Math.cos(d*D),m*Math.sin(d*D)],add=(...v)=>v.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,n)=>[a[0]/n,a[1]/n],len=a=>Math.hypot(a[0],a[1]),ang=a=>Math.atan2(a[1],a[0]);
 const a1=c(1,120),a2=c(1,240),I=[c(620,0),c(380,-105),c(450,140)],P=div(add(I[0],mul(a1,I[1]),mul(a2,I[2])),3),N=div(add(I[0],mul(a2,I[1]),mul(a1,I[2])),3),Z=div(add(...I),3);
 const SETS=[[P,mul(a2,P),mul(a1,P)],[N,mul(a1,N),mul(a2,N)],[Z,Z,Z]];s.size=[len(P),len(N),len(Z)];
 // ---------- 1. three arrows on a wheel draw three waves ----------
 const SC=1.78/620,L=9.4,K=TAU/3.3,OM=TAU*.6;s.OM=OM;s.V=OM/K;
 k.set('mess',()=>{const W=k.group(-3.7,2.5,0);k.round(1.2,.42,3.3,.09,'darkSteel',-3.7,.21,0);k.box(.5,.3,1.5,'darkSteel',-3.7,.5,0);k.pipe(2.02,1.87,.15,'metal:#aab4be:.3',0,0,0,'x',W);k.cyl(.12,.36,'brass',.04,0,0,'x',W);for(let i=0;i<4;i++){const b=k.box(.05,3.8,.05,'metal:#76828e:.4',-.04,0,0,W);b.rotation.x=i*PI/4}
  for(let i=0;i<36;i++){const a=i*TAU/36,g=k.group(.085,Math.cos(a)*1.945,Math.sin(a)*1.945,W);g.rotation.x=a;k.box(.02,i%3?.05:.11,.02,'glow:#d9ecff',0,0,0,g)}
  const pts=[];for(let j=0;j<=280;j++){const x=j/280*L;pts.push(new THREE.Vector3(x,Math.cos(-K*x),Math.sin(-K*x)))}const geo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),700,.03,8),flat=k.group(0,0,-2.7,W);flat.scale.z=.002;
  s.ph=CO.map((col,i)=>{const U={uD:{value:-9},uS:{value:new THREE.Vector2(1,1)},uR:{value:new THREE.Vector2(0,0)}},mk=g=>{const m=new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(g),fog:false});m.onBeforeCompile=e=>{Object.assign(e.uniforms,U);e.vertexShader='uniform float uD;uniform vec2 uS;uniform vec2 uR;\n'+e.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float w0=smoothstep(uD-.1,uD+.1,position.x);float sc=mix(uS.y,uS.x,w0),an=mix(uR.y,uR.x,w0),cs=cos(an),sn=sin(an);transformed=vec3(position.x,sc*(position.y*cs-position.z*sn),sc*(position.y*sn+position.z*cs));')};return m};
   const g=k.group(.1,0,0,W),f=k.group(.1,0,0,flat);for(const [q,b] of [[g,1.9],[f,.34]]){const h=new THREE.Mesh(geo,mk(b));h.frustumCulled=false;q.add(h)}
   const ar=k.group(.16,0,0,W);k.arrow(.055,1,'paint:'+col+':.3',0,0,0,'y',ar);const tip=k.sphere(.085,'neon:'+col+':3',.12,0,0,W);
   const r0=s.size[0]*SC,p0=[0,-120,120][i]*D,r1=len(I[i])*SC,p1=ang(I[i]);U.uS.value.set(r0,r1);U.uR.value.set(p0,p1);return {g,f,ar,tip,U,r0,r1,p0,p1}});
  s.mess=(th,D2)=>{s.ph.forEach(p=>{const q=smooth(clamp(D2/(s.V*.14))),r=mix(p.r0,p.r1,q),a=th+mix(p.p0,p.p1,q);p.U.uD.value=D2;p.g.rotation.x=th;p.f.rotation.x=th;p.ar.rotation.x=a;p.ar.scale.y=r;p.tip.position.set(.12,r*Math.cos(a),r*Math.sin(a))})};
  s.mf=k.light(-2.4,2.6,2,'#ffb48a');s.m1=k.light(-1.6,5.6,4,'#dfeeff')});
 // ---------- 2. three tidy sets on three wheels ----------
 k.set('sets',()=>{s.wh=[0,1,2].map(i=>{const G=k.group((i-1)*3.75,0,i===1?.25:0);k.round(2.9,.55,1.5,.1,'darkSteel',0,.275,0,G);k.text(['forward','backward','together'][i],2.3,.42,SE[i],0,.28,.765,G);const W=k.group(0,2.32,0,G);k.pipe(1.56,1.45,.16,'metal:#aab4be:.3',0,0,0,'z',W);k.put(new THREE.TorusGeometry(1.505,.03,12,96),'neon:'+SE[i]+':1.7',0,0,.09,W);k.cyl(1.45,.06,'matte:#0c1620:.9',0,0,-.05,'z',W);k.cyl(.1,.3,'brass',0,0,.06,'z',W);
   const S=k.group(0,0,.14,W);[0,1,2].forEach(j=>{const g=k.group(0,0,j*.03,S);if(i<2)g.rotation.z=(i?[0,120,-120]:[0,-120,120])[j]*D;k.arrow(.06,1.28,'paint:'+CO[j]+':.3',i===2?(j-1)*.34:0,i===2?-.62:0,0,'y',g)});return {G,S}});s.s1=k.light(-3,5.4,4,'#dfeeff');s.s2=k.light(3,5.4,4,'#dfeeff')});
 // ---------- 3. inside a machine: coils, rotor and the field ----------
 k.set('machine',()=>{const Y=s.MY=2.95;k.round(5.6,.3,2.8,.08,'darkSteel',0,.15,0);for(const e of [-1,1])k.box(.8,.7,1.3,'darkSteel',e*1.4,.6,0);k.pipe(2.45,2.2,1.5,'paint:#1b5c98:.4',0,Y,0,'z');k.pipe(2.2,1.52,1.3,'metal:#7c8995:.42',0,Y,0,'z');
  s.co=[];for(let i=0;i<12;i++){const ph=[0,2,1][Math.floor(i/2)%3],a=(i+.5)*PI/6+PI/3,m=new THREE.MeshPhysicalMaterial({color:CO[ph],emissive:new THREE.Color(CO[ph]),emissiveIntensity:.3,roughness:.35,clearcoat:.4}),g=k.group(Math.cos(a)*1.79,Y+Math.sin(a)*1.79,0);g.rotation.z=a;k.round(.4,.4,1.72,.1,m,0,0,0,g);s.co.push({m,ph})}
  const R=s.rot=k.group(0,Y,0);k.cyl(1.3,1.36,'metal:#59646f:.36',0,0,0,'z',R);k.cyl(1.06,.08,'metal:#2f3943:.5',0,0,.7,'z',R);k.round(.52,2.02,.12,.1,'metal:#c9d2da:.28',0,0,.76,R);k.cyl(.24,.34,'steel',0,0,.86,'z',R);for(let i=0;i<8;i++)k.cyl(.045,.08,'steel',Math.cos(i*PI/4+.39)*.8,Math.sin(i*PI/4+.39)*.8,.76,'z',R);
  s.hot=k.many(48,k.geo.box(.05,.15,1.4,.015),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}),R);s.F=[0,1].map(i=>{const g=k.group(0,Y,1.08);k.arrow(.085,1.72,'neon:'+SE[i]+':1.9',0,0,0,'y',g);k.sphere(.13,'neon:'+SE[i]+':1.9',0,0,0,g);return g});s.tr=k.slice('#ffffff',null,.4);s.fl2=k.light(0,Y,2.6,'#ffffff');s.k1=k.light(-3,6,4.4,'#dfeeff');s.k2=k.light(3.4,1.6,4,'#9fc6ff')});
 // dir +1 forward, -1 backward. th = turn of the rotor, w = strength, heat 0 to 1
 s.machine=(dir,th,w,heat,T)=>{const i=dir>0?0:1,a=dir>0?th:-th;s.co.forEach(q=>{const v=Math.abs(Math.cos(th*1+(dir>0?-1:1)*q.ph*TAU/3));q.m.emissiveIntensity=.1+1.05*v*w});s.rot.rotation.z=th;s.F.forEach((g,j)=>{g.visible=j===i&&w>.01;g.rotation.z=a;g.scale.setScalar(Math.max(.01,w))});
  s.tr.mesh.visible=w>.05;s.tr.mesh.material.color.set(SE[i]);const h=a+PI/2;dir>0?s.tr.make(.3,1.6*w,h-1.15,h,1.02+0):s.tr.make(.3,1.6*w,h,h+1.15,1.02);s.tr.mesh.position.y=s.MY;for(let j=0;j<48;j++){const q=j*TAU/48,d=Math.abs(((q+th-h)%PI+PI*1.5)%PI-PI/2),g=heat*(.5+.9*Math.exp(-((d/.4)**2)));s.hot.put(j,Math.cos(q)*1.315,Math.sin(q)*1.315,0,{rz:q,s:heat>.01?1:0,col:'#ff5a1e',gain:.15+2.2*g})}s.fl2.color.set(SE[i]);s.fl2.intensity=9*w;s.k1.intensity=26;s.k2.intensity=12};
 // ---------- 4. all together, home through the ground ----------
 k.set('star',()=>{const C=[0,4.5,.95],T=2.02;k.round(8.6,T,3.2,.06,'matte:#6a4d36:.95',0,T/2,-.7);k.round(8.7,.12,3.3,.05,'matte:#3f7046:.95',0,T+.02,-.7);s.co3=[];
  s.p3=CO.map((col,i)=>{const a=[90,210,330][i]*D,g=k.group(...C);g.rotation.z=a-PI/2;const m=new THREE.MeshPhysicalMaterial({color:col,emissive:new THREE.Color(col),emissiveIntensity:.3,roughness:.3,metalness:.3,clearcoat:.5});k.coil(.3,1.05,8,.07,m,0,1.2,0,'y',g);k.cyl(.2,1.2,'darkSteel',0,1.2,0,'y',g);s.co3.push(m);return k.pulse([[0,2.75,0],[0,1.9,0],[0,.6,0],[0,.02,0]],.04,col,{n:3,gain:4.4,base:.4,len:.3,type:'catmullrom',tension:.1,seg:80,in:g})});
  k.sphere(.17,'brass',...C);s.nw=k.pulse([[0,4.4,.95],[0,3.4,.95],[0,2.6,.95],[0,1.05,.95]],.055,SE[2],{n:4,gain:5,base:.3,len:.34,type:'catmullrom',tension:.1,seg:120});k.cyl(.1,1.5,'copper',0,1.45,.95,'y');k.cone(.1,0,.22,'copper',0,.6,.95,'y');k.cyl(.16,.16,'brass',0,2.3,.95,'y');
  s.dt=k.many(90,k.geo.ball(.04,10,8),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));s.g1=k.light(0,2.7,2.6,SE[2]);s.g2=k.light(-2.6,6.6,4,'#dfeeff')});
 s.star=(t,w)=>{const v=.5+.5*Math.sin(t*4.2);s.co3.forEach(m=>m.emissiveIntensity=.12+1.5*v*w);s.p3.forEach(p=>p.run(t*.8,w));s.nw.run(t*.8,w);for(let i=0;i<90;i++){const q=(i*.6180339)%1,a=PI+PI*((i*.7548776)%1),r=((t*.32+q)%1)*3.6,x=Math.cos(a)*r,y=1.25+Math.sin(a)*r*.42;s.dt.put(i,x,Math.max(.1,y),.93,{s:w*(1-r/3.8),col:SE[2],gain:2.6})}s.g1.intensity=16*w*(.4+.6*v);s.g2.intensity=26};
 // ---------- 5. add the pieces tip to tail ----------
 const S2=2.62/620;
 k.set('sum',()=>{const G=s.sg=k.group(0,3.15,0);k.cyl(3.15,.16,'matte:#0b1520:.9',0,0,-.16,'z',G);k.put(new THREE.TorusGeometry(3.15,.05,14,128),'metal:#aab4be:.3',0,0,-.1,G);[200,400,600].forEach(a=>k.put(new THREE.TorusGeometry(a*S2,.007,8,128),'glow:#35556f',0,0,-.07,G));for(let i=0;i<36;i++){const g=k.group(0,0,-.07,G);g.rotation.z=i*TAU/36;k.box(.012,i%3?.07:.16,.01,'glow:#7fa3bf',0,3.0,0,g)}
  const vec=v=>[-v[1]*S2,v[0]*S2],rz=v=>ang(v);s.pc=[];CO.forEach((col,j)=>{let o=[0,0];SETS.forEach((S,i)=>{const v=S[j],g=k.group(0,0,0,G),m=new THREE.MeshPhysicalMaterial({color:col,emissive:new THREE.Color(col),emissiveIntensity:i?.55:.12,roughness:.3,clearcoat:.5});k.arrow(i?.058:.07,len(v)*S2,m,0,0,0,'y',g);k.sphere(i?.085:.1,'neon:'+SE[i]+':1.6',0,0,0,g);g.rotation.z=rz(v);s.pc.push({g,i,j,to:[...vec(o),.03+.02*i],m});o=add(o,v)})});
  s.fin=CO.map((col,j)=>{const g=k.group(0,0,.16,G),m=new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(2.6),fog:false});k.arrow(.04,len(I[j])*S2,m,0,0,0,'y',g);g.rotation.z=rz(I[j]);return {g,v:vec(I[j])}});s.u1=k.light(-3,6,4.5,'#dfeeff');s.u2=k.light(2.6,3.4,3,'#ffe2b8')});
 // t1, t2, t3: when each set arrives. e = the final arrows 0 to 1
 s.sum=(t,at,e,T)=>{s.pc.forEach(p=>{const q=clamp((t-at[p.i]-p.j*.16)/.75),z=pop(q),fr=[[0,0,0],[-6.2,1.6,3],[6.2,1.6,3]][p.i];p.g.position.set(mix(fr[0],p.to[0],z),mix(fr[1],p.to[1],z)+(p.i?Math.sin(PI*q)*.7:0),mix(fr[2],p.to[2],z));p.g.scale.setScalar(q<=0?.001:p.i?mix(2,1,smooth(q)):z);p.g.visible=q>0});s.fin.forEach((f,j)=>{const q=pop(clamp(e*1.5-j*.2));f.g.visible=q>.01;f.g.scale.set(1,Math.max(.01,q),1)});s.sg.rotation.z=.03*Math.sin(T*.5);s.u1.intensity=28;s.u2.intensity=10+26*e};
 // ---------- 6. the relay ----------
 k.set('relay',()=>{k.round(4.5,4.6,1.4,.1,'paint:#d8dfe5:.38',0,2.36,0);k.box(4.8,.12,1.7,'darkSteel',0,.06,0);k.round(4.0,2.95,.1,.06,'black',0,2.95,.69);s.scr=k.face(3.8,2.75,()=>{},{px:760,glow:1.2,x:0,y:2.95,z:.76});s.lamp=new THREE.MeshBasicMaterial({color:'#ff4a3d',fog:false});k.put(new THREE.SphereGeometry(.2,28,18),s.lamp,-1.45,.88,.71);k.ring(.24,.04,'metal:#aab4be:.3',-1.45,.88,.7,'z');k.text('TRIP',1.1,.42,'#2a3440',-.55,.88,.72);for(let i=0;i<3;i++){k.cyl(.13,.1,'metal:#8c98a4:.3',.65+i*.5,.88,.74,'z')}s.rl=k.light(-1.4,1.2,2.2,'#ff5a3c');s.r1=k.light(-2.4,5.6,4.4,'#e6f0ff')});
 s.relay=(v,trip,T)=>{s.scr.paint((g,W,H)=>{g.fillStyle='#07111a';g.fillRect(0,0,W,H);g.textBaseline='middle';const rows=[['Forward',v[0],0],['Backward',v[1],1],['Together',v[2],2]];rows.forEach(([t,a,i])=>{const y=H*(.24+.27*i),x=W*.35,w=W*.395;g.font='600 '+H*.082+'px "Avenir Next",sans-serif';g.textAlign='left';g.fillStyle='#c9d8e6';g.fillText(t,W*.045,y);g.fillStyle='#13212e';g.beginPath();g.roundRect(x,y-H*.062,w,H*.124,H*.03);g.fill();const q=clamp(a/520);if(q>.004){g.fillStyle=SE[i];g.beginPath();g.roundRect(x,y-H*.062,Math.max(H*.03,w*q),H*.124,H*.03);g.fill()}if(i){g.strokeStyle='#ff6b57';g.lineWidth=H*.012;g.beginPath();g.moveTo(x+w*.09,y-H*.1);g.lineTo(x+w*.09,y+H*.1);g.stroke()}g.textAlign='right';g.fillStyle=i&&a>47?'#ff8d70':'#ffffff';g.fillText(Math.round(a)+' A',W*.965,y)})});const on=trip&&Math.sin(T*13)>-.35;s.lamp.color.set(on?'#ff4a3d':'#5a1c18').multiplyScalar(on?2.2:.6);s.rl.intensity=on?16:0;s.r1.intensity=24};
 return s},
shots:[
 {say:['Three currents should all be the same size.','After a fault, they are a mess.'],show:'mess',size:9,blur:.007,hold:1.3,fx:[['spin',-1,.1,.5],['zap',1,-.1,.9],['boom',1,-.1,.6]],
  cam:[[.7,4.2,10,-1.5,3.3,0,38],[3,4.4,9.8,-.5,3.05,0,38],[5.2,4.9,9.2,.5,2.95,0,38]],
  act(s,f){const d=f.at[1]-.05,t=f.t-d;s.mess(s.OM*f.t,t>0?s.V*t:-9);s.mf.intensity=t>0?70*Math.exp(-t*4):0;s.m1.intensity=26},
  draw(h,f,s){h.title('Three tidy sets','A trick to understand a fault',2.6);const q=f.on(1,.3);h.bars([[620,s.CO[0]],[380,s.CO[1]],[450,s.CO[2]]].map(([v,c])=>{const a=s.size[0]+(v-s.size[0])*q;return {label:'',value:a,max:700,text:h.fmt(a)+' A',col:c}}),{x:1330,y:120,w:470,on:0,off:.6})}},
 {say:['An old trick helps. Any mess is the sum of three tidy sets.'],show:'sets',size:9,blur:.007,hold:.7,fx:[['clunk',-1,.15,.5],['clunk',-1,.55,.5],['clunk',-1,.95,.5]],
  cam:[[-3.6,3.6,8.4,-1,2.15,0,40],[1.3,3.3,10.3,0,2.05,0,40]],
  act(s,f){s.wh.forEach((w,i)=>{const q=f.pop((f.t+.25-i*.4)/.7);w.G.scale.setScalar(Math.max(.001,q));w.S.rotation.z=1.9*f.t+.2});s.s1.intensity=22;s.s2.intensity=22},draw(){}},
 {say:['Set one is the normal one. Its field turns with the machine, and does the work.'],show:'machine',size:7,blur:.007,hold:.6,fx:[['hum',-1,.1,.6],['good',0,3.4,.5]],
  cam:[[-3.8,4.1,7.4,-.5,2.75,.3,36],[.6,3.4,8.6,.2,2.7,.3,36]],
  act(s,f){s.machine(1,2.1*f.t+.3,f.pop((f.t-.5)/.6),0,f.T)},
  draw(h,f,s){h.big(Math.round(s.size[0])+' A','set one, forward',{on:0,off:.9,x:110,y:210,col:s.SE[0],box:true})}},
 {say:['Set two has the opposite order. Its field turns backwards, and that heats the machine.'],show:'machine',size:7,blur:.007,hold:.7,fx:[['hum',-1,.1,.6],['steam',0,3.4,.6]],
  cam:[[3.6,3.9,7.6,.6,2.75,.3,36],[1.2,3.3,6.9,.2,2.75,.3,36]],
  act(s,f){s.machine(-1,2.1*f.t+.3,f.pop((f.t-.5)/.6),f.smooth((f.t-2.2)/3),f.T)},
  draw(h,f,s){h.big(Math.round(s.size[1])+' A','set two, backward',{on:0,off:.9,x:110,y:210,col:s.SE[1],box:true})}},
 {say:['Set three moves all together. It can only go home through the ground.'],show:'star',size:9,blur:.007,hold:.8,fx:[['zap',0,.4,.4],['water',0,2.6,.3]],
  cam:[[-3.4,5.6,9.6,0,4.1,0,38],[1.8,3.7,10.4,.2,3.05,0,38]],
  act(s,f){s.star(f.t,f.smooth((f.t-.2)/.6))},
  draw(h,f,s){h.big('3 × '+Math.round(s.size[2])+' A','add up in one wire',{on:0,off:2,x:110,y:210,col:s.SE[2],box:true});h.tag(Math.round(3*s.size[2])+' A',[0,3.2,1],{on:0,off:2.7,dx:190,dy:64,col:s.SE[2]})}},
 {say:['Now put the pieces tip to tail.','You get the mess again, exactly.'],show:'sum',size:8,blur:.007,hold:1.4,fx:[['tick',0,.3,.5],['clunk',0,1.5,.5],['clunk',0,2.4,.5],['good',1,.5,.7]],
  cam:[[-2.4,4,9,-.2,3.0,0,38],[.8,3.5,10.4,0,2.75,0,38]],
  act(s,f){s.sum(f.t,[.1,1.05,2],f.clamp((f.t-f.at[1]-.1)/1.1),f.T)},
  draw(h,f,s){const e=f.at[1]+.9;s.fin.forEach((q,j)=>{const a=.03*Math.sin(f.T*.5),x=q.v[0]*Math.cos(a)-q.v[1]*Math.sin(a),y=q.v[0]*Math.sin(a)+q.v[1]*Math.cos(a);h.tag(['620 A','380 A','450 A'][j],[x,3.15+y,.2],{on:1,off:.8+j*.15,dx:[130,130,-150][j],dy:[-20,40,40][j],col:s.CO[j]})})}},
 {say:['On a healthy day, sets two and three are almost zero.','So a relay watches them. When they jump, something is wrong.'],show:'relay',mood:'night',place:['hall',{back:2,gain:.5}],size:8,blur:.007,hold:2.4,fx:[['hum',-1,.1,.4],['zap',1,1.75,.8],['clunk',1,2.1,.9]],
  cam:[[-2.7,3.3,7.6,-.4,2.4,.4,38],[1.3,3.2,8.2,.1,2.3,.4,38]],
  act(s,f){const t=f.t-f.at[1]-1.8,q=t>0?f.pop(t/.35):0,w=2*Math.sin(f.T*3);s.relay([s.size[0]+w,3+Math.abs(w)+q*(s.size[1]-3),2+.5*Math.abs(w)+q*(s.size[2]-2)],t>.3,f.T)},
  draw(h,f,s){h.end('Any mess is the sum of three tidy sets.',3.6)}}
]};
