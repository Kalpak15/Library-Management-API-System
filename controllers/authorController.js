const mongoose =  require("mongoose")

const Author = require("../models/Author")


const getAllAuthors = async(req,res)=>{ 
    
    const page = parseInt(req.page)
    const limit = parseInt(req.limit)

    const skip = (page -  1) * limit

    try{
        
        const allAuthors = await Author.find().skip(skip).limit(limit)
                                       .populate("books")
        
        if(!allAuthors){
            return res.status(404).json({
             message:"Authors Not Found"
            })
        }

        return res.status(200).json({
         message:"All Authors Found",
         data:allAuthors
        })
        
        
    }
    catch(error){
        return res.status(500).json({
            message:"Error Occured",
            data:error.message
        })
    }
}

const getAllAuthorsById = async(req,res)=>{ 
    try{
        
        const {id} = req.params
        
        const getAuthor = await Author.findById(id)
                                      .populate("books")
        
        return res.status(200).json({
         message:"Author Found",
         data:getAuthor
        })
        
    }
    catch(error){
       return res.status.json({
        message:"Error Occured",
        data:error.message,
        data:error.message
       })
    }
}

const deleteAuthor = async(req,res)=>{ 
    try{
           const {id} = req.params
           
           const deleteAuthor = await Author.findByIdAndDelete(id,{new:true})

           return res.status(200).json({
                message:"delete Successfully",
                data:deleteAuthor
           })

    }
    catch(error){
       return res.status.json({
        message:"Error Occured",
        data:error.message
       })
    }
}

         

module.exports = {getAllAuthors,getAllAuthorsById,deleteAuthor}