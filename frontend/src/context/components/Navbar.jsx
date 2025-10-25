
import { useState, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { assets } from './assets/assets';
import { AppContext } from "../AppContext"; // ✅ import context
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useContext(AppContext); // ✅ use global token
  const [showMenue, setShowMenue] = useState(false);

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <img onClick={() => navigate('/')} src={assets.logo} className="p-2 w-25" alt="Logo" />
        <div className="container-fluid">

          {/* Navbar toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible nav items */}
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink to="/" className="nav-link" aria-current="page">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/doctors" className="nav-link">
                  All Doctors
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  About
                </NavLink>
              </li>
            </ul>
          </div>

          <div>
            {token ? (
              // 🔽 Show Profile Pic + Dropdown if logged in
              <div
                className="dropdown"
                style={{ backgroundColor: "hsla(0, 20%, 97%, 0.90)", marginRight: "150px" }}
              >
                <button
                  className="btn dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ paddingLeft: "0px", border: "none", background: "transparent" }}
                >
                  <img
                    src={assets.profile_pic}
                    className="rounded-circle"
                    style={{ height: "60px", width: "60px" }}
                    alt="Profile"
                  />
                </button>

                <ul className="dropdown-menu">
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => navigate("/my-profile")}
                    >
                      My Profile
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => navigate("/appointments")}
                    >
                      My Appointment
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        localStorage.removeItem("token"); // ✅ clear from storage
                        setToken(false);                  // ✅ update context
                        toast.success("Logged out successfully!");
                        navigate("/");
                      }}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              // 🔽 Show Login button if not logged in
              <button
                onClick={() => navigate("/login")}
                type="button"
                className="btn rounded-pill"
                style={{ backgroundColor: "rgba(107, 119, 227, 1)", color: "white" }}
              >
                Create Account
              </button>
            )}

            
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar; 
