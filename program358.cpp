using namespace std;
#include<iostream>

inline int Addition(int a, int b)
{
    return a+b; 
}

int main()
{
    int Ret = 0;

    Ret = Addition(10,11);

    cout<<"Addition is :"<<Ret<<"\n";
    return 0;
    
}