
import express from 'express'

import { doctorList, getDoctorWithSlots, changeAvailability} from '../controllers/doctorController.js'




const doctorRouter = express.Router()


doctorRouter.get('/list',doctorList)

// Get single doctor with booked slots
doctorRouter.get('/:id', getDoctorWithSlots)

// Change availability
doctorRouter.post('/change-availability', changeAvailability)

export default doctorRouter 