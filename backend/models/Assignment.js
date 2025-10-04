import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  dueDate: { type: Date, required: true },
}, { timestamps: true });

export const Assignment = mongoose.model("Assignment", assignmentSchema);
