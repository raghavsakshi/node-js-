import express from "express"
const app =express();
app.get("/",(req,resp)=>{
    resp.send("<h1>home page</h1>")
});
app.get("/login", (req, resp) => {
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
app.post("/submit",(req,resp)=>{
    resp.send("<h1>Data submit</h1>")
});
app.listen(3200)