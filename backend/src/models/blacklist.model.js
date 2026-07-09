const mongoose=require('mongoose')

const blacklistTokenSchema=new mongoose.Schema({
    token:{
        type:String,
        required:[true, "Token is required to be added to the blacklist"]
    }
},
{
    timestamps:true  // this is passed as a second argument to the schema to automatically add createdAt and updatedAt fields to the schema

})


const TokenBlacklistModel=mongoose.model("blacklistToken", blacklistTokenSchema)

module.exports=TokenBlacklistModel