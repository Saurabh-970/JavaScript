
function DisplayFactors(no)
{   
 let iCnt = 0;
 let Count  = 0;

 for(iCnt = 1; iCnt <= (no/2); iCnt++)
 {
  if(no % iCnt)
  iCnt = iCnt + no;
 } 
 return iCnt;
}


function main()
{
  let iValue = 20;
  let iRet = 0;

  iRet = DisplayFactors(iValue);

  console.log("Factorials is ",iRet);

}
main();
