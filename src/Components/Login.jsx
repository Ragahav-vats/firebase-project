import React from 'react'
import { useContext } from 'react';
import { Context } from './ContextAPI';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';
import { useState } from 'react';

export default function Login() {
    const {isLogin,setIsLogin,isGoggleLogin,goggle} = useContext(Context);
    const navigate = useNavigate(); // Executable function
    const [loading,setLoading] = useState(0);

    useEffect(()=>{
        if(isLogin==1){
             navigate("/");
        }
       
    },[isLogin])



  return (
    <>
        <div className='container-fluid py-5'>
        <div className='container'>
            <div className='row text-center mb-3'>
                <h1>Login User</h1>
            </div>
            <div className='row'>
                <div className='col-2'></div>
                <div className='col-8'>
                    <form className='border p-3 mb-5'>
                        <div class="mb-3">
                            <label for="email" class="form-label">Email address</label>
                            <input type="email" class="form-control" id="email" name='email' required/>                          
                        </div>
                        <div class="mb-3">
                            <label for="exampleInputPassword1" class="form-label">Password</label>
                            <input type="password" class="form-control" id="exampleInputPassword1" required/>
                        </div>
                        {/* <button type="submit" class="btn btn-primary">Submit</button> */}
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
