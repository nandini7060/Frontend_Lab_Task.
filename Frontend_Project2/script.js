

let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

let tasks = [];

if (Array.isArray(savedTasks)) {

    tasks = savedTasks.filter(function(task) {

        return task &&
               typeof task.name === "string" &&
               task.name.trim() !== "";

    });

}
saveTasks();
function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();
 if (taskName === "") {

        alert("Please enter a task!");

        return;

    }

let newTask = {

        name: taskName,

        completed: false

    };
 tasks.push(newTask);


    saveTasks();

    input.value = "";

    displayTasks();

}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    let emptyMessage = document.getElementById("emptyMessage");


 
    taskList.innerHTML = "";


   
    if (tasks.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

 tasks.forEach(function(task, index) {

        let li = document.createElement("li");

     let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

  checkbox.addEventListener("change", function() {

            tasks[index].completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


 let span = document.createElement("span");

        span.textContent = task.name;


     
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";


      
        deleteButton.addEventListener("click", function() {

            tasks.splice(index, 1);

            saveTasks();

            displayTasks();

        });
    if (task.completed) {

            li.classList.add("completed");

        }
       li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });
 updateProgress();

}

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function updateProgress() {

    let total = tasks.length;

    let completed = 0;


    // Count completed tasks
    tasks.forEach(function(task) {

        if (task.completed) {

            completed++;

        }

    });
   let remaining = total - completed;
    let percentage = 0;

    if (total > 0) {

        percentage = Math.round((completed / total) * 100);

    }
document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("progressText").textContent =
        percentage + "%";


   
    updateStudyGoals(completed, remaining);

}
function updateStudyGoals(completed, remaining) {

    let completedList =
        document.getElementById("completedList");

    let remainingList =
        document.getElementById("remainingList");
  completedList.innerHTML = "";

    remainingList.innerHTML = "";
tasks.forEach(function(task) {

        let li = document.createElement("li");

        li.textContent = task.name;


        if (task.completed) {

            completedList.appendChild(li);

        } else {

            remainingList.appendChild(li);

        }

    });

 document.getElementById("goalCompletedCount").textContent =
        completed;

    document.getElementById("goalRemainingCount").textContent =
        remaining;

}
let timeSelects = document.querySelectorAll(".timeSlot");
let subjectSelects = document.querySelectorAll(".subject");

let savedTimetable =
    JSON.parse(localStorage.getItem("timetable")) || [];

timeSelects.forEach(function(time, index) {

    if (savedTimetable[index]) {

        time.value = savedTimetable[index].time;

        subjectSelects[index].value =
            savedTimetable[index].subject;

    }

});
function saveTimetable() {

    let timetable = [];
    timeSelects.forEach(function(time, index) {

        let entry = {

            time: time.value,

            subject: subjectSelects[index].value

        };

        timetable.push(entry);

    });
  localStorage.setItem(
        "timetable",
        JSON.stringify(timetable)
    );

}
timeSelects.forEach(function(time) {

    time.addEventListener("change", saveTimetable);

});
subjectSelects.forEach(function(subject) {

    subject.addEventListener("change", saveTimetable);

});
displayTasks();

