// routes/subjectRoutes.js
import express from "express";
import { Subject } from "../models/Subject.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// CRUD Subjects
router.post("/", authMiddleware("teacher", "admin"), async (req, res) => {
  const subject = await Subject.create(req.body);
  res.status(201).json(subject);
});

router.get("/", authMiddleware("teacher", "student", "admin"), async (req, res) => {
  const subjects = await Subject.find();
  res.json(subjects);
});

router.get("/:id", authMiddleware("teacher", "student", "admin"), async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) return res.status(404).json({ message: "Subject not found" });
  res.json(subject);
});

router.put("/:id", authMiddleware("teacher", "admin"), async (req, res) => {
  const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!subject) return res.status(404).json({ message: "Subject not found" });
  res.json(subject);
});

router.delete("/:id", authMiddleware("teacher", "admin"), async (req, res) => {
  await Subject.findByIdAndDelete(req.params.id);
  res.json({ message: "Subject deleted successfully" });
});

export default router;
