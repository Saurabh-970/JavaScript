

function Factorial(no)
{   
    let Fact = 1;

    while(no != 0)
    {
        Fact = Fact * no;
        no--;
    }
    
    return Fact;
}


function main()
{
  let iValue = 20;
  let iRet = 0;

  iRet = Factorial(iValue);

  console.log(`Factorial of ${iValue} is ${iRet}`); // Important.
}
main();
