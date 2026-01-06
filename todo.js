let tasks = [];
document.addEventListener("DOMContentLoaded", initializaApp);

let renderListContainer = document.getElementById('taskList');
let taskInput = document.getElementById('taskInput');

function initializaApp(){
    loadTasksFromStorage();
    renderTaskList();
    checkTasksLength();
}

function renderNoItemsPresent() {
    let emptyTaskList = document.createElement('h1');
    emptyTaskList.innerHTML = 'No items present.';
    emptyTaskList.className = 'emptyTaskList';
    renderListContainer.appendChild(emptyTaskList);
}

function checkTasksLength(){
if(tasks.length === 0) {
    renderNoItemsPresent();
}
}

function addTask() {
    let taskValue = taskInput.value.trim();
    if(!taskValue){
        taskInput.value='';
        return;
    };
    let newTask = {
        id: Date.now(),
        text : (taskValue.length > 20) ? taskValue.slice(0,10) + '...': taskValue,
        completed: false,
        isEditing: false,
    };
    tasks.push(newTask);
    saveTasksToStorage();
    renderTaskList();
    taskInput.value='';
}

function renderTaskList(){
    renderListContainer.innerHTML = '';
    let unorderList = document.createElement('ul');

    tasks.forEach(task => {
    
        let createLiElement = document.createElement('li');
        let createActionBtnElement = document.createElement('div');
        createActionBtnElement.id = 'ActionBtnPanel';
        let taskTextSpan = document.createElement('span');
        taskTextSpan.textContent = task.text;

        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.name = 'check';
        checkbox.addEventListener('change', () => toggleTask(task.id));

        let inputText = document.createElement('input');
        inputText.type = 'text';
        inputText.id = 'EditText';
        inputText.value = task.text;

        let deleteTaskBtn = document.createElement('button');
        deleteTaskBtn.textContent = 'Delete';
        deleteTaskBtn.className = 'Btn actionBtn';
        deleteTaskBtn.addEventListener('click', () => deleteTask(task.id));

        let editTaskBtn = document.createElement('button');
        editTaskBtn.textContent = 'Edit';
        editTaskBtn.className = 'Btn actionBtn';
        editTaskBtn.addEventListener('click', () => editTask(task.id));

        let saveEditBtn = document.createElement('button');
        saveEditBtn.textContent = 'Save';
        saveEditBtn.id = 'saveEditBtn';
        saveEditBtn.className = 'Btn editActionBtn';
        saveEditBtn.addEventListener('click', () => saveEditTask(task.id, inputText.value));

        let cancelEditBtn = document.createElement('button');
        cancelEditBtn.textContent = 'Cancel';
        cancelEditBtn.id = 'cancelEditBtn';
        cancelEditBtn.className = 'Btn editActionBtn';
        cancelEditBtn.addEventListener('click', () => cancelEditTask(task.id));

        if(task.completed) {
           taskTextSpan.classList.add('completed');
        }

        if(!task.isEditing){
        unorderList.appendChild(createLiElement)

        createActionBtnElement.appendChild(deleteTaskBtn);
        createActionBtnElement.appendChild(editTaskBtn);

        createLiElement.appendChild(checkbox);
        createLiElement.appendChild(taskTextSpan);
        createLiElement.appendChild(createActionBtnElement);
        }
        else {
            unorderList.appendChild(inputText);
            createActionBtnElement.appendChild(saveEditBtn);
            createActionBtnElement.appendChild(cancelEditBtn);
            unorderList.appendChild(createActionBtnElement)
        }

    });
    renderListContainer.appendChild(unorderList);
}

function deleteTask(id) {
    for(let i of tasks){
        if(i.id === id){
            tasks.splice(tasks.indexOf(i), 1);
        }
    }
    saveTasksToStorage();
    renderTaskList();
    checkTasksLength();
}

function saveEditTask(id, text) {
    for(let i of tasks) {
        if(i.id === id && text!== '') {
            i.text = text.trim();
            i.isEditing = false;
        }
    }
    saveTasksToStorage();
    renderTaskList();
}

function cancelEditTask(id) {
    for(let i of tasks) {
        if(i.id === id) {
            i.isEditing = false;
        }
    }
    saveTasksToStorage();
    renderTaskList();
}

function toggleTask(id){
    for(let i of tasks){
        if(i.id === id) {
            i.completed = !i.completed;
        }
    }
    saveTasksToStorage();
    renderTaskList();
}

function editTask(id) {
    for(let i of tasks) {
        i.isEditing = (i.id === id);
    }
    saveTasksToStorage();
    renderTaskList();
}

function clearAllTasks(){
    tasks = [];
    saveTasksToStorage();
    renderTaskList();
    checkTasksLength();
}

function saveTasksToStorage(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasksFromStorage(){
    let storedTasks = localStorage.getItem("tasks");
    tasks = storedTasks ? JSON.parse(storedTasks): [];
}