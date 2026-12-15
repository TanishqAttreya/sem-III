import fs from 'fs';
//readable stream
const readableStream = fs.createReadStream('intro.txt');
readableStream.on('data', (chunk) => {
    console.log("data Received");
 
    
    console.log("data:" chunk);


})
