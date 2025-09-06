// const express = require('express');
// const router = express.Router();
// const User = require('../models/User'); // Assuming you have a User model
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// // Signup Route
// router.post('/signup', async (req, res) => {
//     try {
//         const { name, email, password, role } = req.body;
//         const hashedPassword = await bcrypt.hash(password, 10);
//         const user = new User({ name, email, password: hashedPassword, role });
//         await user.save();
//         res.status(201).json({ message: 'User registered successfully!' });
//     } catch (error) {
//         res.status(500).json({ message: 'Error registering user.', error: error.message });
//     }
// });

// // Login Route
// router.post('/login', async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(400).json({ message: 'Invalid credentials.' });
//         }
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) {
//             return res.status(400).json({ message: 'Invalid credentials.' });
//         }
//         const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' }); res.status(200).json({ token, message: 'Login successful.' });
//     } catch (error) {
//         res.status(500).json({ message: 'Error logging in.', error: error.message });
//     }
// });

// module.exports = router;




const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator'); // Add this line
const authController = require('../controllers/authController');

// @route   POST /api/auth/signup
// @desc    Register a new user
router.post(
  '/signup',
  [
    // Validation middleware
    body('name', 'Name is required').not().isEmpty(),
    body('name', 'Name must contain only letters and spaces').isAlpha('en-US', { ignore: ' ' }),
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password must be 6 or more characters').isLength({ min: 6 }),
    body('role', 'Invalid role').isIn(['medical_admin', 'varsity_admin', 'doctor', 'pharmacist']),
    body('session', 'Invalid session').isIn(['2024-25', '2023-24', '2022-23', '2021-22', '2020-21', '2019-20']),
  ],
  (req, res, next) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next(); // If no errors, pass control to the controller
  },
  authController.signup // Now this controller will receive validated data
);

// @route   POST /api/auth/login
// @desc    Login user
router.post(
  '/login',
  [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required').exists(),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  authController.login
);

module.exports = router;