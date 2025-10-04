// Function
function sample(name)
{
    return "Hello " +name
}
console.log(sample("Priya"))

// Function expression (Anonymous function)
let a = function(num)
        { 
            return num%2 != 0
        }

console.log(a(2))

//IIFE(Immediately Invoked Function Expression)
;(function start()
{
    // alert("Under maintenance");
    console.log("Happy learning !!")
})();

;(function initial(name, age) {
    console.log("Hello", name, age);
  })("Priya", 25);
  

//closure
function outerFn()
{
    let name = "priya"
    function innerFn()
    {
        console.log("Name is ",name)
    }
    return innerFn
}
returned = outerFn()
returned()

function outerFn1()
{
    let name = "priya"
    function innerFn()
    {
        console.log("Name is ",name)
    }
    innerFn()
}
outerFn1()