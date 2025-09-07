// intro to arrays 
// reference type 
// how to create arrays

// ordered collection of items 

// let fruits = ["apple", "mango", "grapes"];
// let numbers = [1,2,3,4];
// let mixed = [1,2,2.3, "string", null, undefined];
// console.log(mixed);
// console.log(numbers);
// console.log(fruits[2]);
// let fruits = ["apple", "mango", "grapes"];
// let obj = {}; // object literal
// console.log(fruits);
// fruits[1] = "banana";
// console.log(fruits);
// console.log(typeof fruits);
// console.log(typeof obj);
// console.log(Array.isArray(fruits));
// console.log(Array.isArray(obj));
// let array1 = ["value1", "value2", "value3"];
// const array2=["value4","value5"];
// const obj={
//     array3:[...array1,...array2]
// }
// console.log(Array.isArray(obj.array3));
// console.log(obj.array3.shift());//push(),pop(),slice(),unshift(),shift()
// console.log(obj.array3);
// array indexing 
// array.forEach(element => {

// });
// let array2=[].concat(array1);

// array1.push("hello", "welcome");
// let array2 = [...array1, "wow"];
// console.log(array1)
// console.log(array2)
// let array = ['item'];
// let array4 = ['item'];
// // console.log(array2);
// if (array.values === array4.values) {
//     console.log("Aowsome")
// } else {
//     console.log("not aowsome")
// }

// // console.log(array1)
// let newArray = [];
// for (let i = 0; i < array1.length; i++) {
//     newArray.push(array1[i].toUpperCase())
// }
// console.log(newArray);
// let numbers = [4, 5, 6, 8, 9, 3];
// numbers.forEach((number,index)=>{
//     // console.log(`index of ${index} and number of ${number}`)
//     console.log(` number is ${number} X 2 = ${number * 2} and index is ${index} `)
    
// })

// const person=[
//     {firstName:"Musab",age:20},
//     {firstName:"Ali",age:21},
//     {firstName:"hamza",age:27}
// ];
// person.forEach((user)=>{
//     console.log(user.firstName)
// })

// function display(some){
//     return some;
// }
// function calculator(){
//     return 'Welcome to new technologies'
// }

// let result=display(calculator());
// console.log(result)
// const ans=setTimeout(()=>{
//     myFunc("I love you")
// },1000)
// function myFunc(value){
//     return value;
// }
// // myFunc();
// console.log(ans)
// let [name,age,gender]=['musab',23,'male'];
// console.log(name)
// console.log(age);
// const num=[2,4,5,6,7,8];
// num.reduce((number,index)=>{
//     console.log(`array number is ${number} and array index is ${index}`)
// })

// function is_rotation(arr1,arr2){
//     if(arr1.length !== arr2.length){
//         console.log(false)
//     }
// }
const number=[1,3,6,8,5,7,2,9];
// const square=number.map((number,index)=>{
//     return `index is ${index} and ${number} square is ${number*number}`
// })
// console.log(square);
// const channa=number.filter((number)=>{
//     // return number%2==0;
//     if(number%2==0){
//         function happy(){
//             console.log("happy birthday to you brother",number  )
//         }

        
//         let show=happy();
//         console.log(show)
//     }
    
// })
// console.log(channa);
const isOdd=number=>{
    return number % 2 !== 0;
}
const ans=number.filter(isOdd)
console.log(ans)