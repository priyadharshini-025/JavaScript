for(let i = 5;i >= 1;i--){
    console.log("number : ",i)
}

const mobiles = ["vivo","oppo","samsung","iphone"]
// console.log("mobile : ",mobiles)
for(let i = 0;i < mobiles.length;i++){
    console.log("mobile : ",mobiles[i])
}

let j = 5
if (!(j < 3)) {
    console.log("j is greater than 3")
}

const marks = [80,75,90,100,67]
let total = 0
for(let i = 0;i<marks.length;i++) 
{
    total += marks[i];
}
// console.log("i ",i)
console.log("total marks : ",total)

//Find the total price of the cart,.. 5000,9000
// same logic as above

//to find the people present
const students = ["ram","akhila","shivan","yokesh","venkat"]
const present = [true,false,true,true,false]
for(let i=0;i<students.length;i++)
{
    if(present[i])
    {
        console.log(students[i]," present")
    }
}

//i need whether each student is pass/ fail 
//student 1 : pass
//student 2 : fail
const marks2 = [55,60,30,70,85,40]
const passing_mark = 36
for(let i =0; i<marks2.length;i++)
{
    if(marks2[i]>=36)
    {
        console.log("student ",i+1," : pass")
    }
    else
    {
        console.log("student ",i+1," : fail")
    }
}

//restuarant order summary... chicken biriyani: 2, fries: 2, burger: 5..total items ordered: 9
const items = ["chicken_briyani","fries","burger"]
const quantities = [2,2,5]
let total2 = 0
for(let i=0;i<items.length;i++)
{
    total2 += quantities[i]
}
console.log("total items ordered: ",total2)

const order = {"chicken_briyani":2,"fries":2,"burger":5}
let total3 = 0
for(let i in order)
{
    total3 += order[i]
}
console.log("total items ordered ",total3)

// for ...in
const mobiles2 ={"name": "iphone",
                "price":70000,
                "instock":true}

for(let key in mobiles2)
{
    console.log(mobiles2[key])
}

//To represent string in key , it can be without " " or ' ' for single word
let info = {name:"priya",age:16}
for(let key in info)
{
console.log(typeof key)
console.log(typeof info[key])
}

//for ..of
let marks3 = [100,90,70,49]
for(let i in marks3)
{
    console.log("marks : ",marks3[i])
}
for(let i of marks3)
{
    console.log("Marks : ",i)
}

let name = "priya"
for(let i of name)
{
    console.log(i)   
}

const order2 = {burger:2,
                pizza : 1,
                briyani : 1,
                "lemon soda" : 2
                }
const prices = [150,120,200,70]
console.log("Order summary ")
for(let key in order2)
{
    console.log(key," : ",order2[key])
}
let total4 = 0
for(let i of prices)
{
    total4 += i
}
console.log("Total price ",total4)

//attendance example
attendance = {priya:"present",
            suji :"absent",
            venkat : "present"
}
console.log("Students whome are present ")
for(let key in attendance)
{
    if(attendance[key] === "present")
        {
            console.log(key)
        } 
}

let presentStudent = []
let absentStudent  = []
for(let key in attendance)
{
    if(attendance[key] === "present")
    {
        presentStudent.push(key)
    }
    else
    {
        absentStudent.push(key)
    }
}
console.log("Students whom were present ",presentStudent)
console.log("Students whom were absent ",absentStudent)