const express= require('express');

require('dotenv').config();

const pool = require("./config/db");

const app= express();
app.use(express.json());






   const studentRoutes= require("./routes/studentRoutes")

   app.use("/", studentRoutes);

    
    app.listen(3000,()=>{
    console.log("Server is running on port 3000");
    });