import User from '../../../database/models/user.model.js';
import jwt from 'jsonwebtoken';
import { sendEmail } from '../../emails/sendEmail.js';
import { generateOTP, getOTPExpiration } from '../../../utils/otpGenerator.js';

// Register user
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const user = new User({
      name,
      email,
      password
    });

    // Generate OTP
    const otp = generateOTP();
    const otpExpiration = getOTPExpiration();
    
    // Save OTP to user
    user.otp = {
      code: otp,
      expiresAt: otpExpiration
    };
    await user.save();

    // Send verification email with OTP
    try {
      await sendEmail(user.email, otp);
    } catch (error) {
      console.error('Error sending email:', error);
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully. Please check your email for verification.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        confirmEmail: user.confirmEmail
      }
    });
  } catch (error) {
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if email is confirmed
    if (!user.confirmEmail) {
      return res.status(401).json({ 
        message: 'Please verify your email before logging in. Check your inbox for the verification link.' 
      });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate login OTP
    const loginOTP = generateOTP();
    const otpExpiration = getOTPExpiration();
    
    // Save login OTP to user
    user.loginOTP = {
      code: loginOTP,
      expiresAt: otpExpiration
    };
    await user.save();

    // Send login OTP email
    try {
      await sendEmail(user.email, loginOTP, 'login');
      res.status(200).json({
        message: 'Login OTP sent to your email. Please check your inbox and enter the code to complete login.',
        email: user.email
      });
    } catch (error) {
      console.error('Error sending login OTP email:', error);
      res.status(500).json({ message: 'Error sending login OTP. Please try again.' });
    }
  } catch (error) {
    next(error);
  }
};

// Get user profile
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.status(200).json({
      message: 'Profile retrieved successfully',
      user
    });
  } catch (error) {
    next(error);
  }
};

// Resend verification email
const resendVerificationEmail = async (req, res, next) => {
  try {
    const { email } = req.body;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (user.confirmEmail) {
      return res.status(400).json({ message: 'Email is already verified' });
    }
    
    // Generate new OTP
    const otp = generateOTP();
    const otpExpiration = getOTPExpiration();
    
    // Update user's OTP
    user.otp = {
      code: otp,
      expiresAt: otpExpiration
    };
    await user.save();
    
    // Send verification email with new OTP
    try {
      await sendEmail(user.email, otp);
      res.status(200).json({ 
        message: 'New verification code sent successfully. Please check your inbox.' 
      });
    } catch (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ message: 'Error sending verification email' });
    }
  } catch (error) {
    next(error);
  }
};

// Verify OTP
const verifyOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (user.confirmEmail) {
      return res.status(400).json({ message: 'Email is already verified' });
    }
    
    // Check if OTP exists and is not expired
    if (!user.otp || !user.otp.code || !user.otp.expiresAt) {
      return res.status(400).json({ message: 'No OTP found. Please request a new one.' });
    }
    
    // Check if OTP is expired
    if (new Date() > new Date(user.otp.expiresAt)) {
      return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
    }
    
    // Check if OTP matches
    if (user.otp.code !== otp) {
      return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
    }
    
    // Verify email and clear OTP
    user.confirmEmail = true;
    user.otp = {
      code: null,
      expiresAt: null
    };
    await user.save();
    
    res.status(200).json({ 
      message: 'Email verified successfully!',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        confirmEmail: user.confirmEmail
      }
    });
  } catch (error) {
    next(error);
  }
};

// Verify login OTP
const verifyLoginOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if login OTP exists and is not expired
    if (!user.loginOTP || !user.loginOTP.code || !user.loginOTP.expiresAt) {
      return res.status(400).json({ message: 'No login OTP found. Please login again.' });
    }
    
    // Check if OTP is expired
    if (new Date() > new Date(user.loginOTP.expiresAt)) {
      return res.status(400).json({ message: 'Login OTP has expired. Please login again.' });
    }
    
    // Check if OTP matches
    if (user.loginOTP.code !== otp) {
      return res.status(400).json({ message: 'Invalid login OTP. Please try again.' });
    }
    
    // Clear login OTP and generate JWT token
    user.loginOTP = {
      code: null,
      expiresAt: null
    };
    await user.save();
    
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.status(200).json({ 
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
};

export { register, login, getProfile, resendVerificationEmail, verifyOTP, verifyLoginOTP }; 