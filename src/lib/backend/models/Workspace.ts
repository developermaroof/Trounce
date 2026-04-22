import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    agencyId: { type: mongoose.Schema.Types.ObjectId, ref: "Agency", required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Workspace = mongoose.models.Workspace || mongoose.model("Workspace", workspaceSchema);
