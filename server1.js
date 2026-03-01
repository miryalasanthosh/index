// 1. Select elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. Function to add a task
function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create the list item (li)
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Toggle "completed" status on click
    li.querySelector('.task-text').addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    // Delete functionality
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    // Add to the list and clear input
    todoList.appendChild(li);
    input.value = "";
}

// 3. Event Listeners
addBtn.addEventListener('click', addTask);

// Allow pressing "Enter" to add task
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});