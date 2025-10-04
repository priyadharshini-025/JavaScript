console.log(name1)
var name1 = "sangeetha"

//TDZ
// console.log(name2)
// let name2 = "priya"

// console.log(name3)
// const name3 = "ram"

//moves function declaration to top of the block
welcome()

function welcome()
{
    console.log("welcome!!")
}

//won't move function expression
hello()
var hello = function(){console.log("hi hello vanakkam nga")}

// hello()
