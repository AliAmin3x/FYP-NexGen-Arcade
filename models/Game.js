import mongoose from "mongoose";
import { CATEGORIES, GAME_STATUSES } from "../lib/constants";

const GameSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 80 },
    description: { type: String, required: [true, "Description is required"], trim: true, maxlength: 2000 },
    category: { type: String, required: true, enum: { values: CATEGORIES, message: "Unknown category" } },
    price: { type: Number, required: true, min: [0, "Price can't be negative"] },
    imageUrl: { type: String, required: [true, "Cover image is required"], trim: true },
    type: { type: String, enum: ["recommended", "featured", "free"], default: "recommended" },
    status: { type: String, enum: GAME_STATUSES, default: "Pending" },
    uid: { type: String, index: true }, // developer's user id
    developerName: { type: String, trim: true },
  },
  { timestamps: true }
);

GameSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Game || mongoose.model("Game", GameSchema);
