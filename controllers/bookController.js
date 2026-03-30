const Book = require('../models/Book')
const fs = require("fs")

const getAllBooks = async(req,res)=>{ //pagination
    
    const page = req.parseInt(req.params.page)
    const limit = req.parseInt(req.params.limit)

    const skip = (page - 1 ) * limit

    try{

        const responce = await Book.find().skip(skip).limit(limit)
        
        return res.status(200).json({
            status:true,
            data:responce,
            message:"All Books Fect Successfully"
        })
    
    }
    catch(error){
        return res.status(500).json({
            status:false,
            data:error.message,
            message:"Not able fetch all books"
        })
    }
}

const getBookById = async(req,res)=>{
    try{
        
        const {id}  = req.params
        
        const BooksResponce = await Book.findById(id)
        
        return res.status(200).json({
            status:true,
            data:BooksResponce,
            message:"Book Fect Successfully by its ID"
        })
        
    }
    catch(error){
        return res.status(500).json({
            status:false,
            data:error.message,
            message:"Not able fetch book by id"
        })
    }
}


const addBook = async(req,res)=>{
    try{
        
        const{title,author,category} = req.body

        if(!title||!author||!category){
                return res.status(500).json({
                message:"Plese fill all detailes"
            })
        }

        const createEntry = await Book.create({title,author,category});
          
        console.log(createEntry)


        return res.status(200).json({
            status:true,
            message:"Successfuly creat a book."
        })
    }
    catch(error){
        return res.status(500).json({
            status:false,
            data:error.message,
            message:"Not able Create a Book"
        })
    }
}

const updateBook = async(req,res)=>{
    try{
    
         const{title,author,category} = req.body
         const {id} = req.params
          
         const updateBook = await Book.findByIdAndUpdate(id , {$set:{name:"jamil"}} , {new:true} )


         console.log(updateBook)

         return res.status(200).json({
           status:true,
           message:"SuccessFully Updated the Book",
           data:updateBook
         })
    }
    catch(error){
        return res.status(500).json({
            status:false,
            data:error.message,
            message:"Not able Update a Book"
        })
    }
}

const deleteBook = async(req,res)=>{
    try{
        const {id} = req.params
        
        if(!id){
            return res.status(500).json({
                messgae:"Id is missing"
            })
        }
        
        
        const deleteBook = await Book.findByIdAndDelete(id)
        
        return res.status(400).json({
            message:"Message Delete Successfully",
            data:deleteBook
        })
        
        
    }
    catch(error){
        return res.status(500).json({
            status:false,
            data:error.message,
            message:"Not able Update a Book"
        })
    }

}



const addBookCover = async(req,res)=>{
      try{
        
        
        // const {id}  = req.params
        
        const coverFile = req.files.coverfile
        
        console.log(coverFile)
        if(!coverFile){
            return res.status(404).json({
                message:"Please add Cover File",
            })
        }
        
        // const imageExt = coverFile.name.split(".")[1];
        const path = __dirname + '/tmp/' + coverFile.name
        

        await coverFile.mv(path)
        
        
        fs.unlink(path,(error)=>{
            if(error){
                console.log("Not deleted")
                console.log(error.message)
              }
              else{
                console.log("Successfully put file in server")
            }
        })


        return res.status(200).json({
            message:"Cover File Added Successfully",
            data:coverFile
        })  

      }
      catch(error){
        return res.status(500).json({
            message:"Error Occured",
            data:error.message
        })
      }
}


module.exports = {getAllBooks,getBookById,addBook,updateBook,deleteBook,addBookCover}
