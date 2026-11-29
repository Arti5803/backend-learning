let express=require('express');
let app=express();
app.use

app.get('/',(req,res)=>{
  res.send('Hello, World!');
})
app.get('/about',(req,res)=>{
  res.send('This is the about page');
})

app.get('/news/:id',(req,res)=>{
  let currId=req.params.id;
  res.send(`This is the news page for ID: ${currId}`);
})

app.post('/login',(req,res)=>{
  res.send({status:1,message:'Login successful'});
})



app.listen(3000);