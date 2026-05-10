import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { requireAdmin, getPaginationParams, ok, err, toJSON, slugify } from "@/lib/utils";

export async function GET(req) {
  try {
    await connectDB();
    const sp = req.nextUrl.searchParams;
    const { page, limit, skip } = getPaginationParams(sp);

    const filter = { isActive: true };

    // Search
    const q = sp.get("q");
    if (q) filter.$text = { $search: q };

    // Category
    const categorySlug = sp.get("category");
    if (categorySlug) {
      const cat = await Category.findOne({ slug: categorySlug });
      if (cat) filter.category = cat._id;
    }

    // Price range
    const minPrice = parseFloat(sp.get("minPrice"));
    const maxPrice = parseFloat(sp.get("maxPrice"));
    if (!isNaN(minPrice) || !isNaN(maxPrice)) {
      filter.price = {};
      if (!isNaN(minPrice)) filter.price.$gte = minPrice;
      if (!isNaN(maxPrice)) filter.price.$lte = maxPrice;
    }

    // Brand
    const brand = sp.get("brand");
    if (brand) filter.brand = new RegExp(`^${brand}$`, "i");

    // Featured
    if (sp.get("featured") === "true") filter.isFeatured = true;

    // Sort
    const sortMap = { newest: { createdAt: -1 }, price_asc: { price: 1 }, price_desc: { price: -1 }, rating: { rating: -1 } };
    const sort = sortMap[sp.get("sort")] || { createdAt: -1 };

    const [products, total] = await Promise.all([
      Product.find(filter).populate("category", "name slug").sort(sort).skip(skip).limit(limit).lean(),
      Product.countDocuments(filter),
    ]);

    return ok({ products: toJSON(products), total, page, pages: Math.ceil(total / limit) });
  } catch (e) {
    return err(e.message, 500);
  }
}

export async function POST(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const body = await req.json();
    if (!body.slug) body.slug = slugify(body.name);
    const product = await Product.create(body);
    return ok(toJSON(product), 201);
  } catch (e) {
    return err(e.message, 500);
  }
}
