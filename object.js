let person = {
    name: "Ram",
    firstName : "Rama",
    lastName  : "Chandra",
    city : "Bangalore",
    State :"Karnataka",
    Country : "India",
    fullDetails: function(){
        return "Full details of person: "+this.name
    },
    address : {
        street : {
            area : "1st silk board",
            pincode : 560036
        }
    },
    fullName : function(){
        return this.firstName + " " + this.lastName
    },
    hobbies : ["gardening","reading","watching films"],
}
console.log(person.fullDetails())
console.log("Full Name : ",person.fullName())
console.log("City at which person resides : ",person.city)
console.log("Pin Code : ",person.address.street.pincode)
console.log("One of the hobbies : ",person.hobbies[1])


//To iterate the object
let mobile = {
    name : "iphone",
    model : "iphone 15",
    price : 76000,
    stock : true
}

//Way 1
for(let key in mobile)
{
    console.log(key," => ",mobile[key])
}

//Object.keys() -> returns array of keys
Object.keys(mobile).forEach(i => console.log(i, " => ",mobile[i])) 

//Object.Values() -> returns array of values
Object.values(mobile).forEach(j => console.log(j))

//Object.entries() -> returns array of [key,value] pairs
Object.entries(mobile).forEach(([key,value]) => console.log(key ," => ", value))

