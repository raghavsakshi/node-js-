import express from 'express'
const app = express();

function checkRoute(req,resp,next){
    console.log("users is accessing "+req.url+"page")
    next();
}
app.use(checkRoute)
app.get("/",(req,resp)=>{
    resp.send("<h1>Home page </h1>")
});
app.get("/users",(req,resp)=>{
    resp.send("<h1>users page </h1>")
});
app.get("/products",(req,resp)=>{
    resp.send("products")
});
app.listen(3200)