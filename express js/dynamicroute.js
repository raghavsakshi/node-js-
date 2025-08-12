import express from "express"
const app =express();

app.get("/",(req,resp)=>{
    const users =['anil','sakku','sanu'];
    let data ='<ul>'
    for (let i=0;i<users.length;i++){
        data += <li><a href="${users[i]}"></a></li>
        console.log(users[i]);

    }
    data +='<ul>'
    resp.send(data)
});
app.listen(3200);