// understand callback

// function myFunc(callback) {
//   console.log("Function is doing task 1 ");
//   callback();
// }

// myFunc(() => {
//   console.log("function is doing task 2");
// });

// function getTwoNumbersAndAdd(number1, number2, onSuccess, onFailure) {
//   if (typeof number1 === "number" && typeof number2 === "number") {
//     onSuccess(number1, number2);
//   } else {
//     onFailure();
//   }
// }

// function addTwoNumbers(num1, num2) {
//   console.log(num1 + num2);
// }

// function onFail(){
//     console.log("Wrong data type");
//     console.log("please pass numbers only")
// }
// getTwoNumbersAndAdd(4, 4,addTwoNumbers, onFail);
function addTwoNum(num1,num2,onSuccess,onFail){
        if(typeof num1==="number" && typeof num2==="number"){
          onSuccess(num1,num2);
        }else{
          onFail()
        }
}
addTwoNum(10,6,(number1,number2)=>{
  console.log(number1 + number2)
}),()=>{
  console.log("wrong ata type")
}