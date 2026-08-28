const fs = require("fs");

function saveTaskCallback(task, callback) {
    const timestamp = new Date().toLocaleString();
    const logEntry = `[${timestamp}] ${task}\n`;

    fs.appendFile("tasks.txt", logEntry, (err) => {
        if (err) {
            callback(err);
            return;
        }

        callback(null);
    });
}

saveTaskCallback("Complete Task 8", (err) => {
    if (err) {
        console.log("Failed to save task:", err.message);
    } else {
        console.log("Task saved successfully.");
    }
});