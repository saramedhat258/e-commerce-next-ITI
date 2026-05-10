/**
 * Run: node scripts/seed.js
 * Seeds categories, sample products, and an admin user.
 */
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/luxeshop";

// ── Inline schemas (no TS, no imports) ───────────────────────────────────────
const CategorySchema = new mongoose.Schema({
  name: String, slug: String, description: String,
  isActive: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
});
const Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);

const ProductSchema = new mongoose.Schema({
  name: String, slug: String, description: String,
  price: Number, comparePrice: Number,
  category: mongoose.Schema.Types.ObjectId,
  brand: String, images: [String], thumbnail: String,
  stock: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  tags: [String],
});
const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

// ── Data ──────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { name: "Smartphones", slug: "smartphones", description: "Latest mobile devices",       sortOrder: 1 },
  { name: "Laptops",     slug: "laptops",     description: "Powerful computing solutions", sortOrder: 2 },
  { name: "Beauty",      slug: "beauty",      description: "Skincare & cosmetics",         sortOrder: 3 },
  { name: "Fragrances",  slug: "fragrances",  description: "Luxury perfumes & colognes",   sortOrder: 4 },
  { name: "Furniture",   slug: "furniture",   description: "Home & office furniture",      sortOrder: 5 },
  { name: "Accessories", slug: "accessories", description: "Fashion accessories",          sortOrder: 6 },
];

