const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const dueDate = document.getElementById("dueDate");
const filterDate = document.getElementById("filterDate");
const filterBtn = document.getElementById("filterBtn");

let editTodo = null;

const addTodo = () => {
    const inputText = inputBox.value.trim();
    const dateText = dueDate.value;
    
    if (inputText.length <= 0 || !dateText) {
        alert("Please enter a valid task and date");
        return false;
    }

    if (addBtn.value === "Edit") {
        editLocalTodos(editTodo.target.previousElementSibling.innerHTML, dateText);
        editTodo.target.previousElementSibling.innerHTML = inputText;
        editTodo.target.nextElementSibling.innerHTML = dateText;
        addBtn.value = "Add";
        inputBox.value = "";
        dueDate.value = "";
    } else {
        // Create list item
        const li = document.createElement("li");

        // Create task paragraph
        const p = document.createElement("p");
        p.innerHTML = inputText;

        // Create due date paragraph
        const pDate = document.createElement("p");
        pDate.innerHTML = dateText;
        
        li.appendChild(p);
        li.appendChild(pDate);

        // Create Edit button
        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.classList.add("btn", "editBtn");
        li.appendChild(editBtn);

        // Create Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Remove";
        deleteBtn.classList.add("btn", "deleteBtn");
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
        inputBox.value = "";
        dueDate.value = "";

        saveLocalTodos(inputText, dateText);
    }
};

const updateTodo = (e) => {
    if (e.target.innerHTML === "Remove") {
        todoList.removeChild(e.target.parentElement);
        deleteLocalTodos(e.target.parentElement);
    }

    if (e.target.innerHTML === "Edit") {
        inputBox.value = e.target.previousElementSibling.previousElementSibling.innerHTML;
        dueDate.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value = "Edit";
        editTodo = e;
    }
};

const saveLocalTodos = (todo, date) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push({ todo, date });
    localStorage.setItem("todos", JSON.stringify(todos));
};

const getLocalTodos = () => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
        todos.forEach((task) => {
            const li = document.createElement("li");
            const p = document.createElement("p");
            p.innerHTML = task.todo;

            const pDate = document.createElement("p");
            pDate.innerHTML = task.date;
            
            li.appendChild(p);
            li.appendChild(pDate);

            const editBtn = document.createElement("button");
            editBtn.innerText = "Edit";
            editBtn.classList.add("btn", "editBtn");
            li.appendChild(editBtn);

            const deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Remove";
            deleteBtn.classList.add("btn", "deleteBtn");
            li.appendChild(deleteBtn);

            todoList.appendChild(li);
        });
    }
};

const deleteLocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }

    let todoText = todo.children[0].innerHTML;
    let todoDate = todo.children[1].innerHTML;
    let todoIndex = todos.findIndex(t => t.todo === todoText && t.date === todoDate);
    todos.splice(todoIndex, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
};

const editLocalTodos = (todo, date) => {
    let todos = JSON.parse(localStorage.getItem("todos"));
    let todoIndex = todos.findIndex(t => t.todo === todo && t.date === date);
    todos[todoIndex] = { todo: inputBox.value, date: dueDate.value };
    localStorage.setItem("todos", JSON.stringify(todos));
};

const filterTodos = () => {
    const filterValue = filterDate.value;
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todoList.innerHTML = ""; // Clear the current list

    todos.filter(task => task.date === filterValue).forEach(task => {
        const li = document.createElement("li");
        const p = document.createElement("p");
        p.innerHTML = task.todo;

        const pDate = document.createElement("p");
        pDate.innerHTML = task.date;

        li.appendChild(p);
        li.appendChild(pDate);

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.classList.add("btn", "editBtn");
        li.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Remove";
        deleteBtn.classList.add("btn", "deleteBtn");
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });
};

document.addEventListener("DOMContentLoaded", getLocalTodos);
addBtn.addEventListener("click", addTodo);
todoList.addEventListener("click", updateTodo);
filterBtn.addEventListener("click", filterTodos);
