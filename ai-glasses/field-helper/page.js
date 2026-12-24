import {THREE,stage,board,T,$,fmt,say,loop,report,testing,still,calm,onLook} from '../../assets/sim.js';
import * as H from './helper.js';
let s=H.start(),place='start',busy=false,playing=false,msg=null,clock=0,log=[],voice=false,wear=true,reading=null;

// ---------- the room ----------
const st=stage($('room'),{from:[-.1,1.6,2.71],look:[-.1,1.6,2.7],fov:41,size:7,sky:'#8f9aa3',floor:'#7d868d',ratio:.6,low:300,turn:[-2.4,2.4],tilt:[-.7,.7],inside:true,near:.03,light:1.7,fill:.4,sun:[3,11,9]}),{k,kit}=st;
st.R.toneMappingExposure=.55;st.S.fog=null;
const plane=(w,h,mat,x,y,z,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.receiveShadow=true;(p||st.root).add(m);return m};
const sign=(w,h,draw,x,y,z,p)=>{const c=document.createElement('canvas');c.width=Math.round(w*1400);c.height=Math.round(h*1400);const g=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=plane(w,h,new THREE.MeshStandardMaterial({map:t,roughness:.6}),x,y,z,p);m.write=()=>{draw(g,c.width,c.height);t.needsUpdate=true};m.write();return m};
const words=(bg,ink,...lines)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';lines.forEach(([t,y,size])=>{g.font='700 '+Math.round(h*size)+'px Helvetica,Arial,sans-serif';g.fillText(t,w/2,h*y,w*.92)})};
const wall=new THREE.MeshStandardMaterial({color:'#c3cbd1',roughness:.95});plane(12,4,wall,0,2,-2.6);const lw=plane(8,4,wall,-4.4,2,1);lw.rotation.y=Math.PI/2;const rw=plane(8,4,wall,4.4,2,1);rw.rotation.y=-Math.PI/2;
k.box(12,.12,.03,'darkSteel',0,.06,-2.58);
// cable tray and conduits above
k.box(8.6,.06,.4,'grey',0,3.05,-2.35);[-2.4,-.9].forEach(x=>k.box(.24,.75,.2,'grey',x,2.72,-2.35));[2.86,2.96,1].forEach(x=>k.cyl(.022,1.15,'steel',x,2.48,-2.52));
// switchboard with five sections
const SX=[-3,-2.4,-1.8,-1.2,-.6],NAMES=['PUMP 1','PUMP 2','PUMP 3','FAN 1','SPARE'];
k.box(3.08,2.3,.5,'grey',-1.8,1.15,-2.3);k.box(3.1,.1,.52,'black',-1.8,.05,-2.3);
const units=SX.map((x,i)=>{k.box(.57,.5,.04,'white',x,2,-2.03);k.box(.57,.86,.04,'white',x,1.29,-2.03);k.box(.57,.66,.04,'white',x,.5,-2.03);[2,.5].forEach(y=>k.box(.03,.12,.03,'black',x+.22,y,-1.99));
 sign(.36,.1,words('#16202a','#ffffff',[NAMES[i],.54,.62]),x-.05,1.6,-2.005);
 k.box(.12,.34,.02,'black',x+.18,1.26,-2);sign(.09,.035,words('#23282e','#e8edf1',['ON',.55,.8]),x+.18,1.4,-1.985);sign(.09,.035,words('#23282e','#e8edf1',['OFF',.55,.8]),x+.18,1.12,-1.985);
 const lever=k.group(x+.18,1.26,-1.98);k.box(.045,.15,.035,'grey',0,.085,0,lever);k.box(.06,.05,.045,i===1?'red':'grey',0,.16,0,lever);k.cyl(.03,.07,'darkSteel',0,0,0,'x',lever);lever.rotation.x=i===4?2.6:.5;
 const lamp=(dx,c)=>{k.cyl(.028,.02,'darkSteel',x+dx,1.36,-2,'z');const m=new THREE.Mesh(new THREE.SphereGeometry(.021,20,12),new THREE.MeshStandardMaterial({color:c,emissive:c==='#ff3b2f'?'#ff1206':'#12c04a',emissiveIntensity:0,roughness:.3}));m.position.set(x+dx,1.36,-1.988);st.root.add(m);return m};
 const red=lamp(-.17,'#ff3b2f'),green=lamp(-.07,'#2fd069');red.material.emissiveIntensity=i<4&&i!==1?1.5:0;return {x,lever,red,green}});
