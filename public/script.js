// Fetch and render tasks
function loadTasks() {
  fetch("/tasks")
    .then(res => res.json())
    .then(tasks => {
      const list = document.getElementById("taskList");
      list.innerHTML = "";
      tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
          <span>${task.title}</span>
          <button class="delete-btn" onclick="deleteTask(${task.id})">✖</button>
        `;
        list.appendChild(li);
      });
    });
}

// Delete a task
function deleteTask(id) {
  fetch(`/delete/${id}`, { method: "DELETE" })
    .then(res => res.json())
    .then(() => loadTasks());
}

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);
