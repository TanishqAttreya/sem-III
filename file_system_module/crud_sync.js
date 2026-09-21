const fs=require('fs');
fs.writeFileSync('notes.txt','Hello World');
const data=fs.readFileSync('notes.txt','utf8');
console.log(`read data: ${data}`);
fs.appendFileSync('notes.txt','\nHello Again');
fsrmSync('notes.txt'); 