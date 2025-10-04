import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { Finance } from "../models/Finance.js";

const router = express.Router();

// Middleware to restrict access to finance roles or admin
const verifyFinanceRole = (req, res, next) => {
  if (!req.user || !["finance", "admin"].includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
};

// CREATE: Add new fees / payment record
router.post("/", verifyToken, verifyFinanceRole, async (req, res) => {
  try {
    const newFinance = new Finance(req.body);
    await newFinance.save();
    res.status(201).json(newFinance);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating finance record" });
  }
});

// READ: Get all finance records
router.get("/", verifyToken, verifyFinanceRole, async (req, res) => {
  try {
    const records = await Finance.find().populate("studentId", "name email");
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching finance records" });
  }
});

// READ: Get single finance record
router.get("/:id", verifyToken, verifyFinanceRole, async (req, res) => {
  try {
    const record = await Finance.findById(req.params.id).populate("studentId", "name email");
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching record" });
  }
});

// UPDATE: Update fees / payment
router.put("/:id", verifyToken, verifyFinanceRole, async (req, res) => {
  try {
    const updated = await Finance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Record not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating record" });
  }
});

// DELETE: Delete finance record
router.delete("/:id", verifyToken, verifyFinanceRole, async (req, res) => {
  try {
    const deleted = await Finance.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Record deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting record" });
  }
});

export default router;
