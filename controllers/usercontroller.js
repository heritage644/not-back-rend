const asyncHandler = require("express-async-handler")
const User= require("../config/models/model-user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const env = require("dotenv").config()
//@desc register user
//@routes POST /api/users/register
//@access public
const registerUser = asyncHandler(async (req, res)=> {

const {userName, email, password } = req.body
const allowedFields = ["userName", "email", "password"];
const receivedFields = Object.keys(req.body);
const hasExtraFields = receivedFields.some(
  field => !allowedFields.includes(field)
);

if (hasExtraFields) {
  return res.status(400).json({ message: "Invalid fields provided" });
}
 
 if (!userName || !email || !password) {
    res.status(400)
     throw new Error ("All fields are required")
}

const userExists = await User.findOne({email})
if (userExists) {
    res.status(400)
    throw new Error("user already exists")
    
} 


const salt = await bcrypt.genSalt(10)
const hashedPassword = await bcrypt.hash(password, salt)
const user = await User.create({
    userName,
    email,
    password: hashedPassword
})
if (user) {
    res.status(201).json({message: "user registered",
        userName,
        email,
        password
    })
}
else {
   
}
})

//@desc LogIn user
//@routes POST /api/users/login
//@access public
const loginUser = asyncHandler(async (req, res)=> {
    const {email, password} = req.body
    const allowedFields = ["email", "password"];
const receivedFields = Object.keys(req.body);

const hasExtraFields = receivedFields.some(
  field => !allowedFields.includes(field)
);

if (hasExtraFields) {
  return res.status(400).json({ message: "Invalid fields provided" });
}
  if (!email || !password) {
    res.status(400)
    throw new Error( "all fields are required " )
  } 
  const user = await User.findOne({email})
  
 if (user && (await bcrypt.compare(password, user.password)))  {
    const accessToken = jwt.sign({
        user : {
             id: user.id,
            userName : user.userName,
            email : user.email
            
        }
    }, process.env.JWT_SECRET,
    {expiresIn: "1d"}
    
) 
res.status(200).json({
    accessToken,
    userId: user.id,
    userName: user.userName,
    email: user.email,

    // optional: also send separately
});
  } else {
    res.status(401)
    throw new Error("email or password invalid")
  }});

  //@desc GET user
//@routes POST userName
//@access public

module.exports = {
    registerUser,
    loginUser,
    
};