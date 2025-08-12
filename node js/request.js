const http= require("http")

http.createServer((req,resp=>{
    console.log(req.method)
    if (req.url=="/"){
    resp.write("home page");}
    else if (req.url =="/login"){
        resp.writ("login page")
    } else{
        resp.write("other page")
    }
    resp.end();
}
)).listen(4800)