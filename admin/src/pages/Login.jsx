/*
import React, { useState } from 'react'
import { assets } from '../assets/assets'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios'
const Login = () => {
  const [state, setState] = useState('Admin')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  const {setAToken,backendUrl} = useContext(AdminContext)
  const onSubmitHandler = async (event) => {
  event.preventDefault();
  try {
    if (state === "Admin") {
      const { data } = await axios.post(
        backendUrl + "/api/admin/login", // ✅ ensure slash
        { email, password }
      );

      console.log("Full response:", data); // 👈 always log this

      if (data.success) {
        localStorage.setItem("aToken", data.token);
        setAToken("Token:", data.token);
          toast.success("Login successful!");
      } else {
        toast.error(data.message || "Invalid Credentials");
      }
    } else {
      console.log("Other user type login not implemented yet");
    }
  } catch (error) {
    console.error(
      "Login error:",
      error.response ? error.response.data : error.message
    );
  }
};


  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{ minHeight: "100vh" }}
    >
      <form onSubmit={onSubmitHandler}
        className="p-4 rounded shadow"
        style={{ backgroundColor: "#ffffff", width: "350px" , marginLeft:"550px" }}
      >
        <div className="text-center mb-4">
          <p>
            <span style={{ color: "rgba(107, 119, 227, 1)", fontWeight: "bold" }}>
              {state}
            </span>{" "}
            Login
          </p>
        </div>

        <div className="mb-3">
          <p>Email</p>
          <input type="email" required onChange={(e)=>setEmail(e.target.value)} value={email} className="form-control" />
        </div>

        <div className="mb-3">
          <p>Password</p>
          <input type="password" required onChange={(e)=>setPassword(e.target.value)} value={password} className="form-control" />
        </div>

        <button
          type="submit"
          className="btn w-100 text-white"
          style={{
            backgroundColor: "rgba(107, 119, 227, 1)",
            boxShadow: "0px 4px 6px rgba(0,0,0,0.3)"
          }}
        >
          Login
        </button>
        {
          state === "Admin" ? <p>Doctor Login ? <span onClick={()=>setState('Doctor')}  style={{ 
    color: "rgba(107, 119, 227, 1)", 
    textDecoration: "underline", 
    cursor: "pointer" 
  }}>Click here</span></p>
                            : <p>Admin Login  ? <span  onClick={()=>setState('Admin')}  style={{ 
    color: "rgba(107, 119, 227, 1)", 
    textDecoration: "underline", 
    cursor: "pointer" 
  }}>Click here</span></p>
        }
      </form>
    </div>
  )
}

export default Login   */
 

import React, { useState, useContext } from 'react'
import { assets } from '../assets/assets'
import 'bootstrap/dist/css/bootstrap.min.css'
import { AdminContext } from '../context/AdminContext'
import { ToastContainer, toast } from 'react-toastify'
import axios from 'axios'



const Login = () => {
  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { setAToken, backendUrl } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      if (state === 'Admin') {
        const { data } = await axios.post(
          backendUrl + '/api/admin/login',
          { email, password }
        )

        console.log('Full response:', data)

        if (data.success) {
          localStorage.setItem('aToken', data.token)
          setAToken(data.token)   // ✅ fixed
          toast.success('Login successful!')
        } else {
          toast.error(data.message || 'Invalid Credentials')
        }
      } else {
        console.log('Other user type login not implemented yet')
      }
    } catch (error) {
      console.error(
        'Login error:',
        error.response ? error.response.data : error.message
      )
      toast.error('Something went wrong. Please try again!')
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '100vh' }}
    >
      <form
        onSubmit={onSubmitHandler}
        className="p-4 rounded shadow"
        style={{ backgroundColor: '#ffffff', width: '350px', marginLeft: '550px' }}
      >
        <div className="text-center mb-4">
          <p>
            <span
              style={{
                color: 'rgba(107, 119, 227, 1)',
                fontWeight: 'bold'
              }}
            >
              {state}
            </span>{' '}
            Login
          </p>
        </div>

        <div className="mb-3">
          <p>Email</p>
          <input
            type="email"
            required
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <p>Password</p>
          <input
            type="password"
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="form-control"
          />
        </div>

        <button
          type="submit"
          className="btn w-100 text-white"
          style={{
            backgroundColor: 'rgba(107, 119, 227, 1)',
            boxShadow: '0px 4px 6px rgba(0,0,0,0.3)'
          }}
        >
          Login
        </button>

        {state === 'Admin' ? (
          <p>
            Doctor Login ?{' '}
            <span
              onClick={() => setState('Doctor')}
              style={{
                color: 'rgba(107, 119, 227, 1)',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Admin Login ?{' '}
            <span
              onClick={() => setState('Admin')}
              style={{
                color: 'rgba(107, 119, 227, 1)',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              Click here
            </span>
          </p>
        )}
      </form>

      {/* ✅ Toast container required */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default Login
