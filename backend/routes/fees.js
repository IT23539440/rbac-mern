import express from "express";
import { Fee } from "../models/Fee.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// GET all fees (Finance/Admin/Owner)
router.get("/", authMiddleware("finance", "admin", "owner"), async (req, res) => {
  try {
    const fees = await Fee.find().sort({ createdAt: -1 });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch fees", error: error.message });
  }
});

// GET student's own fees
router.get("/student", authMiddleware("student"), async (req, res) => {
  try {
    const fees = await Fee.find({ studentId: req.user._id }).sort({ dueDate: 1 });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch fees", error: error.message });
  }
});

// CREATE fee (Finance only)
router.post("/", authMiddleware("finance", "admin"), async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (error) {
    res.status(500).json({ message: "Failed to create fee", error: error.message });
  }
});

// UPDATE fee (Finance only)
router.put("/:id", authMiddleware("finance", "admin"), async (req, res) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!fee) return res.status(404).json({ message: "Fee not found" });
    res.json(fee);
  } catch (error) {
    res.status(500).json({ message: "Failed to update fee", error: error.message });
  }
});

// DELETE fee (Finance/Admin only)
router.delete("/:id", authMiddleware("finance", "admin"), async (req, res) => {
  try {
    const fee = await Fee.findByIdAndDelete(req.params.id);
    if (!fee) return res.status(404).json({ message: "Fee not found" });
    res.json({ message: "Fee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete fee", error: error.message });
  }
});

// RECORD PAYMENT (Finance/Student)
router.post("/:id/payment", authMiddleware("finance", "admin", "student"), async (req, res) => {
  try {
    const { amount, paymentMethod, receiptNumber } = req.body;
    const fee = await Fee.findById(req.params.id);
    
    if (!fee) return res.status(404).json({ message: "Fee not found" });
    
    fee.amountPaid += Number(amount);
    fee.paymentDate = new Date();
    fee.paymentMethod = paymentMethod;
    fee.receiptNumber = receiptNumber || `RCP-${Date.now()}`;
    
    if (fee.amountPaid >= fee.amount) {
      fee.status = "paid";
    } else {
      fee.status = "partial";
    }
    
    await fee.save();
    res.json(fee);
  } catch (error) {
    res.status(500).json({ message: "Failed to record payment", error: error.message });
  }
});

export default router;