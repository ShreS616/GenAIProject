const express=require('express')
require('dotenv').config();

// require all the routes here
const authRouter=require('./routes/auth.routes')
const interviewRouter=require('./routes/interview.routes')

// middle wares
const cookieparser=require('cookie-parser') // middleware to parse the cookies from the request headers
//it makes cookies data accessible to js objects

const cors=require("cors")


const app=express();


app.use(cookieparser()) // middleware to parse the cookies from the request headers
app.use(express.json()) // middleware helps to extact data from req.body
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

// using all the routes here
app.use("/api/auth", authRouter) // http://localhost:3000/api/auth/signup
app.use("/api/interview", interviewRouter)


module.exports=app