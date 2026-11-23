import mongoose from "mongoose";
import { ORDER_STATUS } from "../lib/constants";

// One document per game purchased. Title and price are snapshots taken at checkout.
const OrderSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true, index: true },
    game: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    developerUid: { type: String },
    method: { type: String, enum: ["card", "easypaisa", "jazzcash", "free"], required: true },
    status: { type: String, enum: Object.values(ORDER_STATUS), required: true },
    reference: { type: String, index: true }, // Stripe session id or wallet transaction id
    promoCode: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
