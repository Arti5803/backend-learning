const pool = require("../config/db");

const getStudents = async (req, res) => {
try{
            const result=await pool.query("SELECT * FROM student");
            res.status(200).json(result.rows);
        }catch(err){
            console.log(err.message);
            res.status(500).json({error: "Internal Server Error"});
        }

};

const addStudent= async(req,res)=>{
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

};

const updateStudent= async(req,res)=>{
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
}

const deleteStudent= async(req,res)=>{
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
    
}

module.exports={getStudents, addStudent,updateStudent,deleteStudent};