import  express from 'express';
import { registerUser, verifyOtp, loginUser, getAllUsers } from '../Controllers/user.js';
import { protect } from '../Middleware/auth.js';
import { Admin } from '../Middleware/Admin.js';
const router = express.Router();

router.post('/register', registerUser);
router.post('/verify-otp', verifyOtp);
router.post('/verify-email', verifyOtp);

router.post('/login', loginUser);

router.get('/getUsers', protect, Admin, getAllUsers);

  

export default router;
