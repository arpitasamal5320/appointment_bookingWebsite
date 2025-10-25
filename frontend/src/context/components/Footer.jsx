import React from 'react'
import { assets } from './assets/assets'

export const Footer = () => {
  return (
    <div className="container mt-4" style={{ backgroundColor: "rgba(230, 241, 245, 1)" }}>
      <div className="row text-center text-md-start" style={{ minHeight: "300px" }}>
        
        {/* Left div: 6 columns */}
        <div className="col-12 col-md-6 mb-4 mb-md-0 d-flex flex-column justify-content-center align-items-center" 
             style={{ backgroundColor: "hsla(0, 20%, 97%, 0.90)", padding: "20px", textAlign: "center" }}>
          <div>
            <img src={assets.logo} alt="Logo" style={{ maxWidth: "150px", height: "auto" }} />
          </div>
          <div className="mt-3">
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil perspiciatis eligendi debitis aliquam at aperiam quaerat. Sed, vel. Porro asperiores repellat nostrum, voluptatum sed animi nam tempora amet veniam doloribus.</p>
          </div>
        </div>

        {/* Middle div: 3 columns */}
        <div className="col-12 col-md-3 mb-4 mb-md-0 d-flex flex-column justify-content-center align-items-center" 
             style={{ backgroundColor: "hsla(0, 20%, 97%, 0.90)", padding: "20px", textAlign: "center" }}>
          <div><h5>COMPANY</h5></div>
          <ul style={{ listStyleType: "none", padding: 0, marginTop: "15px" }}>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        {/* Right div: 3 columns */}
        <div className="col-12 col-md-3 d-flex flex-column justify-content-center align-items-center" 
             style={{  backgroundColor: "hsla(0, 20%, 97%, 0.90)", padding: "20px", textAlign: "center" }}>
          <div><h5>GET IN TOUCH</h5></div>
          <p>Email: contact@example.com</p>
          <p>Phone: +91 1234567890</p>
        </div>

      </div>
    </div>
  );
};
export default Footer;