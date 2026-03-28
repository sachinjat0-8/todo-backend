# Task Manager API

A simple, RESTful backend API for a Task Management application.

## Features

- Create new tasks
- Read/View all tasks or a specific task
- Update existing tasks
- Delete tasks

## Tech Stack

- **Node.js**: JavaScript runtime
- **Express**: Node.js web framework
- **MongoDB**: NoSQL database

## Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get all tasks |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task by ID |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Create a `.env` file and configure your MongoDB connection string as shown above.

3. **Start the server:**
   ```bash
   npm start
   # or, if using nodemon:
   npm run dev
   ```
