let http = require('http');

let server=http.createServer((req,res)=>{
   
    res.end("Welcome to Node JS");
});

server.listen(3000,()=>{
    console.log("Server is running on port 3000");
} );