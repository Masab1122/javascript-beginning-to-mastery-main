// // Promise
// console.log("script start");
// const bucket = ['coffee', 'chips','vegetables','salt','rice'];



// const friedRicePromise = new Promise((resolve,reject)=>{
//     if(bucket.includes("vegetables")&& bucket.includes("salt") && bucket.includes("rice")){
//         resolve({value:"friedrice"});
//     }else{
//         reject("could not do it");
//     }
// })

// // produce 



// // consume 
// // how to consume 

// friedRicePromise.then(
//     // jab promise resolve hoga 
//     (myfriedRice)=>{
//     console.log("lets eat ", myfriedRice);
//     }
//     ).catch(
//     (error)=>{
//         console.log(error)
//     })


// setTimeout(()=>{
//     console.log("hello from settimeout")
// },0)

// for(let i = 0; i <=100; i++){
//     console.log(Math.random(), i);
// }

// console.log("script end!!!!")
const bucket=["vegetables","chips","rice","salt"];
const friedRicePromise=new Promise((resolve,reject)=>{
    if(bucket.includes("vegetables") && bucket.includes("rice") && bucket.includes("salt")){
        resolve("fried rice is ready")
    }else{
        reject(new Error("Something missing from bucket"))
    }
})
friedRicePromise.then(
    (myfriedRice)=>{
        console.log(myfriedRice)
    }
    // (error)=>{
    //     console.log(error)
    // }
).catch((error)=>{console.log(error)})
// Promises are a way to handle asynchronous operations in JavaScript. They are like a written agreement or a guarantee that a task will be completed in the future, either successfully with a result or unsuccessfully with an error. Promises provide a structured and more readable way to work with asynchronous code.
