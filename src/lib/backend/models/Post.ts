import mongoose from "mongoose";

const mediaFileSchema = new mongoose.Schema({
  url: String,
  type: String,
  mimetype: String,
  filename: String,
});

const postMediaSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
  socialMedia: mongoose.Schema.Types.Mixed,
  files: [mediaFileSchema],
});

export const PostMedia =
  mongoose.models.PostMedia || mongoose.model("PostMedia", postMediaSchema);

const postSchema = new mongoose.Schema(
  {
    planning: { type: String, default: "scheduled" },
    postDate: { type: Date, required: true },
    platform: { type: String, default: "" },
    platformId: { type: String, default: "" },
    caption: { type: String, default: "" },
    labels: { type: String, default: "" },
    notes: { type: String, default: "" },
    boostBudget: { type: Number, default: 0 },
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    approvalStatus: { type: String, default: "pending" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    postMedia: [{ type: mongoose.Schema.Types.ObjectId, ref: "PostMedia" }],
  },
  { timestamps: true }
);

export const Post = mongoose.models.Post || mongoose.model("Post", postSchema);
