import mongoose from "mongoose";

const sessionTokenSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["user", "superadmin"], default: "user" },
  },
  { timestamps: true }
);

export const SessionToken =
  mongoose.models.SessionToken || mongoose.model("SessionToken", sessionTokenSchema);
