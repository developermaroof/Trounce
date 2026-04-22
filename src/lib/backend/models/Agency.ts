import mongoose from "mongoose";

const agencyImageSchema = new mongoose.Schema(
  {
    agencyId: { type: mongoose.Schema.Types.ObjectId, ref: "Agency" },
    imageUrl: { type: String, required: true },
    imageData: { type: Buffer },
  },
  { timestamps: true }
);

export const AgencyImage =
  mongoose.models.AgencyImage || mongoose.model("AgencyImage", agencyImageSchema);

const agencySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isPaymentVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

agencySchema.virtual("images", {
  ref: "AgencyImage",
  localField: "_id",
  foreignField: "agencyId",
});

export const Agency = mongoose.models.Agency || mongoose.model("Agency", agencySchema);
