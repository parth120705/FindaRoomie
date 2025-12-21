const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const { sendTokenResponse, clearTokenCookie } = require('../utils/jwt');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { sendMail } = require('../utils/mailer');

const register = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ErrorResponse(errors.array()[0].msg, 400));
  }

  const { name, email, password, phone, age, gender, bio, occupation } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new ErrorResponse('User already exists with this email', 400));
  }
  const user = await User.create({
    name,
    email,
    password,
    phone,
    age,
    gender,
    bio,
    occupation
  });

  sendTokenResponse(user, 201, res, 'User registered successfully');
});

// Login - Step 1: Verify password and send OTP
const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorResponse('Please provide an email and password', 400));
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Save hashed OTP to DB (valid for 10 mins)
  const salt = await bcrypt.genSalt(10);
  user.otp = await bcrypt.hash(otp, salt);
  user.otpExpires = Date.now() + 10 * 60 * 1000;
  await user.save({ validateBeforeSave: false });

  // Send OTP via Email
  try {
    const subject = 'Your Login OTP - FindaRoomie';
    const text = `Your One-Time Password (OTP) for login is: ${otp}\n\nIt is valid for 10 minutes.`;
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #4A90E2;">FindaRoomie Login Code</h2>
        <p>Your One-Time Password (OTP) is:</p>
        <h1 style="font-size: 32px; letter-spacing: 5px; background: #f4f4f4; padding: 10px; display: inline-block; border-radius: 8px;">${otp}</h1>
        <p>This code is valid for 10 minutes.</p>
        <p style="font-size: 12px; color: #888;">If you didn't request this, please ignore this email.</p>
      </div>
    `;

    await sendMail({ to: email, subject, text, html });
    console.log(`OTP email sent to ${email} (Dev check: ${otp})`);
  } catch (err) {
    console.error('Failed to send OTP email:', err);
    return next(new ErrorResponse('Email could not be sent', 500));
  }

  res.status(200).json({
    success: true,
    message: 'OTP sent to email',
    data: { email }
  });
});

// Login - Step 2: Verify OTP and Issue Token
const verifyOTP = asyncHandler(async (req, res, next) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return next(new ErrorResponse('Please provide email and OTP', 400));
  }

  const user = await User.findOne({ email }).select('+otp');

  if (!user) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  if (!user.otp || !user.otpExpires || user.otpExpires < Date.now()) {
    return next(new ErrorResponse('OTP expired or invalid', 400));
  }

  const isMatch = await bcrypt.compare(otp, user.otp);

  if (!isMatch) {
    return next(new ErrorResponse('Invalid OTP', 400));
  }

  // Clear OTP fields
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save({ validateBeforeSave: false });

  sendTokenResponse(user, 200, res, 'Login successful');
});

const logout = asyncHandler(async (req, res, next) => {
  clearTokenCookie(res);

  res.status(200).json({
    success: true,
    message: 'Logout successful'
  });
});

const getMe = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    user
  });
});

const updateDetails = asyncHandler(async (req, res, next) => {
  const fieldsToUpdate = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    bio: req.body.bio,
    age: req.body.age,
    occupation: req.body.occupation,
    preferences: req.body.preferences
  };

  Object.keys(fieldsToUpdate).forEach(key => {
    if (fieldsToUpdate[key] === undefined) {
      delete fieldsToUpdate[key];
    }
  });

  const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    user
  });
});
const updatePassword = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id).select('+password');

  if (!(await user.comparePassword(req.body.currentPassword))) {
    return next(new ErrorResponse('Password is incorrect', 401));
  }

  user.password = req.body.newPassword;
  await user.save();

  sendTokenResponse(user, 200, res, 'Password updated successfully');
});

module.exports = {
  register,
  login,
  verifyOTP,
  logout,
  getMe,
  updateDetails,
  updatePassword
};
