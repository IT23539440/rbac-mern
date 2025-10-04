// routes/modules.js
import express from "express";
import authMiddleware from "../middleware/auth.js";
import { Module } from "../models/Module.js"; // if named export
const router = express.Router();

// CRUD Modules
router.post("/", authMiddleware("admin"), async (req, res) => {
  const module = await Module.create(req.body);
  res.status(201).json(module);
});

router.get("/", authMiddleware("admin", "teacher", "student"), async (req, res) => {
  const modules = await Module.find();
  res.json(modules);
});

router.put("/:id", authMiddleware("admin"), async (req, res) => {
  const module = await Module.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!module) return res.status(404).json({ message: "Module not found" });
  res.json(module);
});

router.delete("/:id", authMiddleware("admin"), async (req, res) => {
  await Module.findByIdAndDelete(req.params.id);
  res.json({ message: "Module deleted successfully" });
});

export default router;
