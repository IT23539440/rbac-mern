// routes/examRoutes.js
import express from "express";
import authMiddleware from "../middleware/auth.js";
import { Exam } from "../models/Exam.js";
const router = express.Router();

// Create Exam
router.post("/", authMiddleware("teacher", "admin"), async (req, res) => {
  try {
    const exam = await Exam.create(req.body);
    res.status(201).json(exam);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all exams
router.get("/", authMiddleware("teacher", "student", "admin"), async (req, res) => {
  const exams = await Exam.find();
  res.json(exams);
});

// Get exam by ID
router.get("/:id", authMiddleware("teacher", "student", "admin"), async (req, res) => {
  const exam = await Exam.findById(req.params.id);
  if (!exam) return res.status(404).json({ message: "Exam not found" });
  res.json(exam);
});

// Update exam
router.put("/:id", authMiddleware("teacher", "admin"), async (req, res) => {
  const exam = await Exam.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!exam) return res.status(404).json({ message: "Exam not found" });
  res.json(exam);
});

// Delete exam
router.delete("/:id", authMiddleware("teacher", "admin"), async (req, res) => {
  await Exam.findByIdAndDelete(req.params.id);
  res.json({ message: "Exam deleted successfully" });
});

export default router;
