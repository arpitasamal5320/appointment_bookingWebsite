/*import jwt from 'jsonwebtoken'
//admin authentication middleware
const authAdmin = async(req,res,next) => {
   try{

    const {atoken} = req.headers
    if(!atoken){
        return res.json({success:false,message:"Unauthorized Access"})
    }
    const token_decode = jwt.verify(atoken,process.env.JWT_SECRET)
    if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
         return res.json({success:false,message:"Unauthorized Access"})
    }
    next() // proceed to next middleware or route handler and its a middleware
   }
   catch(error){
    console.log(error)
    res.json({success:false,message:error.message})
   }



}
export default authAdmin*/



import jwt from 'jsonwebtoken';

// Admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    // 1. Get token from headers
    // Header key is 'atoken' (case-sensitive)
    const { atoken } = req.headers;
    console.log("Received token from headers:", atoken);

    // 2. Check if token exists
    if (!atoken) {
      return res.status(401).json({ success: false, message: "Unauthorized Access: Token missing" });
    }

    // 3. Verify the token
    let token_decode;
    try {
      token_decode = jwt.verify(atoken, process.env.JWT_SECRET);
      console.log("Decoded token:", token_decode);
    } catch (err) {
      console.log("JWT verification failed:", err.message);
      return res.status(401).json({ success: false, message: "Unauthorized Access: Invalid or expired token" });
    }

    // 4. Check email and password in token against environment variables
    if (token_decode.email !== process.env.ADMIN_EMAIL ) {
      return res.status(403).json({ success: false, message: "Unauthorized Access: Not an admin" });
    }

    // 5. Passed all checks, proceed to the next middleware/route handler
    next();

  } catch (error) {
    console.log("Unexpected error in authAdmin middleware:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error in authAdmin" });
  }
};

export default authAdmin;
