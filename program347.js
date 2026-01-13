
function CheckPerfect(no)
{   
 let iCnt = 0;
 let Count  = 0;

 for(iCnt = 1; iCnt <=no %2; iCnt++)
 {
  if((no % iCnt)== 0)
  {
    Count = Count + iCnt;
  }
 }

 if(Count == no)
 {
  return true;
 }
 else
 {
  return false;
 }
 
}


function main()
{
  let iValue = 28;
  let iRet = false;

  iRet = CheckPerfect(iValue);

  if(iRet == true)
  {
    console.log(`${iValue} is a perfect number`);
  }
  else
  {
    console.log(`${iValue} is not a perfect number`);
  }

}
main();
