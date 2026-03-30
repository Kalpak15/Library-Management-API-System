const mongoose  = require("mongoose")

const Bookschema = new mongoose.Schema({
     
    title:{
        type:String,
        require:true,

    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Author"
    },
    catagory:{
        type:String,
        require:true,
    },
    coverImage:{
        type:String
    }

})

module.exports = mongoose.model("Book",Bookschema)

