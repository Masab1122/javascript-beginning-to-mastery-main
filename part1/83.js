// new keyword 
// 1.) this = {}
// 2.) return {} 
//

// __proto__ 
// // official ecmascript document
// [[prototype]]

// constructor function 
function CreateUser(firstName, lastName, email, age, address){
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.age = age;
    this.address = address;
}
CreateUser.prototype.about = function(){
    return `${this.firstName} is ${this.age} years old.`;
};
CreateUser.prototype.is18 = function (){
    return this.age >= 18; 
}
CreateUser.prototype.sing = function (){
    return "la la la la ";
}


const user1 = new CreateUser('harshit', 'vashsith', 'harshit@gmail.com', 18, "my address");
const user2 = new CreateUser('harsh', 'vashsith', 'harshit@gmail.com', 19, "my address");
const user3 = new CreateUser('mohit', 'vashsitha', 'harshit@gmail.com', 17, "my address");
console.log(user1);
console.log(user1.is18());

// it consider good practice to name constructor function with uppercase letter
// in constrctor this does not have a value
// hoisting 
// hoisting is the default behaviour of moving declaration to the top..
// hoisting aik behavour hai jis mai hum ye dekhtai hia k hum nai varizlbe ko kha run kerwana hai varible declare honai sai pehlai kerwana hai ya bad mai ,r is mai her case kuch difference hai ,her aik ase mai same result nhi aee ga
// prototype aik free space hai jo her function ko milti hai jis ko hum asani sai use ker saktai hai is ko hum aik object ki trah use kertai hai
// __proto__ OR [[prototype]]-->aik reference hai jo hmai aik object sai dosrai object ko asani sai  use ker saktai hai
// callback------->i wii call back you later,this technique allow a function to call another function----A call back function can run after another function  has finished
// javascript function are executed in the sequence they are called not in the sequence they are defined
// a callback function is a function that passed as an argument to another function
// when you pass function as an argument remember bot use parenthesis
// Where callbacks really shine are in asynchronous functions, where one function has to wait for another function (like waiting for a file to load).