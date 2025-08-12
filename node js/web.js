const http = require('http')
const fs =require('fs')
http.createServer((req,resp)=>{
fs.readFile('web/web.html','utf-8',(err,data)=>{
    if (err){
            resp.writeHead(500,{"content-type":"text/plain"})
  resp.write('false')
  resp.end()
  return
    }
    else{resp.writeHead(200,{"content-type":"text/html"})
        resp.write(data)
        resp.end()
    }
})
}).listen(4800)