const fs = require("fs");
fs.readFile("task.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err.message);
        return;
    }

    console.log("Tasks:", data);
});