/* Independent vertex calculation: fraction-free Gauss-Jordan elimination
   with primitive row normalization. All arithmetic is BigInt. */
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const lcm=(a,b)=>abs(a/gcd(a,b)*b);
const blank=()=>Array(7).fill(0n);
const rows=[];
for(let i=0;i<6;i++)for(let b=0;b<2;b++){let v=blank();v[i]=1n;v[6]=BigInt(b);rows.push(v);}
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const [x,y] of [[1n,-2n],[1n,2n],[3n,-4n]]){
 const v=blank(); v[2*i]=y;v[2*i+1]=-x;v[2*j]=-y;v[2*j+1]=x;rows.push(v);
}
const choice=[];
const denominators=new Set();
let systems=0;
function visit(start){
 if(choice.length<6){
  for(let j=start;j<=rows.length-(6-choice.length);j++){choice.push(j);visit(j+1);choice.pop();}
  return;
 }
 systems++;
 const A=choice.map(i=>rows[i].slice());
 for(let j=0;j<6;j++){
  let q=j;while(q<6&&!A[q][j])q++;if(q===6)return;
  [A[j],A[q]]=[A[q],A[j]];
  for(let i=0;i<6;i++)if(i!==j&&A[i][j]){
   const p=A[j][j], r=A[i][j];
   for(let k=0;k<7;k++)A[i][k]=A[i][k]*p-A[j][k]*r;
   const g=A[i].reduce(gcd,0n);if(g>1n)for(let k=0;k<7;k++)A[i][k]/=g;
  }
 }
 let D=1n;
 for(let i=0;i<6;i++){
  let p=A[i][i], r=A[i][6];if(p<0n){p=-p;r=-r;}
  if(r<0n||r>p)return;
  D=lcm(D,p/gcd(p,r));
 }
 denominators.add(Number(D));
}
visit(0);
const ds=[...denominators].sort((a,b)=>a-b);
if(systems!==54264||String(ds)!=="1,2,4,5,6,10")throw Error("Unexpected geometry: "+ds);
console.log(systems+" systems; denominators: "+ds.join(" ")+"; lcm="+ds.map(BigInt).reduce(lcm,1n));
