//json representation in js file

//single line with ''
let person1 = '{"name": "priya", "age" : 23}';

let person2 =`{
"name" : "priya",
"age": 23,
"degree": "BE",
"work" : "Software Engineer"
}`;

console.log(person1)
console.log(person2)

//JSON to JS object 
//JSON.parse


let person2Object = JSON.parse(person2)
console.log("JS Object converted ",person2Object)

//JS object to JSON
let person3 = {name : "rani",
    age : 21,
    rollNo : 100
}

let person3Json = JSON.stringify(person3)
console.log("JSON converted ",person3Json)