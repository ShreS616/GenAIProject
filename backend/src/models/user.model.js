const mongoose=require('mongoose')


const userSchema=new mongoose.Schema({   //  it is a blueprint for the data
    username:{
        type:String,
        required:true,
        unique:[true, "Username already exists"]
    },

    email:{
        type:String,
        required:true,
        unique:[true, "Account already exists with current email address"]
    },

    password:{
        type:String,
        required:true
    }
})


const userModel=mongoose.model("user", userSchema) // it will create a collection named users in the database and store the data in the form of documents as per the userSchema defined above

module.exports=userModel