import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  teacherIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  studentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  description: { type: String, default: "" },
  department: { type: String, default: "" },
}, { timestamps: true });

export const Subject = mongoose.model("Subject", subjectSchema);
