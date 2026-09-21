const fs = require('fs')
fs.watch("intro.txt", (eventType, filename) => {
    console.log(`Event : ${eventType}`)
    console.log(`Filename : ${filename}`)})
    setTimeout(() => {
        watecher.close()
        console.log("watcher closed")}, 5000)