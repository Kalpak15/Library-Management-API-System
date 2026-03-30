const express = require("express")

const router = express.Router()

const {getAllBooks,getBookById,addBook,updateBook,deleteBook,addBookCover} = require("../controllers/bookController")

router.get('/getBooks',getAllBooks)
router.get('/getBookByID/:id',getBookById)
router.post('/addbook',addBook)
router.post('/updatebook/:id',updateBook)
router.delete('/deletebook/:id',deleteBook)
router.post('/addbookcover',addBookCover)

module.exports = router