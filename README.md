# To-Do List Application

This is a simple To-Do List application built with a frontend in HTML, CSS, and JavaScript, and a backend using Node.js with Express and MySQL.

## Project Structure

```
todo-list-app
├── frontend
│   ├── index.html          # Main HTML document for the application
│   ├── scripts
│   │   └── main.js        # JavaScript code for handling user interactions
│   └── styles
│       └── main.css       # CSS styles for the application
├── backend
│   ├── src
│   │   ├── app.js         # Initializes the Express application
│   │   ├── server.js      # Starts the server and listens for requests
│   │   ├── routes
│   │   │   └── todos.js   # Defines routes for managing to-do items
│   │   ├── controllers
│   │   │   └── todosController.js # Manages to-do items logic
│   │   ├── models
│   │   │   └── todoModel.js # Defines the schema for to-do items
│   │   └── db
│   │       ├── connection.js # Establishes connection to MySQL database
│   │       ├── migrations
│   │       │   └── 001_create_todos_table.sql # Migration script for todos table
│   │       └── seeds
│   │           └── 001_seed_todos.sql # Seed data for the todos table
│   ├── package.json        # Configuration file for npm
│   └── .env.example        # Example environment variables
├── docker-compose.yml      # Defines services for the application
├── .gitignore              # Specifies files to ignore in version control
└── README.md               # Documentation for the project
```

## Getting Started

### Prerequisites

- Node.js
- MySQL
- npm

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd todo-list-app
   ```

2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```

3. Set up the database:
   - Create a MySQL database and update the `.env` file with your database connection details.

4. Run migrations and seed the database:
   ```
   mysql -u <username> -p <database_name> < src/db/migrations/001_create_todos_table.sql
   mysql -u <username> -p <database_name> < src/db/seeds/001_seed_todos.sql
   ```

5. Start the backend server:
   ```
   node src/server.js
   ```

6. Open the `frontend/index.html` file in your browser to access the application.

## Usage

- Add new to-do items using the input field and button.
- Mark items as complete or delete them as needed.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.# To_Do_List