// padlock with a tag
const padlock=(x,y,z,size)=>{const g=k.group(x,y,z);g.scale.setScalar(size||1);k.box(.075,.062,.032,'red',0,0,0,g);k.ring(.025,.006,'steel',0,.035,0,'z',g);const t=sign(.13,.19,(c,w,h)=>{c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h);c.fillStyle='#c8231b';c.fillRect(0,0,w,h*.3);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='700 '+h*.17+'px Helvetica,Arial';c.fillText('DANGER',w/2,h*.16);c.fillStyle='#1a1a1a';c.font='700 '+h*.115+'px Helvetica,Arial';['DO NOT','OPERATE'].forEach((q,i)=>c.fillText(q,w/2,h*(.46+i*.15)));c.fillRect(w*.14,h*.84,w*.72,2)},.02,-.14,.022,g);t.rotation.z=.07;g.visible=false;return g};
const lockA=padlock(SX[1]+.18,1.08,-1.9),lockB=padlock(3.13,1.31,-2.4,.62);
// motor, pump and pipes
const MX=1.05,MY=.74,MZ=-1.25;k.box(2.3,.24,.85,'concrete',MX+.45,.12,MZ);k.box(2.05,.08,.55,'darkSteel',MX+.42,.28,MZ);[-.2,.2].forEach(d=>[-.18,.18].forEach(q=>k.box(.1,.2,.1,'blue',MX+d,.4,MZ+q)));
k.cyl(.25,.62,'blue',MX,MY,MZ,'x');for(let i=0;i<9;i++)k.cyl(.285,.018,'blue',MX-.26+i*.065,MY,MZ,'x');k.cyl(.27,.09,'darkSteel',MX-.39,MY,MZ,'x');k.cyl(.2,.06,'blue',MX+.36,MY,MZ,'x');k.cyl(.035,.55,'steel',MX+.6,MY,MZ,'x');
const shaft=k.group(MX+.5,MY,MZ);k.cyl(.1,.05,'orange',0,0,0,'x',shaft);[0,1,2,3].forEach(i=>k.cyl(.016,.07,'black',0,.07*Math.cos(i*1.571),.07*Math.sin(i*1.571),'x',shaft));k.cyl(.11,.17,'yellow',MX+.68,MY,MZ,'x');
k.box(.26,.3,.3,'green',MX+.92,MY-.2,MZ);k.cyl(.27,.2,'green',MX+1.06,MY,MZ,'x');k.cyl(.11,.36,'green',MX+1.3,MY,MZ,'x');k.cyl(.17,.04,'darkSteel',MX+1.48,MY,MZ,'x');k.cyl(.1,.7,'steel',MX+1.85,MY,MZ,'x');k.cyl(.09,2.4,'steel',MX+1.06,2.1,MZ);k.cyl(.15,.04,'darkSteel',MX+1.06,1.12,MZ);
k.ring(.11,.014,'red',MX+1.06,1.62,MZ+.17,'z');k.cyl(.02,.16,'steel',MX+1.06,1.62,MZ+.09,'z');
// open motor box: three power wires and two heater wires
const BZ=MZ+.36;k.box(.38,.3,.02,'black',MX,MY+.08,BZ-.06);[[0,.155,.4,.02],[0,-.155,.4,.02]].forEach(([x,y,w,h])=>k.box(w,h,.18,'blue',MX+x,MY+.08+y,BZ));[-.2,.2].forEach(x=>k.box(.02,.33,.18,'blue',MX+x,MY+.08,BZ));
const PINS=[[-.12,.05],[-.045,.05],[.03,.05],[.1,.05],[.155,.05]].map(([x,y],i)=>{const X=MX+x,Y=MY+.08+y;k.cyl(.013,.05,'brass',X,Y,BZ,'z');k.tube([[X,Y,BZ+.01],[X,Y-.07,BZ+.03],[X+(i<3?-.02:.02),Y-.19,BZ-.01]],.0085,['red','black','blue','white','black'][i]);return [X,Y,BZ+.03]});
sign(.15,.032,words('#f3f0d8','#1a1a1a',['MOTOR 600 V',.55,.72]),MX-.05,MY+.182,BZ+.012);sign(.1,.032,words('#f3f0d8','#1a1a1a',['HEATER',.55,.72]),MX+.127,MY+.182,BZ+.012);
// start and stop buttons
const BX=.34,PZ=-.95;k.cyl(.022,1.05,'grey',BX,.52,PZ);k.cyl(.1,.02,'darkSteel',BX,.01,PZ);k.box(.17,.32,.1,'grey',BX,1.18,PZ);sign(.14,.045,words('#16202a','#fff',['PUMP 2',.55,.72]),BX,1.29,PZ+.052);
const go=k.group(BX,1.2,PZ+.05),halt=k.group(BX,1.1,PZ+.05);k.cyl(.03,.03,'green',0,0,0,'z',go);k.cyl(.036,.035,'red',0,0,0,'z',halt);
// small panel LP-1 with eighteen breakers
const LX=3,LY=1.5,LZ=-2.55;k.box(.52,.86,.12,'grey',LX,LY,LZ);k.box(.44,.74,.02,'darkSteel',LX,LY-.02,LZ+.062);const door=k.group(LX+.26,LY,LZ+.07);k.box(.5,.84,.015,'white',.25,0,0,door);door.rotation.y=-.35;sign(.3,.06,words('#16202a','#fff',['PANEL LP-1',.55,.66]),LX,LY+.47,LZ+.07);
const toggles=[];for(let r=0;r<9;r++)for(const c of [0,1]){const n=r*2+c+1,x=LX+(c?.1:-.1),y=LY+.28-r*.072,b14=n===14;k.box(.17,.058,.03,'black',x,y,LZ+.085);const t=k.box(.04,.026,.03,b14?'orange':'white',x+(c?-.03:.03),y,LZ+.108);sign(.03,.03,words('#2a3138','#ffffff',[String(n),.55,.8]),x+(c?.065:-.065),y,LZ+.102);toggles[n]=t}
// live outlet for checking the meter
const OX=2.3,OY=1.2,OZ=-2.59;k.box(.13,.2,.03,'white',OX,OY,OZ);[.045,-.045].forEach(y=>[-.02,.02].forEach(x=>k.box(.009,.03,.012,'black',OX+x,OY+y,OZ+.014)));sign(.26,.1,words('#f2c230','#1a1a1a',['LIVE 120 V',.33,.36],['TEST POINT',.72,.3]),OX,OY+.19,OZ+.01);
// a meter with two leads, once at the motor box and once at the outlet
const screens=[],meter=(x,y,z,a,b)=>{const g=k.group(0,0,0),m=k.group(x,y,z,g);m.rotation.set(-.25,-.25,0);k.box(.13,.24,.045,'orange',0,0,0,m);k.box(.11,.215,.05,'darkSteel',0,0,0,m);k.cyl(.034,.02,'black',0,-.03,.03,'z',m);k.box(.008,.04,.012,'white',0,-.02,.043,m);screens.push(sign(.092,.052,(c,w,h)=>{c.fillStyle='#c9d8bd';c.fillRect(0,0,w,h);c.fillStyle='#12180f';c.textAlign='center';c.textBaseline='middle';c.font='700 '+h*.58+'px Helvetica,Arial';c.fillText((reading===null?'---':reading)+' V',w*.5,h*.54)},0,.06,.027,m));
 [[a,'red',-.02],[b,'black',.02]].forEach(([p,c,d])=>{k.tube([[x+d,y-.12,z+.01],[x+d*2,y-.24,z+.05],[(x+p[0])/2,Math.min(y,p[1])-.2,z+.08],[p[0]+d*.5,p[1]-.06,p[2]+.13],[p[0],p[1],p[2]+.045]],.006,c,g);const q=k.cyl(.009,.09,c,p[0],p[1],p[2]+.05,'z',g)});g.visible=false;return g};
