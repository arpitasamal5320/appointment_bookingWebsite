

import validator from 'validator'
import bcrypt from 'bcrypt' 
import userModel from '../models/userModel.js';   // <-- add .js
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js';
import appointmentModel from '../models/appointmentModel.js';



// api to register user
const registerUser = async (req,res) => {
  try {
    const { name,email,password } = req.body;

    if(!name||!email||!password){
      return res.json({success:false,message:'missing details'})
    }

    if(!validator.isEmail(email)){
      return res.json({success:false,message:'enter a valid email'})
    }

    if(password.length < 8){
      return res.json({success:false,message:'enter a strong password'})
    }

    // hashing user password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password,salt)

    const userData = { name, email, password:hashedPassword }

    const newUser = new userModel(userData)
    const user = await newUser.save()

    // creating token
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET)    
    res.json({success:true,token})  

  } catch(error) {
    console.log(error);
    res.json({ success: false, message: error.message }); 
  }
}


//api for user login
const loginUser = async(req,res) => {
  try{
const {email,password} = req.body
const user = await userModel.findOne({email})
    if(!user){
        return res.json({success:false,message:'user does not exist'})
    
        }

        const isMatch = await bcrypt.compare(password,user.password)
     if(isMatch){
      const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
      res.json({success:true,token})
     }else{
      res.json({success:false,message:'invalid credentials for user'})
     }


  }catch(error){
    console.log(error);
    // handle duplicate email from DB as fallback
    if (error.code === 11000) {
      return res.json({ success: false, message: "Email already exists" });
    }


    res.json({ success: false, message: error.message }); 
  }
}

//api for userprofile data
const getProfile = async (req,res) => {
  try{
      const userId = req.userId
      const userData =  await userModel.findById(userId).select('-password')
      res.json({success:true,userData})
  }catch(error){
     console.log(error);
    res.json({ success: false, message: error.message }); 
  }

}

// API to update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;
    const userId = req.userId; // coming from auth middleware

    // 1️⃣ Validate required fields
    if (!name || !phone || !dob || !gender) {
      return res.status(400).json({ success: false, message: "Data Missing" });
    }

    // 2️⃣ Prepare update object
    let updateData = { name, phone, dob, gender };

    // Handle address
    if (address) {
      try {
        updateData.address =
          typeof address === "string" ? JSON.parse(address) : address;
      } catch (err) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid address format" });
      }
    }

    // Handle image upload if present
    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });
      updateData.image = imageUpload.secure_url;
    }

    // 3️⃣ Update the user in DB
    const updatedUser = await userModel.findByIdAndUpdate(userId, updateData);

    // 4️⃣ Check if user exists
    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // 5️⃣ Respond with only success message
    res.json({ success: true, message: "Profile Updated" });
  } catch (error) {
    console.log("Update Profile Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// API to book an appointment
const bookAppointment = async (req, res) => {
  try {
    const userId = req.userId; // from token
    const { docId, slotDate, slotTime } = req.body;

    // Keep slotDate as string in "day_month_year" format
const slotDateStr = slotDate; // just use the string sent from frontend

// Convert slotTime to "HH:MM" string
// If frontend sends Date object or string, normalize it
let slotTimeStr;
if (typeof slotTime === "string") {
  slotTimeStr = slotTime.slice(0, 5); // ensure "HH:MM"
} else {
  slotTimeStr = new Date(slotTime).toTimeString().slice(0, 5);
}


    // Fetch doctor data
    const docData = await doctorModel.findById(docId).select("-password");
    if (!docData || !docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }

    // 1️⃣ Check existing appointments
    const existingAppointments = await appointmentModel.countDocuments({
      docId,
      slotDate: slotDateStr,
      slotTime: slotTimeStr,
      cancelled: false,
    });

    if (existingAppointments >= 4) {
      return res.json({
        success: false,
        message: "Slot not available. Maximum 4 patients allowed.",
      });
    }

    // 2️⃣ Check if user already booked this slot
    const userAlreadyBooked = await appointmentModel.findOne({
      docId,
      slotDate: slotDateStr,
      slotTime: slotTimeStr,
      userId,
      cancelled: false,
    });

    if (userAlreadyBooked) {
      return res.json({
        success: false,
        message: "You have already booked this slot.",
      });
    }

    // Fetch user data
    const userData = await userModel.findById(userId).select("-password");

    // 3️⃣ Save appointment
    const newAppointment = new appointmentModel({
  userId,
  docId,
  userData,
  docData,
  amount: docData.fees,
  slotTime: slotTimeStr,  // "HH:MM"
  slotDate: slotDateStr,  // "day_month_year"
  date: Date.now(),       // timestamp number
});

    await newAppointment.save();

    // 4️⃣ Update doctor's slots_booked (for display / quick reference)
    const slots_booked = docData.slots_booked || {};
    if (!slots_booked[slotDate]) slots_booked[slotDate] = {};
    if (!slots_booked[slotDate][slotTimeStr])
      slots_booked[slotDate][slotTimeStr] = [];
    slots_booked[slotDate][slotTimeStr].push(userId);

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment Booked" });
  } catch (error) {
    console.log("Booking Appointment Failed:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


//api to get list of  userAppointments for frontend
const listAppointments = async (req,res) => {
  try{

    const userId = req.userId
    const appointments = await appointmentModel.find({userId}).populate('docId', 'name speciality image address'); // only pick needed fields
    res.json({success:true,appointments})
  }catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching appointments" });
  }
}

//API  to cancel appointment

const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId; // get from token
    const { appointmentId } = req.body;

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // verify user's appointment
    if (appointment.userId !== userId) {
      return res.json({ success: false, message: "Unauthorized action" });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });
    res.json({ success: true, message: "Appointment cancelled" });

  } catch (error) {
    console.error("Cancel Appointment Error:", error);
    res.status(500).json({ success: false, message: "Error cancelling appointment" });
  }
};




export { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointments, cancelAppointment }
