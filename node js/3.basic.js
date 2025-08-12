const fs = require ('fs');
const os =require('os')
fs.writeFileSync("dummy.txt","my name is sakshi")

console.log(os.platform())
console.log(os.hostname())
console.log(os.cpus())

const {log} =require('console')// same as warn

log("custom log");
