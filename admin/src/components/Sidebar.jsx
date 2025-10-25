/*import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { NavLink } from 'react-router-dom';
import {assets} from '../assets/assets';


  const Sidebar = () => {
  const {aToken} = useContext(AdminContext)
  
  return (
    <div>
          {
            aToken && <ul>
<NavLink to={'/admin-dashboard'}>
  <img src={assets.home_icon}/>
  <p>Dashboard</p>
</NavLink>

<NavLink to={'/all-appointments'}>
  <img src={assets.appointment_icon}/>
  <p>Appointment</p>
</NavLink>

<NavLink to={'/add-doctors'}>
  <img src={assets.add_icon}/>
  <p>Add Doctor</p>
</NavLink>

<NavLink to={'/doctor-list'}>
  <img src={assets.people_icon}/>
  <p>Doctors List</p>
</NavLink>

            </ul>
          }
    </div>
  )
}

export default Sidebar */

import { useContext } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { assets } from '../assets/assets';
import { AdminContext } from '../context/AdminContext';

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);

  return (
    <div className="d-flex">
      {/* Sidebar (Left) */}
      <div
        style={{
          width: "250px",
          height: "100vh",
          backgroundColor: "#f8f9fa",
          borderRight: "1px solid #ddd",
          position: "fixed",
          top: 0,
          left: 0,
          paddingTop: "100px",
          paddingLeft: "20px"
        }}
      >
        {aToken && (
          <ul className="list-unstyled">
           {/* <li>
              <NavLink
                to="/admin-dashboard"
                className={({ isActive }) =>
                  `d-flex align-items-center mb-3 px-3 py-2 rounded ${
                    isActive ? "bg-dark text-white" : "text-dark"
                  }`
                }
                style={{ textDecoration: "none" }}
              >
                <img src={assets.home_icon} alt="Dashboard" className="me-2" />
                <span>Dashboard</span>
              </NavLink>
            </li>*/}

           {/* <li>
              <NavLink
                to="/all-appointments"
                className={({ isActive }) =>
                  `d-flex align-items-center mb-3 px-3 py-2 rounded ${
                    isActive ? "bg-dark text-white" : "text-dark"
                  }`
                }
                style={{ textDecoration: "none" }}
              >
                <img src={assets.appointment_icon} alt="Appointments" className="me-2" />
                <span>Appointments</span>
              </NavLink>
            </li>*/}

            <li>
              <NavLink
                to="/add-doctors"
                className={({ isActive }) =>
                  `d-flex align-items-center mb-3 px-3 py-2 rounded ${
                    isActive ? "bg-dark text-white" : "text-dark"
                  }`
                }
                style={{ textDecoration: "none" }}
              >
                <img src={assets.add_icon} alt="Add Doctor" className="me-2" />
                <span>Add Doctor</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/doctor-list"
                className={({ isActive }) =>
                  `d-flex align-items-center mb-3 px-3 py-2 rounded ${
                    isActive ? "bg-dark text-white" : "text-dark"
                  }`
                }
                style={{ textDecoration: "none" }}
              >
                <img src={assets.people_icon} alt="Doctors List" className="me-2" />
                <span>Doctors List</span>
              </NavLink>
            </li>
          </ul>
        )}
      </div>

      {/* Main Content (Right) */}
      <div
        
        style={{
          marginLeft: "250px",   // ensures content appears to the right of sidebar
          padding: "100px 20px",
       
           flex: 1,     
             color: "black",
             
          minHeight: "100vh",
          backgroundColor: "#b4bbfaff",
          
         
        }}
      >
       
        <Outlet /> {/* Route content will show here */}
      </div>
    </div>
  );
};

export default Sidebar;
