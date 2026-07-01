// Form
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const taskContainer = document.getElementById("taskContainer");
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const taskName = taskInput.value.trim();

  if (taskName === "") {
    alert("Please enter a task");
    return;
  }

  const taskCard = document.createElement("div");
  taskCard.classList.add("task");

  taskCard.setAttribute("data-status", "pending");
  taskCard.setAttribute("data-category", category.value);

  const title = document.createElement("h3");
  const text = document.createTextNode(taskName);
  title.appendChild(text);

  const buttonBox = document.createElement("div");

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.classList.add("edit");

  const completeBtn = document.createElement("button");
  completeBtn.innerText = "Complete";
  completeBtn.classList.add("complete");

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.classList.add("delete");

  buttonBox.append(editBtn, completeBtn, deleteBtn);

  taskCard.append(title, buttonBox);

  taskContainer.appendChild(taskCard);

  taskInput.value = "";
});

taskContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();
  }

  if (e.target.classList.contains("complete")) {
    const task = e.target.parentElement.parentElement;

    task.style.background = "lightgreen";

    task.setAttribute("data-status", "completed");
  }

  if (e.target.classList.contains("edit")) {
    const task = e.target.parentElement.parentElement;

    const message = document.createElement("p");
    message.innerText = "Editing...";
    task.before(message);

    const line = document.createElement("hr");
    task.after(line);

    const title = task.querySelector("h3");

    const oldText = title.innerText;

    const input = document.createElement("input");
    input.type = "text";
    input.value = oldText;

    title.replaceWith(input);

    input.focus();

    input.addEventListener("blur", function () {
      const newTitle = document.createElement("h3");
      newTitle.innerText = input.value;

      input.replaceWith(newTitle);

      message.remove();
      line.remove();
    });
  }
});
