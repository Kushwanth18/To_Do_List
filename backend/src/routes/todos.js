const express = require('express');
const router = express.Router();
const TodosController = require('../controllers/todosController');
const todosController = new TodosController();

// Route to get all todos
router.get('/', todosController.getAllTodos.bind(todosController));

// Route to create a new todo
router.post('/', todosController.createTodo.bind(todosController));

// Route to update a todo by ID
router.put('/:id', todosController.updateTodo.bind(todosController));

// Route to delete a todo by ID
router.delete('/:id', todosController.deleteTodo.bind(todosController));

module.exports = router;