// Runs the trained network. Four layers of small filters look for lines, then two full layers turn them into one point on a circle.
export const LAYERS=[[5,2,1,12],[3,2,12,24],[3,2,24,32],[3,1,32,32]],DENSE=[[512,64],[64,2]],TURN=270;   // filter size, step, inputs, filters
export const COUNT=LAYERS.reduce((a,[k,,c,f])=>a+(k*k*c+1)*f,0)+DENSE.reduce((a,[n,m])=>a+(n+1)*m,0);

export async function load(url){const all=new Float32Array(await (await fetch(url)).arrayBuffer());if(all.length!==COUNT)throw Error('wrong weight file');
 let at=0;const take=n=>all.subarray(at,at+=n);return [...LAYERS.map(([k,s,c,f])=>({k,s,c,f,w:take(k*k*c*f),b:take(f)})),...DENSE.map(([n,m])=>({n,m,w:take(n*m),b:take(m)}))]}

// x: 64 x 64 numbers. Returns the reading (0 to 1), how sure the network is, and what each layer saw.
export function run(net,x){let side=64,now=x;const maps=[];
 for(const {k,s,c,f,w,b} of net.slice(0,4)){const out=Math.floor((side-k)/s)+1,y=new Float32Array(out*out*f);
  for(let r=0;r<out;r++)for(let q=0;q<out;q++){const o=(r*out+q)*f;for(let j=0;j<f;j++)y[o+j]=b[j];
   for(let i=0;i<k;i++)for(let j=0;j<k;j++){const p=((r*s+i)*side+q*s+j)*c;for(let d=0;d<c;d++){const v=now[p+d];if(v===0)continue;const at=((i*k+j)*c+d)*f;for(let e=0;e<f;e++)y[o+e]+=v*w[at+e]}}
   for(let j=0;j<f;j++)if(y[o+j]<0)y[o+j]=0}
  now=y;side=out;maps.push({side,n:f,data:y})}
 net.slice(4).forEach(({n,m,w,b},last)=>{const y=Float32Array.from(b);for(let i=0;i<n;i++){const v=now[i];if(v!==0)for(let j=0;j<m;j++)y[j]+=v*w[i*m+j]}if(!last)for(let j=0;j<m;j++)if(y[j]<0)y[j]=0;now=y});
 const [cos,sin]=now;return {f:Math.atan2(sin,cos)*180/Math.PI/TURN+.5,sure:Math.hypot(cos,sin),point:[cos,sin],maps}}
