import mongoose from "mongoose";

const examSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  grade: { type: String, required: true },
  examDate: { type: String, required: true },
}, { timestamps: true });

export const Exam = mongoose.model("Exam", examSchema);
