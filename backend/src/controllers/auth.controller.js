const userModel=require('../models/user.model')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')
const tokenBlacklistModel=require('../models/blacklist.model')




/**
 * @name regiesterUserController
 * @description //handle the registration of a new user. expects username, email and password from the request body and create a new user in the database.
 * @route POST /api/auth/register
 * @access Public
 */

async function registerUserController(req,res){

    const {username,email,password}=req.body

//step 1: validate the request body
if(!username || !email || !password){
    return res.status(400).json({
        success:false,
        message:"Please provide all the required fields"
    })

}

//step 2: check if the user already exists in the database

const isUserAldereadyExists=await userModel.findOne({
    $or:[{username} , {email}]
})

if(isUserAldereadyExists){
    return res.status(401).json({
        message:"account aldredy exist with the given email or username"
    })
}

const hash= await bcrypt.hash(password,10);

//step-3 now we can create a new user and generate a jwt token for user
const user= await userModel.create({
    username,
    email,
    password:hash
})

const token=jwt.sign(
    {id:user._id, username:user.username},
    process.env.JWT_SECRET,
    {expiresIn:'1d'}
)

//set the token in the cookie
res.cookie("token",token)

res.status(201).json({
    message:"user registered successfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
})


}

/**
 * @name loginUserController
 * @description //handle the login of a user. expects email and password from the request body and generate a jwt token for user.
 * @route POST /api/auth/login
 * @access Public
 */

async function loginUserController(req,res){
    const {email,password}=req.body

    //step 1: validate the request body
    if(!email || !password){
        return res.status(400).json({
            message:"Please provide all the required fields"
        })
    }    
    // later remember to add validation for email and password format

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const isPasswordMatch=await bcrypt.compare(password,user.password)

    if(!isPasswordMatch){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token=jwt.sign(
        {id:user._id, username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:'1d'}
    )

    //set the token in the cookie
    res.cookie("token",token)

    res.status(200).json({
        message:"user loggedIn successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })

}

/**
 * @name logoutUserController
 * @description //handle the logout of a user by clearing the token cookie.
 * @route GET /api/auth/logout
 * @access Public
 */

async function logoutUserController(req,res){

    const token=req.cookies.token

    if(token){
        await tokenBlacklistModel.create({token})
    }



    res.clearCookie("token")
    res.status(200).json({
        message:"user logged out successfully"
    })
}


async function getMeController(req,res){
    const user=await userModel.findById(req.user.id)

    res.status(200).json({
        message:"user details fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })  
        }



module.exports={registerUserController, loginUserController, logoutUserController, getMeController}