const jwt = require("jsonwebtoken")

require("dotenv").config()

const authMiddleware = async(req,res,next)=>{
        
    try{

        const token  = req.headers.Authorization
        if(!token){
            return res.status(404).json({
              message:"Token not found"
            })
        }

        const payload = jwt.verify(token,process.env.JWT_SECRET)

        console.log(payload)

        const UserExists = await Author.findById(id)
        
        if(!UserExists){
            return res.json({
                message:"Not teh Authenticate User"
            })
        }
        
        next()

    }
    catch(error){
      return res.status(500).json({
        message:error.message,
        data:"Not able to fetch token"
      })
    }
}



module.exports  = {authMiddleware}