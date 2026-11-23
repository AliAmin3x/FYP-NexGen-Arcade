import mongoose from "mongoose";

const FavoriteSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true, index: true },
    game: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true },
  },
  { timestamps: true }
);

FavoriteSchema.index({ uid: 1, game: 1 }, { unique: true });

export default mongoose.models.Favorite || mongoose.model("Favorite", FavoriteSchema);
