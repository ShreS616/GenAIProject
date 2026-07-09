import {createBrowserRouter,Navigate} from 'react-router'
import Login from './features/auth/Pages/Login.jsx'
import Register from './features/auth/Pages/Register.jsx'      
import Protected from './features/auth/components/Protected.jsx'
import Home from './features/interview/Pages/Home.jsx'
import Interview from './features/interview/Pages/Interview.jsx'

export const router=createBrowserRouter([
    {
        path: '/',
        element: <Protected><Home/></Protected>
    },
    {
         path:'/register',
         element:<Register/>
     },  
    {
       path:'/login',
       element:<Login/>
    },
    {
        path:'/interview/:interviewId',
        element: <Protected> <Interview /></Protected>
    }
])


