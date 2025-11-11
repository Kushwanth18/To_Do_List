// This file contains the JavaScript code for the frontend. It handles user interactions, such as adding, deleting, and displaying to-do items, and communicates with the backend API.

document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    addButton.addEventListener('click', addTodo);
    todoList.addEventListener('click', deleteTodo);

    function addTodo() {
        const todoText = todoInput.value.trim();
        if (todoText) {
            fetch('/api/todos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: todoText }),
            })
            .then(response => response.json())
            .then(todo => {
                displayTodo(todo);
                todoInput.value = '';
            })
            .catch(error => console.error('Error:', error));
        }
    }

    function displayTodo(todo) {
        const li = document.createElement('li');
        li.textContent = todo.text;
        li.dataset.id = todo.id;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        li.appendChild(deleteButton);
        todoList.appendChild(li);
    }

    function deleteTodo(event) {
        if (event.target.tagName === 'BUTTON') {
            const li = event.target.parentElement;
            const todoId = li.dataset.id;

            fetch(`/api/todos/${todoId}`, {
                method: 'DELETE',
            })
            .then(() => {
                todoList.removeChild(li);
            })
            .catch(error => console.error('Error:', error));
        }
    }

    function loadTodos() {
        fetch('/api/todos')
            .then(response => response.json())
            .then(todos => {
                todos.forEach(todo => displayTodo(todo));
            })
            .catch(error => console.error('Error:', error));
    }

    loadTodos();
});