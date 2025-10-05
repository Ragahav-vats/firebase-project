import React, { useState } from 'react'
import { useContext } from 'react';
import { Context } from './ContextAPI';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { toast } from 'react-toastify';
import app from '../Firebase/config';

export default function Register() {
     const {isLogin,setIsLogin,isGoggleLogin,goggle} = useContext(Context);
    const navigate = useNavigate(); // Executable function

    useEffect(()=>{
        if(isLogin==1){
             navigate("/");
        }
       
    },[isLogin])

    const [loading,setLoading] = useState(0);

    const register = (event) =>{
        event.preventDefault();
        setLoading(1);
        const auth = getAuth(app);
        createUserWithEmailAndPassword(auth, event.target.email.value, event.target.Password.value)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            console.log(user);
            setLoading(0);
            toast.success('Register successful !');
            setIsLogin(1);
            localStorage.setItem('user-login',1);
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            toast.error('errorMessage');
            // ..
        });
    }
  return (
    <>
        <div className='container-fluid py-5'>
        <div className='container'>
            <div className='row text-center mb-3'>
                <h1>Register User</h1>
            </div>
            <div className='row'>
                <div className='col-2'></div>
                <div className='col-8'>
                    <form className='border p-3 mb-5' onSubmit={register}>
                        <div class="mb-3">
                            <label for="email" class="form-label">Email address</label>
                            <input type="email" class="form-control" id="email" name='email' required/>                          
                        </div>
                        <div class="mb-3">
                            <label for="exampleInputPassword1" class="form-label">Password</label>
                            <input type="password" class="form-control" name='Password' id="exampleInputPassword1" required/>
                        </div>
                        <button type="submit" class="btn btn-primary" disabled={loading == 1 ? 'disabled' : ''}>
                            {
                                loading == 1
                                ?
                                <>
                                 <span class="spinner-border spinner-border-sm"></span>Loading...
                                 </>
                                 :
                                 'submit'
                            }
                       
                        
                        </button>
                    </form>
                            <button type="button" onClick={goggle} class="btn btn-primary" disabled={isGoggleLogin == 1 ? 'disabled' : ''}>
                            {
                                isGoggleLogin == 1
                                ?
                                <>
                                 <span class="spinner-border spinner-border-sm"></span>Loading...
                                 </>
                                 :
                                 'Login with Goggle'
                            }
                       
                        
                        </button>
                </div>
                <div className='col-2'></div>
            </div>
        </div>
      </div>
    </>
  )
}
