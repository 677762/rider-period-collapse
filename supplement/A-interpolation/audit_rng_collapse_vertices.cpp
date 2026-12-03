#include <algorithm>
#include <array>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
using Z = long long;
using Row = std::array<Z,7>;
using Matrix = std::array<std::array<Z,6>,6>;
Z det(Matrix a) {
    Z previous = 1, sign = 1;
    for (int k=0; k<5; ++k) {
        int p=k;
        while (p<6 && a[p][k]==0) ++p;
        if (p==6) return 0;
        if (p != k) {std::swap(a[k],a[p]); sign = -sign;}
        for (int i=k+1; i<6; ++i)
            for (int j=k+1; j<6; ++j)
                a[i][j]=(a[i][j]*a[k][k]-a[i][k]*a[k][j])/previous;
        previous=a[k][k];
    }
    return sign * a[5][5];
}
int main(int argc,char**argv){
    const bool small = argc>1 && argv[1][0]=='3';
    const int family_parameter = argc>2 ? std::atoi(argv[2]) : 3;
    const std::vector<std::array<int,2>> moves = small
      ? std::vector<std::array<int,2>>{{1,-2},{1,2},{family_parameter,-1-family_parameter}}
      : std::vector<std::array<int,2>>{{1,-3},{1,-2},{1,2},{3,-1}};
    std::vector<Row> equations;
    for(int i=0;i<6;++i) for(int side=0;side<2;++side) {
        Row v{}; v[i]=1; v[6]=side; equations.push_back(v);
    }
    for(int i=0;i<3;++i) for (int j=i+1;j<3;++j) {
        for(auto m: moves) {
            Row v{}; v[2*i]=m[1]; v[2*i+1]=-m[0]; v[2*j]=-m[1]; v[2*j+1]=m[0];
            equations.push_back(v);
        }
    }
    std::vector<int> flags(equations.size()); std::fill(flags.end()-6, flags.end(), 1);
    std::set<int> dens;
    int bases=0;
    do {
        Matrix A{};
        std::array<Z,6> rhs{};
        int k=0;
        for(int i=0;i<(int)equations.size();++i) if(flags[i]){
            std::copy_n(equations[i].begin(),6,A[k].begin()); rhs[k]=equations[i][6]; ++k;
        }
        ++bases;
        Z D=det(A);
        if (!D) continue;
        Z common=std::abs(D);
        bool feasible=true;
        for(int j=0;j<6;++j) {
            Matrix temp=A;
            for (int i=0;i<6;++i)temp[i][j]=rhs[i];
            Z num=det(temp);
            if (D<0) num=-num;
            if(num<0 || num>std::abs(D)) {feasible=false; break;}
            common=std::gcd(num,common);
        }
        if(feasible)dens.insert(std::abs(D)/common);
    } while(std::next_permutation(flags.begin(), flags.end()));
    std::cout << bases << " systems; denominators:";
    Z l=1;
    for(int z: dens) {std::cout << " " << z; l=std::lcm(l,Z(z));}
    std::cout << "; lcm=" << l << "\n";
}
