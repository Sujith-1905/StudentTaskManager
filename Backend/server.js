
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Import task routes
const taskRoutes = require("./routes/taskRoutes");

// Use task routes
app.use("/api/tasks", taskRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Student Task Manager Backend is Running!");
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
