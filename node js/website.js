const http =require('http')
const fs =require('fs')
http.createServer((req,resp)=>{
  fs.readFile('web/website.html','utf-8',(err,data)=>{
 if (err){
            resp.writeHead(500,{"content-type":"text/plain"})
 
  resp.end('error')
  return
    }
    else{
        resp.write(data)
        resp.end()
  }}
)
     resp.end()
}).listen(4000)