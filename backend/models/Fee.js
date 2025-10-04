// models/Fee.js
import mongoose from 'mongoose';

const FeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  description: { type: String },
  dueDate: { type: Date }
});

export default mongoose.model('Fee', FeeSchema);
