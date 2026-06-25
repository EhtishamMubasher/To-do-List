const todoform = document.querySelector("#todo-form");
const todoinput = document.querySelector("#todo-input");
const todolist = document.querySelector("#todo-list");

todoform.addEventListener("submit", function (event) {
  event.preventDefault();

  const todo = todoinput.value;

  if (todo.trim() === "") {
    alert("Please Enter Task");
    return;
  }
  const newtodo = document.createElement("li");
  newtodo.innerText = todo + "";

  const deletebtn = document.createElement("button");
  deletebtn.innerText = "Delete";
  deletebtn.addEventListener("click", function () {
    newtodo.remove();
  });

  newtodo.appendChild(deletebtn);

  console.log(newtodo);
  todolist.appendChild(newtodo);
  todoinput.value = "";
});
