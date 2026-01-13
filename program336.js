// Write seperate main function also

function Addition(iNo1 , iNo2)
{
    let ans = 0;

    ans = iNo1 + iNo2;

    return ans;
}

function main()
{
    let iValue1 = 10 , iValue2 = 11;
    let iRet = 0;

    iRet = Addition(iValue1,iValue2);

    console.log("Additon is : ",iRet);
   
}

main(); // OS -> native // JVM -> Java
