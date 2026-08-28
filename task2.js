
const fs = require("fs");

fs.readFile("task.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err.message);
        return;
    }

    console.log("File contents:", data);
});

console.log("This message prints before the file contents.");