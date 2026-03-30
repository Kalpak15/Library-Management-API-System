const express = require("express")
const router = express.Router()
const {authMiddleware}  = require("../middlewares/auth")
const {getAllAuthors,getAllAuthorsById,deleteAuthor} = require("../controllers/authorController")

router.get("/getAllAuthors",authMiddleware,getAllAuthors)
router.get("/getAllAuthorsById/:id",authMiddleware,getAllAuthorsById)
router.get("/deleteAuthor/:id",authMiddleware,deleteAuthor)


module.exports  = router