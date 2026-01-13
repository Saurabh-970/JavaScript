function CountDigit(no)
{
  let iCnt = 0;

  while(no != 0)
  {
    iCnt++;
    no = Math.floor( no / 10); 
    
  }

  return iCnt;


}


function main()
{
  let iValue = 721;
  let iRet = 0;

  iRet = CountDigit(iValue);

  console.log(`${iValue} contains ${iRet} digits`);
}

main();
