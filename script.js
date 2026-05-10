let currentUser = null;
let filter = "all";

// LOGIN
function login() {
  const username = document.getElementById("username").value;

  if (!username) {
    alert("Enter username");
    return;
  }

  currentUser = username;
  localStorage.setItem("currentUser", username);

  document.getElementById("auth").style.display = "none";
  document.getElementById("todoSection").style.display = "block";

  document.getElementById("welcome").innerText = "Welcome, " + username + " 👋";

  loadTasks();
}

// LOAD USER
window.onload = function () {
  const savedUser = localStorage.getItem("currentUser");

  if (savedUser) {
    currentUser = savedUser;

    document.getElementById("auth").style.display = "none";
    document.getElementById("todoSection").style.display = "block";

    document.getElementById("welcome").innerText = "Welcome, " + savedUser + " 👋";

    loadTasks();
  }
};

// ADD TASK
function addTask() {
  const task = document.getElementById("taskInput").value;
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!task) return;

  let tasks = JSON.parse(localStorage.getItem(currentUser)) || [];

  tasks.push({
    text: task,
    completed: false,
    priority: priority,
    dueDate: dueDate
  });

  localStorage.setItem(currentUser, JSON.stringify(tasks));

  document.getElementById("taskInput").value = "";
  loadTasks();
}

// FILTER
function filterTasks(type) {
  filter = type;
  loadTasks();
}

// LOAD TASKS
function loadTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem(currentUser)) || [];

  // Move completed tasks to bottom
  tasks.sort((a, b) => a.completed - b.completed);

  let searchInput = document.getElementById("search");
  let search = searchInput ? searchInput.value.toLowerCase() : "";

  let count = 0;

  tasks.forEach((t, index) => {

    if (filter === "completed" && !t.completed) return;
    if (filter === "pending" && t.completed) return;

    if (!t.text.toLowerCase().includes(search)) return;

    count++;

    const li = document.createElement("li");

    // Completed style
    li.style.textDecoration = t.completed ? "line-through" : "none";
    li.style.color = t.completed ? "gray" : "black";
    if (t.completed) li.style.opacity = "0.6";

    // Priority color
    if (t.priority === "High") li.style.borderLeft = "5px solid red";
    if (t.priority === "Medium") li.style.borderLeft = "5px solid orange";
    if (t.priority === "Low") li.style.borderLeft = "5px solid green";

    // Days left logic
    let daysLeft = "";
    if (t.dueDate) {
      const today = new Date();
      const due = new Date(t.dueDate);

      const diffTime = due - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 0) {
        daysLeft = diffDays + " days left";
      } else if (diffDays === 0) {
        daysLeft = "Due today";
      } else {
        daysLeft = "Overdue";
      }
    }

    li.innerHTML = `
      <b>${t.text}</b><br>
      Priority: ${t.priority}<br>
      Due: ${t.dueDate || "No date"} (${daysLeft})<br>
      <button onclick="toggleTask(${index})">✔</button>
      <button onclick="editTask(${index})">✏️</button>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    taskList.appendChild(li);
  });

  document.getElementById("count").innerText = count;
}

// TOGGLE
function toggleTask(index) {
  let tasks = JSON.parse(localStorage.getItem(currentUser));
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem(currentUser, JSON.stringify(tasks));
  loadTasks();
}

// DELETE
function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem(currentUser));
  tasks.splice(index, 1);
  localStorage.setItem(currentUser, JSON.stringify(tasks));
  loadTasks();
}

// EDIT
function editTask(index) {
  let tasks = JSON.parse(localStorage.getItem(currentUser));

  let newText = prompt("Edit task:", tasks[index].text);

  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText;
    localStorage.setItem(currentUser, JSON.stringify(tasks));
    loadTasks();
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  location.reload();
}