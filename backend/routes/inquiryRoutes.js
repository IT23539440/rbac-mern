// =====================================================
// FILE 4: backend/routes/inquiries.js
// =====================================================
import express from "express";
import { Inquiry } from "../models/Inquiry.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// STUDENT: Create inquiry
router.post("/student", authMiddleware("student"), async (req, res) => {
  try {
    const { subject, message } = req.body;
    
    if (!subject || !message) {
      return res.status(400).json({ message: "Subject and message are required" });
    }
    
    const inquiry = await Inquiry.create({
      studentId: req.user._id,
      studentName: req.user.name,
      studentEmail: req.user.email,
      subject,
      message,
      status: "pending",
    });
    
    res.status(201).json(inquiry);
  } catch (error) {
    console.error("Create inquiry error:", error);
    res.status(500).json({ message: "Failed to create inquiry", error: error.message });
  }
});

// STUDENT: Get own inquiries
router.get("/student", authMiddleware("student"), async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ studentId: req.user._id }).sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    console.error("Fetch inquiries error:", error);
    res.status(500).json({ message: "Failed to fetch inquiries", error: error.message });
  }
});

// TEACHER / ADMIN: Get all inquiries
router.get("/", authMiddleware("teacher", "admin"), async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    console.error("Fetch all inquiries error:", error);
    res.status(500).json({ message: "Failed to fetch inquiries", error: error.message });
  }
});

// UPDATE inquiry (Student can update their own, Admin/Teacher can update any)
router.put("/:id", authMiddleware("student", "teacher", "admin"), async (req, res) => {
  try {
    const { subject, message, status, response } = req.body;
    
    const inquiry = await Inquiry.findById(req.params.id);
    
    if (!inquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }
    
    // Students can only update their own inquiries
    if (req.user.role === "student" && inquiry.studentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only edit your own inquiries" });
    }
    
    // Update fields
    if (subject) inquiry.subject = subject;
    if (message) inquiry.message = message;
    if (status) inquiry.status = status;
    if (response) inquiry.response = response;
    
    await inquiry.save();
    
    res.json(inquiry);
  } catch (error) {
    console.error("Update inquiry error:", error);
    res.status(500).json({ message: "Failed to update inquiry", error: error.message });
  }
});

// DELETE inquiry (Student can delete their own, Admin can delete any)
router.delete("/:id", authMiddleware("student", "admin"), async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    
    if (!inquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }
    
    // Students can only delete their own inquiries
    if (req.user.role === "student" && inquiry.studentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own inquiries" });
    }
    
    await Inquiry.findByIdAndDelete(req.params.id);
    
    res.json({ message: "Inquiry deleted successfully" });
  } catch (error) {
    console.error("Delete inquiry error:", error);
    res.status(500).json({ message: "Failed to delete inquiry", error: error.message });
  }
});

export default router;