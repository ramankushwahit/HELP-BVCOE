import {User} from "../models/User.js"
import jwt from 'jsonwebtoken';
const { JsonWebTokenError } = jwt;
import bcrypt from 'bcryptjs';

// register 

export const register = async(req, res)=>{
try{

 const {fullname , email , password , phonenumber , role , profilepic} = req.body;
// check all fields
if(!fullname || !email || !password || !phonenumber || !role || !profilepic){
    return res.status(400).json({
        message : "All fields are required",
        success : false
    });
}

// check user already exist or not
const user = await User.findOne({email});
if(user){
    return res.status(400).json({
        message : "Account already exist with this email",
        success : false
    });
}

// hash password
const hashed = await bcrypt.hash(password , 10);

  // Set profile picture URL
//   const pp = `https://avatar.iran.liara.run/username?username=${nickName}`;

  
  // create new user
  await User.create({
    fullname,
    email,
    password : hashed,
    phonenumber,
    role ,
    profilepic 
  });

// return
   return res.status(200).json({
      message : "Account registered successfully",
      success : true
   });



}catch(error){
    console.error(error);
    return res.status(500).json({
        message : "Could not register",
        success : false
    });
}

};

export const login = async(req , res)=>{
try{
   
const{email , password , role } = req.body;
if(!email || !password || !role){
     return res.status(400).json({
        message : "please fill all fields",
        successs : false
     });
}

// check email exist or not 
let user = await User.findOne({email});
if(!user){
    return res.status(400).json({
        message : "incorrect email",
        success : false,
    });
}

// check password is correct or not 
const ispasswordMatched  = await bcrypt.compare(password , user.password);
if(!ispasswordMatched){
    return res.status(400).json({
        message : "Password is incorrect",
        success : false,
    });
}

// check role of user
if(role !== user.role){
    return res.status(400).json({
        message : "Account does't exist with current role.",
        success : false,
    });
}

// generate token
const tokenData = {
     userId : user._id,
};
const token = await jwt.sign(tokenData , process.env.SECRET_KEY,{
    expiresIn : "1d", 
});

user = {
_id : user._id,
fullname : user.fullname,
email : user.email,
Phonenumber : user.Phonenumber,
role : user.role,
}

return res.status(200).cookie("token" , token , {
        maxAge : 1 * 24 * 60 * 60 * 1000,
        httpsOnly : true,
        sameSite : "strict",
})
.json({
    message : `Welcome back ${user.fullname}`,
    user,
    success : true
});

}catch(error){
    console.error(error);
    return res.status(400).json({
        message : "something went wrong during login",
        success : false,
    });
}

};


// log out 

export const logout = async(req , res)=>{
try{
    
    return res.status(200).cookie("token" , "" , {maxAge : 0}).json({
        message : "Logged out successfully",
        success : true
    })

}catch(error){
    console.error(error);
    return res.status(500).json({
        message : "could not logged",
        success : false
    }) 
}   
}


// Get other users excluding logged-in user

export const getOthersUsers = async(req , res)=>{
try{
   const loggedInUserId = req.user.id; 
   const otherUsers = await User.find({_id : {$ne : loggedInUserId}}).select("-password");
   
   return res.status(200).json(otherUsers); 

}catch(error){
    console.error(error);
    return res.status(500).json({
        message : "Error fetching other users",
        success : false
    });
}

};

export const userInfo = async(req , res)=>{
  const userId = req.user.userId;
  
  console.log(userId);
  const user = await User.findById(userId).populate(
                      
    {path:"reports"}
  );

  if(!user){
    return res.status(404).json({
        message:"user not found",
    });
  }

  return res.status(200).json(user)

}












