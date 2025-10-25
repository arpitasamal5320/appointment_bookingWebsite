import bcrypt from 'bcrypt'
import { v2 as cloudinary } from 'cloudinary'
import jwt from 'jsonwebtoken'
import validator from 'validator'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'

//api for adding doctor
//http://localhost:4000/api/admin/add-doctor
export const addDoctor = async (req,res) => {

      try{
        const{name,email,password,speciality,degree,experience,about,fees,address,date} = req.body;
        const imageFile = req.file

        

       
    
        

            if (!date || !name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address || !imageFile) {
    let missingFields = [];

    if (!name) missingFields.push("name");
    if (!email) missingFields.push("email");
    if (!password) missingFields.push("password");
    if (!speciality) missingFields.push("speciality");
    if (!degree) missingFields.push("degree");
    if (!experience) missingFields.push("experience");
    if (!about) missingFields.push("about");
    if (!fees) missingFields.push("fees");
    if (!address) missingFields.push("address");
    if (!date) missingFields.push("date");
    if (!imageFile) missingFields.push("imageFile");
    if (!date) missingFields.push("date");
    return res.json({
        success: false,
        message: `Missing fields: ${missingFields.join(", ")}`
    });
}


        //validating email format
        if(!validator.isEmail(email)){
           return res.json({success:false,message:"Please enter valid  Details"})}
   

           if (!address) {
  return res.json({ success: false, message: "Address is required" });
}
        //validating Strong password
        if(password.length < 8){
           return res.json({success:false,message:"Please enter Strong Password"})
        }
        //hashing doctor password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
         
        //upload image to cloudinary

const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
  resource_type: "image",
  folder: "prescripto/doctors"   // ✅ valid namespace
});
console.log("Uploading image to folder:", "prescripto/doctors");

const imageUrl = imageUpload.secure_url;
/*const addressObj = {
   line1: req.body['address[line1]'] || "",
    line2: req.body['address[line2]'] || ""
};
       */

// Validation: check both lines exist
/*if (!addressObj.line1 || !addressObj.line2) {
    return res.json({ success: false, message: "Address is required" });
}*/

/*const addressObj = req.body.address || "";

if (!addressObj) {
  return res.json({ success: false, message: "Address is required" });
}
*/

      const doctorData = {
            name,
            email,
            image:imageUrl,
            password:hashedPassword,
            speciality,
            degree,
            experience:Number(experience),
            about,
            fees:Number(fees),
            address,
           // address:addressObj,
            date:date ? new Date(date) : new Date()
          }
        
        const newDoctor = new doctorModel(doctorData)
        await newDoctor.save()
        res.json({success:true,message:"Doctor Added Successfully"})

    
    } catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }



}



//api for adminlogin
//http://localhost:4000/api/admin/login

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Check credentials correctly
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      
      // ✅ Generate JWT token with email as payload
      const token = jwt.sign(
        { email }, 
        process.env.JWT_SECRET 
          
      );

      res.json({
        success: true,
        message: "Login Successful",
        token: token
      });

    } else {
      res.json({
        success: false,
        message: "Invalid Credentials"
      });
    }

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//api to get all doctors list for admin panel
export const allDoctors = async (req,res) => {
try{
const doctors =  await doctorModel.find({}).select('-password')
res.json({success:true,doctors})
}catch(error){
   console.log(error);
    res.json({ success: false, message: error.message });
}
};


//api to get all appointments list for admin panel
export const appointmentsAdmin =  async(req,res) => {
try{
   const appointments = await appointmentModel.find({})
   res.json({success:true,appointments})
}catch(error){
   console.log(error);
   res.json({ success: false, message: error.message });
}
}