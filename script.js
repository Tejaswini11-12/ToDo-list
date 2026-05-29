const input = document.getElementById("input");
const button= document.querySelector(".btn");
const taskList= document.querySelector(".tasks ul");

const all = document.getElementsByClassName("filterBtn")[0];
const completed = document.getElementsByClassName("filterBtn")[1];
const uncompleted = document.getElementsByClassName("filterBtn")[2];

const clearBtn = document.querySelector(".delbtn");

let tasks=[];
let filteredTasks = [];

function addTask(){
    const task = input.value;
        if(task){
            tasks.push(
                {
                    id: Date.now(),
                    text: task,
                    completed: false
                }
            );
            input.value="";
            renderTasks(tasks);
            saveTasks();
        }
}

function toggleTask(id){
    const task = tasks.find(function(t){
       return t.id === id;
     });
    if(task){
        task.completed = !task.completed;
        renderTasks(tasks);
        saveTasks();
    }
}

function deleteTask(id){
    tasks = tasks.filter(function(t){
        return t.id !== id;
    });
    renderTasks(tasks);
    saveTasks();
}

function updateTaskCounter(){
    const counter = tasks.filter(function(t){
        return !t.completed;
    });
    document.getElementById("task-count").textContent =  counter.length+ " tasks to do";
}

function renderTasks(list){
    taskList.innerHTML="";
    if(list.length===0){
        taskList.innerHTML="<li>Your to-do list is empty.</li>";
    }else{
        list.forEach(function(task){
            const li=document.createElement("li");
            li.innerHTML = `
                    <input type="checkbox" ${task.completed ? "checked" : ""}>
                    <span>${task.text}</span>
                    <button>Delete</button>`;
            taskList.appendChild(li);

                const checkbox = li.querySelector("input[type='checkbox']");
                checkbox.addEventListener("change",function(){
                    toggleTask(task.id);
                });

                const deleteBtn = li.querySelector("button");
                deleteBtn.addEventListener("click", function(){
                    deleteTask(task.id);
                });
        
        });
        
    }
    updateTaskCounter();
    saveTasks();
}
renderTasks(tasks);

function loadTasks() {

    const storedTasks = localStorage.getItem('tasks');

    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }

    renderTasks(tasks);
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

input.addEventListener("keydown", function(event){
    if (event.key=="Enter"){
        addTask();
    }
});

button.addEventListener("click", function(){
    addTask();
    
});

all.addEventListener("click", function(){
        filteredTasks = tasks;
        all.setAttribute("id","active");
        completed.removeAttribute("id");
        uncompleted.removeAttribute("id");
        renderTasks(filteredTasks);
});

completed.addEventListener("click", function(){
        filteredTasks = tasks.filter(function(t){
            return t.completed;
        })
        completed.setAttribute("id","active");
        all.removeAttribute("id");
        uncompleted.removeAttribute("id");
        renderTasks(filteredTasks);
});

uncompleted.addEventListener("click", function(){
        filteredTasks = tasks.filter(function(t){
            return !t.completed;
        })
        uncompleted.setAttribute("id","active");
        all.removeAttribute("id");
        completed.removeAttribute("id");
        renderTasks(filteredTasks);
});

clearBtn.addEventListener("click", function(){

    tasks = tasks.filter(function(t){
        return !t.completed;
    });

    filteredTasks = tasks;

    renderTasks(filteredTasks);
    updateTaskCounter();

});

document.addEventListener("DOMContentLoaded", loadTasks);