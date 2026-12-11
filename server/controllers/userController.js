
import { generateToken } from "../config/utils.js";
import cloudinary from "../config/cloudinary.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";


// ========================================
// SIGNUP - Register a new user
// ========================================
export const signup = async (req, res) => {
    try {
        const { fullName, email, password, address } = req.body;

        // Check required fields
        if (!fullName || !email || !password || !address) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields"
            });
        }

        // Check whether account already exists
        const existingUser = await User.findOne({
            email: email.trim()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Account already exists"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        // Role is automatically set to 'user' by the User model
        // Never accept the role from public signup requests
        const newUser = await User.create({
            fullName: fullName.trim(),
            email: email.trim(),
            password: hashedPassword,
            address: address.trim()
        });

        // Generate JWT token
        const token = generateToken(newUser._id);

        // Exclude password from response
        const safeUser = await User.findById(newUser._id)
            .select("-password");

        return res.status(201).json({
            success: true,
            userData: safeUser,
            role: safeUser.role,
            token,
            message: "Account created successfully"
        });

    } catch (error) {
        console.error("Signup Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ========================================
// LOGIN - Authenticate existing user
// ========================================
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user in MongoDB
        const userData = await User.findOne({
            email: email.trim()
        });

        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "Account does not exist. Please register first."
            });
        }

        // Compare entered password with hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            userData.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = generateToken(userData._id);

        // Exclude password from response
        const safeUser = await User.findById(userData._id)
            .select("-password");
            console.log("Logged-in account role:", safeUser.role);

        return res.status(200).json({
            success: true,
            userData: safeUser,
            role: safeUser.role,
            token,
            message: "Login successful"
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ========================================
// CHECK AUTH - Get logged-in user details
// ========================================
export const checkAuth = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        return res.status(200).json({
            success: true,
            user: req.user,
            role: req.user.role
        });

    } catch (error) {
        console.error("Check Auth Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch user details"
        });
    }
};


// ========================================
// UPDATE PROFILE - Update user information
// ========================================
export const updateProfile = async (req, res) => {
    try {
        const { profilePic, address, fullName } = req.body;

        const userId = req.user._id;

        let updateData = {};

        if (fullName !== undefined) {
            updateData.fullName = fullName;
        }

        if (address !== undefined) {
            updateData.address = address;
        }

        // Upload profile picture if provided
        if (profilePic) {
            const upload = await cloudinary.uploader.upload(profilePic);

            updateData.profilePic = upload.secure_url;
        }

        // Update user in MongoDB
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: updatedUser,
            message: "Profile updated successfully"
        });

    } catch (error) {
        console.error("Update Profile Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
