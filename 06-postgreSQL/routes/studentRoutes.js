const express = require("express");
const router = express.Router();

const pool = require("../config/db");

const {getStudents}= require("../controllers/studentController");
const {addStudent}= require("../controllers/studentController");
const {updateStudent}= require("../controllers/studentController");
const {deleteStudent}= require("../controllers/studentController");


     router.get("/students", getStudents);
    router.post('/add-student', addStudent);

    router.patch('/update-student/:id',updateStudent);

    router.delete('/delete-student/:id',deleteStudent);



    module.exports=router;