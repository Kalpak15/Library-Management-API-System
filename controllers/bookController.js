const Book = require('../models/Book')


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
          
         const updateBook = await Book.findByIdAndUpdate(id)

         console
    }
    catch(error){
        return res.status(500).json({
            status:false,
            data:error.message,
            message:"Not able Update a Book"
        })
      }
}

module.exports = {getAllBooks,getBookById,addBook,updateBook}