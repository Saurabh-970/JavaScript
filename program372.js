class Demo
{
   constructor(a, b) //parameterised
   {
      this.No1 = a;
      this.No2 = b;

      console.log("Inside Constructor");
   }
}

function main()
{
   let  obj = new Demo(10,11);

   console.log(obj.No1);
   console.log(obj.No2);
   
}

main();