import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  method: { type: String, default: "cash" },
}, { timestamps: true });

// ✅ Named export
export const Payment = mongoose.model("Payment", paymentSchema);

// ❌ Remove any `export default` if present
