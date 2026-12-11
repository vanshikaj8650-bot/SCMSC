
import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import userRouter from "./routes/userRoutes.js";
import complaintRouter from "./routes/complaintRoutes.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Create HTTP server
const httpServer = createServer(app);

// Initialize Socket.IO
const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    }
});

// Make Socket.IO available to controllers
app.set("io", io);

// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cookieParser());

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true
}));

// Test route
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// API routes
app.use("/api/auth", userRouter);
app.use("/api/complaint", complaintRouter);


// SOCKET.IO AUTHENTICATION
io.use(async (socket, next) => {
    try {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error("Authentication token missing"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId);

        if (!user) {
            return next(new Error("User not found"));
        }

        socket.data.userId = user._id.toString();

        next();

    } catch (error) {
        console.error("Socket authentication error:", error.message);
        next(new Error("Invalid or expired token"));
    }
});


// SOCKET.IO CONNECTION
io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // Join the user's private room
    const userRoom = socket.data.userId;

    socket.join(userRoom);

    console.log("User joined room:", userRoom);

    socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
    });
});


// CONNECT DATABASE AND START SERVER
const startServer = async () => {
    try {
        await connectDB();

        httpServer.listen(PORT, () => {
            console.log(`server is running on PORT: ${PORT}`);
            console.log("Socket.IO server is ready");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