const mBox=[[PINS[0],PINS[1]],[PINS[3],PINS[4]]].map(([a,b])=>meter(MX+.36,MY+.2,BZ+.14,a,b)),mOut=meter(OX+.27,OY-.02,OZ+.14,[OX-.02,OY+.045,OZ+.01],[OX+.02,OY+.045,OZ+.01]);

// ---------- places, walking ----------
const PLACES={start:[[-.1,1.6,2.7],[.05,1.2,-2]],board:[[-2.1,1.52,-.3],[-2.1,1.4,-2]],switch:[[-2.3,1.46,-.95],[-2.3,1.22,-2]],motor:[[.72,1.5,.75],[.95,.93,-1.2]],box:[[1.12,1.12,.02],[1.12,.79,-.9]],panel:[[3,1.52,-1.3],[3.04,1.36,-2.5]],outlet:[[2.4,1.42,-1.45],[2.4,1.13,-2.6]]};
const WHERE={read2:'board',read3:'board',open:'switch',close:'switch',lock:'switch',unlock:'switch',stop:'motor',start:'motor',test:'box',openHeat:'panel',closeHeat:'panel',lockHeat:'panel',unlockHeat:'panel',outlet:'outlet'};
const aim=(eye,at)=>{const d=[at[0]-eye[0],at[1]-eye[1],at[2]-eye[2]];return [Math.atan2(-d[0],-d[2]),Math.asin(-d[1]/Math.hypot(...d))]};
let trip=null;const smooth=u=>u*u*(3-2*u);
const move=(eye,at,time)=>new Promise(done=>{const [a,e]=aim(eye,at),from=[st.look.x,st.look.y,st.look.z],far=Math.hypot(from[0]-eye[0],from[2]-eye[2]);if(calm||testing||still||!time){st.look.set(...eye);st.a=a;st.e=e;done();return}trip={from,eye,a0:st.a,e0:st.e,a,e,u:0,time:Math.max(.35,Math.min(time,.5+far*.45)),far,done}});
const wait=t=>new Promise(r=>testing||still?r():setTimeout(r,t*1000));
const walk=(p,time=1.7)=>{place=p;tagsOn();return move(...PLACES[p],time)};
const LOOK={read2:[[-2.25,1.52,-.6],[SX[1]-.05,1.52,-2]],read3:[[-1.95,1.52,-.6],[SX[2]-.05,1.52,-2]]};

