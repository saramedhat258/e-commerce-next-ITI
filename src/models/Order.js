import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name: String,
  thumbnail: String,
  price: { type: Number, required: true },
  qty: { type: Number, required: true, min: 1 },
});

const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // null = guest
  guestEmail: String, // for guest checkout
  items: [OrderItemSchema],
  shippingAddress: {
    fullName: String,
    line1: String,
    line2: String,
    city: String,
    state: String,
    zip: String,
    country: String,
    phone: String,
  },
  subtotal: { type: Number, required: true },
  shippingCost: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["stripe", "paypal", "cod", "wallet"], required: true },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
  paymentId: String, // Stripe/PayPal transaction id
  status: {
    type: String,
    enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"],
    default: "pending",
  },
  statusHistory: [{
    status: String,
    note: String,
    updatedAt: { type: Date, default: Date.now },
  }],
  trackingNumber: String,
  notes: String,
}, { timestamps: true });

// Auto order number
OrderSchema.pre("save", async function (next) {
  if (this.isNew && !this.orderNumber) {
    const count = await this.constructor.countDocuments();
    this.orderNumber = `LX-${String(count + 1001).padStart(5, "0")}`;
  }
  next();
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
