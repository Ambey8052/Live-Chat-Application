import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import http from 'http';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js'

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Create HTTP server
const server = http.createServer(app);

const normalizeOrigin = (value = "") => value.trim().replace(/\/$/, "");

const explicitAllowedOrigins = [
    process.env.CLIENT_URL,
    ...(process.env.CLIENT_URLS || "").split(",").map((value) => value.trim()),
    "https://live-chat-application-byd9.onrender.com",
 
].filter(Boolean).map(normalizeOrigin);

const isPrivateLanOrigin = (origin = "") => {
    return /^http:\/\/(192\.168|10\.|172\.(1[6-9]|2\d|3[0-1]))\.[\d.]+:\d+$/.test(origin);
};

const isVercelPreviewOrigin = (origin = "") => {
    return /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin);
};

const allowCorsOrigin = (origin, callback) => {
    const normalizedOrigin = normalizeOrigin(origin);

    if (!normalizedOrigin || explicitAllowedOrigins.includes(normalizedOrigin) || isPrivateLanOrigin(normalizedOrigin) || isVercelPreviewOrigin(normalizedOrigin)) {
        callback(null, true);
        return;
    }

    callback(new Error("Origin not allowed by CORS"));
};

const normalizeRoom = (value = "") => value.toString().trim().toLowerCase();

// Middleware
app.use(cors({
    origin: allowCorsOrigin,
    methods: ["GET", "POST"],
}));
app.use(express.json());

// Setup Socket.IO
const io = new Server(server, {
    cors: {
        origin: allowCorsOrigin,
        methods: ["GET", "POST"]
    }
});

// Socket connection
io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);
    
    socket.on("join_room",(data)=>{
        const room = normalizeRoom(data);
        if (!room) {
            return;
        }

        socket.join(room)
        console.log(`User ID :- ${socket.id} joined room ${room}`)
    })

    socket.on("send_msg",(data)=>{console.log("Please send msg",data)
    const room = normalizeRoom(data?.room);

    if (!room) {
        return;
    }

    socket.to(room).emit("receive_msg", {
        ...data,
        room,
    })
    
    })

    socket.on("disconnect", () => {
        console.log("User Disconnected:", socket.id);
    });
});

// Check ENV
if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI missing in .env file");
}

// Port
const PORT = process.env.PORT || 9006;


app.use('/',authRoutes);

// Start server after DB connection
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "ChatApp",
            family: 4,
        });

        console.log("MongoDB is connected");

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:");
        console.error(error.message);
        process.exit(1); // stop app if DB fails
    }
};

startServer();