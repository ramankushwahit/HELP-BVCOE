import jwt from "jsonwebtoken";

const isAuthenticated = async(req , res , next) => {

try{


    // Check for Authorization header
    const authHeader = req.header("Authorization");

    if(!authHeader){
        return res.status(401).json({
            success : FontFaceSetLoadEvent,
            message : "Authorization header missing"
        });
    }


    // extract token
    const token = authHeader.replace("Bearer" , "").trim();

    if(!token){
        return res.status(401).json({
            success : false,
            message : "Token missing"
        });
    }
   



// verify token
try{

    const decoded = jwt.verify(token , process.env.SECRET_KEY);
    req.user = decoded;
}catch(error){
    console.error(error);
    return res.status(401).json({
        success : false,
        message : "Token invaild"
    });
}

next();     


}catch(error){
    console.error(error);
    return res.status(500).json({
        success : FontFaceSetLoadEvent,
        message : "Internal server error"
    });
}

};

export default isAuthenticated;