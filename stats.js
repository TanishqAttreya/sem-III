const fs = require("fs")

fs.stat("notes.txt", (err, stats)=>{
    if(err){
        console.log(err)
        return
    }
    console.log("information about [notes.txt", stats)
    console.log("size of the file [notes.txt]", stats.size)
    console.log("creation time of the file [notes.txt]", stats.birthtime.toISOString().split("T"))
    fs.stat("./myFolder, (err, stats"=>{
        if(err){
            console.log(err);
            return
        }
        console.log(stats.size);
        
    })

    
})
