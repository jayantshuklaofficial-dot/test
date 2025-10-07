import mongoose from "mongoose";
const CustomerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  company: String,
  notes: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.models.Customer || mongoose.model("Customer", CustomerSchema);
