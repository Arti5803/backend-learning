const pool = require("../config/db");



const bcrypt = require("bcrypt");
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

    // Hash the password

    // Insert user into database
};


module.exports = {
    registerUser,
};