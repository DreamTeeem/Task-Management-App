
let tasks = [];


const taskForm = document.getElementById("task-form");
const taskName = document.getElementById("task-name");
const taskCategory = document.getElementById("task-category");
const taskDeadline = document.getElementById("task-deadline");
const taskStatus = document.getElementById("task-status");
const taskList = document.getElementById("task-list");
const filterCategory = document.getElementById("filter-category");
const filterStatus = document.getElementById("filter-status");


function addTask() {
const newTask = {
    name: taskName.value,
    category: taskCategory.value,
    deadline: taskDeadline.value,
    status: taskStatus.value
  };

  tasks.push(newTask);
}


function displayTasks() {
     checkOverdueTasks();

     taskList.innerHTML = "";
const filteredTasks = filterTasks();

     filteredTasks.forEach(function(task) {
const index = tasks.indexOf(task);
const listItem = document.createElement("li");

    listItem.textContent =
      task.name + " | " +
      task.category + " | " +
      task.deadline + " | " +
      task.status;

const statusDropdown = document.createElement("select");


statusDropdown.innerHTML = `
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
  <option value="Overdue" disabled>Overdue</option>
`;


statusDropdown.value = task.status;

statusDropdown.addEventListener("change", function() {
  updateTaskStatus(index, statusDropdown.value);
});

listItem.appendChild(statusDropdown);

    taskList.appendChild(listItem);
  });
}

function checkOverdueTasks() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  tasks.forEach(function(task) {
    const deadline = new Date(task.deadline + "T00:00:00");

    if (deadline < today && task.status !== "Completed") {
      task.status = "Overdue";
    }
  });
}


function filterTasks() {
  const selectedCategory = filterCategory.value;
  const selectedStatus = filterStatus.value;

  return tasks.filter(function(task) {
    const matchesCategory =
      selectedCategory === "All" ||
      task.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" ||
      task.status === selectedStatus;

    return matchesCategory && matchesStatus;
  });
}



taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  addTask();
  displayTasks();
  console.log(tasks);
});


function updateTaskStatus(index, newStatus) {
  tasks[index].status = newStatus;

  displayTasks();
}


filterCategory.addEventListener("change", function() {
  displayTasks();
});

filterStatus.addEventListener("change", function() {
  displayTasks();
});
