
let task = "";
let isStored = false;
let editedTask = null;

const input = document.getElementById("input");
const addButton = document.getElementById("add");
const taskContainer = document.getElementById("tasks");

addButton.addEventListener("click", function () {
    task = input.value.trim();

    if (task === "") return;

    if (isStored) {
        editedTask.textContent = task;
        isStored = false;
        editedTask = null;
    } else {
        const newElement = document.createElement("div");
        newElement.classList.add("added-tasks", "another-class");

        const text = document.createElement("span");
        text.classList.add("task-text");
        text.textContent = task;

        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        checkBox.classList.add("checkBox");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete");

        newElement.append(text, checkBox, editBtn, deleteBtn);
        taskContainer.appendChild(newElement);
    }

    input.value = "";
});

taskContainer.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete")) {
        event.target.parentElement.remove();
        isStored = false;
        editedTask = null;
    }

    if (event.target.classList.contains("edit")) {
        editedTask = event.target.parentElement.querySelector(".task-text");

        input.value = editedTask.textContent;
        isStored = true;
    }
});
