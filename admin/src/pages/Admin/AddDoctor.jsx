import React from 'react'
import {assets} from '../../assets/assets.js'
import { useContext } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios'
import { useState } from "react";
import { backendURL } from "../config.js"; 
import {toast} from 'react-toastify'
import {AdminContext} from '../../context/AdminContext.jsx'
const AddDoctor = () => {

const [showPassword, setShowPassword] = useState(false);

  const[docImg,setDocImg] = useState(false)
  const[name,setName] = useState('')
  const[email,setEmail] = useState('')
  const[password,setPassword] = useState('')
  const[experience,setExperience] = useState(1)
  const[fees,setFees] = useState('')
  const[about,setAbout] = useState('')
  const[speciality,setSpeciality] = useState('General physician')
  const[degree,setDegree] = useState('')
 // const[address1,setAddress1] = useState('')
 // const[address2,setAddress2] = useState('')
  const [date, setDate] = useState('')
  const [address, setAddress] = useState('')

const {aToken} = useContext(AdminContext)
const [focusStyle, setFocusStyle] = useState({});

const onSubmitHandler = async (event) => {
 event.preventDefault()
 //api call

 try{
        if(!docImg){
          return toast.error('Image not selected')
        }
        const formData = new FormData();
        formData.append('image',docImg)
        formData.append('name',name)
        formData.append('email',email)
        formData.append('password',password)
        
        formData.append('fees',Number(fees))
        formData.append('about',about)
        formData.append('speciality',speciality)
        formData.append('degree',degree)
        formData.append("address", address);

       
        formData.append('experience',experience)
        formData.append("date", date); // <-- add this
     //   formData.append('address[line1]', address1);
    //     formData.append('address[line2]', address2);
        


   //console log formdata

   formData.forEach((value,key) => {
    console.log(`${key} : ${value}`)

   })
   const {data} = await axios.post(backendURL + '/api/admin/add-doctor',formData,{headers:{atoken:aToken, "Content-Type": "multipart/form-data"}})
   if(data.success){
    toast.success(data.message)
 // Clear form after successful submission
      setDocImg(false);
      setName("");
      setEmail("");
      setPassword("");
      setExperience(1);
      setFees("");
      setAbout("");
      setSpeciality("General physician");
      setDegree("");
      setAddress("");
      setDate("");

   }else {
    toast.error(data.message);
  }
 }catch(error){
     console.error("Axios Error:", error.response?.data || error.message);
  toast.error(error.response?.data?.message || "Something went wrong");
 }
}

  const handleFocus = (e) => {
    e.target.style.boxShadow = "0 0 8px rgba(76, 76, 82, 0.6)";
    e.target.style.border = "1px solid #6b77e3";
    e.target.style.outline = "none";
  };

  const handleBlur = (e) => {
    e.target.style.boxShadow = "none";
    e.target.style.border = "1px solid #ced4da";
  };

  return (
    <div>
      <p>
        <b>Add Doctor</b>
      </p>
      <div
        style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          margin: "0 auto",
          maxWidth: "1000px",
          marginLeft:"40px"
        }}
      >
         <form onSubmit={onSubmitHandler}>
        {/* Upload doctor picture */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <label htmlFor="doc-img" style={{ marginRight: "10px" }}>
            <img src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="upload" />
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
          <div>
            <p style={{ marginBottom: 0 }}>
              upload doctor's <br /> picture
            </p>
          </div>
        </div>
{/* Form fields */}
<div className="row g-3">
  {/* Your Name */}
  <div className="col-12 col-md-6">
    <p>Your Name</p>
    <input onChange={(e)=>setName(e.target.value)} value={name}
      type="text"
      placeholder="Name"
      className="form-control"
      style={{
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  </div>

  

  {/* Your Email */}
  <div className="col-12 col-md-6">
    <p>Your Email</p>
    <input onChange={(e)=>setEmail(e.target.value)} value={email}
      type="text"
      placeholder="Email"
      className="form-control"
      style={{
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  </div>

  <div className="col-12 col-md-6" style={{ position: "relative", display: "flex", flexDirection: "column" }}>
  <p>Your Password</p>
  <div style={{ position: "relative" }}>
    <input
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Password"
      className="form-control"
      style={{
        padding: "10px",
        paddingRight: "40px", // space for eye
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
    <span
      onClick={() => setShowPassword(!showPassword)}
      style={{
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
        color: "#6b77e3",
        fontSize: "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
      }}
    >
      {showPassword ? "🙈" : "👁️"}
    </span>
  </div>
</div>

{/* Experience */}
<div className="col-12 col-md-6">
  <p>Experience</p> 
  <select
    onChange={(e) => setExperience(Number(e.target.value))} // convert to Number
    value={experience}
    className="form-control"
    style={{
      padding: "10px",
      borderRadius: "8px",
      backgroundColor: "#fbfdffff",
      color: "black",
    }}
    onFocus={handleFocus}
    onBlur={handleBlur}
  >
    <option value="" disabled>
      Select experience
    </option>
    {[...Array(29)].map((_, i) => (
      <option key={i + 1} value={i + 1}>
        {i + 1}
      </option>
    ))}
  </select>
</div>



  

<div className="col-12 col-md-6">
  <p>Joining Date</p>
  <input
    type="date"
    value={date}                 // make sure you have: const [date, setDate] = useState('')
    onChange={(e) => setDate(e.target.value)}
    className="form-control"
    style={{
      padding: "10px",
      borderRadius: "8px",
      backgroundColor: "#fbfdffff",
      color: "black",
    }}
    onFocus={handleFocus}
    onBlur={handleBlur}
  />
</div>

<div className="col-12 col-md-6">
  <p>Address</p>
  <input
    type="text"
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    placeholder="Enter full address"
    className="form-control"
    style={{
      padding: "10px",
      borderRadius: "8px",
      backgroundColor: "#fbfdffff",
      color: "black",
    }}
    onFocus={handleFocus}
    onBlur={handleBlur}
  />
</div>


  {/* Fees */}
  <div className="col-12 col-md-6">
    <p>Fees</p>
    <input onChange={(e)=>setFees(e.target.value)} value={fees}
      type="number"
      placeholder="Fees"
      className="form-control"
      style={{
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  </div>

  {/* Education */}
  <div className="col-12 col-md-6">
    <p>Education</p>
    <input onChange={(e)=>setDegree(e.target.value)} value={degree}
      type="text"
      placeholder="Education"
      className="form-control"
      style={{
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  </div>

  <div className="col-12 col-md-6">
  <p>Speciality</p> 
  <select onChange={(e)=>setSpeciality(e.target.value)} value={speciality}
    className="form-control"
    style={{
      padding: "10px",
      borderRadius: "8px",
      backgroundColor: "#fbfdffff",
      color: "black",
    }}
    onFocus={handleFocus}
    onBlur={handleBlur}
    defaultValue=""
  >
    <option value="" disabled>
      Select speciality
    </option>
    <option value="General physician">General physician</option>
    <option value="Gynecologist">Gynecologist</option>
    <option value="Dermatologist">Dermatologist</option>
    <option value="Pediatricians">Pediatricians</option>
    <option value="Neurologist">Neurologist</option>
    <option value="Gastroenterologist">Gastroenterologist</option>
  </select>
</div>


  {/* Address */}
 {/* <div className="col-12 col-md-6">
    <p>Address</p>
    <input onChange={(e)=>setAddress1(e.target.value)} value={address1}
      type="text"
      placeholder="Address1"
      className="form-control mb-2"
      style={{
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
    <input  onChange={(e)=>setAddress2(e.target.value)} value={address2}
      type="text"
      placeholder="Address2"
      className="form-control"
      style={{
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#fbfdffff",
        color: "black",
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  </div>*/}


       
          {/* About me full width */}
          <div style={{ flex: "1 1 100%" }}>
            <p>About me</p>
            <textarea  onChange={(e)=>setAbout(e.target.value)} value={about}
              rows="4"
              placeholder="Write about yourself"
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ced4da",
                resize: "vertical",
                   backgroundColor:"#fbfdffff",
                    color:"black"
              }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            ></textarea>
          </div>
        </div>

        {/* Button */}
        <div style={{ marginTop: "20px" }}>
          <button type="submit"
          className="btn btn-primary shadow-sm"
            style={{
              backgroundColor: "#6b77e3",
              borderRadius: "50px",
              color: "#fff",
              padding: "10px 30px",
              border: "none",
              cursor: "pointer",
            }}
          >
            ADD DOCTOR
          </button>
        </div>
     </form>
     {/* Toast Container */}
<ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
};

export default AddDoctor;
