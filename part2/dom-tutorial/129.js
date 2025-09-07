// // project using event delegation..
// const todoForm = document.querySelector(".form-todo");
// const todoInput = document.querySelector(".form-todo input[type='text']");
// const todoList = document.querySelector(".todo-list");

// todoForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const newTodoText = todoInput.value;
//   const newLi = document.createElement("li");
//   const newLiInnerHtml = `
//         <span class="text">${newTodoText}</span>
//         <div class="todo-buttons">
//             <button class="todo-btn done">Done</button>
//             <button class="todo-btn remove">Remove</button>
//         </div>`;
//   newLi.innerHTML = newLiInnerHtml;
//   todoList.append(newLi);
//   todoInput.value = "";
// });

// todoList.addEventListener("click", (e) => {
//   // check if user clicked on done button
//   if (e.target.classList.contains("remove")) {
//     const targetedLi = e.target.parentNode.parentNode;
//     targetedLi.remove();
//   }
//   if (e.target.classList.contains("done")) {
//     const liSpan = e.target.parentNode.previousElementSibling;
//     liSpan.style.textDecoration = "line-through";
//   }
// });

// const todoForm=document.querySelector(".form-todo");
// const formInput=document.querySelector(".form-todo input[type='text']");
// const todoList=document.querySelector(".todo-list");

// todoForm.addEventListener("submit",(e)=>{
//   e.preventDefault();
//   const newTodoText=formInput.value;
//   const newLi=document.createElement("li");
//   const newLiInnerHtml=`
//         <span class="text">${newTodoText}</span>
//         <div class="todo-buttons">
//             <button class="todo-btn done">Done</button>
//             <button class="todo-btn remove">Remove</button>
//         </div>
//   `
//   newLi.innerHTML=newLiInnerHtml;
//   todoList.append(newLi);
//   formInput.value='';
// })

// todoList.addEventListener("click",(e)=>{
//   if(e.target.classList.contains("remove")){
//       const targetedLi=e.target.parentNode.parentNode;
//       targetedLi.remove();
//   }
//   if(e.target.classList.contains("done")){
//     const liSpan=e.target.parentNode.previousElementSibling;
//     liSpan.style.textDecoration="line-through";
//   }
// })
// console.log(x);
// let x="lala";