// ── Main ──────────────────────────────────────────────────────────────────────
async function run() {
  await mongoose.connect(MONGODB_URI);
  console.log("✅ Connected to MongoDB");

  // ── Categories ──────────────────────────────────────────────────────────────
  await Category.deleteMany({});
  const cats = await Category.insertMany(CATEGORIES);
  console.log(`✅ ${cats.length} categories seeded`);

  const catMap = Object.fromEntries(cats.map(c => [c.slug, c._id]));

  // ── Products ────────────────────────────────────────────────────────────────
  await Product.deleteMany({});
  const PRODUCTS = [
    {
      name: "iPhone 15 Pro", slug: "iphone-15-pro",
      description: "Apple's latest flagship with titanium design and A17 Pro chip.",
      price: 999, comparePrice: 1099, category: catMap.smartphones, brand: "Apple",
      thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/1/1.jpg"],
      stock: 45, rating: 4.8, numReviews: 320, isFeatured: true, isActive: true,
      tags: ["apple", "5g", "flagship"],
    },
    {
      name: "Samsung Galaxy S24", slug: "samsung-galaxy-s24",
      description: "Next-gen Galaxy AI features with stunning 200MP camera.",
      price: 799, comparePrice: 899, category: catMap.smartphones, brand: "Samsung",
      thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/2/1.jpg"],
      stock: 30, rating: 4.6, numReviews: 210, isFeatured: false, isActive: true,
      tags: ["samsung", "android", "ai"],
    },
    {
      name: "MacBook Pro 14\"", slug: "macbook-pro-14",
      description: "M3 Pro chip. Mind-blowing performance for creative professionals.",
      price: 1999, comparePrice: 2199, category: catMap.laptops, brand: "Apple",
      thumbnail: "https://cdn.dummyjson.com/product-images/6/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/6/1.jpg"],
      stock: 20, rating: 4.9, numReviews: 180, isFeatured: true, isActive: true,
      tags: ["apple", "m3", "professional"],
    },
    {
      name: "Dell XPS 15", slug: "dell-xps-15",
      description: "Premium OLED display with 12th Gen Intel Core i7 power.",
      price: 1499, comparePrice: 1699, category: catMap.laptops, brand: "Dell",
      thumbnail: "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/7/1.jpg"],
      stock: 15, rating: 4.5, numReviews: 95, isFeatured: false, isActive: true,
      tags: ["dell", "oled", "windows"],
    },
    {
      name: "Essence Mascara LuxLash", slug: "essence-mascara-luxlash",
      description: "Volumising mascara with ultra-black formula for dramatic lashes.",
      price: 9.99, comparePrice: 13, category: catMap.beauty, brand: "Essence",
      thumbnail: "https://cdn.dummyjson.com/product-images/11/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/11/1.jpg"],
      stock: 200, rating: 4.5, numReviews: 540, isFeatured: false, isActive: true,
      tags: ["mascara", "makeup", "beauty"],
    },
    {
      name: "Eyeshadow Palette Pro", slug: "eyeshadow-palette-pro",
      description: "24-shade professional eyeshadow palette with matte and shimmer finishes.",
      price: 19.99, comparePrice: 29, category: catMap.beauty, brand: "Glamour",
      thumbnail: "https://cdn.dummyjson.com/product-images/12/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/12/1.jpg"],
      stock: 150, rating: 4.3, numReviews: 280, isFeatured: true, isActive: true,
      tags: ["eyeshadow", "palette", "makeup"],
    },
    {
      name: "Calvin Klein CK One", slug: "calvin-klein-ck-one",
      description: "Classic unisex fragrance. Fresh, clean, timeless.",
      price: 49.99, comparePrice: 65, category: catMap.fragrances, brand: "Calvin Klein",
      thumbnail: "https://cdn.dummyjson.com/product-images/14/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/14/1.jpg"],
      stock: 80, rating: 4.4, numReviews: 190, isFeatured: true, isActive: true,
      tags: ["perfume", "unisex", "calvin-klein"],
    },
    {
      name: "Annihilator Perfume", slug: "annihilator-perfume",
      description: "Bold masculine fragrance with cedar, amber, and musk base notes.",
      price: 39.99, comparePrice: 55, category: catMap.fragrances, brand: "Noir",
      thumbnail: "https://cdn.dummyjson.com/product-images/15/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/15/1.jpg"],
      stock: 60, rating: 4.2, numReviews: 110, isFeatured: false, isActive: true,
      tags: ["perfume", "masculine"],
    },
    {
      name: "Luxe Minimalist Desk", slug: "luxe-minimalist-desk",
      description: "Solid oak desk with cable management and adjustable height.",
      price: 349, comparePrice: 429, category: catMap.furniture, brand: "LuxeHome",
      thumbnail: "https://cdn.dummyjson.com/product-images/26/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/26/1.jpg"],
      stock: 10, rating: 4.7, numReviews: 65, isFeatured: true, isActive: true,
      tags: ["desk", "office", "wood"],
    },
    {
      name: "Leather Watch Band", slug: "leather-watch-band",
      description: "Genuine Italian leather watch band. Compatible with 20mm lugs.",
      price: 24.99, comparePrice: 35, category: catMap.accessories, brand: "StrappCo",
      thumbnail: "https://cdn.dummyjson.com/product-images/82/thumbnail.jpg",
      images: ["https://cdn.dummyjson.com/product-images/82/1.jpg"],
      stock: 120, rating: 4.4, numReviews: 230, isFeatured: false, isActive: true,
      tags: ["watch", "leather", "accessory"],
    },
  ];

  const products = await Product.insertMany(PRODUCTS);
  console.log(`✅ ${products.length} products seeded`);

  // ── Admin user ──────────────────────────────────────────────────────────────
  // IMPORTANT: Use insertOne directly on the collection to bypass the
  // Mongoose pre("save") hook — otherwise the password gets double-hashed
  // and login will always fail.
  const existing = await mongoose.connection.collection("users").findOne({ email: "admin@luxeshop.com" });
  if (!existing) {
    const hashed = await bcrypt.hash("Admin1234!", 12);
    await mongoose.connection.collection("users").insertOne({
      name: "Admin",
      email: "admin@luxeshop.com",
      password: hashed,
      role: "admin",
      isVerified: true,
      isActive: true,
      addresses: [],
      pushSubscription: null,
      newsletter: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    console.log("✅ Admin user created");
    console.log("   Email:    admin@luxeshop.com");
    console.log("   Password: Admin1234!");
  } else {
    console.log("ℹ️  Admin user already exists — skipping");
  }

  await mongoose.disconnect();
  console.log("✅ Seed complete");
}

run().catch(e => { console.error("❌ Seed failed:", e.message); process.exit(1); });