import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { AdminContext } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';
const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
const navigate = useNavigate()
  const logout = () => {
    navigate('/')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')

  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-sm" style={{height:"80px"}}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo and role */}
        <div className="d-flex align-items-center">
          <img 
            src={assets.admin_logo} 
            alt="Logo" 
            className="img-fluid rounded me-2" 
            style={{ height: '40px', objectFit: 'cover' }} 
          />
          <p 
            className="mb-0 text-center" 
            style={{
              backgroundColor: '#f4f4f8e1',
              borderRadius: '50px ',
              border:'2px solid #000000ff',
              padding: '5px 15px',
              fontWeight: '500'
            }}
          >
            {aToken ? 'Admin' : 'Doctor'}
          </p>
        </div>

        {/* Logout button */}
        {aToken && (
          <button
            onClick={logout}
            className="btn"
            style={{
              backgroundColor: '#6b77e3ff',
              color: 'white',
              borderRadius: '50px',
              padding: '5px 20px',
              fontWeight: '500'
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

