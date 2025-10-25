import bcrypt from 'bcrypt'
import { v2 as cloudinary } from 'cloudinary'
import jwt from 'jsonwebtoken'
import validator from 'validator'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
       const changeAvailability = async (req,res) => {
        try {
           const {docId} = req.body
           const docData = await doctorModel.findById(docId)
           await doctorModel.findByIdAndUpdate(docId,{available: !docData.available})
           res.json({success:true,message:"availabilty changed"})

        }catch(error){
           console.log(error);
           res.json({ success: false, message: error.message }); 
        }
       }

//for frontend
 const doctorList = async(req,res) => {
try{
const doctors = await doctorModel.find({}).select(['-password','-email'])
 res.json({success:true,doctors})
}catch(error){
 console.log(error);
           res.json({ success: false, message: error.message }); 
}
}


const getDoctorWithSlots = async (req, res) => {
  try {
    const { id } = req.params; // doctor id from URL

    // find doctor
    const doctor = await doctorModel.findById(id).lean();
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // find booked slots (date + time) for this doctor
    const slots = await appointmentModel.find(
      { docId: id, cancelled: false },
      { slotDate: 1, slotTime: 1, _id: 0 }  // only return these fields
    );

    // attach slots to doctor
    doctor.bookedSlots = slots;

    res.json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

       export {changeAvailability, doctorList, getDoctorWithSlots}