import express from "express"
const app =express();

//extmiddleware === morgan
//install = npm i morgan
app.use(morgan('dev'))

app.get("/",(req,resp)=>{
resp.send("Home page")
});
app.get("/login",(req,resp)=>{
resp.send("login page")
});
app.get("/about",(req,resp)=>{
resp.send("About page")
});
app.listen(3000)