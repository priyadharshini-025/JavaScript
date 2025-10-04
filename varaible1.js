//**var**
var mobile;
mobile = 9455328765;
var age =20;
console.log(mobile);
console.log(age);

//redeclaration is possible
var age = 20;
var age = 23;
console.log(age);

//re-assignment is possible
var city = "russia";
city = "India";
console.log(city)

name = "John";
console.log(name);

var check1;
console.log(check1);

//**let**
let country = "India";
console.log(country);

//re-declaration is not possible in the same scope
let state = "bihar";
// let state = "punjab";
console.log(state);

//re-assignment is possible
let fruit = "apple"
fruit = "mango"
console.log(fruit)

let check2;
console.log(check2);

//**const**
//declaration and assignment at the same time
const pi = 3.14;
console.log(pi);

//re-declaration is not possible
const x = 3.14;
// const x = 3.123;
console.log(x)

//re-assignment is not possible in the same block
const y = 14;
console.log(pi); 

// const a;
// console.log(a)