//shift method
let irctc = ["person1","person2","person3","person4"]
ticketDone = irctc.shift()
console.log("Ticked booked for ",ticketDone)
console.log(irctc)

//unshift
let devotees =["vani","rani","mohan"]
devotees.unshift("CM")
console.log("Devotees order ",devotees)

//push
let process = ["freshup","eat","work"]
process.push("sleep")
console.log(process)

//pop
let num= [1,2,3,4,5]
console.log(num.pop())
console.log(num)

//find
let productPrice = [100,200,250,150,80]
let expensive = productPrice.find(p => p>=150)
console.log("All product prices ",productPrice)
console.log("EXpensive among all the products ",expensive)



//findIndex
let expensiveOrder = productPrice.findIndex(p => p>=150)
console.log("expensive found at position ",expensiveOrder)

//findLast, findLastIndex
let students = [
    {name:"priya",marks:70},
    {name:"kiran",marks:40},
    {name:"sri",marks:32},
    {name:"arun",marks:30}
]
let passedStudentsLast = students.findLast(student => student.marks>35)
let passedStudentsLastIndex = students.findLastIndex(student => student.marks>35)
let passedStudentsFirst = students.find(student => student.marks>35)
let passedStudentsFirstIndex = students.findIndex(student => student.marks>35)
console.log("1st Passed student ",passedStudentsLast,"Student no ",passedStudentsLastIndex)
console.log("last Passed student ",passedStudentsFirst,"Student no ",passedStudentsFirstIndex)

//sort
let mobiles = ["samsung","apple","oneplus","xiaomi"]
let sortedMobiles = mobiles.sort()
console.log("Mobiles array ",mobiles)
console.log("Sorted Mobile array ",sortedMobiles)

let values = [100,50,200,31]
let sortedValues1 = values.sort()
console.log("Values array ",values)
console.log("Sorted Values Array ",sortedValues1)

//To sort in ascending order
let sortedValues2 =values.sort((a,b) => a-b)
console.log("Values array ",sortedValues2)
console.log("Sorted Values Array in ascending order ",sortedValues2)

//To sort in descending order
let sortedValues3 = values.sort((a,b) => b-a)
console.log("Values array ",sortedValues3)
console.log("Sorted Values in descending order ",sortedValues3)

//reverse
let songs = ["song1","song2","song3"]
songs.reverse()
console.log(songs)

//join
let allWords = ["Hi ","Priya ","!!"]
sentence = allWords.join()
console.log(sentence)
console.log(allWords)

//for each



// // let words

// //filter method
// let students = [
//     {name:"priya",marks:70},
//     {name:"kiran",marks:40},
//     {name:"sri",marks:32},
//     {name:"arun",marks:30}
// ]
// let hasFailed = students.filter( student => student.marks<35)
// console.log(hasFailed)
// for(let student of hasFailed)
// {
//     console.log(student.name)
// }

// //some method 
// let product = [
//     {name : "laptop", price: 50000},
//     {name : "mobile", price: 20000},
// ]
// let lowerPrice = product.some(amnt => amnt.price <25000)
// console.log(lowerPrice)

// //every method
// let orders = [
//     {order : "briyani", delivery : true},
//     {order: "coke", delivery : false}
// ]
// let allDelivered = orders.every(p => p.delivery)
// console.log(allDelivered)

// //map method
// let prices = [100,200,300,400]
// let newPrices = prices.map(price => price-20)
// console.log(prices)
// console.log(newPrices)