// ---------- what you can touch ----------
const spots=[],spot=(p,where,name,a)=>{const t=st.tag('',p,'',()=>doIt(typeof a==='function'?a():a));spots.push({t,where,name})};
spot([SX[1]-.05,1.68,-2],['board'],()=>'Read this name','read2');spot([SX[2]-.05,1.68,-2],['board'],()=>'Read this name','read3');
spot([SX[1]+.18,1.5,-1.95],['switch'],()=>s.main?'Switch off':'Switch on',()=>s.main?'open':'close');spot([SX[1]-.13,1.19,-1.95],['switch'],()=>s.lock?'Remove the lock':'Put on the lock',()=>s.lock?'unlock':'lock');
spot([BX,1.42,PZ],['motor'],()=>s.run?'Stop':'Start',()=>s.run?'stop':'start');spot([MX,1.02,BZ],['motor','box'],()=>'Test for voltage','test');
spot([3.44,1.5,-2.42],['panel'],()=>s.heat?'Breaker 14 off':'Breaker 14 on',()=>s.heat?'openHeat':'closeHeat');spot([3.44,1.39,-2.42],['panel'],()=>s.lockHeat?'Remove the lock':'Lock breaker 14',()=>s.lockHeat?'unlockHeat':'lockHeat');spot([OX-.28,1.2,-2.5],['outlet'],()=>'Check the meter','outlet');
function tagsOn(){spots.forEach(q=>{q.t.show=q.where.includes(place)&&!playing&&!busy;q.t.write(q.name())})}
// the object that belongs to each step, for the frame in the glasses
const AIM={find:[SX[1]-.05,1.6,-2,.21,.075],open:[SX[1]+.18,1.26,-1.98,.09,.2],lock:[SX[1]+.18,1.14,-1.95,.1,.12],stop:[BX,1.1,PZ+.06,.07,.06],try:[BX,1.2,PZ+.06,.07,.06],prove:[OX,OY,OZ,.1,.13],again:[OX,OY,OZ,.1,.13],test:[MX,MY+.09,BZ+.05,.22,.18],openHeat:[LX+.1,LY-.152,LZ+.1,.11,.045],lockHeat:[LX+.1,LY-.152,LZ+.1,.11,.045]};

