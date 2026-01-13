
function main()
{
   let str = "Hello";
   let iRet = 0;
   let iCount = 0;

   for(iRet = 0 ; iRet < str.length; iRet++)
   {
      if(str.charAt(iRet) == 'l')
      {
         iCount++;
      }
   }
   console.log(iCount);
  
}

main();