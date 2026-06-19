let profile = JSON.parse(localStorage.getItem("profile")) || {};

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let theme = localStorage.getItem("theme") || "light";

if(theme === "dark"){
    document.body.classList.add("dark");
}

displayProfile();
displayTasks();
displayNotes();
updateStats();

function saveProfile(){

    profile = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        role: document.getElementById("role").value
    };

    localStorage.setItem("profile", JSON.stringify(profile));

    displayProfile();
}

function displayProfile(){

    document.getElementById("profileDisplay").innerHTML =
    `
    <h3>User Profile</h3>
    Name: ${profile.name || ""}<br>
    Email: ${profile.email || ""}<br>
    Role: ${profile.role || ""}
    `;
}

function addTask(){

    let taskText = document.getElementById("taskInput").value;

    if(taskText === "") return;

    tasks.push({
        text: taskText,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskInput").value = "";

    displayTasks();
    updateStats();
}

function displayTasks(){

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
        ${task.text}

        <button onclick="completeTask(${index})">
        Complete
        </button>

        <button onclick="editTask(${index})">
        Edit
        </button>

        <button onclick="deleteTask(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);

    });

}

function completeTask(index){

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    updateStats();

}

function editTask(index){

    let newTask = prompt("Edit Task",tasks[index].text);

    if(newTask !== null){

        tasks[index].text = newTask;

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();

    }

}

function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    updateStats();

}

function addNote(){

    let note = document.getElementById("noteInput").value;

    if(note === "") return;

    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteInput").value = "";

    displayNotes();

    updateStats();

}

function displayNotes(){

    let list = document.getElementById("noteList");

    list.innerHTML = "";

    notes.forEach((note,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        ${note}

        <button onclick="deleteNote(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);

    });

}

function deleteNote(index){

    notes.splice(index,1);

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();

    updateStats();

}

function updateStats(){

    let completed = tasks.filter(task => task.completed).length;

    document.getElementById("totalTasks").innerText = tasks.length;

    document.getElementById("completedTasks").innerText = completed;

    document.getElementById("pendingTasks").innerText =
    tasks.length - completed;

    document.getElementById("totalNotes").innerText = notes.length;

}

document.getElementById("themeBtn").addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }

});