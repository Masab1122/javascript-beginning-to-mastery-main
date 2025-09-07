const URL = "https://jsonplaceholder.typicode.com/posts";
// const xhr = new XMLHttpRequest();
// console.log(xhr);
// step1
// console.log(xhr.readyState);
// xhr.open("GET",URL);
// console.log(xhr.readyState);
// xhr.onreadystatechange = function(){
//     // console.log(xhr.readyState);
//     if(xhr.readyState === 4){
//         console.log(xhr)
//         const response = xhr.response;
//         const data = JSON.parse(response);
//         console.log(typeof data);
//     }
// }

// xhr.onload = function(){
//     const response = xhr.response;
//     const data = JSON.parse(response);
//     console.log(data);
// }

// xhr.send();
// const xhr=new XMLHttpRequest();
// console.log(xhr)
// console.log(xhr.readyState)
// xhr.open("GET",URL);
// console.log(xhr.readyState)
// xhr.onreadystatechange=function(){
//     // console.log(xhr)
//     if(xhr.readyState===4){
//         // console.log(xhr);
        
//     }
// }

// xhr.onload=function(){
//     const response=xhr.response;
//     const data=JSON.parse(response);
//     console.log(data);
//     console.log(typeof data);
    
// }
// xhr.send()

// second try 
const xhr=new XMLHttpRequest();
// console.log(xhr.readyState)
xhr.open("GET",URL);
// xhr.onreadystatechange=function(){
//     console.log(xhr.readyState)
//     if(xhr.readyState===4){
//         console.log(xhr)
//         const response=xhr.response;
//         const data=JSON.parse(response);
//         console.log(data);
//     }
// }
xhr.onload=function(){
    const response=xhr.response;
    const data=JSON.parse(response)
    console.log(data)
}

xhr.send();