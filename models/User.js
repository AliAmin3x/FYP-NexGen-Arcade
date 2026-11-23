import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: [true, "Username is required"], trim: true, maxlength: 40 },
    email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true },
    // bcrypt hash. Older accounts may still hold a plaintext value; it is re-hashed on next login.
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "developer", "admin"], default: "user" },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
