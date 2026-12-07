let express=require('express');
let app=express();
require("dotenv").config();

app.use(express.json());
console.log(process.env.Mytoken)
// let MyToken='123456';

// const checkToken=(req,res,next)=>{
//   if(req.query.token==""||req.query.token==undefined){ 
//     res.status(400).send('Token is required');
//     return;
//   }

//   else if(req.query.token==MyToken){
//     next()
//   } 
//   else {
//     res.status(401).send('Unauthorized');
//   }

// }

// app.use(checkToken);

app.get('/news',(req,res)=>{
  res.send('This is the news page');
})

app.listen(3000);

