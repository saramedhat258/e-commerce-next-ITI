import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const AddressSchema = new mongoose.Schema({
  label: { type: String, default: "Home" },
  fullName: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  zip: String,
  country: { type: String, default: "US" },
  phone: String,
  isDefault: { type: Boolean, default: false },
}, { _id: true });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, select: false }, // null for OAuth users
  phone: String,
  avatar: String,
  role: { type: String, enum: ["customer", "admin"], default: "customer" },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }, // soft-delete
  verifyToken: { type: String, select: false },
  verifyTokenExpiry: { type: Date, select: false },
  resetToken: { type: String, select: false },
  resetTokenExpiry: { type: Date, select: false },
  addresses: [AddressSchema],
  // Push notification subscription
  pushSubscription: { type: Object, default: null },
  // Newsletter
  newsletter: { type: Boolean, default: false },
}, { timestamps: true });

// Hash password before save
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

UserSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

UserSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.verifyToken;
  delete obj.resetToken;
  return obj;
};

export default mongoose.models.User || mongoose.model("User", UserSchema);
