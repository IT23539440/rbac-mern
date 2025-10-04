import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dob: Date,
  gender: String,
  photo: String,
  email: { type: String, required: true, unique: true },
  phone: String,
  address: String,
  parentName: String,
  parentPhone: String,
  studentId: { type: String, unique: true },
  grade: String,
  section: String,
  enrollmentDate: Date,
  previousSchool: String,
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "student" },
  emergencyContact: String,
  medicalInfo: String,
  interests: String,
  notes: String,
}, { timestamps: true });

export const Student = mongoose.model("Student", studentSchema);
