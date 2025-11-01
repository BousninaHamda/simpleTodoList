const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];

addBtn.addEventListener("click", addTask);
filterBtns.forEach((btn) => btn.addEventListener("click", filterTasks));

function addTask() {
  if (taskInput.value.trim() === "") return;

  tasks.push({
    id: Date.now(),
    text: taskInput.value,
    completed: false,
  });

  taskInput.value = "";
  renderTasks();
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  tasks
    .filter((t) =>
      filter === "all"
        ? true
        : filter === "completed"
        ? t.completed
        : !t.completed
    )
    .forEach((task) => {
      const li = document.createElement("li");
      li.className = `task ${task.completed ? "completed" : ""}`;
      li.innerHTML = `
        <span>${task.text}</span>
        <div class="actions">
          <button class="complete" onclick="toggleComplete(${task.id})">✔</button>
          <button class="edit" onclick="editTask(${task.id})">✏</button>
          <button class="delete" onclick="deleteTask(${task.id})">🗑</button>
        </div>
      `;
      taskList.appendChild(li);
    });
}

function toggleComplete(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  renderTasks(getActiveFilter());
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks(getActiveFilter());
}

function editTask(id) {
  const newText = prompt("Edit task:");
  tasks = tasks.map((t) =>
    t.id === id && newText ? { ...t, text: newText } : t
  );
  renderTasks(getActiveFilter());
}

function filterTasks(e) {
  filterBtns.forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  renderTasks(e.target.dataset.filter);
}

function getActiveFilter() {
  return document.querySelector(".filter-btn.active").dataset.filter;
}
