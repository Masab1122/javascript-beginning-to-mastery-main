// Promise.resolve
// Promise chaining

// const myPromise = Promise.resolve(5);
// Promise.resolve(5).then(value=>{
//   console.log(value);
// })


// then()
// then method hamesha promise return karta hai


// function myPromise(){
//   return new Promise((resolve, reject)=>{
//     resolve("foo");
//   })
// }

// myPromise()
//   .then((value)=>{
//     console.log(value);
//     value += "bar";
//     return value
// here new promise is returning
//   })
//   .then((value) =>{
//     console.log(value);
//     value += "baaz";
//     return value;
//   })
//   .then(value=>{
//     console.log(value);
//   })
// In JavaScript promises, the .then() method is used to specify what should happen when a promise is successfully resolved. It allows you to define a callback function that will be executed when the asynchronous operation represented by the promise completes successfully, typically returning some data.

// const myPromise=Promise.resolve(5);
// myPromise.then(value=>{
//   console.log(value);
// })
function promiseChainning(){
  return new Promise((resolve,reject)=>{
    resolve("Hello");
  })
}
promiseChainning().then((value)=>{
  console.log(value);
  value+=" world";
  return value;
})
.then((value)=>{
  console.log(value);
})