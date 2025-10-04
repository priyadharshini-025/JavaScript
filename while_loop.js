//To stop adding more than 5 products added to the cart
let i = 1;
while(i<10)
{
    console.log("Added "+i+" item to the cart")
    if(i==5)
    {
        console.log("No more items left to add")
        break
    }
    i++;
}