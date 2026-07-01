const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = null;


// Save Tasks


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Update Counters


function updateCounters() {

    pendingCount.textContent =
        tasks.filter(task => !task.completed).length;

    completedCount.textContent =
        tasks.filter(task => task.completed).length;
}


// Render Tasks


function renderTasks() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-text">${task.text}</div>

            <div class="task-date">
                Added: ${task.added}
            </div>

            ${
                task.completed
                ? `<div class="task-date">
                        Completed: ${task.completedDate}
                   </div>`
                : ""
            }

            <div class="buttons">

                <button class="complete-btn">
                    ${
                        task.completed
                        ? '<i class="fa-solid fa-rotate-left"></i> Undo'
                        : '<i class="fa-solid fa-check"></i> Complete'
                    }
                </button>

                <button class="edit-btn">
                    <i class="fa-solid fa-pen"></i> Edit
                </button>

                <button class="delete-btn">
                    <i class="fa-solid fa-trash"></i> Delete
                </button>

            </div>
        `;

        // Complete / Undo

        li.querySelector(".complete-btn")
        .addEventListener("click", () => {

            task.completed = !task.completed;

            if(task.completed){
                task.completedDate =
                    new Date().toLocaleString();
            }else{
                task.completedDate = "";
            }

            saveTasks();
            renderTasks();
        });

        // Edit

        li.querySelector(".edit-btn")
        .addEventListener("click", () => {

            editIndex = index;

            editInput.value = task.text;

            editModal.style.display = "flex";

            editInput.focus();
        });

        // Delete

        li.querySelector(".delete-btn")
        .addEventListener("click", () => {

            if(confirm("Delete this task?")){

                tasks.splice(index,1);

                saveTasks();

                renderTasks();
            }

        });

        if(task.completed){
            completedList.appendChild(li);
        }else{
            pendingList.appendChild(li);
        }

    });

    updateCounters();

}


// Add Task


function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){

        alert("Please enter a task.");

        return;
    }

    tasks.push({

        text,

        completed:false,

        added:new Date().toLocaleString(),

        completedDate:""

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

}


// Save Edited Task


saveBtn.addEventListener("click",()=>{

    const updated = editInput.value.trim();

    if(updated===""){

        alert("Task cannot be empty.");

        return;
    }

    tasks[editIndex].text = updated;

    saveTasks();

    renderTasks();

    editModal.style.display="none";

});


// Cancel Editing


cancelBtn.addEventListener("click",()=>{

    editModal.style.display="none";

});

// Close modal when clicking outside

window.addEventListener("click",(e)=>{

    if(e.target===editModal){

        editModal.style.display="none";

    }

});


// Events


addTaskBtn.addEventListener("click",addTask);

taskInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTask();

    }

});


// Initial Load


renderTasks();