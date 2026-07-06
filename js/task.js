// ====================================
// TaskFlow Task Management
// ====================================

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

// Add Task

function addTask(){

    const title=document.getElementById("taskTitle").value.trim();

    const description=document.getElementById("taskDescription").value.trim();

    if(title===""){

        alert("Enter Task Title");

        return;

    }

    tasks.push({

        title:title,

        description:description,

        completed:false

    });

    saveTasks();

    document.getElementById("taskTitle").value="";
    document.getElementById("taskDescription").value="";

    displayTasks();

}

// Save

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// Display

function displayTasks(){

    let output="";

    tasks.forEach((task,index)=>{

        output+=`

<div class="task-card">

<div class="d-flex justify-content-between">

<div>

<h5 class="${task.completed ? "completed" : ""}">

${task.title}

</h5>

<p>

${task.description}

</p>

</div>

<div>

<button class="btn btn-success btn-sm me-1"
onclick="completeTask(${index})">

<i class="bi bi-check-lg"></i>

</button>

<button class="btn btn-info btn-sm me-1"
onclick="editTask(${index})">

<i class="bi bi-pencil"></i>

</button>

<button class="btn btn-danger btn-sm"
onclick="deleteTask(${index})">

<i class="bi bi-trash"></i>

</button>

</div>

</div>

</div>

`;

    });

    document.getElementById("taskList").innerHTML=output;

    updateStats();

}

// Complete

function completeTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    displayTasks();

}

// Delete

function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

        displayTasks();

    }

}

// Edit

function editTask(index){

    let newTitle=prompt("Edit Task",tasks[index].title);

    if(newTitle!=null && newTitle.trim()!==""){

        tasks[index].title=newTitle;

        saveTasks();

        displayTasks();

    }

}

// Search

function searchTask(){

    let input=document.getElementById("search").value.toLowerCase();

    let cards=document.querySelectorAll(".task-card");

    cards.forEach(card=>{

        if(card.innerText.toLowerCase().includes(input))

            card.style.display="block";

        else

            card.style.display="none";

    });

}

// Statistics

function updateStats(){

    let total=tasks.length;

    let completed=tasks.filter(task=>task.completed).length;

    let pending=total-completed;

    document.getElementById("totalTasks").innerText=total;

    document.getElementById("completedTasks").innerText=completed;

    document.getElementById("pendingTasks").innerText=pending;

}