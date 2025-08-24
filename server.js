// Express Server Entry Point
const express = require('express');
const { loadTasks, loadUsers, saveTasks } = require('./bouns');

const app = express();
const PORT = 6060;

// Local Database
const tasks = [];
const users = [];

loadTasks(tasks, "data/tasks.json");
loadUsers(users, "data/users.json");

// Middleware
app.use(express.json());

// Routes
app.get('/api/tasks', (req, res) => {
    // should get all tasks from tasks array
    res.json(tasks);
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

app.post('/api/tasks', (req, res) => {

    // body should contain these info title, description, priority(high, low, medium)
    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    const { title, description, priority } = req.body;
    if (!title || !description || !priority) {
        return res.status(400).json({ error: 'Title, description, and priority are required' });
    }
    const validPriorities = ['high', 'medium', 'low'];
    if (!validPriorities.includes(priority.toLowerCase())) {
        return res.status(400).json({ error: 'Priority must be high, medium, or low' });
    }

    const newTask = {
        title,
        description,
        priority: priority.toLowerCase()
    };
    tasks.push(newTask);

    saveTasks(tasks, "data/tasks.json");
    res.status(201).json(newTask);
});

app.get("/profile", (req, res) => {
    // we get query string from req and search user in users array
    const { username, email } = req.query;

    if (!username && !email) {
        return res.status(400).json({ error: 'Username or email is required' });
    }

    const user = users.find(u =>
        (username && u.username === username) ||
        (email && u.email === email)
    );

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);

});

app.post("/register", (req, res) => {
    // body should contain these info username, email, password
    // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY
    const { username, email, password } = req.body;


    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Username, email, and password are required' });
    }


    if (users.find(u => u.username === username || u.email === email)) {
        return res.status(400).json({ error: 'Username or email already exists' });
    }

    
    const newUser = {
        username,
        email,
        password // you should hash the password
    };

    users.push(newUser);

    saveTasks(users, "data/users.json");

    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json(userWithoutPassword);

});

app.post("/login", (req, res) => {
    
const { username, email, password } = req.body;

    if ((!username && !email) || !password) {
        return res.status(400).json({ error: 'Username or email and password are required' });
    }

    
    const user = users.find(u => 
        (username && u.username === username) || 
        (email && u.email === email)
    );

    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    
    if (user.password !== password) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    
    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);

});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
});
