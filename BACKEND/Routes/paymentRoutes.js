import express from 'express';
import { CreateOrder, VerifyPayment } from '../Controllers/paymentController.js';
import { protect } from '../Middleware/auth.js';  

const router = express.Router();

router.post('/order', protect, CreateOrder);
router.post('/verify', protect, VerifyPayment);

export default router;