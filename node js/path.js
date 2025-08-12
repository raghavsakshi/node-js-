const path =  require('path')
const file = "text/sakshi.txt"
//path module
console.log(path.extname(file))
console.log(path.dirname(file))
console.log(path.basename(file))
console.log(path.resolve("text","sakshi.txt"))
console.log(path.isAbsolute(file))

//global constants
console.log(__dirname)
console.log(__filename)
