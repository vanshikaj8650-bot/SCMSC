
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";

const updateAdminRole = async () => {
    try {
        await connectDB();

        const updatedUser = await User.findOneAndUpdate(
            { email: "vanirout1221@gmail.com" },
            { $set: { role: "admin" } },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            console.log("Account not found!");
        } else {
            console.log("Account found:", updatedUser.email);
            console.log("ROLE AFTER UPDATE:", updatedUser.role);
        }

    } catch (error) {
        console.error("Update Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

updateAdminRole();