// ---------- the display in the glasses ----------
const TEXT={find:['Find Pump 2','Look at the names on the switchboard.'],stop:['Stop the pump','Press the red button next to the motor.'],open:['Turn the main switch off','Pull the handle of Pump 2 down.'],lock:['Put on your lock and tag','Keep the key with you.'],try:['Try to start the pump','It must not run.'],prove:['Check your meter','Test it on the live outlet. It must show 120 V.'],openHeat:['Turn breaker 14 off','Panel LP-1. It feeds the heater in the motor.'],lockHeat:['Lock breaker 14','Use a second lock.'],test:['Test for voltage','Touch the wires in the motor box.'],again:['Check your meter again','It must still show 120 V.'],safe:['Safe to work','Both supplies are off and locked.']};
const wrap=$('room').parentElement,rim=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS('http://www.w3.org/2000/svg','path'),hud=document.createElement('div'),mark=document.createElement('div');rim.setAttribute('class','rim');rim.append(path);path.setAttribute('fill-rule','evenodd');mark.className='mark';hud.className='hud';hud.innerHTML='<span class="chip"></span><div class="card"><b></b><span></span></div>';wrap.append(mark,hud,rim);const [chip,head,body]=[hud.querySelector('.chip'),hud.querySelector('b'),hud.querySelector('.card span')];
let rimW=0;const drawRim=()=>{const w=st.w,h=st.h;if(w===rimW)return;rimW=w;const p=w<620?.55:1,m=13*p,r=54*p,n=w*.055,d=h*.075;rim.setAttribute('viewBox','0 0 '+w+' '+h);path.setAttribute('d','M0 0H'+w+'V'+h+'H0Z M'+(m+r)+' '+m+'H'+(w-m-r)+'Q'+(w-m)+' '+m+' '+(w-m)+' '+(m+r)+'V'+(h-m-r)+'Q'+(w-m)+' '+(h-m)+' '+(w-m-r)+' '+(h-m)+'H'+(w/2+n*1.5)+'Q'+(w/2+n*.9)+' '+(h-m)+' '+(w/2+n*.55)+' '+(h-m-d*.6)+'Q'+(w/2)+' '+(h-m-d*1.15)+' '+(w/2-n*.55)+' '+(h-m-d*.6)+'Q'+(w/2-n*.9)+' '+(h-m)+' '+(w/2-n*1.5)+' '+(h-m)+'H'+(m+r)+'Q'+m+' '+(h-m)+' '+m+' '+(h-m-r)+'V'+(m+r)+'Q'+m+' '+m+' '+(m+r)+' '+m+'Z')};
const v1=new THREE.Vector3();
function overlay(){drawRim();const now=H.step(s),n=H.STEPS.filter(q=>s.second||!q.endsWith('Heat')),[h,b]=msg?[msg.kind==='stop'?'Stop':msg.kind==='ok'?'Good':'Note',msg.text]:TEXT[now],cls='hud '+(msg?msg.kind:now==='safe'?'ok':'');if(hud.className!==cls)hud.className=cls;
 const c=now==='safe'?'Done':'Step '+(n.indexOf(now)+1)+' of '+(n.length-1);if(chip.textContent!==c)chip.textContent=c;if(head.textContent!==h)head.textContent=h;if(body.textContent!==b)body.textContent=b;[hud,rim].forEach(e=>e.style.display=wear?'':'none');
 const q=AIM[now];let seen=false;if(q&&wear&&!trip){v1.set(q[0]-q[3],q[1]+q[4],q[2]).project(st.cam);const x=(v1.x+1)/2*st.w,y=(1-v1.y)/2*st.h,z=v1.z;v1.set(q[0]+q[3],q[1]-q[4],q[2]).project(st.cam);const X=(v1.x+1)/2*st.w,Y=(1-v1.y)/2*st.h,cx=(x+X)/2/st.w,cy=(y+Y)/2/st.h;seen=z<1&&cx>.2&&cx<.8&&cy>.08&&cy<.86&&X-x>18;if(seen)mark.style.cssText='width:'+(X-x).toFixed(1)+'px;height:'+(Y-y).toFixed(1)+'px;transform:translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'}mark.style.visibility=seen?'visible':'hidden'}

