import express from "express"
const app =express();

//ejs
app.set('view engine','ejs')
app.get("/",(req,resp)=>{
resp.render('home.ejs',{name : "sakshi",class :"btech"})
});

app.listen(5600)