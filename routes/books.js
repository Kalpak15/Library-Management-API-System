const express = require("express")

const router = express.Router()

const {getAllBooks,getBookById,addBook,updateBook} = require("../controllers/bookController")

router.get('/getBooks',getAllBooks)
router.get('/getBookByID/:id',getBookById)
router.post('/addbook',addBook)
router.post('/updatebook',updateBook)

module.exports = router