const fs = require('fs')
const watcher = fs.watch("intro.txt", (curr , prev) => {
    console.log(`Current : ${curr.birthtime.toISOString()}`)
    console.log(`Previous : ${prev.atime.toISOString()}`)})