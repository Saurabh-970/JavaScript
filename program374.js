// Both constructor are not allowed in a same class only in js
class Demo
{
   constructor()
   {
      this.No1 = 0;
      this.No2 = 0;

      console.log("Inside default Constructor");
   }

    constructor(A,B)
   {
      this.No1 = A;
      this.No2 = B;

      console.log("Inside paramertised Constructor");
   }
}

function main()
{
   let  obj1 = new Demo();
   let  obj2 = new Demo(10,20);

   
}

main();