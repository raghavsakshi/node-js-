const { DiffieHellmanGroup } = require('crypto')
const http =require('http')

http.createServer((req,resp)=>{
resp.setHeader("Content-Type","text/json")
 resp.write("<h1>helo sakshi</h1>")
 resp.write("<h2> +new Date() </h2>")
    resp.end()
}

).listen(4800)