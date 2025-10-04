//Arithmetic operator
let a = 10
let b = 3
console.log("a + b = ",a+b)//addition
console.log("a - b = ",a-b)//Subtraction
console.log("a * b = ",a*b)//Multiplication
console.log("a /b = ",a/b) //Division
console.log("a % b = ",a%b) //Modulus operator
console.log("a ** b = ",a**b) //Exponentiation

//Comparison operator
let name = "priya"
let age = 20;
if(age == "20")
{
    console.log("age : 20")
}

//nullish coalescing operator
let user ="John"
let selected = user ?? "Guest";
console.log(selected)

user =undefined //or null
selected = user ?? "Guest";
console.log(selected)