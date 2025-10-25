
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import axios from 'axios'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export const Login = () => {
  const {backendUrl, token, setToken } = useContext(AppContext)
  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();
const onSubmitHandler = async (event) => {
  event.preventDefault();
  try {
    if (state === "Sign Up") {
      // signup
      const { data } = await axios.post(backendUrl + "/api/user/register", {
        name,
        email,
        password,
      });

      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        toast.success(data.message || "SignUp successful!");
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } else {
      // login
      const { data } = await axios.post(backendUrl + "/api/user/login", {
        email,
        password,
      });

      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        toast.success(data.message || "Login successful!");
        navigate('/');
      } else {
        toast.error(data.message);
      }
    }
  } catch (error) {
    toast.error(error.message);
  }
};

  


  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <form
        onSubmit={onSubmitHandler}
        className="p-4 border rounded shadow-sm bg-light hover-border"
        style={{ minWidth: "300px", maxWidth: "400px", width: "100%", transition: "0.3s" }}
      >
        <h3 className="text-center mb-3">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </h3>
        <p className="text-center mb-4">
          Please {state === "Sign Up" ? "Sign Up" : "Login"} to book appointment!
        </p>

        {state === "Sign Up" && (
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Enter your full name"
              required
            />
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Enter your password"
            required
          />
        </div>

        <button
          type="submit"
          className="btn shadow w-100"
          style={{
            backgroundColor: "rgba(107, 119, 227, 1)",
            transition: "0.3s",
          }}
        >
          {state === "Sign Up" ? "Sign Up" : "Login"}
        </button>

        <p
          className="text-center mt-3"
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => setState(state === "Sign Up" ? "Login" : "Sign Up")}
        >
          {state === "Sign Up"
            ? "Already have an account? Login"
            : "Don't have an account? Sign Up"}
        </p>

        {/* Inline CSS for hover effect */}
        <style>
          {`
            .hover-border:hover {
              box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
              border-radius: 0.5rem;
            }
          `}
        </style>
      </form>
    </div>
  );
};

export default Login;
