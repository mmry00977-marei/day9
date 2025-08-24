const fs = require('fs').promises;

/**
 * Load users from JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(users, dbFile) {
    return fs.readFile(dbFile, 'utf8')
        .then(data => {
            try {
                const loadedUsers = JSON.parse(data);
                users.length = 0; 
                users.push(...loadedUsers);
            } catch (error) {
                console.error('Error parsing users JSON:', error);
               
                users.length = 0;
            }
        })
        .catch(error => {
            console.error('Error reading users file:', error);
            users.length = 0; 
        });
}

/**
 * Load tasks from JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadTasks(tasks, dbFile) {
    return fs.readFile(dbFile, 'utf8')
        .then(data => {
            try {
                const loadedTasks = JSON.parse(data);
                tasks.length = 0; 
                tasks.push(...loadedTasks);
            } catch (error) {
                console.error('Error parsing tasks JSON:', error);
               
                tasks.length = 0;
            }
        })
        .catch(error => {
            console.error('Error reading tasks file:', error);
            tasks.length = 0; 
        });
}

/**
 * Save tasks to JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(tasks, dbFile) {
    return fs.writeFile(dbFile, JSON.stringify(tasks, null, 2))
        .catch(error => {
            console.error('Error saving tasks:', error);
            throw error;
        });
}

/**
 * Save users to JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(users, dbFile) {
    return fs.writeFile(dbFile, JSON.stringify(users, null, 2))
        .catch(error => {
            console.error('Error saving users:', error);
            throw error;
        });
}

module.exports = {
    loadUsers,
    loadTasks,
    saveTasks,
    saveUsers
};
