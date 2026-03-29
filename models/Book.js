const mongoose  = require("mongoose")

const Bookschema = new mongoose.Schema({
     
    title:{
        type:String,
        require:true,

    },
    author:{
        type:String,
        require:true,
    },
    catagory:{
        type:String,
        require:true,

    }

})

module.exports = mongoose.model("Book",Bookschema)

