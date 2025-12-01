const Users = require("../Model/UserModel");
const JwtToken = require('jsonwebtoken')


exports.registerUserController = async (req,res) =>{
    console.log("Inside registerUserController");
    const {email,name,password} = req.body

    try{
        const existingUser = await Users.findOne({email})
        if(existingUser){
            res.status(401).json("User already exists! Log In to continue")
        }
        else{
            const newUser = new Users({email,name,password})
            newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch(err){
        console.log(err);
        res.status(402).json(err)
        
    }
    
}

exports.loginController = async (req,res) =>{
    console.log("Inside loginController");

    const {email,password} = req.body

    try{
        const existingUser = await Users.findOne({email,password})
        if(existingUser){
            const token = JwtToken.sign({userID:existingUser._id},process.env.JWT_PASSWORD)
            res.status(200).json({user:existingUser,token})
        }
        else{
            res.status(401).json("Invalid Email or Password")
        }
    }
    catch(err){
        console.log(err);
        res.status(402).json(err)
        
    }
    
}