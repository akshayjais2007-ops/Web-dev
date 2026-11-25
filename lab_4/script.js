const form = document.getElementById("todoForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const dateInput = document.getElementById("date");
const taskList = document.getElementById("listTodo");
const taskCount = document.getElementById("taskCount");
const feedback = document.getElementById("feedback");
const filterButtons = document.querySelectorAll(".filter-button");

let todos = [];
let currentFilter = "all";
let nextId = 1;

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    titleInput.setCustomValidity(title ? "" : "Please enter a task.");
    if (!form.reportValidity()) {
        return;
    }

    todos.push({
        id: nextId++,
        title,
        description: descriptionInput.value.trim(),
        date: dateInput.value,
        completed: false
    });

    form.reset();
    feedback.textContent = "Task added. Nice work!";
    renderTodos();
    titleInput.focus();
});

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;
        filterButtons.forEach(function(filterButton) {
            const isSelected = filterButton === button;
            filterButton.classList.toggle("active", isSelected);
            filterButton.setAttribute("aria-pressed", String(isSelected));
        });
        feedback.textContent = "";
        renderTodos();
    });
});

function renderTodos() {
    const remaining = todos.filter(function(todo) {
        return !todo.completed;
    }).length;
    taskCount.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
    taskList.replaceChildren();

    const visibleTodos = todos.filter(function(todo) {
        if (currentFilter === "active") {
            return !todo.completed;
        }
        if (currentFilter === "completed") {
            return todo.completed;
        }
        return true;
    });

    if (visibleTodos.length === 0) {
        const emptyState = document.createElement("li");
        emptyState.className = "empty-state";
        emptyState.textContent = todos.length === 0
            ? "No tasks yet. Add one above to get started!"
            : currentFilter === "completed"
                ? "No completed tasks yet. Check one off when you finish it."
                : "All done! There are no tasks left to do.";
        taskList.append(emptyState);
        return;
    }

    visibleTodos.forEach(function(todo) {
        const item = document.createElement("li");
        item.className = "task-item" + (todo.completed ? " completed" : "");

        const checkbox = document.createElement("input");
        checkbox.className = "task-checkbox";
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", "Mark " + todo.title + " as " + (todo.completed ? "to do" : "done"));
        checkbox.addEventListener("change", function() {
            todo.completed = checkbox.checked;
            feedback.textContent = todo.completed ? "Task completed. Great job!" : "Task marked as to do.";
            renderTodos();
        });

        const content = document.createElement("div");
        content.className = "task-content";

        const title = document.createElement("p");
        title.className = "task-title";
        title.textContent = todo.title;
        content.append(title);

        if (todo.description) {
            const description = document.createElement("p");
            description.className = "task-description";
            description.textContent = todo.description;
            content.append(description);
        }

        if (todo.date) {
            const date = document.createElement("time");
            date.className = "task-date";
            date.dateTime = todo.date;
            date.textContent = "Due " + todo.date;
            content.append(date);
        }

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + todo.title);
        deleteButton.addEventListener("click", function() {
            todos = todos.filter(function(task) {
                return task.id !== todo.id;
            });
            feedback.textContent = "Task deleted.";
            renderTodos();
        });

        item.append(checkbox, content, deleteButton);
        taskList.append(item);
    });
}

renderTodos();