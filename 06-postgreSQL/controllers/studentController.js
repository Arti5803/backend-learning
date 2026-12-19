const pool = require("../config/db");

function handleDbError(err, res) {
    // Common error-handling logic
       
           console.log(err.code);
           console.log(err.message);
            if(err.code==='23505'){   
                res.status(409).json({error:"Student with this ID already exists"});
            }
            else if(err.code==='23502'){
                res.status(400).json({error:"Missing required fields"});
            }
            else if(err.code==='23514')
            {
                res.status(400).json({error:"age can not be negative"});
            }
            else if(err.code==='22P02'){
                res.status(400).json({error:"Invalid input format"});
            }
            else
            {
              
                res.status(500).json({error: "Internal Server Error"});
            }

            
        }


const getStudents = async (req, res) => {
try{
            const result=await pool.query("SELECT * FROM student");
            res.status(200).json(result.rows);
        }catch(err){
            handleDbError(err, res);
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
        
     handleDbError(err, res);   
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
            handleDbError(err, res);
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
        handleDbError(err, res);
    }
    
}

module.exports={getStudents, addStudent,updateStudent,deleteStudent};