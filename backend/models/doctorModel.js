/*import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({

    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: { type: String},   // ✅ fixed "types" → "type"
    speciality: { type: String, required: true },
    degree: { type: String, required: true },
    experience: { type: Number, required: true },
    about: { type: String, required: true },
   available: { type: Boolean, default: true },
    fees: { type: Number, required: true },
   address: {
        line1: req.body['address.line1'],
        line2: req.body['address.line2']
    },
   date:Date.now(),
    slots_booked: { type: Object, default: {} }

}, { minimize: false });

//const doctorModel = mongoose.models.doctor || mongoose.model('doctor', doctorSchema);
const doctorModel = mongoose.model('doctors', doctorSchema); 
export default doctorModel;


*/

import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: { type: String },
    speciality: { type: String, required: true },
    degree: { type: String, required: true },
    experience: { type: Number, required: true },
    about: { type: String, required: true },
    available: { type: Boolean, default: true },
    
    fees: { type: Number, required: true },
   

    /*address: {
        line1: { type: String, required: true },
        line2: { type: String, required: true }
    },*/
    address: { type: String, required: true },
    slotsBooked: [
    {
      slotDate: { type: String, required: true },
      slotTime: { type: String, required: true },
      isBooked: { type: Boolean, default: true }
    }
  ]
,
    date: { type: Date, default: Date.now },  // ✅ use default
    
}, { minimize: false });

//const doctorModel = mongoose.models.doctor || mongoose.model('doctor', doctorSchema);
const doctorModel = mongoose.model('doctors', doctorSchema); 
export default doctorModel;

