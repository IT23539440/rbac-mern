// routes/fees.js
import express from 'express';
import {Fee } from '../models/Fee.js';
const router = express.Router();

// Create fee
router.post('/', async (req, res) => {
  const fee = new Fee(req.body);
  await fee.save();
  res.status(201).json(fee);
});

// Get all fees
router.get('/', async (req, res) => {
  const fees = await Fee.find();
  res.json(fees);
});

// Update fee
router.put('/:id', async (req, res) => {
  const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(fee);
});

// Delete fee
router.delete('/:id', async (req, res) => {
  await Fee.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;
