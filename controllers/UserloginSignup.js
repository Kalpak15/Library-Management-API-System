const User = require("../models/User")
const jwt = require("jsonwebtoken")

const userLogin = async(req,res)=>{
    try{
        
        const {email,password} = req.body

        if(!email || !password){
            return res.status(404).json({
                message:"Some ffeild is missing"
            })
        }
        
        const userResponce = await User.findOne(email)

        if(!userResponce){
            return res.status(404).json({
                message:"User is Missing. pleas register"
            })    
        }
        
        if(password!==userResponce.password){
            return res.status(404).json({
                message:"Wrong password"
            })    
        }




    }   
    catch(error){
        return res.status(500).json({
            message:"The Error Occured",
            data:error.message
        })       
    }

}

module.exports = {userLogin}