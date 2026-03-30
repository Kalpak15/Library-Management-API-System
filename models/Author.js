const mongoose = require("mongoose")

const authorSchema = new mongoose.Schema({
 
     name:{
        type:String,
        require:true,
     },
     books:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"Book"
     }

})

module.exports = mongoose.model("Author",authorSchema)