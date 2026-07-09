require('dotenv').config()
const app=require('./src/app')
const connectDB=require('./src/config/database')
// const invokeGeminiAi = require('./src/services/ai.service')
// const generateInterviewReport= require("./src/services/ai.service")
// const {resume,selfDescription,jobDescription}=require("./src/services/temp")
connectDB()
//invokeGeminiAi()

//generateInterviewReport({resume,selfDescription,jobDescription})

app.listen(3000,()=>{
    console.log(`server is running on port port 3000`)
})