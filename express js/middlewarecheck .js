import express from 'express'
const app =express();

function ageCheck(req,resp,next){
    if(!req.query.age || req.query.age<18){
        resp.send("Alert ! you can not access this page")
    }
    else{
        next();
    }
}

//ip check
function ipCheck(req,resp,next){
   const ip= req.socket.remoteAddress;
   console.log(ip)
   if(ip.include('address')){
    resp.send("access")
   }
   else{
    next();
   }
  
}
app.use(ageCheck)
app.get("/",(req,resp)=>{
resp.send("Home page")
});
app.get("/login",(req,resp)=>{
resp.send("login page")
});
app.get("/about",(req,resp)=>{
resp.send("About page")
});
app.listen(4800)