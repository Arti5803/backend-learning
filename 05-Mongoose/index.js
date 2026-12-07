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
    try
    {
          const students= await StudentModel.find();
          return res.status(200).json(students);
    }
    
    catch(err)
    {
        return res.status(500).json({ message: "Internal Server Error" });  

    }
})



app.post("/addstudents", async (req, res) => {
    try {
        const student = req.body;
        const result = await StudentModel.create(student);
        res.status(201).json(result);
    }
    catch (err) {
       
       if(err.name=="ValidationError")
       {
      return   res.status(400).json({message: err.message});
  
       }
           console.log(err.message);
        return res.status(500).json({ message: "Internal Server Error" });

    }
});

app.patch("/updateStudent/:id",async(req,res)=>{
    const id= req.params.id;
    const newData= req.body;
try{
    
    const response= await StudentModel.updateOne({_id:id},{$set:newData},  {runValidators: true})
    
    if(response.matchedCount===0)
    {
       return  res.status(404).json({
        messege:"Student not found"
       })
    }
    res.status(200).json(response);

}
catch(err)
{
    if(err.name=="ValidationError"||err.name=="CastError")
    {
        return res.status(400).json({message: err.message});
    }
    console.log(err.message);
    return res.status(500).json({ message: "Internal Server Error" });

}

   
})

app.delete("/deleteStudent/:id",async(req,res)=>{

    const id=req.params.id;

    try
    {
        const response=  await StudentModel.deleteOne({_id:id});

        if(response.deletedCount===0)
        {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        return res.status(200).json(response);
    }
    catch (err) {


        if(err.name==="CastError")
        {
            return res.status(400).json({ message: err.message });  
        }
        console.log(err.message);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});


    app.listen(3000);