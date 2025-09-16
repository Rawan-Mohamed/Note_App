import User from '../../database/models/user.model.js';

const checkEmailExist = async (req, res, next) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export default checkEmailExist; 