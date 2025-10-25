/*import multer from 'multer';
const storage = multer.diskStorage({
    filename: function (req, file, callback) {

        callback(null,file.originalname)
    }
})

const upload = multer({storage})
export default upload */


import multer from 'multer';
import path from 'path';



const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');  // store in "uploads/" folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); 
        // file will be saved like: 1693847373837.jpg
    }
});

const upload = multer({ storage });
export default upload;
