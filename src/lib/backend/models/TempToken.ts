import mongoose from "mongoose";

const tempTokenSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    email: { type: String, default: "" },
    firstName: { type: String, default: "" },
    lastName: { type: String, default: "" },
    agencyName: { type: String, default: "" },
    workspaceName: { type: String, default: "" },
    streetAddress: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    zipCode: { type: String, default: "" },
    country: { type: String, default: "" },
    used: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

export const TempToken =
  mongoose.models.TempToken || mongoose.model("TempToken", tempTokenSchema);
