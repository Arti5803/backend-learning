let express=require('express');
let app=express();

app.get('/',(req,res)=>{
  res.send('Hello, World!');
})
app.get('/about',(req,res)=>{
  res.send('This is the about page');
})

app.get('/news',(req,res)=>{
  res.send('This is the news page');
})

app.listen(3000);