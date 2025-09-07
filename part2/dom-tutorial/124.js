
// console.log("script start !!!!!")
// const allButtons = document.querySelectorAll(".my-buttons button");

// allButtons.forEach((button)=>{
//     button.addEventListener("click", (e)=>{
//         let num = 0;
//         for(let i = 0; i<= 1000000000; i++){
//             num += i;
//         }
//         console.log(e.currentTarget.textContent, num);
//     })
// })

// let outerVar = 0;
// for(let i = 0; i<= 100000000; i++){
//     outerVar += i;
// }
// console.log("value of outer variable is ", outerVar);
// console.log("script end !!!!!")
// const allButtons=document.querySelectorAll(".my-buttons button");
// allButtons.forEach((button)=>{
//     button.addEventListener("click",(e)=>{
//         // for taking time to show
//         let num=0;
//         for(let i=0;i<=100000000;i++){
//             num+=i;
//         }
//         console.log(e.currentTarget.textContent,num);
//     })
// })
// let outerVar=0;
// for(let i=0;i<=100000000;i++){
//     outerVar+=i;
// }
// console.log(outerVar)

const allButtons=document.querySelectorAll(".my-buttons button");
allButtons.forEach(button=>{
    button.addEventListener('click',(e)=>{
        e.target.style.backgroundColor="yellow";
        e.target.style.color="#333";
    })
})



// API---------->Application program interfaace