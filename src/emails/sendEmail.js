import nodemailer from 'nodemailer';
import { htmlCode } from './htmlCode.js';

export const sendEmail = async(email, otp, type = 'registration')=>{
    let transporter = nodemailer.createTransporter({
        service: "gmail",
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    let subject, html;
    
    if (type === 'login') {
        subject = "Login Verification OTP - NoteApp";
        html = htmlCode(email, otp, 'login');
    } else {
        subject = "Email Verification OTP - NoteApp";
        html = htmlCode(email, otp, 'registration');
    }

    let info = await transporter.sendMail({
        from: "NoteApp",
        to: email,
        subject: subject,
        html: html, // HTML body with OTP
    });

    console.log("Message sent:", info.messageId);
} 