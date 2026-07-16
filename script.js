var tasks = [];
var currentFilter = "all";

var taskInput = document.getElementById("taskInput");

var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");

var filterButtons = document.querySelectorAll(".filterBtn");


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});


filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
   
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    
    btn.classList.add("active");

    currentFilter = btn.getAttribute("data-filter");
    renderTasks();
  });
});

function addTask() {
  var taskText = taskInput.value.trim();


  if (taskText === "") {
    return;
  }

  tasks.push({
    text: taskText,
    completed: false
  });

  taskInput.value = "";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function editTask(index) {
  
    var newText = prompt("Edit your task:", tasks[index].text);

  
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}


function getFilteredTasks() {
  if (currentFilter === "completed") {
    return tasks.filter(function (task) {
      return task.completed;
    });
  }
   else {
    return tasks;
  }
}


function renderTasks() {
  taskList.innerHTML = "";

  var visibleTasks = getFilteredTasks();

  for (var i = 0; i < visibleTasks.length; i++) {
    var task = visibleTasks[i];

   
    var realIndex = tasks.indexOf(task);

    var li = document.createElement("li");

    if (task.completed) {
      li.className = "completed";
    }

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", (function (index) {
      return function () {
        toggleTask(index);
      };
    })(realIndex));

    var span = document.createElement("span");
    span.textContent = task.text;

    var editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "editBtn";
    editButton.addEventListener("click", (function (index) {
      return function () {
        editTask(index);
      };
    })(realIndex));

    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "deleteBtn";
    deleteButton.addEventListener("click", (function (index) {
      return function () {
        deleteTask(index);
      };
    })(realIndex));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  }
}

renderTasks();