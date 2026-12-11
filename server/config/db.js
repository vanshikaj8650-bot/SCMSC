
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("Database Connected Successfully");
        });

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "SCMSC"
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        throw error;
    }
};
