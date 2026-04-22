import mongoose from "mongoose";

const workspaceUserSchema = new mongoose.Schema(
  {
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isPrimary: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const WorkspaceUser =
  mongoose.models.WorkspaceUser || mongoose.model("WorkspaceUser", workspaceUserSchema);
