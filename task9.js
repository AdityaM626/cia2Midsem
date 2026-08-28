const fs = require("fs");

let taskCount = 0;

// Read the existing tasks and count them
fs.readFile("tasks.txt", "utf8", (err, data) => {
    if (!err && data.trim() !== "") {
        taskCount = data.trim().split("\n").length;
    }
});

// Reminder after 5 seconds
setTimeout(() => {
    console.log("Reminder: review your tasks");
}, 5000);

// Print number of tasks every 3 seconds
const intervalId = setInterval(() => {
    console.log(`Tasks logged so far: ${taskCount}`);
}, 3000);

// Stop the interval after 15 seconds
setTimeout(() => {
    clearInterval(intervalId);
    console.log("Task count monitoring stopped.");
}, 15000);