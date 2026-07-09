
// UI LAYER = it's purpose is to showcase the UI and handle the navigation

import React from 'react'
import '../auth.form.scss'
import { useNavigate,Link, Navigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useState } from 'react'


const Login = () => {

  
  const {loading,handleLogin}=useAuth()
  const navigate=useNavigate()

  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const handleSubmit= async (e) => {
    e.preventDefault()
    handleLogin({email,password})
    navigate('/')
  }

  if(loading){
    return <div>Loading...</div>
  }

  return (
    <main >
    
        <div className="form-container">
            <h1>Login</h1>

             <form onSubmit={handleSubmit} className="login-form">
                 <div className="input-group">
                     <label htmlFor="email">Email</label>
                     <input 
                     onChange={(e)=>setEmail(e.target.value)}
                     type="email" id="email" name="email" placeholder="Enter your email" />
                 </div>
                 <div className="input-group">
                     <label htmlFor="password">Password</label>
                     <input 
                     onChange={(e)=>setPassword(e.target.value)}
                     type="password" id="password" name="password" placeholder="Enter your password" />
                 </div>
                 <button className='button primary-button'>Login</button>
             </form>
             <p className='redirect-link'>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
        
    </main>
  )
}

export default Login