import express from 'express';
import { register, login, getProfile, resendVerificationEmail, verifyOTP, verifyLoginOTP } from './user.controller.js';
import checkEmailExist from '../../middleware/checkEmailExist.js';
import verifyToken from '../../middleware/verifyToken.js';

const router = express.Router();

router.post('/signUp', checkEmailExist, register);
router.post('/login', login);
router.post('/verify-otp', verifyOTP);
router.post('/verify-login-otp', verifyLoginOTP);
router.post('/resend-verification', resendVerificationEmail);

// Protected routes
router.get('/profile', verifyToken, getProfile);

export const userRouter = router; 