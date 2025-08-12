import express from 'express'
import path from 'path'
const app = express();


///built in middleware

app.use(express.urlencoded({extented:false}))
app.use(express.static('public'))

app.get("/",(req,resp)=>{
    const filePath =path.resolve("view/public.html")
resp.sendfile(filePath)
});


app.get("/login",(req,resp)=>{
  resp.send(`
    <form action="/submit" method="post">
      <input type="text" name="username" placeholder="Enter name" />
      <br/>
      <input type="password" name="password" placeholder="Enter password" />
      <br/>
      <button>login</button>
    </form>
  `);
});
app.get("/about",(req,resp)=>{
resp.send("About page")
});
app.get("/users",(req,resp)=>{
    resp.send("<h1>users page </h1>")
});
app.get("/products",(req,resp)=>{
    resp.send("products")
});
app.post("/submit",(req,resp)=>{
    console.log( "user login detail are :" ,req.body)
    resp.send("submit page")
});
app.listen(4800)