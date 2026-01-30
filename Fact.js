function factorial(No) 
{
    let fact = 1;

    for (let i = 1; i <= No; i++) 
    {
        fact = fact * i;
    }

    return fact;
}

function main()
{
    let iRet = 0;
    
    iRet = factorial(5);
    
    console.log(iRet);
}
main();



