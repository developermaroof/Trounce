import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    role: { type: String, enum: ["admin", "manager", "client", "member"], default: "member" },
  },
  { timestamps: true }
);

export const Member = mongoose.models.Member || mongoose.model("Member", memberSchema);
