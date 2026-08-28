const fs = require("fs");

const task = "Complete Node.js Task 4";
const timestamp = new Date().toLocaleString();

const logEntry = `[${timestamp}] ${task}\n`;

fs.appendFile("tasks.txt", logEntry, (err) => {
    if (err) {
        console.log("Error saving task:", err.message);
        return;
    }

    console.log("Task saved successfully.");
    console.log(logEntry);
});