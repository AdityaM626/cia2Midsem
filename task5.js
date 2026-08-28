const fs = require("fs");

// Get the task from the command-line argument
const task = process.argv[2];

if (!task) {
    console.log("Please provide a task.");
    process.exit(1);
}

// Print the task
console.log("Task:", task);

// Ask the user for confirmation
console.log("Do you want to save this task? (y/n)");

process.stdin.setEncoding("utf8");

process.stdin.once("data", (input) => {
    const answer = input.trim().toLowerCase();

    if (answer === "y") {
        const timestamp = new Date().toLocaleString();
        const logEntry = `[${timestamp}] ${task}\n`;

        fs.appendFile("task.txt", logEntry, (err) => {
            if (err) {
                console.log("Failed to save task:", err.message);
                process.exit(1);
            }

            console.log("Task saved successfully.");
            process.exit(0);
        });
    } else if (answer === "n") {
        console.log("Task was not saved.");
        process.exit(0);
    } else {
        console.log("Invalid response. Please enter y or n.");
        process.exit(1);
    }
});