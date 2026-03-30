const express = require("express")
const dbConnect = require('./config/database')
const app = express()
require("dotenv").config()

const PORT  = process.env.PORT || 4000
const fileUpload = require("express-fileupload")


app.use(express.json())
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));

dbConnect()

app.get('/',(req,res)=>{
    return res.json("The HomePage")
})

const book = require('./routes/books')
const author = require('./routes/author')
app.use('/api/v1/books',book)
app.use('/api/v1/author',author)


app.listen(PORT,()=>{
    console.log(`The server is Running on PORT ${PORT}`)
})

