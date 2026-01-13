function CountDigit(no)
{
  let iCnt = 0;
  let iDigit  = 0;
  
  while(no != 0)
  {
    iDigit = no % 10;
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
