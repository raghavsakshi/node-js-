function userForm (req,resp){
    resp.writeHead(200,{"content-type":'text/html'})
  resp.write(`
    <form action ="/submit" method ="post">
     <input type="text" placeholder="Enter name" name="username" />
     <input type="text" placeholder="Enter email" name="email" />
          <button type  ="submit">Submit</button>
    </form>
  `);}
module.exports=userForm;