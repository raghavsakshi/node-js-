import express from "express"
const app =express();
app.use(express.urlencoded({extented:false}))
app.set('view engine','ejs')
app.get("add-user",(req,resp)=>{
resp.render('add-user')
});

app.post("submit-user",(req,resp)=>{
    console.log(req.body);
    
resp.render('submit-user')
});
app.get("/users",(req,resp)=>{
    const users =['aniol','sakku','sanu','poonam']
resp.render('users',{users:users});
});

app.listen(4800)