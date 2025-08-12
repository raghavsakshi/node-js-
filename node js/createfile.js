const http = require('http')
const fs =require('fs')
const queryString = require('queryString')
const { console } = require('inspector')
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
            let readableData= queryString.parse(rawData)
            console.log(readableData)
            let dataString ="My name is " + readableData.name+ "and my email id is "+readableData.email;
            console.log(dataString);
            fs.writeFileSync("text/"+readableData.name+".txt,dataString")
  console.log(rawData) 
        })
        resp.write("data submit")
    }
  
})
}).listen(4800)