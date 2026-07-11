import { createContext, useEffect, useState } from "react";



export let userContext = createContext()
export default function UserContextProvider ({children}){

const [userToken, setUserToken] = useState(null)

useEffect(()=>{
    if (localStorage.getItem('token')){
        setUserToken(localStorage.getItem('token'))
    }
},[])

    return <userContext.Provider value={{ userToken, setUserToken }} >
        {children}
    </userContext.Provider>




}


