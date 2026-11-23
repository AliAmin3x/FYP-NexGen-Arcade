import mongoose from "mongoose";

const CartSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true, index: true },
    game: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true },
  },
  { timestamps: true }
);

CartSchema.index({ uid: 1, game: 1 }, { unique: true });

export default mongoose.models.Cart || mongoose.model("Cart", CartSchema);
