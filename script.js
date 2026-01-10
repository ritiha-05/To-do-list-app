const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const historyList = document.getElementById("historyList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const taskSpan = document.createElement("span");
    taskSpan.className = "task-text";
    taskSpan.textContent = taskText;

    const dateSpan = document.createElement("span");
    dateSpan.className = "task-date";
    dateSpan.textContent = taskDate ? `Due: ${taskDate}` : "No date";

    taskInfo.appendChild(taskSpan);
    taskInfo.appendChild(dateSpan);

    taskInfo.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", () => {
        addToHistory(taskText, dateSpan.textContent);
        li.remove();
    });

    li.appendChild(taskInfo);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
}

function addToHistory(text, dateText) {
    const historyItem = document.createElement("li");
    historyItem.textContent = `${text} (${dateText})`;
    historyList.appendChild(historyItem);
}

