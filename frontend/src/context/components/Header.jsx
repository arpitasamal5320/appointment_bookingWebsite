import React from 'react'
import { assets } from './assets/assets';
import "bootstrap-icons/font/bootstrap-icons.css";

export const Header = () => {
  return (

<div className="container mt-4">
  <div className="row g-0">
    {/* Left Section */}
    <div className="col-lg-8 col-md-12">
      <div
        className="jj"
        style={{
          backgroundColor: "rgba(107, 119, 227, 1)",
          minHeight: "600px",
        }}
      >
        {/* Heading */}
        <div className="head p-5 d-flex justify-content-center text-white text-center">
          <h1>
            Book Appointment <br />
            With Trusted Doctors
          </h1>
        </div>

        {/* Inner container with image + text */}
        <div className="container">
          <div className="row align-items-center p-5">
            {/* Left side (Image) */}
            <div className="col-md-6 col-12 d-flex justify-content-center mb-3 mb-md-0">
              <img
                src={assets.group_profiles}
                alt="profiles"
                className="img-fluid"
              />
            </div>

            {/* Right side (Text) */}
            <div className="col-md-6 col-12 d-flex justify-content-center">
              <p className="text-white text-center text-md-start">
                Simply browse through our extensive list of trusted doctors
              </p>
            </div>
          </div>
        </div>

        {/* Button */}
        <div className="d-flex" style={{marginLeft:"150px", marginTop:"20px"}}>
          <button type="button" className="btn btn-info rounded-pill" style={{backgroundColor: "rgba(225, 226, 232, 1)",marginLeft:"4px"}}>
            <a href="speciality" className="text-black text-decoration-none">
              Book Appointment
            </a>{" "}
            <i className="bi bi-arrow-right-circle-fill ms-3"></i>
          </button>
        </div>
      </div>
    </div>

    {/* Right Section */}
    <div
      className="col-lg-4 col-md-12 m-0 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "rgba(107, 119, 227, 1)",
        minHeight: "600px",
      }}
    >
      <img
        src={assets.header_img}
        alt="Header"
        className="img-fluid"
        style={{ maxHeight: "100%" }}
      />
    </div>
  </div>
</div>


  )
}

export default Header;