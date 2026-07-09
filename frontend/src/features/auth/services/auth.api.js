import axios from "axios";

//API LAYER



//this axios instance is used to make requests to bakend server with base Url and withCredentials set to true
const api=axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true // we need this to give the server access to the cookies
})

// these 4 functions are used to make requests to the backend for authentication purposes. They handle user registration, login, logout, and fetching the current user's details. Each function uses the axios instance to send HTTP requests to the corresponding endpoints on the backend server.

export async function register({username, email, password}) {

  try {
    const response = await api.post("/api/auth/register", {
      username,email,password
    })

    return response.data;

  } catch (err) {
    console.log("Error registering user:", err);
    console.log("Backend response:", err.response?.data);
    throw err; // important
    
  }

  
  

}


export async function login({email, password}) {

  try {
    const response = await api.post("/api/auth/login", 
        {
        email,password
       })

    return response.data;

    } catch (error) {
    console.log("Error logging in user:", error);
    }


}


export async function logout() {
    try{
        const response = await api.get("/api/auth/logout")
    return response.data;

    }catch(err){
        console.log("Error logging out user:", err);
    }
}


export async function getMe() {
  
    try{
        const response= await api.get("/api/auth/get-me")
        return response.data;

    }catch(err){
        console.log("Error getting user data:", err);
    }



}



