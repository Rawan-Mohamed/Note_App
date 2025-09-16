export const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Check if OTP is expired
export const isOTPExpired = (expiresAt) => {
    if (!expiresAt) return true;
    return new Date() > new Date(expiresAt);
};

// Set OTP expiration time 
export const getOTPExpiration = () => {
    const expiration = new Date();
    expiration.setMinutes(expiration.getMinutes() + 5); // 5 minutes
    return expiration;
}; 