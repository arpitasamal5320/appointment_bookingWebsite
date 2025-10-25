import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import connectCloudinary from './config/cloudinary.js'
import connectDB from './config/mongodb.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'
// APP CONFIG
const app = express()
const port = process.env.PORT || 4000  // ✅ use uppercase PORT
connectDB()
connectCloudinary()   
// MIDDLEWARE

app.use(cors())

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


// API ENDPOINTS


// Use the router as a middleware with a path prefix
app.use('/api/admin', adminRouter);


app.use('/api/doctor', doctorRouter);
app.use('/api/user', userRouter);


// LISTENER
app.listen(port, () => console.log(`Server is running on port ${port}`))


