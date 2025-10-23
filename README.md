# Clone the repository
```bash
git clone https://github.com/Pankaj2612/To-Do-Backend.git
cd To-Do-Backend
```
# Install dependencies
```bash 
npm install
```

# To-Do Backend

A simple RESTful API for managing to-do tasks. Built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Task Management**: Create, read, update, and delete tasks.
- **Task Filtering**: Retrieve tasks based on completion status.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose

## 📦 Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Pankaj2612/To-Do-Backend.git
   cd To-Do-Backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up your MongoDB database url in \`.env\` file or you can use mine

    ```bash
   MONGO_URI=mongodb+srv://sahu94002:8qFZmKc4USTvZI8y@cluster0.5sxiy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```

5. Start the server:

   ```bash
   node index.js
   ```

   The API will be available at `http://localhost:8000/`.

## 🧪 API Endpoints

### Tasks

- **GET** \`/api/tasks\`: Retrieve all tasks.
- **GET** \`/api/tasks/completed\`: Retrieve completed tasks.
- **POST** \`/api/tasks\`: Create a new task.
- **PUT** \`/api/tasks/:id\`: Update an existing task.
- **DELETE** \`/api/tasks/:id\`: Delete a task.


