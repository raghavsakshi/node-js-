import express from 'express'
const app =express();

function ageCheck(req,resp,next){
    console.log(req.query.age);
    if(!req.query.age || req.query.age<18){
        resp.send("Alert ! you can not access this page")
    }
    else{
        next()
    }
}

app.use(ageCheck)
app.get("/",ageCheck,(req,resp)=>{
resp.send("Home page")
});
app.get("/login",ageCheck,(req,resp)=>{
resp.send("login page")
});
app.get("/about",ageCheck,(req,resp)=>{
resp.send("About page")
});
app.get("/users",ageCheck,(req,resp)=>{
resp.send("users page")
});
app.get("/product",ageCheck,(req,resp)=>{
resp.send("product page")
});
app.listen(4800)