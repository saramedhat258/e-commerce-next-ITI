import mongoose from "mongoose";

// --- Cart ---
const CartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  qty: { type: Number, required: true, min: 1, default: 1 },
  price: Number, // snapshot at time of add
});

const CartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  items: [CartItemSchema],
}, { timestamps: true });

// --- Wishlist ---
const WishlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  products: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
}, { timestamps: true });

// --- Newsletter ---
const NewsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Cart = mongoose.models.Cart || mongoose.model("Cart", CartSchema);
export const Wishlist = mongoose.models.Wishlist || mongoose.model("Wishlist", WishlistSchema);
export const Newsletter = mongoose.models.Newsletter || mongoose.model("Newsletter", NewsletterSchema);
