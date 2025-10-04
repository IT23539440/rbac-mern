// backend/routes/inquiries.js
import express from "express";
import { Inquiry } from "../models/Inquiry.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// STUDENT: Create inquiry
router.post("/student", authMiddleware("student"), async (req, res) => {
  const { subject, message } = req.body;
  const inquiry = await Inquiry.create({
    studentId: req.user._id,
    studentName: req.user.name, // add name for teacher view
    studentEmail: req.user.email,
    subject,
    message,
    status: "pending",
  });
  res.status(201).json(inquiry);
});

// STUDENT: Get own inquiries
router.get("/student", authMiddleware("student"), async (req, res) => {
  const inquiries = await Inquiry.find({ studentId: req.user._id });
  res.json(inquiries);
});

// TEACHER / ADMIN: Get all inquiries
router.get("/", authMiddleware("teacher", "admin"), async (req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
});

export default router;
