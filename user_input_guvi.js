// const arr = [1,2,3,4,5];

// const [num1,num2,num3,num4,num5] = arr;

// console.log(num1,num2,num3,num4,num5); // 1 2 3 4 5

// const arr2 = "1 2 3 4 5";
// const [n1,n2,n3,n4,n5] = arr2.split(" ").map(Number);
// console.log(n1,n2,n3,n4,n5,typeof(n1)); // 1 2 3 4 5

// var n = 11;
// q = n/10
// console.log(n/2,q);

//Odd Digits in a Number and print them in a single line with space else print -1

// Logic 1
var userInput = "1234";
var num = String(userInput);
var arr = [];
// for(let i =0; i<num.length;i++)
// {
//     single_num = Number(num[i])
//     if(single_num%2 !== 0)
//     {
//         arr.push(single_num);
//         console.log(single_num);
//     }
// }
for(let n of num)
{
    if(n%2 !== 0)
    {
        arr.push(n);
    }
}
if(arr.length > 0)
 {
     console.log(arr.join(" "));
 }
 else
 {
     console.log("-1");
 }

 
// Logic 2
var userInput = 1234;
var char = "";
var num = String(userInput);
for(let i=0;i<num.length;i++)
{
    if(num[i]%2 !== 0){
        char = char + num[i] + " ";
    }
    
}
if(char.length > 0)
{
    console.log(char.trim());
}
else{
    console.log("-1");
}

//Perfect Square Product

//nearest integer
var userInput = 9.3;
var sqrt = Math.sqrt(userInput);
var floor = Math.floor(userInput);
var ceil = Math.ceil(userInput);
console.log(sqrt,floor,ceil);

var str = "guvi";
var output = "";
for(let i of str)
{
  output = output + i +" ";   
}
console.log(output);


var str1 = "abaabn";
var str = str1.split("");
var mid = str.length/2;
// console.log(mid);
// console.log(str.length);
if(str.length %2 ==0 )
{
    str[mid] = "*";
    console.log(str)
    str[mid-1] ="*";
    console.log(str)
}
else
{
    mid = Math.floor(mid);
    str[mid] = "*";   
}
console.log(str.join(""))

var str = "abaabn";
// var str = str1.split("");
var mid = str.length/2;
console.log(mid);
console.log(str.length);
if(str.length %2 ==0 )
{
    str[mid] = "*";
    // console.log(str)
    str[mid-1] ="*";
    // console.log(str)
}
else
{
    mid = Math.floor(mid);
    str[mid] = "*";   
}
console.log(str)

//print string after changing the middle element to * (if the length of the string is even, change the 2 middle elements to *).
var str ="hellos"
// var str = userInput[0];
var mid = Math.floor(str.length/2);
if(str.length %2 !=0 )
{
    console.log(str.slice(0,mid))
    str= str.slice(0,mid)+"*"+str.slice(mid+1,);
}
else
{
    str = str.slice(0,mid-1)+"**"+str.slice(mid+1,);  
}
console.log(str)

// //To find a element prosent in an array or not
// var [N,K]=[4,1];
// var arr = [1,2,3,3]

// var findK = arr.includes(K)
// console.log(findK)


// //Find second smallest element
// var N = 5;
// var arr = [9,8,-9,-5,0];
// var asc = arr.sort((a,b) => a-b);
// var smallest = asc[0];
// var flag = false;
// for(let i of asc)
// {
//     if(i>smallest)
//     {
//         flag = true;
//         smallest = i;
//         break
//     }
// }
// if(flag)
// {
//      console.log(smallest)
// }
// else
// {
//     console.log("-1")
// }
