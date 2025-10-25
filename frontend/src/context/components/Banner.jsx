import React from 'react'
import { useState } from "react";
import { assets } from './assets/assets'
import {useNavigate} from 'react-router-dom'

const Banner = () => {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate()
  return (
    <div>
      <div className="container mt-5">
        <div className="row text-center">
          {/* Left Section */}
          <div
            className="col-12 col-md-6 d-flex flex-column justify-content-center align-items-center text-white"
            style={{
              backgroundColor: "rgba(107, 119, 227, 1)",
              minHeight: "600px",
            }}
          >
            <h1>Book Appointment</h1>
            <p>With 100+ Trusted Doctors</p>
            <button onClick={() => { 
             navigate('/login'); 
             window.scrollTo({ top: 0, behavior: "smooth" }); 
         }}

              type="button"
              className="btn rounded-pill"
              style={{
                backgroundColor: hover ? "black" : "white",
                color: hover ? "white" : "black",
               
              }}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              CREATE ACCOUNT
            </button>
          </div>

          {/* Right Section */}
          <div
            className="col-12 col-md-6 d-flex justify-content-center align-items-center"
            style={{
              backgroundColor: "rgba(107, 119, 227, 1)",
              minHeight: "600px",
            }}
          >
            <img
              src={assets.appointment_img}
              className="img-fluid" // ✅ makes image responsive
              alt="Appointment"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner