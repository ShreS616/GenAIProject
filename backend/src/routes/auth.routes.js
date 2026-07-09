
// this file will handle all the routes related to authentication like signup, login, logout, forgot password, reset password etc.
const {Router}=require('express')
const authController=require('../controllers/auth.controller')
const authMiddleware=require('../middlewares/auth.middleware')

const authRouter=Router() // create a new router instance for authentication routes


/**
*@route POST /api/auth/register
*@description Register a new user
*@access Public
*/

authRouter.post("/register",authController.registerUserController)

/**
 * @route Post /api/auth/login
 * @description Login a user using email and password
 * @access Public       
 */

authRouter.post("/login",authController.loginUserController)

/**
 * @route POST /api/auth/logout
 * @description Logout a user by clearing the token cookie
 * @access Public
 */

authRouter.get("/logout",authController.logoutUserController)


/**
 * @route GET /api/auth/get-me
 * @description Get the details of the logged in user
 * @access Private  
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController) // this api is used to get the details of the logged in user. It is a private route, so we need to pass the token in the headers to access this route. The authMiddleware.authUser will verify the token and if it is valid, it will allow access to this route and then the getMeController will fetch the details of the logged in user and send it in the response.

module.exports=authRouter