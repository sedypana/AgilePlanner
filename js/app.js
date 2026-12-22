
const tasks = JSON.parse(localStorage.getItem("agileTasks")) || [];

const modal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");
const addTaskBtn = document.getElementById("addTaskBtn");
const cancelBtn = document.getElementById("cancelBtn");

const statuses = ["backlog", "todo", "progress", "done"];

const priorityNames = {
    low: "Низкий приоритет",
    medium: "Средний приоритет",
    high: "Высокий приоритет"
};

function saveTasks() {
    localStorage.setItem("agileTasks", JSON.stringify(tasks));
}

function renderTasks() {
    statuses.forEach(status => {
        document.getElementById(status).innerHTML = "";
    });

    tasks.forEach((task, index) => {
        const card = document.createElement("div");
        card.className = "task";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "Без описания";

        const priority = document.createElement("span");
        priority.className = `priority ${task.priority}`;
        priority.textContent = priorityNames[task.priority];

        const controls = document.createElement("div");
        controls.className = "task-controls";

        const select = document.createElement("select");

        statuses.forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = {
                backlog: "Бэклог",
                todo: "К выполнению",
                progress: "В работе",
                done: "Готово"
            }[status];

            if (task.status === status) {
                option.selected = true;
            }

            select.appendChild(option);
        });

        select.addEventListener("change", () => {
            task.status = select.value;
            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        controls.append(select, deleteButton);
        card.append(title, description, priority, controls);

        document.getElementById(task.status).appendChild(card);
    });

    statuses.forEach(status => {
        document.getElementById(`${status}Count`).textContent =
            tasks.filter(task => task.status === status).length;
    });
}

addTaskBtn.addEventListener("click", () => {
    taskForm.reset();
    modal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value;
    const priority = document.getElementById("taskPriority").value;

    if (!title) return;

    tasks.push({
        title,
        description,
        priority,
        status: "backlog"
    });

    saveTasks();
    renderTasks();

    modal.classList.add("hidden");
    taskForm.reset();
});

renderTasks();
