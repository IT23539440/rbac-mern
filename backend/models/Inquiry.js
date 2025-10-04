import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  message: { type
    : String, required: true },
  status: { type: String, default: "pending" },
}, { timestamps: true });

export const Inquiry = mongoose.model("Inquiry", inquirySchema);
