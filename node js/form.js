
const http = require('http');

http.createServer((req, resp) => {
  resp.writeHead(200, { 'Content-Type': 'text/html' });
  resp.write(`
    <form action ="/submit" method ="post">
     <input type="text" placeholder="Enter name" name="username" />
     <input type="text" placeholder="Enter email" name="email" />
          <button type  ="submit">Submit</button>
    </form>
  `);
  resp.end();
}).listen(4800, () => {
  console.log('Server is running on http://localhost:4800');
});