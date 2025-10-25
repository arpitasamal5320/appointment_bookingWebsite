


import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [token, setToken] = useState(localStorage.getItem("token")?localStorage.getItem("token"):false); // ✅ single token
  const [doctors, setDoctors] = useState([]);
  const [userData, setUserData] = useState(false)
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
   
  // ✅ keep token synced with localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  const getAllDoctorsData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/doctor/list",
        {
          headers: { Authorization: `Bearer ${token}` }, // ✅ use shared token
        }
      );

      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const loadUserProfileData = async () => {
      try{
            const { data } = await axios.get(
        backendUrl + "/api/user/get-profile",
        {
          headers: { Authorization: `Bearer ${token}` }, // ✅ use shared token
        }
      )
         if (data.success) {
        setUserData(data.userData);
      } else {
        toast.error(data.message);
      }
    

      } catch(error){
        console.log(error);
      toast.error(error.message);
      }
  }

  useEffect(() => {
    if (token) { // ✅ fetch doctors only if logged in
      getAllDoctorsData();
    }
  }, [token]);

  const value = {
    doctors,
    getAllDoctorsData,
    token,
    setToken,
    backendUrl,
    userData,
    setUserData,
    loadUserProfileData
  };
  
  useEffect(() => {
    if(token){
    loadUserProfileData()
    } else{
      setUserData(false)
    }
},[token])


  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
