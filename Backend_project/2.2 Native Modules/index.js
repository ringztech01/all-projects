const fs = require("fs");

fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
    console.log("File was read sucessfully");
  }); 