import mongoose from "mongoose";

const feeSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  feeType: { 
    type: String, 
    enum: ["tuition", "exam", "library", "sports", "other"], 
    required: true 
  },
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ["pending", "paid", "overdue", "partial"], 
    default: "pending" 
  },
  amountPaid: { type: Number, default: 0 },
  paymentDate: { type: Date },
  paymentMethod: { type: String, enum: ["cash", "card", "bank_transfer", "online"] },
  receiptNumber: { type: String },
  notes: { type: String },
}, { timestamps: true });

export const Fee = mongoose.model("Fee", feeSchema);