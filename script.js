let taskData = {};

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const columns = [todo, progress, done];

let dragElement = null;

// --- REUSABLE FUNCTIONS ---

/**
 * Creates a task DOM element and attaches necessary drag events.
 */
function createTaskElement(title, description) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = `
        <div draggable="true" class="task">
            <h2>${title}</h2>
            <p>${description}</p>
            <button>Delete</button>
        </div>`.trim();

    const taskElement = tempDiv.firstElementChild;

    taskElement.addEventListener("dragstart", () => {
        dragElement = taskElement;
    });

    taskElement.addEventListener("dragend", () => {
        dragElement = null;
    });

    const deleteBtn = taskElement.querySelector('button');
    deleteBtn.addEventListener('click', () => {
        taskElement.remove();
        updateAppState();
    });

    return taskElement;
}

/**
 * Syncs the current DOM state of all columns to localStorage and updates task counters.
 */
function updateAppState() {
    columns.forEach(col => {
        const tasks = col.querySelectorAll('.task');
        const count = col.querySelector('.right');

        taskData[col.id] = Array.from(tasks).map(t => ({
            title: t.querySelector('h2').textContent,
            description: t.querySelector('p').textContent
        }));

        if (count) {
            count.textContent = tasks.length;
        }
    });

    localStorage.setItem('taskData', JSON.stringify(taskData));
}

/**
 * Sets up drag-and-drop zone mechanics for a specific column.
 */
function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault(); 
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        if (dragElement) {
            column.appendChild(dragElement);
        }
        column.classList.remove("hover-over");
        updateAppState();
    });
}

// --- INITIALIZATION & CORE LOGIC ---

if (localStorage.getItem('taskData')) {
    const data = JSON.parse(localStorage.getItem('taskData'));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);
        if (!column) continue;

        data[col].forEach(task => {
            const taskNode = createTaskElement(task.title, task.description);
            column.appendChild(taskNode);
        });
    }
    updateAppState();
}

columns.forEach(addDragEventsOnColumn);

// --- MODAL & NEW TASK LOGIC ---
const toggleModalBtn = document.querySelector('#toggle-modal');
const modal = document.querySelector('.modal');
const modalBg = document.querySelector('.modal .gb');
const addTaskBtn = document.querySelector('#add-new-task');

toggleModalBtn.addEventListener('click', () => {
    modal.classList.toggle('active');
});

modalBg.addEventListener('click', () => {
    modal.classList.remove('active');
});

addTaskBtn.addEventListener('click', () => {
    const titleInput = document.querySelector('#task-title-input');
    const descInput = document.querySelector('#task-description-input');
    
    const taskTitle = titleInput.value.trim();
    const taskDescription = descInput.value.trim();

    if (taskTitle) {
        const newTask = createTaskElement(taskTitle, taskDescription);
        todo.appendChild(newTask);
        
        updateAppState();

        titleInput.value = '';
        descInput.value = '';
        modal.classList.remove('active');
    }
});