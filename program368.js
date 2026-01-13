function Max(brr)
{
   let iCnt = 0;
   let iMax = 0;

   for(iCnt = 0 ; iCnt < brr.length; iCnt++)
   {
      if(iMax < brr[iCnt])
      {
         iMax++;
      }
   }
   return iMax;
}

function main()
{
   const Arr = [10,20,30,40,50];
   let iRet = 0;
   iRet = Max(Arr);

   console.log("Max is",iRet);
   Mini(Arr);
    
}
main();