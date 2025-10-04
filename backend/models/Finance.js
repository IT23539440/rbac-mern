import mongoose from "mongoose";

const FinanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ["pending", "paid"], default: "pending" },
  paymentMethod: { type: String, enum: ["cash", "card", "online"], default: "cash" },
  receiptNumber: { type: String },
  date: { type: Date, default: Date.now },
});

export const Finance = mongoose.model("Finance", FinanceSchema);
