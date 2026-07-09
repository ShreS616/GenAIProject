import {useAuth} from "../hooks/useAuth"
import { Navigate } from "react-router"
import React from "react"

// which ever page is wraped inside this component can't be accessed without login




const Protected = ({children}) => {

    const {loading,user}=useAuth()

    if(loading){
        return(<main><h1>Loading . . . . . 😊</h1></main>)
    }

    if(!user){  // means user is set to null implies he hasn't login or register
       return <Navigate to={'/login'}/> 
    }

  return children
}

export default Protected


