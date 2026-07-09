

// HOOKS LAYER


import { useContext,useEffect } from "react";
import { AuthContext } from "../auth.context.jsx";
import {login, register, logout, getMe} from "../services/auth.api.js"

export const useAuth = () => {


    const context= useContext(AuthContext)
    const {user,setUser,loading,setLoading}=context

    const handleLogin= async ({email, password})=>{
        setLoading(true)
        try{
        const data= await login({email,password})
        setUser(data.user) // as our backend api sends user as response
        }catch(err){
            console.log(err);

        }finally { 
        setLoading(false)
        }
    }


    const handleRegister= async ({username,email,password})=>{
        setLoading(true)
        try{
        const data= await register({username,email,password})
        setUser(data.user) 
        }catch(err){
            console.log("Registration failed:", err.response?.data);
        }finally{
         setLoading(false)
        }
    }

    const handleLogout= async ()=>{
        setLoading(true)
        try{
        const data= await logout()
        setUser(null)
        }catch(err){
            console.log(err);
        }finally{
        setLoading(false)
        }


    }


     useEffect(() => {  //use to handle userState reset problem after login

      const getAndSetUser=async()=>{
        try{
         const data=await getMe() // this api gets data from cookies which will not affect by reload
         setUser(data.user)
        }catch(err){
            console.log("token expired login again ",err)
        }finally{
         setLoading(false)
        }
      }
    
       getAndSetUser();

    }, [])



    return {user,loading,handleLogin,handleRegister,handleLogout}




}
