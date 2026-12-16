const express= require('express');

require('dotenv').config();

const {Pool}= require('pg');

const app= express();
app.use(express.json());

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});




    app.get('/students',async(req,res)=>{
        try{
            const result=await pool.query("SELECT * FROM student");
            res.status(200).json(result.rows);
        }catch(err){
            console.log(err.message);
            res.status(500).json({error: "Internal Server Error"});
        }
    })

    app.post('/add-student',async(req,res)=>{
        const{id,name,age}=req.body;

        try{
            const result= await pool.query("INSERT INTO student (id,name,age) VALUES($1,$2,$3)",[id,name,age] );
            res.status(201).json({message:"Student added successfully"});
        }
        catch(err)
        {
             console.log(err.message);

            res.status(500).json({error: "Internal Server Error"});
        }
    });

    app.patch('/update-student/:id',async(req,res)=>{

        const{id}= req.params;
        const{age}= req.body;

        try{
            const query= await pool.query("UPDATE student SET age=$1 WHERE id=$2",[age,id]);
            if(query.rowCount===0){
                res.status(404).json({error:"Student not found"});
            }
            else
            {
                res.status(200).json({message:"Student age updated sucessfully"});
            }


        }
        catch(err)
        {
            console.log(err.message);
            res.status(500).json({error: "Internal Server Error"});
        }
    })

    app.delete('/delete-student/:id',async(req,res)=>{
        const{id}= req.params;
       try{
        const query= await pool.query("DELETE FROM student WHERE id=$1",[id]);
        if(query.rowCount===0){
            res.status(404).json({error:"Student not found"});
        }   
        else
        {
            res.status(200).json({message:"Student deleted sucessfully"})
        }
    }
    catch(err)
    {
        console.log(err.message);
        res.status(500).json({error: "Internal Server Error"});
    }
    })

    app.listen(3000,()=>{
    console.log("Server is running on port 3000");
    });