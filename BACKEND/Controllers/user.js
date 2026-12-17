import User from "../Model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomInt } from "node:crypto";
import sendEmail from "../utils/sendEmail.js";


const generateToken = (id) => {
  return jwt.sign ({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
}
// Register User

const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    const otp = randomInt(100000, 1000000).toString();
    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role,
      otp,
      otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    const message = `
      welcome to Orvexa! Your OTP for registration is: ${otp}. Please use this OTP to complete your registration process. Thank you for choosing Orvexa!
      `;
    await sendEmail(email, "Orvexa Registration OTP", message);

    return res.status(201).json({
      userId: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// Verify the registration OTP
const verifyOtp = async (req, res) => {
  const { email, otp } = req.body ?? {};
  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  try {
    const user = await User.findOne({ email }).select("+otp +otpExpiresAt");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (user.verified) {
      return res.status(400).json({ message: "Email is already verified" });
    }
    if (!user.otp || user.otp !== String(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    if (!user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    user.verified = true;
    user.otp = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// Login User
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    res.status(200).json({
      userId: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  } 
}
// Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};
export { registerUser, verifyOtp, loginUser, getAllUsers };


