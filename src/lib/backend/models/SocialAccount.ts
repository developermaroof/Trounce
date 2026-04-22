import mongoose from "mongoose";

const socialAccountSchema = new mongoose.Schema(
  {
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace" },
    platform: { type: String, required: true }, // twitter, linkedin, facebook, instagram
    accountId: { type: String, default: "" },
    username: { type: String, default: "" },
    accessToken: { type: String, default: "" },
    refreshToken: { type: String, default: "" },
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const SocialAccount =
  mongoose.models.SocialAccount || mongoose.model("SocialAccount", socialAccountSchema);
