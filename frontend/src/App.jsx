
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editStatus, setEditStatus] = useState("Pending");

  const API = "http://localhost:5000/api/tasks";

  // Get all tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to fetch tasks");
      }

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      alert("Cannot connect to backend!");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    const taskData = {
      title: title.trim(),
      description,
      dueDate,
      priority,
      status: editId ? editStatus : "Pending"
    };

    if (!taskData.title) {
      alert("Please enter a task title");
      return;
    }

    try {
      const url = editId ? `${API}/${editId}` : API;
      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Unable to save task");
      }

      alert(editId ? "Task updated!" : "Task added!");

      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("Medium");
      setEditId(null);
      setEditStatus("Pending");

      await fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  // Edit task
  const editTask = (task) => {
    setEditId(task._id);
    setEditStatus(task.status);
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate.substring(0, 10));
    setPriority(task.priority);
  };

  // Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Unable to delete task");
      }

      await fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  // Change task status
  const completeTask = async (task) => {
    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          status: task.status === "Completed" ? "Pending" : "Completed"
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Unable to update status");
      }

      await fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  // Search tasks
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Student Task Manager</h1>
        <p>Organize your tasks and achieve your goals!</p>
      </header>

      <main>
        <section className="form-section">
          <h2>{editId ? "Update Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <label>Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />

            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <button type="submit">
              {editId ? "Update Task" : "Add Task"}
            </button>
          </form>
        </section>

        <section className="tasks-section">
          <h2>My Tasks ({tasks.length})</h2>

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredTasks.length === 0 ? (
            <p>No tasks found. Add your first task!</p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-card" key={task._id}>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <p>Due: {task.dueDate.substring(0, 10)}</p>
                <p>Priority: {task.priority}</p>
                <p>Status: {task.status}</p>

                <button onClick={() => completeTask(task)}>
                  {task.status === "Completed"
                    ? "Mark Pending"
                    : "Mark Completed"}
                </button>

                <button onClick={() => editTask(task)}>
                  Edit
                </button>

                <button onClick={() => deleteTask(task._id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
