import express from 'express'
import path from 'path'
const app =express();
app.get("/",(req,resp)=>{
const absPath=  path.resolve('view/home.html');
resp.send(absPath);})

app.get("/login",(req,resp)=>{
const absPath=  path.resolve('view/login.html');
resp.send(absPath);})
app.post("/",(req,resp)=>{
const absPath=  path.resolve('view/about.html');
resp.send(absPath);});

app.listen(3200)
