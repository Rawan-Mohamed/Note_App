export const htmlCode = (email, otp, type = 'registration') => {
    const isLogin = type === 'login';
    const title = isLogin ? 'Login Verification' : 'Email Verification';
    const message = isLogin 
        ? 'Please use the OTP below to complete your login:'
        : 'Thank you for registering with NoteApp. Please use the OTP below to verify your email address:';
    const codeLabel = isLogin ? 'Your Login Code' : 'Your Verification Code';
    const instruction = isLogin ? 'Enter this code to complete your login' : 'Enter this code in the verification form';
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>${title} - OTP</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
            }
            .header {
                background-color: #007bff;
                color: white;
                padding: 20px;
                text-align: center;
                border-radius: 5px 5px 0 0;
            }
            .content {
                background-color: #f8f9fa;
                padding: 30px;
                border-radius: 0 0 5px 5px;
            }
            .otp-box {
                background-color: #e9ecef;
                border: 2px solid #007bff;
                border-radius: 10px;
                padding: 20px;
                text-align: center;
                margin: 20px 0;
            }
            .otp-code {
                font-size: 32px;
                font-weight: bold;
                color: #007bff;
                letter-spacing: 5px;
                margin: 10px 0;
            }
            .warning {
                background-color: #fff3cd;
                border: 1px solid #ffeaa7;
                border-radius: 5px;
                padding: 15px;
                margin: 20px 0;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                color: #666;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>Welcome to NoteApp!</h1>
        </div>
        <div class="content">
            <h2>${title}</h2>
            <p>${message}</p>
            
            <div class="otp-box">
                <h3>${codeLabel}</h3>
                <div class="otp-code">${otp}</div>
                <p>${instruction}</p>
            </div>
            
            <div class="warning">
                <strong>Important:</strong>
                <ul>
                    <li>This code will expire in 5 minutes</li>
                    <li>Do not share this code with anyone</li>
                    <li>If you didn't request this code, please ignore this email</li>
                </ul>
            </div>
            
            <p>If you're having trouble, you can request a new code from your account settings.</p>
        </div>
        <div class="footer">
            <p>&copy; 2024 NoteApp. All rights reserved.</p>
            <p>This is an automated email, please do not reply.</p>
        </div>
    </body>
    </html>
    `;
}; 