// ---------- doing things ----------
const speak=t=>{if(!voice||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.speak(u)};
const DID={read2:'Read the name: Pump 2',read3:'Read the name: Pump 3',stop:'Stop button',start:'Start button',open:'Main switch off',close:'Main switch on',lock:'Lock on the main switch',unlock:'Main lock removed',openHeat:'Breaker 14 off',closeHeat:'Breaker 14 on',lockHeat:'Lock on breaker 14',unlockHeat:'Lock on breaker 14 removed',outlet:'Meter on the live outlet',test:'Meter in the motor box'};
let shown=0;
async function doIt(a,quick){if(busy)return;busy=true;tagsOn();const p=WHERE[a];if(!quick){if(LOOK[a]){place=p;await move(...LOOK[a],1.5)}else if(place!==p)await walk(p);await wait(.35)}
 const r=H.act(s,a);s=r.s;msg=r;shown=clock;[...mBox,mOut].forEach(m=>m.visible=false);
 if(a==='test'){reading=H.volts(s);mBox[reading===120?1:0].visible=true;screens.forEach(q=>q.write())}else if(a==='outlet'){reading=120;mOut.visible=true;screens.forEach(q=>q.write())}else reading=null;
 log.push([clock,DID[a],a==='test'||a==='outlet'?reading+' V':'',r.kind]);busy=false;update();if(!quick){speak(r.text+(r.kind!=='stop'&&H.step(s)!=='safe'?' Next: '+TEXT[H.step(s)][0]+'.':H.step(s)==='safe'?' Safe to work.':''))}tagsOn()}
const reset=()=>{s=H.start();msg=null;log=[];reading=null;[...mBox,mOut].forEach(m=>m.visible=false);update()};
let run=0;async function autoplay(list,after){const id=++run;playing=true;$('auto').textContent='Stop';tagsOn();for(const a of list){if(id!==run)return;await doIt(a);await wait(voice?3.6:2.5)}if(after)while(id===run&&H.step(s)!=='safe'){await doIt(H.DO[H.step(s)]);await wait(voice?3.6:2.3)}if(id===run)halted()}
const halted=()=>{run++;playing=false;$('auto').textContent='Show me everything';tagsOn()};
$('auto').onclick=async()=>{if(playing){halted();return}reset();await walk('start',.8);autoplay(['read3'],true)};
$('next').onclick=()=>{halted();if(H.step(s)==='safe'){reset();walk('start')}else doIt(H.DO[H.step(s)])};$('reset').onclick=()=>{halted();reset();walk('start')};
$('wear').onchange=e=>wear=e.target.checked;$('voice').onchange=e=>{voice=e.target.checked;if(voice)speak(TEXT[H.step(s)][0]+'. '+TEXT[H.step(s)][1]);else window.speechSynthesis&&speechSynthesis.cancel()};
[['board','Switchboard'],['motor','Pump 2'],['panel','Small panel'],['outlet','Live outlet']].forEach(([p,n])=>{const b=document.createElement('button');b.textContent=n;b.dataset.p=p;b.onclick=()=>{if(busy)return;halted();walk(p)};$('places').append(b)});
const TRAPS=[['Zero volts, but not safe','The meter shows 0 V in the motor box. The main switch was never turned off. The motor is only stopped.',['read2','stop','openHeat','lockHeat','outlet'],'test'],['Is the meter broken?','You test and see 0 V. But nobody checked if the meter works.',['read2','stop','open','lock','start','openHeat','lockHeat'],'test'],['Forget the lock','The switch is off. You are in a hurry and skip the lock.',['read2','stop','open','openHeat','outlet'],'test'],['Take the lock off too early','Everything is safe. Then somebody removes the lock.',['read2','stop','open','lock','start','outlet','test','openHeat','lockHeat','test','outlet'],'unlock']];
TRAPS.forEach(([t,d,before,last])=>{const c=document.createElement('div');c.innerHTML='<h3>'+t+'</h3><p>'+d+'</p><div class="row"><button>Try this mistake</button></div>';c.querySelector('button').onclick=async()=>{halted();if(busy)return;reset();for(const a of before)await doIt(a,true);msg=null;update();document.getElementById('top').scrollIntoView({behavior:calm?'auto':'smooth'});await wait(.5);doIt(last)};$('traps').append(c)});

// ---------- lists, record and the map of situations ----------
const SHORT={find:'Find Pump 2',stop:'Stop the pump',open:'Main switch off',lock:'Lock and tag',try:'Try to start it',prove:'Check the meter',openHeat:'Breaker 14 off',lockHeat:'Lock breaker 14',test:'Test for voltage',again:'Check the meter again',safe:'Safe to work'};
const all=H.explore();$('p-states').textContent=all.states;$('p-moves').textContent=fmt(all.moves);
function update(){const now=H.step(s),list=H.STEPS.filter(q=>s.second||!q.endsWith('Heat')),i=list.indexOf(now);$('steps').innerHTML=list.map((q,j)=>'<li class="'+(j<i||now==='safe'?'done':j===i?'now':'')+'">'+SHORT[q]+'</li>').join('');$('next').textContent=now==='safe'?'Start again':'Do the next step';
 const mm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');$('job').innerHTML='<tr><th>Time</th><th>What happened</th><th>Voltage</th><th>Result</th></tr>'+(log.length?log.slice(-14).map(r=>'<tr><td>'+mm(r[0])+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+(r[3]==='stop'?'<b class="hot">Stopped</b>':r[3]==='ok'?'OK':'Note')+'</td></tr>').join(''):'<tr><td colspan="4">Nothing yet. Do the first step.</td></tr>');tagsOn();graph()}
const G=board('graph',w=>Math.max(230,w*.36)),keyOf=q=>Object.values(q).map(Number).join(''),nodes=new Map(),edges=[];
{const add=q=>{const id=keyOf(q);if(!nodes.has(id)){let t=q,n=0;while(H.step(t)!=='safe'&&n<20){t=H.act(t,H.DO[H.step(t)]).s;n++}nodes.set(id,{q,n,id});todo.push(q)}return id},todo=[];add(H.start());while(todo.length){const q=todo.pop(),a=keyOf(q);for(const x of H.ACTIONS){const b=add(H.act(q,x).s);if(a!==b)edges.push([a,b])}}const far=Math.max(...[...nodes.values()].map(n=>n.n)),cols=[];nodes.forEach(n=>(cols[n.n]=cols[n.n]||[]).push(n));cols.forEach((c,i)=>c.sort((a,b)=>a.id<b.id?1:-1).forEach((n,j)=>{n.x=1-i/far;n.y=(j+.5)/c.length}))}
function graph(){const b=G.fit(),X=n=>26+n.x*(b.w-52),Y=n=>14+n.y*(b.h-46),here=nodes.get(keyOf(s));b.ctx.globalAlpha=.5;edges.forEach(([p,q])=>{const A=nodes.get(p),B=nodes.get(q);b.line(X(A),Y(A),X(B),Y(B),T.line,1)});b.ctx.globalAlpha=1;if(here)edges.forEach(([p,q])=>{if(p===here.id){const B=nodes.get(q);b.line(X(here),Y(here),X(B),Y(B),T.hot,2)}});nodes.forEach(n=>{const safe=H.step(n.q)==='safe';b.dot(X(n),Y(n),safe?9:5,safe?T.good:T.mut)});if(here)b.dot(X(here),Y(here),10,H.step(s)==='safe'?T.good:T.hot);b.text('Start',26,b.h-8,T.mut,15,'left',600);b.text('Safe',b.w-26,b.h-8,T.mut,15,'right',600)}

// ---------- every frame ----------
function frame(dt){clock+=dt;if(trip){trip.u=Math.min(1,trip.u+dt/trip.time);const u=smooth(trip.u);st.look.set(...trip.from.map((v,i)=>v+(trip.eye[i]-v)*u));if(trip.far>.6)st.look.y+=Math.sin(trip.u*trip.far*7)*.012*Math.sin(trip.u*Math.PI);st.a=trip.a0+(trip.a-trip.a0)*u;st.e=trip.e0+(trip.e-trip.e0)*u;if(trip.u>=1){const d=trip.done;trip=null;d()}}
 if(msg&&clock-shown>(msg.kind==='stop'?4.2:playing?1.5:2.2)&&!testing&&!still)msg=null;
 const ease=(o,k2,to,v)=>{o[k2]+=(to-o[k2])*Math.min(1,dt*(v||9))};ease(units[1].lever.rotation,'x',s.main?.5:2.6);units[1].red.material.emissiveIntensity=s.run?1.5:0;units[1].green.material.emissiveIntensity=!s.run&&s.main?1.5:0;[0,2,3].forEach(i=>units[i].red.material.emissiveIntensity=1.5);
 ease(toggles[14].position,'x',LX+.1+(s.heat?-.03:.03));lockA.visible=s.lock;lockB.visible=s.lockHeat;if(s.run)shaft.rotation.x+=dt*(calm?2:16);
 st.render();overlay();const t=msg?msg.text:TEXT[H.step(s)][0]+'. '+TEXT[H.step(s)][1];say($('say'),t,msg?(msg.kind==='stop'?'bad':msg.kind==='ok'?'ok':''):H.step(s)==='safe'?'ok':'')}
[st.a,st.e]=aim(...PLACES.start);update();addEventListener('resize',graph);onLook(()=>setTimeout(graph));
if(testing||still){if(still){await doIt('read2',true);await doIt('stop',true);msg=null;st.look.set(...PLACES.switch[0]);[st.a,st.e]=aim(...PLACES.switch);place='switch'}for(let i=0;i<4;i++)frame(.02);
 report([['the 3D room is empty',()=>st.colours()>80],['every order of actions should be safe',()=>all.bad.length===0&&all.states===82],['the hidden heater should be found',()=>{let q=H.start();for(const a of ['read2','stop','open','lock','start','outlet'])q=H.act(q,a).s;const r=H.act(q,'test');return r.kind==='stop'&&r.text.includes('120 V')&&H.step(r.s)==='openHeat'}],['zero volts with the main switch on is not safe',()=>{let q=H.start();for(const a of ['read2','stop','openHeat','lockHeat','outlet','test'])q=H.act(q,a).s;return H.step(q)==='open'}]]);
}else loop(frame);
