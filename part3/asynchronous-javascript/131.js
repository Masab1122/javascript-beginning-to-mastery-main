// setInterval
// console.log("script start");
// setInterval(() => {
//   console.log();
//   console.log(Math.floor(Math.random()));
// }, 500000);
// console.log("script end");
// const body = document.body;
// const button = document.querySelector("button");
// const intervalId = setInterval(() => {
//   const red = Math.floor(Math.random() * 256);
//   const green = Math.floor(Math.random() * 256);
//   const blue = Math.floor(Math.random() * 256);
//   const rgb = `rgb(${red},${green}, ${blue})`;
//   body.style.background = rgb;
// }, 1000);

// button.addEventListener("click", () => {
//   clearInterval(intervalId);
//   button.textContent = body.style.background;
// });

// console.log(intervalId);
// const body=document.body;
// const button=document.querySelector("button");
// const intervalId=setInterval(()=>{
//   const red=Math.floor(Math.random()*256)
//   const green=Math.floor(Math.random()*256)
//   const blue=Math.floor(Math.random()*256)
//   const rgb=`rgb(${red},${green},${blue})`
//   body.style.background=rgb;
// },1000);
// button.addEventListener("click",()=>{
//   clearInterval(intervalId);
//   button.textContent=body.style.background;
// })
// console.log(intervalId)
function getLocation(){
    try{
        navigator.geolocation.getCurrentPosition(showPosition);
    }catch{
        x.innerHTML=err;
    }
}
function showPosition(position){
    x.innerHTML="Latitude:"+position.coords.latitude  + "<br>Longitude:" + position.coords.longitude;
}