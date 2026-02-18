const apiURL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const todoList = document.getElementById("todoList");

// Fetch initial todos from API
async function fetchTodos() {
    if (todos.length === 0) {
        const response = await fetch(apiURL);
        const data = await response.json();
        todos = data.map(todo => ({
            id: todo.id,
            title: todo.title,
            completed: todo.completed
        }));
        saveToLocal();
    }
    displayTodos();
}

// Display Todos
function displayTodos() {
    todoList.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = todo.completed ? "completed" : "";

        li.innerHTML = `
            <span onclick="toggleComplete(${todo.id})">${todo.title}</span>
            <button class="delete" onclick="deleteTodo(${todo.id})">X</button>
        `;

        todoList.appendChild(li);
    });
}

// Add Todo
function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value;

    if (text === "") {
        alert("Enter a task!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        title: text,
        completed: false
    };

    todos.push(newTodo);
    saveToLocal();
    displayTodos();

    input.value = "";
}

// Toggle Complete
function toggleComplete(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveToLocal();
    displayTodos();
}

// Delete Todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveToLocal();
    displayTodos();
}

// Save to Local Storage
function saveToLocal() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

fetchTodos();
