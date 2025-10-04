import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
}, { timestamps: true });

// ✅ Named export
export const Module = mongoose.model("Module", moduleSchema);

// ❌ or default export (not recommended now):
// export default mongoose.model("Module", moduleSchema);
