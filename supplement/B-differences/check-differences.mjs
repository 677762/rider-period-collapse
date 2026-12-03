/* Independent graph count for k=3. The Number-valued histograms, degrees,
   edges, wedges and triangles are bounded by 10^12 for n<=560. The binomial
   term and all differences use BigInt. No floating-point approximation. */
const bf=[1n,-7n,21n,-35n,35n,-21n,7n,-1n];const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const assert=(v,m)=>{if(!v)throw Error(m);};
function direct(n,k){
 const m=[[1,-2],[1,2],[k,-k-1]];
 const d=n*n;
 const lf=m.map(([x,y])=>{let off=Math.abs(y)*n;let counts=new Uint32Array((x+2*Math.abs(y))*n+1);for(let u=0;u<n;u++)for(let v=0;v<n;v++)counts[off+x*v-y*u]++;return counts;});
 let e=0,t=0;
 for(const f of lf)for(const q of f){e+=q*(q-1)/2;t+=q*(q-1)*(q-2)/6;}
 let wedge=0;
 for(let u=0;u<n;u++)for(let v=0;v<n;v++){
  const q=lf[0][2*n+v+2*u]+lf[1][2*n+v-2*u]+lf[2][(k+1)*n+k*v+(k+1)*u]-3;
  wedge+=q*(q-1)/2;}
 // Mixed triangles counted by ordering points uniquely so edge directions are A,B,C in that cyclic order.
 const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];const c=[cross(m[1],m[2]),cross(m[2],m[0]),cross(m[0],m[1])];const g=gcd(gcd(c[0],c[1]),c[2]);const P1=m[0].map(x=>x*c[0]/g),P2=m[1].map((x,i)=>x*c[1]/g+P1[i]);
 const w=Math.max(0,P1[0],P2[0])-Math.min(0,P1[0],P2[0]),h=Math.max(0,P1[1],P2[1])-Math.min(0,P1[1],P2[1]);
 for(let q=1;q*Math.max(w,h)<n;q++)t+=2*(n-q*w)*(n-q*h);
 assert([e,t,wedge].every(Number.isSafeInteger),"non-exact intermediate");
 const S=BigInt(d);return S*(S-1n)*(S-2n)/6n-BigInt(e)*(S-2n)+BigInt(wedge)-BigInt(t);
}

const k=3,H=60,P=20,vals=[0n];
function brute(n){
 const M=[[1,-2],[1,2],[3,-4]];
 const attack=(a,b)=> M.some(([x,y])=>(a%n-b%n)*y===(Math.floor(a/n)-Math.floor(b/n))*x);
 let v=0n;for(let i=0;i<n*n;i++)for(let j=i+1;j<n*n;j++)if(!attack(i,j))for(let k=j+1;k<n*n;k++)if(!attack(i,k)&&!attack(j,k))v++;return v;
}
for(let n=1;n<=7*H+7*P;n++){vals[n]=direct(n,k);if(n<=8)assert(vals[n]===brute(n),"direct triples: "+n);}
function diff(n,p){return -bf.reduce((s,c,j)=>s+c*vals[n+j*p],0n);}
for(let n=1;n<=7*H;n++)assert(diff(n,P)===0n,"period 20 failure at "+n);
for(const p of [1,2,4,5,10]){const v=diff(1,p);assert(v!==0n,"unexpected proper divisor "+p);console.log("step="+p+", n=1, seventh forward difference="+v);}
console.log("420 vanishing seventh differences of step 20; exact counts for n=1,...,560.");

