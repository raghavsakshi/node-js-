const express =require('express');
const { default: home } = require('./pages/home');
const app =express()
// console.log(app)

app.get("/",(req,resp)=>{
    resp.send("<h1>home bkhugyhv</h1>")
});
app.get("/about",(req,resp)=>{
    resp.send("<h1>About node js </h1>")
});
app.get("/home",(req,resp)=>{
    resp.send(home)
});
app.listen(3200)