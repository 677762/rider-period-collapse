"""Proof by finite rational interpolation for three riders and three directions."""
from fractions import Fraction as F
from math import prod, lcm
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run,check_output

def coefficients(points):
    ans=[F(0)]*7
    for x,z in points:
        term=[F(z,prod(x-y for y,_ in points if y!=x))]
        for y,_ in points:
            if y!=x:
                term=[-y*term[0]]+[term[i-1]-y*term[i] for i in range(1,len(term))]+[term[-1]]
        ans=[a+b for a,b in zip(ans,term)]
    return tuple(ans)

def main():
    base=Path(__file__).resolve().parent
    with TemporaryDirectory() as tmp:
        for source in ('audit_rng_collapse_vertices','audit_rng_small_collapse'):
            run(['c++','-std=c++17','-O3',str(base/(source+'.cpp')),'-o',tmp+'/'+source],check=True)
        geom=check_output([tmp+'/audit_rng_collapse_vertices','3'],text=True)
        assert geom.strip()=='54264 systems; denominators: 1 2 4 5 6 10; lcm=60'
        print(geom.strip())
        data=[tuple(map(int,line.split())) for line in check_output([tmp+'/audit_rng_small_collapse'],text=True).splitlines()]
    assert [n for n,_ in data]==list(range(1,421))
    profiles=[coefficients([(x,z) for x,z in data if x%60==r]) for r in range(60)]
    periods=[]
    for j in range(6,-1,-1):
        periods.append(next(d for d in range(1,61) if 60%d==0 and all(profiles[r][j]==profiles[(r+d)%60][j] for r in range(60))))
    print('Coefficient periods in descending degree:',periods,'complete period:',lcm(*periods))
    assert periods==[1,1,1,4,4,20,20] and lcm(*periods)==20
if __name__=='__main__':main()
