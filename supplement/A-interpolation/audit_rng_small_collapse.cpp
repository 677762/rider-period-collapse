// Direct independent-triple graph count. Compile with c++ -std=c++17 -O3.
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <vector>
using Z = std::int64_t;
struct V { int x,y; };
const std::array<V,3> moves{{{1,-2},{1,2},{3,-4}}};
bool attacks(int x,int y) {
    if(!x && !y) return false;
    for(V v:moves) if(x*v.y==y*v.x) return true;
    return false;
}
Z count(int n){
    if(n<2)return 0;
    Z sum=0, wedges=0, triangles=0;
    for(int x=0;x<n;++x)for(int y=0;y<n;++y){
        int deg=0;
        for(V v:moves){
            int right=(n-1-x)/v.x,left=x/v.x;
            if(v.y>0){right=std::min(right,(n-1-y)/v.y);left=std::min(left,y/v.y);}
            else{right=std::min(right,y/-v.y);left=std::min(left,(n-1-y)/-v.y);}
            deg+=right+left;
        }
        sum+=deg;wedges+=Z(deg)*(deg-1)/2;
    }
    std::vector<V> offsets;
    for(V v:moves)for(int i=1;i*v.x<n && i*std::abs(v.y)<n;++i)
        offsets.push_back({i*v.x,i*v.y});
    for(std::size_t i=0;i<offsets.size();++i)for(std::size_t j=0;j<i;++j){
        V a=offsets[i], b=offsets[j];
        if(attacks(a.x-b.x,a.y-b.y)){
            int w=std::max(a.x,b.x), h=std::max({a.y,b.y,0})-std::min({a.y,b.y,0});
            triangles+=Z(n-w)*std::max(0,n-h);
        }
    }
    Z N=Z(n)*n;
    return N*(N-1)*(N-2)/6-(sum/2)*(N-2)+wedges-triangles;
}
int main(){for(int n=1;n<=420;++n)std::cout<<n<<" "<<count(n)<<"\n";}
