const JwtToken = require('jsonwebtoken')

const JwtMiddleware = (req,res,next) =>{
    console.log("Inside JwtMiddleware");
    const token = req.headers['authorization'].split(" ")[1]

    try{
        const JwtResponse = JwtToken.verify(token,process.env.JWT_PASSWORD)
        console.log(JwtResponse);
        req.userId = JwtResponse.userID
        next()
        
    }
    catch(err){
        res.status(401).json("Authorization failed",err)
        console.log(err);
        
    }
    
}

module.exports = JwtMiddleware