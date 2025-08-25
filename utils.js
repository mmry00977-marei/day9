

/**
 * Load tasks from JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadTasks(tasks) {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'data/tasks.json'), 'utf8');
        if (data) {
            tasks.push(...JSON.parse(data));
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

/**
 * Save tasks to JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(tasks) {
    try {
        fs.writeFileSync(
            path.join(__dirname, 'data/tasks.json'),
            JSON.stringify(tasks, null, 2)
        );
    } catch (error) {
        console.error('Error saving tasks:', error);
    }
}

/**
 * Load users from JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(users) {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'data/users.json'), 'utf8');
        if (data) {
            users.push(...JSON.parse(data));
        }
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

/**
 * Save users to JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(users) {
     try {
        fs.writeFileSync(
            path.join(__dirname, 'data/users.json'),
            JSON.stringify(users, null, 2)
        );
    } catch (error) {
        console.error('Error saving users:', error);
    }
}

/**
 * This function will save logged in user to a file named "data/loggedInUser.json"
 *
 * @param {{username: string, email: string, role: 'ADMIN' | 'USER'}} user
 *     This is the user object that will be saved to the file
 */
function saveLoggedInUser(user) {
     try {
        fs.writeFileSync(
            path.join(__dirname, 'data/loggedInUser.json'),
            JSON.stringify(user || {}, null, 2)
        );
    } catch (error) {
        console.error('Error saving logged in user:', error);
    }
}

/**
 * This function will load logged in user from a file named "data/loggedInUser.json"
 * if file does not exist or file is empty it will return null
 *
 * @returns {{username: string, email: string, role: 'ADMIN' | 'USER'} | null} user
 *     This is the user object that will be loaded from the file or null
 *     if file does not exist or file is empty
 */
function loadLoggedInUser() {
     try {
        const data = fs.readFileSync(path.join(__dirname, 'data/loggedInUser.json'), 'utf8');
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading logged in user:', error);
        return null;
    }
}

module.exports = {
    loadTasks,
    saveTasks,
    loadUsers,
    saveUsers,
    saveLoggedInUser,
    loadLoggedInUser
};
