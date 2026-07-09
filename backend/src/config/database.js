const mongoose=require('mongoose')
const dns = require("dns");  

// Force Node.js to use Google and Cloudflare DNS
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI,)

        console.log("connected to Database")
    }
    catch(err){
        console.log(err)
    }

}

module.exports=connectDB