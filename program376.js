// Both constructor are not allowed in a same class only in js
class Demo
{
   constructor(A,B)
   {
      this.No1 = A;
      this.No2 = B;
   } 
   Addition()
   {
      return this.No1 + this.No2;

   }

   Substraction()
    {
      return this.No1 -  this.No2;
    }
       
}


function main()
{
   let  obj1 = new Demo(11,10);
   let  Ret = 0;

   Ret = obj1.Addition();
   console.log("Addition is :",Ret);
  
   Ret = obj1.Substraction();
   console.log("Substraction is :",Ret); 
}

main();