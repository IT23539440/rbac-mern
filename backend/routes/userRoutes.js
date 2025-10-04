// routes/userRoutes.js
import express from "express";
import authMiddleware from "../middleware/auth.js";
import { User } from "../models/User.js"; // ✅ named import

const router = express.Router();

// CRUD Users (admin only)
router.post("/", authMiddleware("admin"), async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

router.get("/", authMiddleware("admin"), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.get("/:id", authMiddleware("admin"), async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

router.put("/:id", authMiddleware("admin"), async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

router.delete("/:id", authMiddleware("admin"), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
});

export default router;
