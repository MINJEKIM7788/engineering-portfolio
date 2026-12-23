// Newton-Raphson AC power flow, written from the equations. No library is used.
// IEEE 14-bus test case. Powers in MW and Mvar, impedances per unit on 100 MVA.
export const BASE=100;
// bus: type (3 = slack, 2 = generator, 1 = load), load P, load Q, shunt B, generator P, voltage target, then the published answer (V, angle)
export const BUS=[[3,0,0,0,232.4,1.06,1.06,0],[2,21.7,12.7,0,40,1.045,1.045,-4.98],[2,94.2,19,0,0,1.01,1.01,-12.72],[1,47.8,-3.9,0,0,1,1.019,-10.33],[1,7.6,1.6,0,0,1,1.02,-8.78],
[2,11.2,7.5,0,0,1.07,1.07,-14.22],[1,0,0,0,0,1,1.062,-13.37],[2,0,0,0,0,1.09,1.09,-13.36],[1,29.5,16.6,19,0,1,1.056,-14.94],[1,9,5.8,0,0,1,1.051,-15.1],[1,3.5,1.8,0,0,1,1.057,-14.79],[1,6.1,1.6,0,0,1,1.055,-15.07],[1,13.5,5.8,0,0,1,1.05,-15.16],[1,14.9,5,0,0,1,1.036,-16.04]];
// branch: from, to, r, x, charging b, transformer ratio (0 = plain line)
export const BRANCH=[[1,2,.01938,.05917,.0528,0],[1,5,.05403,.22304,.0492,0],[2,3,.04699,.19797,.0438,0],[2,4,.05811,.17632,.034,0],[2,5,.05695,.17388,.0346,0],[3,4,.06701,.17103,.0128,0],[4,5,.01335,.04211,0,0],[4,7,0,.20912,0,.978],[4,9,0,.55618,0,.969],[5,6,0,.25202,0,.932],
[6,11,.09498,.1989,0,0],[6,12,.12291,.25581,0,0],[6,13,.06615,.13027,0,0],[7,8,0,.17615,0,0],[7,9,0,.11001,0,0],[9,10,.03181,.0845,0,0],[9,14,.12711,.27038,0,0],[10,11,.08205,.19207,0,0],[12,13,.22092,.19988,0,0],[13,14,.17093,.34802,0,0]];

// Gaussian elimination with row swaps: solves A x = b.
function linear(A,b){const n=b.length;for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;
  if(Math.abs(A[p][c])<1e-12)return null;[A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];
  for(let r=c+1;r<n;r++){const f=A[r][c]/A[c][c];if(f){for(let k=c;k<n;k++)A[r][k]-=f*A[c][k];b[r]-=f*b[c]}}}
  for(let c=n-1;c>=0;c--){for(let k=c+1;k<n;k++)b[c]-=A[c][k]*b[k];b[c]/=A[c][c]}return b}

