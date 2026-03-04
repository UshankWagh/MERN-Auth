import express from "express";
import authRoutes from "./routes/authRoutes.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

dotenv.config();

const PORT = process.env.PORT || 8000;

app.use(cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true
}))

app.use(cookieParser());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
    console.log("Server started on PORT :", PORT);
    connectDB();
})