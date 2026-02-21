import jwt from "jsonwebtoken";

export function authMiddleware(req,res,next){
    let token = req.header("Authorization");

    if(!token){
        return res.status(401).json({ message: "No token provided" });
    }

    token = token.replace("Bearer ", "");

    jwt.verify(token,"sliit2025#",(err,decoded)=>{
        if(err){
            return res.status(401).json({ message: "Invalid token" });
        }
        req.user = decoded;
        next();
    });
}
