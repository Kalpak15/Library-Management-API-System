const mongoose = require("mongoose")


const dbConnect = ()=>{
     mongoose.connect(process.env.DATABASE_URL)
            .then(()=>{
                console.log("The Database is Conneted Succesfully")
            })
            .catch((error)=>{
                console.log(error.message)
                process.exit(1)
            })
}

module.exports = dbConnect