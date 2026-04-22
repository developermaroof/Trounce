import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firstName: { type: String, default: "" },
    lastName: { type: String, default: "" },
    profileImageUrl: { type: String, default: "" },
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    zipcode: { type: String, default: "" },
    country: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    isBlocked: { type: Boolean, default: false },
    failedLoginAttempts: { type: Number, default: 0 },
    userRoleId: { type: mongoose.Schema.Types.ObjectId, ref: "UserRole" },
    isSuperAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Hash password before save (run in handlers to avoid mongoose pre hook typing issues)
userSchema.methods.comparePassword = function (this: { password: string }, candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

export const User = mongoose.models.User || mongoose.model("User", userSchema);
