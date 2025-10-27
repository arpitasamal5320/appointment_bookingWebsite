import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import About from './pages/About';
import Doctors from './pages/Doctors';
import Home from './pages/Home';
import Login from './pages/Login';
import MyProfile from './pages/MyProfile';

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Footer from './context/components/Footer';
import Navbar from './context/components/Navbar';
import Appointment from './pages/Appointment';
import MyAppointments from './pages/MyAppointments';

const App = () => {
  return (
    <div>
      <ToastContainer/>
   <Navbar/>
      <Routes>
      
        <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:speciality" element={<Doctors />} />
           <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/home" element={<Home />} />
             <Route path="/appointments" element={<MyAppointments/>} />
              <Route path="/appointment/:docId" element={<Appointment />} />
                 
                        <Route path="/" element={<Home />} />
                        <Route path="/doctors" element={<Doctors />} />
                        <Route path="/doctors/:speciality" element={<Doctors />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/home" element={<Home />} />
                          <Route path="/my-profile" element={<MyProfile />} />
                       
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
