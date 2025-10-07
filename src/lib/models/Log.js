import mongoose from "mongoose";
const LogSchema = new mongoose.Schema({
  action: String, // e.g., "SMS_SENT", "CALL_INITIATED", "CUSTOMER_CREATED"
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: false },
  meta: { type: Object, default: {} }
}, { timestamps: true });

export default mongoose.models.Log || mongoose.model("Log", LogSchema);
