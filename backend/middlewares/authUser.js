/*import jwt from 'jsonwebtoken';

// user authentication middleware
const authUser = async (req, res, next) => {
  try {
    // 1. Get token from headers
    const { token } = req.headers; // expects req.headers.token
    console.log("Received token from headers:", token);

    // 2. Check if token exists
    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized Access: Token missing" });
    }

    // 3. Verify the token
    let token_decode;
    try {
      token_decode = jwt.verify(token, process.env.JWT_SECRET);
      console.log("Decoded token:", token_decode);
      req.userId = token_decode.id;
    } catch (err) {
      console.log("JWT verification failed:", err.message);
      return res.status(401).json({ success: false, message: "Unauthorized Access: Invalid or expired token" });
    }

   

    // 5. Passed all checks
    next();

  } catch (error) {
    console.log("Unexpected error in authAdmin middleware:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error in authAdmin" });
  }
};

export default authUser;*/
// middlewares/authUser.js
import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
  try {
    // 1️⃣ Get token from "Authorization" header
    const authHeader = req.headers.authorization; // standard header
    console.log("Authorization Header:", authHeader);

    // 2️⃣ Check if token exists and is in proper format
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access: Token missing"
      });
    }

    // 3️⃣ Extract token string
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access: Token missing"
      });
    }

    // 4️⃣ Verify the token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("Decoded token:", decoded);
      req.userId = decoded.id; // attach userId to request
    } catch (err) {
      console.log("JWT verification failed:", err.message);
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access: Invalid or expired token"
      });
    }

    // 5️⃣ Passed all checks, proceed to next middleware/controller
    next();

  } catch (error) {
    console.log("Unexpected error in authUser middleware:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error in authUser"
    });
  }
};

export default authUser;

