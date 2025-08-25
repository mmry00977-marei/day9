// Express Server Entry Point
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const utils = require('./utils');
const app = express();
const PORT = 6060;

// Local Database
const tasks = [];
const users = [];

loadTasks(tasks, "data/tasks.json");
loadUsers(users, "data/users.json");
const loggedInUSer = loadLoggedInUser(users, "data/loggedInUser.json");

// Middleware
app.use(express.json());

const isAuthenticated = (req, res, next) => {
    if (!loggedInUser) {
        return res.status(401).json({ error: 'User must be logged in' });
    }
    next();
};


const isAdmin = (req, res, next) => {
    if (!loggedInUser || loggedInUser.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

// Routes
app.get('/api/tasks', (req, res) => {
     res.json(tasks);
    // should get all tasks from tasks array
});

app.get('/api/tasks/search', (req, res) => {
    // query string should contain keyword and we should search in tasks array using this keyword
    // If the keyword exists on title or description we should respond with this task

   const { keyword } = req.query;

    if (!keyword) {
        return res.status(400).json({ error: 'Keyword is required' });
    }

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(keyword.toLowerCase()) ||
        task.description.toLowerCase().includes(keyword.toLowerCase())
    );

    res.json(filteredTasks);
});

// YOU MUST BE LOGGED IN TO DO IT
app.post('/api/tasks', (req, res) => {
    // body should contain these info title, description
    // priority(high, low, medium) + the username who created the task
    const { title, description, priority } = req.body;

    if (!title || !description || !priority) {
        return res.status(400).json({ error: 'Title, description, and priority are required' });
    }

    if (!['high', 'low', 'medium'].includes(priority.toLowerCase())) {
        return res.status(400).json({ error: 'Priority must be high, low, or medium' });
    }

    const task = {
        id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        title,
        description,
        priority: priority.toLowerCase(),
        username: loggedInUser.username
    };

    tasks.push(task);
    saveTasks(tasks, "data/tasks.json");
    res.status(201).json(task);

   
});

// YOU MUST BE LOGGED IN TO DO IT OR YOU ARE THE CREATOR OF THE TASK
app.delete('/api/tasks/', (req, res) => {
    // request should contain id of task to delete
    const id = req.query.id;

    if (!id) {
        return res.status(400).json({ error: 'Task ID is required' });
    }

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if (tasks[taskIndex].username !== loggedInUser.username && loggedInUser.role !== 'ADMIN') {
        return res.status(403).json({ error: 'You can only delete your own tasks or need admin rights' });
    }

    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    tasks.splice(taskIndex, 1);
    saveTasks(tasks, "data/tasks.json");

    res.status(200).json({ message: 'Task deleted successfully' });
});

app.get("/profile", (req, res)  => {
    // we get query string from req and search user in users array
const { username } = req.query;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    const user = users.find(u => u.username === username);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json({
        username: user.username,
        email: user.email,
        role: user.role
    });

});

// YOU MUST BE LOGGED IN AND HAVE ADMIN ROLE TO DO IT
app.delete("/profile", (req, res)  => {
    // we get query string from req and search user in users array then delete this user
const { username } = req.query;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    const userIndex = users.findIndex(u => u.username === username);

    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }

    users.splice(userIndex, 1);
    saveUsers(users, "data/users.json");
    
    
    if (loggedInUser && loggedInUser.username === username) {
        saveLoggedInUser(null);
    }

    res.status(200).json({ message: 'User deleted successfully' });

});

app.post("/register", (req, res)  => {
    // body should contain these info username, email, password, role (ADMIN or USER)
const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role) {
        return res.status(400).json({ error: 'Username, email, password, and role are required' });
    }

    if (!['ADMIN', 'USER'].includes(role)) {
        return res.status(400).json({ error: 'Role must be ADMIN or USER' });
    }

    if (users.some(u => u.username === username || u.email === email)) {
        return res.status(400).json({ error: 'Username or email already exists' });
    }

    const user = {
        username,
        email,
        password, // In production, you should hash the password
        role
    };
    // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY
    users.push(user);
    saveUsers(users, "data/users.json");
    res.status(201).json({ message: 'User registered successfully' });
});

app.post("/login", (req, res)  => {
    // body should contain these info username or email, password
    // After logging user data will be saved into a file named "data/loggedInUser.json"
    // And we will use this file to check authentication for users in specifiec routes


    const user = users.find(user => user.username === req.body.username || user.email === req.body.username);
    if (!user) {
        return res.status(401).json({ message: "User Not Found" });
    }
    if (user.password !== req.body.password) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    saveLoggedInUser(user);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


