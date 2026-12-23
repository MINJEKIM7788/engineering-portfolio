// Building blocks for 3D models: shapes, materials and labels. Used by the pages and by the films.
import * as THREE from './three.module.min.js';
export function makeKit(root){
const M={steel:['#c3cad1',1,.28],darkSteel:['#5c6670',1,.4],brass:['#c9a24a',1,.3],copper:['#c9744a',1,.32],gold:['#d9b04c',1,.25],black:['#23282e',.2,.55],rubber:['#2c2f33',0,.9],white:['#f4f5f6',0,.5],grey:['#9aa4ad',.1,.6],concrete:['#b7b3ab',0,.95],wood:['#b98a5a',0,.8],
 red:['#c63a32',.15,.45],blue:['#2f78b7',.15,.45],green:['#3f8f55',.1,.5],orange:['#e08a2a',.1,.5],yellow:['#e8c23c',.1,.5],panel:['#16365e',.5,.2]};
const cache={};
const mat=n=>cache[n]||(cache[n]=n==='water'?new THREE.MeshPhysicalMaterial({color:'#3b9fe0',roughness:.1,transparent:true,opacity:.82}):n==='glass'?new THREE.MeshPhysicalMaterial({color:'#cfe4f2',roughness:.05,transparent:true,opacity:.28,side:2,depthWrite:false}):n.startsWith('glow:')?new THREE.MeshStandardMaterial({color:n.slice(5),emissive:n.slice(5),emissiveIntensity:.9,roughness:.5}):new THREE.MeshStandardMaterial({color:(M[n]||M.grey)[0],metalness:(M[n]||M.grey)[1],roughness:(M[n]||M.grey)[2],side:2}));
const calls=[],kit={dir:[1,.6,1.5],calls,mat};let home=root;
const put=(g,m,x,y,z,p,thin)=>{const h=new THREE.Mesh(g,mat(m||'steel'));h.position.set(x||0,y||0,z||0);h.castShadow=!(thin||m==='glass'||m==='water');h.receiveShadow=true;(p||home).add(h);return h};
const turn=(h,axis)=>{if(axis==='x')h.geometry.rotateZ(-Math.PI/2);if(axis==='z')h.geometry.rotateX(Math.PI/2);return h};
const shape=(pts,depth,bev)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:!!bev,bevelSize:bev||0,bevelThickness:bev||0,bevelSegments:2,curveSegments:24});g.translate(0,0,-depth/2);return g};
const k={
 view(x,y,z){kit.dir=[x,y,z]},
 group(x,y,z,p){const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(p||home).add(g);return g},
 box(w,h,d,m,x,y,z,p){const b=Math.min(w,h,d)*.06,a=w/2-b,c=h/2-b;return put(shape([[-a,-c],[a,-c],[a,c],[-a,c]],Math.max(.001,d-2*b),b),m,x,y,z,p)},
 cyl(r,h,m,x,y,z,axis,p){return turn(put(new THREE.CylinderGeometry(r,r,h,48),m,x,y,z,p,r<.03&&h>1),axis)},
 cone(r1,r2,h,m,x,y,z,axis,p){return turn(put(new THREE.CylinderGeometry(r2,r1,h,48),m,x,y,z,p),axis)},
 pipe(rOut,rIn,h,m,x,y,z,axis,p){return turn(put(new THREE.LatheGeometry([[rIn,-h/2],[rOut,-h/2],[rOut,h/2],[rIn,h/2],[rIn,-h/2]].map(q=>new THREE.Vector2(q[0],q[1])),64),m,x,y,z,p),axis)},
 sphere(r,m,x,y,z,p){return put(new THREE.SphereGeometry(r,32,20),m,x,y,z,p)},
 bowl(r,m,x,y,z,p){return put(new THREE.SphereGeometry(r,32,16,0,Math.PI*2,0,Math.PI/2),m,x,y,z,p)},
 ring(r,thick,m,x,y,z,axis,p){const h=put(new THREE.TorusGeometry(r,thick,16,72),m,x,y,z,p);if(axis==='x')h.geometry.rotateY(Math.PI/2);if(axis==='y')h.geometry.rotateX(Math.PI/2);return h},
 tube(pts,r,m,p){return put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)),false,'catmullrom',.15),Math.max(24,pts.length*10),r,14),m,0,0,0,p,r<.03)},
 coil(r,len,turns,wire,m,x,y,z,axis,p){const q=[];for(let i=0;i<=turns*24;i++){const a=i/24*2*Math.PI;q.push(new THREE.Vector3(r*Math.cos(a),len*(i/(turns*24)-.5),r*Math.sin(a)))}return turn(put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),turns*24,wire,10),m,x,y,z,p),axis)},
 gear(r,teeth,thick,m,x,y,z,p){const q=[];for(let i=0;i<teeth;i++)[[0,.9],[.25,.9],[.35,1.05],[.65,1.05],[.75,.9]].forEach(s=>{const a=(i+s[0])/teeth*2*Math.PI;q.push([r*s[1]*Math.cos(a),r*s[1]*Math.sin(a)])});return put(shape(q,thick,thick*.04),m,x,y,z,p)},
 plate(pts,thick,m,x,y,z,p){return put(shape(pts,thick,thick*.05),m,x,y,z,p)},
 dots(n,r,m,p){const g=new THREE.SphereGeometry(r,14,10),a=[];for(let i=0;i<n;i++)a.push(put(g,m,0,0,0,p));return a},
 arrow(r,len,m,x,y,z,axis,p){const g=k.group(x,y,z,p),i=k.group(0,0,0,g);k.cyl(r,len*.7,m,0,len*.35,0,'y',i);k.cone(r*2.6,0,len*.3,m,0,len*.85,0,'y',i);if(axis==='x')i.rotation.z=-Math.PI/2;if(axis==='z')i.rotation.x=Math.PI/2;return g},
 label(s,x,y,z,col,p){const g=k.group(x,y,z,p);const L={g,text:String(s),col:col||'#1c2733',write(q){L.text=String(q)},position:g.position};calls.push(L);return L}
};
kit.k=k;kit.into=g=>{home=g||root};
return kit;
}
