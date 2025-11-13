const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

addButton.addEventListener('click', addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        return;
    }

    const li = document.createElement('li');
    li.innerText = taskText;

    const deleteButton = document.createElement('button');
    deleteButton.innerText = 'Delete';
    deleteButton.classList.add('delete-button');
    deleteButton.addEventListener('click', () => {
        taskList.removeChild(li);
    });

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    li.appendChild(deleteButton);
    taskList.appendChild(li);
    taskInput.value = '';
}