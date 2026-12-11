
import express from "express";

import {
    checkAuth,
    login,
    signup,
    updateProfile
} from "../controllers/userController.js";

import { protectRoute } from "../middleware/auth.js";

const userRouter = express.Router();

// User registration
userRouter.post("/signup", signup);

// User and admin login
userRouter.post("/login", login);

// Get logged-in user's details
userRouter.get("/check", protectRoute, checkAuth);

// Update user profile
userRouter.put("/update-profile", protectRoute, updateProfile);

export default userRouter;
