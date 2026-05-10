import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  userName: String,
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: String,
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, required: true },
  shortDescription: String,
  price: { type: Number, required: true, min: 0 },
  comparePrice: { type: Number, default: 0 }, // original price for discount display
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  brand: { type: String, trim: true },
  images: [String],
  thumbnail: String,
  stock: { type: Number, required: true, default: 0, min: 0 },
  sku: { type: String, unique: true, sparse: true },
  tags: [String],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  numReviews: { type: Number, default: 0 },
  reviews: [ReviewSchema],
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

// Full-text search index
ProductSchema.index({ name: "text", description: "text", brand: "text", tags: "text" });

// Update rating on save
ProductSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) { this.rating = 0; this.numReviews = 0; return; }
  const total = this.reviews.reduce((s, r) => s + r.rating, 0);
  this.rating = +(total / this.reviews.length).toFixed(1);
  this.numReviews = this.reviews.length;
};

// Discount percentage virtual
ProductSchema.virtual("discountPct").get(function () {
  if (!this.comparePrice || this.comparePrice <= this.price) return 0;
  return Math.round(((this.comparePrice - this.price) / this.comparePrice) * 100);
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
