const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new user
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // 1. Check whether all fields are provided
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all fields',
      });
    }

    // 2. Validate password
    if (password.length < 8 || !/\d/.test(password)) {
      return res.status(400).json({
        success: false,
        message: 'Password must contain at least 8 characters and one number',
      });
    }

    // 3. Check whether email already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    // 4. Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 5. Create a new user
    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    // 6. Send success response
    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    // Handle duplicate email errors, including simultaneous requests
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    console.error('Registration error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error during registration',
    });
  }
};

const loginUser = async (req, res) => {
  try {
    // 1. Get email and password from the request
    const { email, password } = req.body;

    // 2. Check whether both fields are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // 3. Find the user by email and include the password hash
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select('+password');

    // 4. Check whether the user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // 5. Compare entered password with stored hashed password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    // 6. Check whether the password is correct
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // 7. Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    // 8. Login successful
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login error:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error during login',
    });
  }
};

module.exports = { registerUser, loginUser };
