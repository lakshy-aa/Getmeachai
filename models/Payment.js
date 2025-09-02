import mongoose from "mongoose";
const { Schema, model } = mongoose;
const paymentSchema = new Schema({
  oid:{ type: String, required: true },
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  message: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  to_username: { type: String, required: true },
  done: { type: Boolean, default: false },
});
export default mongoose.models.Payment || model("Payment", paymentSchema);
