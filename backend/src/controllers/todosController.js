class TodosController {
    constructor(todoModel) {
        this.todoModel = todoModel;
    }

    async getAllTodos(req, res) {
        try {
            const todos = await this.todoModel.getAll();
            res.status(200).json(todos);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving todos', error });
        }
    }

    async createTodo(req, res) {
        const { title, completed } = req.body;
        try {
            const newTodo = await this.todoModel.create({ title, completed });
            res.status(201).json(newTodo);
        } catch (error) {
            res.status(500).json({ message: 'Error creating todo', error });
        }
    }

    async updateTodo(req, res) {
        const { id } = req.params;
        const { title, completed } = req.body;
        try {
            const updatedTodo = await this.todoModel.update(id, { title, completed });
            if (updatedTodo) {
                res.status(200).json(updatedTodo);
            } else {
                res.status(404).json({ message: 'Todo not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating todo', error });
        }
    }

    async deleteTodo(req, res) {
        const { id } = req.params;
        try {
            const deleted = await this.todoModel.delete(id);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Todo not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting todo', error });
        }
    }
}

export default TodosController;