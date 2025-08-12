const http =require('http');

http.createServer( (req,resp)=>{
    resp.end("hello");
    // resp.write("ki");
}
).listen(4800); 