export function solve({scale=1,open=[],tol=1e-8,most=20}={}){
  const n=BUS.length,off=new Set(open),on=BRANCH.map((_,i)=>!off.has(i));
  // 1. Which buses are still connected to the slack bus? The others are dark.
  const alive=Array(n).fill(false);alive[0]=true;for(let k=0;k<n;k++)BRANCH.forEach((b,i)=>{if(on[i]&&(alive[b[0]-1]||alive[b[1]-1]))alive[b[0]-1]=alive[b[1]-1]=true});
  // 2. Admittance matrix G + jB.
  const G=BUS.map(()=>Array(n).fill(0)),B=BUS.map(()=>Array(n).fill(0));
  const Y=BRANCH.map(([f,t,r,x,b,a])=>{const z=r*r+x*x,g=r/z,s=-x/z,k=a||1;return {f:f-1,t:t-1,ff:[g/k/k,(s+b/2)/k/k],ft:[-g/k,-s/k],tt:[g,s+b/2]}});
  Y.forEach((y,i)=>{if(!on[i])return;G[y.f][y.f]+=y.ff[0];B[y.f][y.f]+=y.ff[1];G[y.t][y.t]+=y.tt[0];B[y.t][y.t]+=y.tt[1];G[y.f][y.t]+=y.ft[0];G[y.t][y.f]+=y.ft[0];B[y.f][y.t]+=y.ft[1];B[y.t][y.f]+=y.ft[1]});
  BUS.forEach((b,i)=>B[i][i]+=b[3]/BASE);
  const V=BUS.map(b=>b[0]>1?b[5]:1),A=Array(n).fill(0);
  const want=BUS.map(b=>[(b[4]-b[1]*scale)/BASE,-b[2]*scale/BASE]);
  const pa=[],pv=[];BUS.forEach((b,i)=>{if(alive[i]&&b[0]!==3)pa.push(i);if(alive[i]&&b[0]===1)pv.push(i)});
  const power=()=>BUS.map((_,i)=>{let P=0,Q=0;for(let k=0;k<n;k++)if(alive[i]&&alive[k]){const d=A[i]-A[k],c=Math.cos(d),s=Math.sin(d);P+=V[i]*V[k]*(G[i][k]*c+B[i][k]*s);Q+=V[i]*V[k]*(G[i][k]*s-B[i][k]*c)}return [P,Q]});
  const log=[];let ok=false,S;
  for(let it=0;it<=most;it++){
    // 3. How far is the calculated power from the wanted power?
    S=power();const miss=[...pa.map(i=>want[i][0]-S[i][0]),...pv.map(i=>want[i][1]-S[i][1])],worst=Math.max(0,...miss.map(Math.abs));log.push(worst);
    if(worst<tol){ok=true;break}if(!(worst<1e4)||it===most)break;
    // 4. Jacobian: how much P and Q change when each angle and voltage changes.
    const J=[],row=(i,q)=>{const r=[];for(const [set,isV] of [[pa,0],[pv,1]])for(const k of set){const d=A[i]-A[k],c=Math.cos(d),s=Math.sin(d);
        if(i!==k)r.push(isV?V[i]*(q?G[i][k]*s-B[i][k]*c:G[i][k]*c+B[i][k]*s):V[i]*V[k]*(q?-(G[i][k]*c+B[i][k]*s):G[i][k]*s-B[i][k]*c));
        else r.push(isV?(q?S[i][1]/V[i]-B[i][i]*V[i]:S[i][0]/V[i]+G[i][i]*V[i]):(q?S[i][0]-G[i][i]*V[i]*V[i]:-S[i][1]-B[i][i]*V[i]*V[i]))}return r};
    pa.forEach(i=>J.push(row(i,0)));pv.forEach(i=>J.push(row(i,1)));
    // 5. Solve for the correction and apply it.
    const x=linear(J,miss);if(!x)break;pa.forEach((i,k)=>A[i]+=x[k]);pv.forEach((i,k)=>V[i]+=x[pa.length+k])}
  if(ok&&pv.some(i=>V[i]<.4))ok=false; // a low-voltage answer is not a state a real grid can stay in
  // 6. Power in each line.
  const flow=Y.map((y,i)=>{if(!on[i]||!alive[y.f])return {p:0,loss:0,on:on[i]&&alive[y.f]};const d=A[y.f]-A[y.t],c=Math.cos(d),s=Math.sin(d),vv=V[y.f]*V[y.t];
    const p=V[y.f]**2*y.ff[0]+vv*(y.ft[0]*c+y.ft[1]*s),q=V[y.t]**2*y.tt[0]+vv*(y.ft[0]*c-y.ft[1]*s);return {p:p*BASE,loss:(p+q)*BASE,on:true}});
  return {ok,V,A:A.map(a=>a*180/Math.PI),alive,flow,log,slack:S[0][0]*BASE+BUS[0][1]*scale,loss:flow.reduce((a,f)=>a+f.loss,0),load:BUS.reduce((a,b,i)=>a+(alive[i]?b[1]*scale:0),0)}}
