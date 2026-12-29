
const express = require('express');
const app = express();
require('dotenv').config();



app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes); 



const pool=require('./config/db');

pool.query("SELECT current_database()")
    .then((result) => {
        console.log("Connected to:", result.rows[0].current_database);
    })
    .catch((err) => {
        console.log("Database connection failed:", err.message);
    });





app.listen(3000, () => {
    console.log('Server is running on port 3000');
});