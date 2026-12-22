//**Console**
// This is how we use console for print the output
console.log("This is the console message");

//**Variable**
//variable is like a container to store a data in it
//In variable we store muliple data like flote, int, boolean etc.
const var1 = 3.14;
const var2 = 69;
const var3 = true;
console.log(`This is a float value : ${var1}`);
console.log(`This is a int value : ${var2}`);
console.log(`This is a boolean value : ${var3}`);

//**Data type**
//Data is represt the type of your container that you used as a store your data
//The data type are boolean, number, boolean so on.
console.log(`type of data : ${typeof(var1)}`);
console.log(`type of data : ${typeof(var3)}`);

//**operator**
//An operator is a special symbol or keyword used to perform specific operations on one or more values (called operands) and produce a single result
//Example :- assignment, arithmetic, comparison, logic, string, type & relational
const firstVar = 25;
const secondVar = 50;
const thirdVar = secondVar; //assignment operator use to assign value with '='
let fourthVar;
console.log(`arithmetic operator : ${firstVar + secondVar}`);
console.log(`assignment operator : ${thirdVar}`);
console.log(`comparison operator : ${firstVar < secondVar}`);
console.log(`logic operator : ${firstVar < secondVar && firstVar > secondVar}`);//Study this topic deeply
console.log(`String operator : ${fourthVar =+ secondVar}`);
console.log(`type operator : ${typeof(fourthVar)}`);