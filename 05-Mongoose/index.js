const express = require('express');
const mongoose =  require('mongoose');
const app = express();  

app.use(express.json());

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    skills: [String],
    course: String
});

const StudentModel= mongoose.model("Student",studentSchema);

mongoose.connect("mongodb://127.0.0.1:27017/practiceDB")
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.log("Connection failed:", err);
    });

    app.get("/students",async(req,res)=>{
      const students= await StudentModel.find();
      res.json(students);
    })
app.post("/addstudents", async (req, res) => {
    try {
        const student = req.body;
        const result = await StudentModel.create(student);
        res.status(201).json(result);
    }
    catch (err) {
        res.status(400).json({message: err.message});
    }
});

app.patch("/updateStudent/:id",async(req,res)=>{
    const id= req.params.id;
    const newData= req.body;

    const response= await StudentModel.updateOne({_id:id},{$set:newData})

    if(response.matchedCount===0)
    {
       return  res.status(404).json({
        messege:"Student not found"
       })
    }

    res.status(200).json(response);
})

app.delete("/deleteStudent/:id",async(req,res)=>{

    const id=req.params.id;

    const response=  await StudentModel.deleteOne({_id:id});
    return res.status(200).json(response);

})


    app.listen(3000);