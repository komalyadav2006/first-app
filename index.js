const express = require("express");
const app = express();
 app.get("/", (req, res) => {
    res.send("Hello MERN Stack!");
 });

 app.listen(3000, () =>{
    console.log("Server is running on port 3000");
 });
 let name = "Komal";
 const pi = 3.1416;
 console.log("---1. Variables ---");
 console.log("Name:", name,"| Pi:", pi);

 const add = (a,b) => a+b;
 console.log("\n---2. Arrow Function ---");
 console.log("Addition Result:", add(5,3));

 let user = "Rohit";
 console.log("\n---3. Template Literals---");
 console.log(`Welcome ${user} to JavaScript`);

 function greet(username = "Guest"){
   return`Hello, ${username}`;
 }
 console.log("\n---4. Default Parameters---");
 console.log(greet());
 console.log(greet("Amit"));

 const person = {personName: "Ankit", age:23};
 const{personName, age} = person;
 console.log("\n---5. Destructing---");
 console.log("Extracted Name:", personName," | Age:",age);

 const arr = [1, 2, 3];
 const newArr = [...arr,4,5];

 function sum(...nums){
   return nums.reduce((a,b) => a+b,0);
 }
 console.log("\n---6. Spread & Rest Operators---");
 console.log("New Expanded Array:",newArr);
 console.log("Sum using Rest operator:", sum(1,2,3,4));

 class Car{
   constructor(carName){
      this.name = carName;
   }
   drive(){
      return `${this.name} is driving.`;
   }
 }
 const myCar = new Car("Scorpio");
 console.log("\n---7. Classes(OOPs)---");
 console.log(myCar.drive());

 console.log("\n---8.Modules Note---");
 console.log("Modules (import/export")