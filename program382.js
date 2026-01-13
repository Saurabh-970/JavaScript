function Count(str)
{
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
function main()
{
   let data = "Hello";
   let ret = 0;
   
   ret = Count(data);
   console.log(ret);
  
}

main();