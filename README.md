# Student Task Manager

## 1. Project Overview

Student Task Manager is a web application developed using the MERN stack. It helps students organize and manage their academic tasks efficiently.

Users can create, view, update, search, complete, and delete tasks.

## 2. Features

- Add tasks with title, description, due date, and priority.
- View all saved tasks.
- Edit existing tasks.
- Mark tasks as completed.
- Delete tasks.
- Search tasks by title.
- Store task information in MongoDB.

## 3. Technologies Used

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – JavaScript runtime
- Vite – Frontend development tool

## 4. Project Structure

```text
StudentTaskManager/
├── Backend/
│   ├── db.js
│   ├── server.js
│   ├── models/
│   │   └── Task.js
│   └── routes/
│       └── taskRoutes.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── screenshots/
│   ├── Home.png
│   ├── Tasks.png
│   ├── add-tasks.png
│   ├── Postman.png
│   └── Github.png
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Visual Studio Code

### Step 1: Clone the repository

```bash
git clone https://github.com/Sujith-1905/StudentTaskManager.git
cd StudentTaskManager
```

### Step 2: Start the backend

```bash
cd Backend
npm install
node server.js
```

Backend URL: http://localhost:5000

### Step 3: Start the frontend

Open a second terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in the terminal, usually http://localhost:5173.

### Step 4: Database

Make sure MongoDB is running locally.

Database connection:

`mongodb://127.0.0.1:27017/studentTaskManager`

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 7. Backend Testing

The backend API was tested using Postman.

Test scenarios included:

- Successful task creation.
- Missing title validation.
- Invalid priority validation.
- Invalid status validation.
- Missing due date validation.
- Invalid task ID.
- Task not found response.
- Successful task update.
- Successful task deletion.

## 8. CodeZero Usage

CodeZero by Frigga Labs was used as an AI-assisted development review tool.

Activities performed:

1. Project structure analysis: Reviewed the frontend and backend architecture, database connection, API routes, and application features.
2. Backend code review: Reviewed the task model, routes, server, validation, and error handling.
3. Frontend code review: Reviewed React components, CSS, form validation, API handling, and task operations.

CodeZero provided suggestions and identified possible improvements. These activities were analysis and review tasks; CodeZero did not directly modify the project files.

Backend API scenarios were independently tested using Postman.

## 9. Future Improvements

- Add user authentication.
- Add filtering by priority and status.
- Improve loading indicators and error messages.
- Deploy the application online.

## 10. Application Screenshots

## Application Screenshots

### 1. Home Page
![Home Page](screenshots/Home.png)

### 2. Task List
![Task List](screenshots/Tasks.png)

### 3. Add Task Form
![Add Task](screenshots/add-tasks.png)

### 4. Postman API Testing
![Postman Testing](screenshots/Postman.png)

### 5. GitHub Repository
![GitHub Repository](screenshots/Github.png)

## 11. Author

Sujith