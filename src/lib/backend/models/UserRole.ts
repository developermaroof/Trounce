import mongoose from "mongoose";

const userRoleSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    roleType: { type: String, default: "" },
    description: { type: String, default: "" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const UserRole = mongoose.models.UserRole || mongoose.model("UserRole", userRoleSchema);
