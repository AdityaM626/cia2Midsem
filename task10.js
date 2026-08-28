const fs = require("fs");

function saveTaskPromise(task) {
    const timestamp = new Date().toLocaleString();
    const logEntry = `[${timestamp}] ${task}\n`;

    return fs.promises.appendFile("tasks.txt", logEntry);
}

saveTaskPromise("Complete Task 10")
    .then(() => {
        console.log("Task saved successfully.");
    })
    .catch((err) => {
        console.log("Failed to save task:", err.message);
    });