function Mini(brr)
{
   let iCnt = 0;
   let iMin = Brr[0];

   for(iCnt = 0 ; iCnt < brr.length; iCnt++)
   {
      if(brr[iCnt] < iMin)
      {
          iMin = brr[iCnt];
      }
   }
   return iMax;
}

function main()
{
   const Arr = [10,20,30,40,50];
   let iRet = 0;
   iRet = Max(Arr);

   console.log("Minimum is",iRet);
   Mini(Arr);
    
}
main();