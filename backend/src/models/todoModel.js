const mysql = require('mysql');
const { promisify } = require('util');

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to the database');
});

const query = promisify(db.query).bind(db);

const TodoModel = {
    getAllTodos: async () => {
        const sql = 'SELECT * FROM todos';
        return await query(sql);
    },
    createTodo: async (todo) => {
        const sql = 'INSERT INTO todos (title, completed) VALUES (?, ?)';
        return await query(sql, [todo.title, todo.completed]);
    },
    updateTodo: async (id, todo) => {
        const sql = 'UPDATE todos SET title = ?, completed = ? WHERE id = ?';
        return await query(sql, [todo.title, todo.completed, id]);
    },
    deleteTodo: async (id) => {
        const sql = 'DELETE FROM todos WHERE id = ?';
        return await query(sql, [id]);
    }
};

module.exports = TodoModel;