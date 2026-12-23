const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    // Validate user details
    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // Check if email already exists
    try{
      const existingUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
      if (existingUser.rows.length > 0) {
          return res.status(409).json({ message: "Email already exists" });
      }
      const hashedPassword = await bcrypt.hash(password, 12);

     await pool.query(
          "INSERT INTO users (name, email, password) VALUES ($1, $2, $3)  ",
          [name, email, hashedPassword]
      );
      res.status(201).json({ message: "User registered successfully" });
     
    }
    catch(err){
          console.log(err.message);

    if (err.code === "23505") {
        return res.status(409).json({
            message: "Email already exists"
        });
    }
        
        return res.status(500).json({ message: "Internal server error" });
    }

    
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if(!email||!password)
    {
        return res.status(400).json({message:"Email and password are required"})
    }

    // Find user by email
    try{
    const user = await pool.query("SELECT * FROM users WHERE email=$1",[email]);
    if(user.rows.length===0)
    {
        return res.status(401).json({message:"invalid credentials"});
    }

    // Compare password
    const isMatch = await bcrypt.compare(password,user.rows[0].password);
    if(!isMatch)
    {
        return res.status(401).json({message:"Invalid credentials"});
    }


    // Return response

    const payload = {
    userId: user.rows[0].id,
    role: user.rows[0].role
};
const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1h"
});

    return res.status(200).json({message:"Login successful", token});
}

catch(err)
{
    console.error(err.message);
    return res.status(500).json({message:"Internal server error"});
}
};


module.exports = {
    registerUser,
    loginUser
};  
