import express from "express";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

import connectDB from "./mongodb.js";
import userRouter from "./userRoute.js";

const app = express();

// ✅ Important: Use http.createServer only if you need socket.io
const server = http.createServer(app);

// Connect to MongoDB
await connectDB();

// Middlewares
// ✅ Update CORS to allow all origins for mobile access (or whitelist your LAN IP)
app.use(
  cors({
    origin: true, // or ['http://localhost:3000', 'http://192.168.1.100:3000'] if you want to whitelist
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/user", userRouter);

// Test endpoint
app.get("/", (req, res) => res.send("Hello from backend"));

// ✅ Bind to 0.0.0.0 so devices on LAN can reach it
const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running on http://0.0.0.0:${PORT}`)
);