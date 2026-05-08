function addTask(){

let input = document.getElementById("taskInput");
let priority = document.getElementById("priority").value;

let text = input.value.trim();

if(text === ""){
alert("Enter a task");
return;
}

let date = new Date().toLocaleDateString();

let li = document.createElement("li");

li.innerHTML = `

<div class="task-top">

<div class="task-left">

<input type="checkbox" onclick="toggleTask(this)">

<span class="task-text">${text}</span>

</div>

<span class="priority ${priority.toLowerCase()}">${priority}</span>

</div>

<small>Added: ${date}</small>

<div class="task-buttons">

<button onclick="editTask(this)">Edit</button>
<button onclick="deleteTask(this)">Delete</button>

</div>

`;

document.getElementById("taskList").appendChild(li);

input.value="";

saveTasks();
updateCount();
updateProgress();

}

function deleteTask(btn){

btn.parentElement.parentElement.remove();

saveTasks();
updateCount();
updateProgress();

}

function editTask(btn){

let li = btn.parentElement.parentElement;

let span = li.querySelector(".task-text");

let newText = prompt("Edit task:", span.innerText);

if(newText){
span.innerText = newText;
saveTasks();
}

}

function toggleTask(checkbox){

let text = checkbox.parentElement.querySelector(".task-text");

text.classList.toggle("completed");

saveTasks();
updateProgress();

}

function clearAll(){

document.getElementById("taskList").innerHTML="";

localStorage.removeItem("tasks");

updateCount();
updateProgress();

}

function updateCount(){

let tasks = document.querySelectorAll("#taskList li").length;

document.getElementById("taskCount").innerText =
"Total Tasks: " + tasks;

}

function updateProgress(){

let tasks = document.querySelectorAll("#taskList li").length;

let completed = document.querySelectorAll(".completed").length;

let percent = tasks === 0 ? 0 : (completed / tasks) * 100;

document.getElementById("progressBar").style.width = percent + "%";

}

function saveTasks(){

localStorage.setItem(
"tasks",
document.getElementById("taskList").innerHTML
);

}

function loadTasks(){

let saved = localStorage.getItem("tasks");

if(saved){
document.getElementById("taskList").innerHTML = saved;
}

updateCount();
updateProgress();

}

function searchTasks(){

let input = document.getElementById("searchTask").value.toLowerCase();

let tasks = document.querySelectorAll("#taskList li");

tasks.forEach(task => {

let text = task.innerText.toLowerCase();

task.style.display = text.includes(input) ? "block" : "none";

});

}

document.getElementById("taskInput").addEventListener("keypress",function(e){

if(e.key==="Enter"){
addTask();
}

});

loadTasks();