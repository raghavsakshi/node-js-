const http = require("http")
const usersData =[
    {
        name:'sakshi',
        age :15,
        class : "ten"
    },
      {
        name:'poonam',
        age :11,
        class : 'six'
    }, 
      {
        name:'aaru',
        age :19,
        class: 'college'
    }
]


http.createServer((req,resp)=>{
resp.setHeader("Content-Type","application/json");
resp.write(JSON.stringify(usersData));
resp.end();
}).listen(4000)