
document.addEventListener('DOMContentLoaded' ,() =>{
const todoInput = document.getElementById("todo-input");
const addTaskBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => renderTask(task));

addTaskBtn.addEventListener('click',() => {
    const Tasktext = todoInput.value.trim();
    
    if(Tasktext === "") return; // if there is nothing written then nothing will be added
    
    const newTask = {
        id: Date.now(),
        text: Tasktext,
        completed : false
    }
    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    todoInput.value = ""; // clear input 
})

function saveTasks(){
    localStorage.setItem('tasks' , JSON.stringify(tasks));
}

function renderTask(task){
const li = document.createElement('li');
if(task.completed) li.classList.add("completed");
li.setAttribute('data-id' , task.id);
li.innerHTML= `
<span>${task.text}</span>
<button> Delete </button>
`;

li.addEventListener('click' ,(e)=>{
    if(e.target.tagName === 'BUTTON') return;
    task.completed = !task.completed;
    task.classList.toggle('completed');
    saveTasks();
});

li.querySelector('button').addEventListener('click' , (e) =>{
   e.stopPropagation(); 
   tasks = tasks.filter(t => t.id !== task.id);
   li.remove();
   saveTasks();
})

todoList.appendChild(li);
}

})



