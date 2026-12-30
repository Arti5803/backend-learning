const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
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
const accessToken = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
);

const refreshToken = jwt.sign(
    payload,
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
);
const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

    const expiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
);

await pool.query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)`,
    [payload.userId, refreshTokenHash, expiresAt]
);

    return res.status(200).json({message:"Login successful", accessToken, refreshToken});
}

catch(err)
{
    console.error(err.message);
    return res.status(500).json({message:"Internal server error"});
}
};

const refreshAccessToken = async (req, res) => {
    const refreshToken= req.body.refreshToken;
    if(!refreshToken)
    {
        return  res.status(400).json({message:"Refresh token is reqired"});
    }
    let decoded;
    try
    {
        decoded= jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET);
    }
    catch(err)
    {
        return res.status(401).json({message:"Invalid refresh token"});
    }
    const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

    const result = await pool.query("SELECT * FROM refresh_tokens WHERE user_id=$1 AND token_hash=$2",[decoded.userId, refreshTokenHash])
if (result.rows.length === 0) {
    return res.status(401).json({
        message: "Refresh token not found or revoked"
    });
}


    const payload = {
    userId: decoded.userId,
    role: decoded.role
};

const newAccessToken = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
);

return res.status(200).json({
    message: "Access token refreshed successfully",
    accessToken: newAccessToken
});
}

const logoutUser= async(req,res)=>{
    const refreshToken= req.body.refreshToken;

    if(!refreshToken)
    {
        return res.status(400).json({message:"Refresh token is required"});
    }

    let decoded;

  try {
    decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET);
    } 
    catch (err) {
    return res.status(401).json({
        message: "Invalid or expired refresh token"
    });
}

    const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

    await pool.query("DELETE FROM refresh_tokens WHERE token_hash=$1",[refreshTokenHash]);

    return res.status(200).json({message:"Logged out successfully"});

        
    
}



module.exports = {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
};  

   
