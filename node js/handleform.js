const http = require('http')
const fs =require('fs')
const queryString = require('queryString')
http.createServer((req,resp)=>{
fs.readFile('web/web.html','utf-8',(err,data)=>{
    if (err){
            resp.writeHead(500,{"content-type":"text/plain"})

  resp.end('false')
  return
    }resp.writeHead(200,{"content-type":"text/html"})
    if(req.url=='/'){
        resp.write(data)
    }else if(req.url=='/submit'){
        let dataBody=[]
        req.on('data',(chunk)=>{
dataBody.push(chunk)

        })
        req.on('end',()=>{
            let rawData =Buffer.concat(dataBody).toString()
            letreadableData= queryString.parse(rawData)
  console.log(rawData)
        })
        resp.write("data submit")
    }
  
})
}).listen(4800)