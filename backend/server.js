import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

// Middleware
import { verifyToken } from "./middleware/verifyToken.js"; // ✅ matches named export
import checkPermission from "./middleware/checkPermission.js";

// Routes
import authRoutes from "./routes/auth.js";
import dashboardRoutes from "./routes/dashboard.js";
import moduleRoutes from "./routes/modules.js";
import userRoutes from "./routes/userRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import studentDashboardRoutes from "./routes/studentDashboardRoutes.js";
import paymentRoutes from "./routes/payments.js";
import financeRoutes from "./routes/finance.js";
dotenv.config();
const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// --- MongoDB connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully."))
  .catch(err => console.error("MongoDB connection error:", err));

// --- Root route ---
app.get("/", (req, res) => {
  res.send("API running...");
});

// --- API Routes ---
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", verifyToken, dashboardRoutes);
app.use("/api/modules", verifyToken, moduleRoutes);
app.use("/api/users", verifyToken, userRoutes);
app.use("/api/students", verifyToken, studentRoutes);
app.use("/api/subjects", verifyToken, subjectRoutes);
app.use("/api/exams", verifyToken, examRoutes);
app.use("/api/inquiries", verifyToken, inquiryRoutes);
app.use("/api/teachers", verifyToken, teacherRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/finance", financeRoutes);


// --- Student Dashboard ---
app.use(
  "/api/student-dashboard",
  verifyToken,
  checkPermission("student-dashboard", "read"),
  studentDashboardRoutes
);

// --- 404 Handler ---
app.use((req, res) => {
  res.status(404).json({ message: `Not Found - ${req.originalUrl}` });
});

// --- Error Handler ---
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
