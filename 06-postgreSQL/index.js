const express= require('express');

require('dotenv').config();

const {Pool}= require('pg');

const app= express();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

pool.query("SELECT * FROM student")
    .then((result) => {
        console.log(result.rows);
    })
    .catch((err) => {
        console.log(err.message);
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

    app.listen(3000);