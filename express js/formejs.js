import express from "express"
const app =express();
app.use(express.urlencoded({extented:false}))
app.set('view engine','ejs')
app.get("add-user",(req,resp)=>{
resp.render('add-user')
});

app.post("submit-user",(req,resp)=>{
resp.render('submit-user')
});
app.listen(4800)