import React, {useState} from 'react'
import { createContext } from 'react';
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth"
import { toast } from 'react-toastify';
import app from '../Firebase/config';



const Context = createContext();

export default function ContextAPI({children}) {
     const userLogin = localStorage.getItem('user-login') ?? 0;
    const [isLogin,setIsLogin] = useState(false);
        const [isGoggleLogin,setIsGoggleLogin] = useState(0);
        const goggle = () =>{
          const provider = new GoogleAuthProvider();
          const auth = getAuth(app);
            signInWithPopup(auth, provider)
              .then((result) => {
                const user = result.user;
                toast.success('Login Successfully !');
              }).catch((error) => {
                const errorMessage = error.message;
                toast.error(errorMessage);
              });


      console.log('Hello');
    }

    const data = {isLogin,setIsLogin ,isGoggleLogin,setIsGoggleLogin,goggle};

  return (
    <>
      <Context.Provider value={data}>
        {children}
      </Context.Provider>
    </>
  )
}
export{Context}
