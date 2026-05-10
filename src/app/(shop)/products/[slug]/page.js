import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import ProductDetailClient from "./ProductDetailClient";

export async function generateMetadata({ params }) {
  await connectDB();
  const p = await Product.findOne({ slug: params.slug, isActive: true }).lean();
  return { title: p?.name || "Product" };
}

export default async function ProductPage({ params }) {
  await connectDB();
  const product = await Product.findOne({ slug: params.slug, isActive: true })
    .populate("category", "name slug").lean();

  if (!product) notFound();

  const related = await Product.find({
    category: product.category._id, isActive: true, _id: { $ne: product._id }
  }).limit(4).lean();

  return (
    <ProductDetailClient
      product={JSON.parse(JSON.stringify(product))}
      related={JSON.parse(JSON.stringify(related))}
    />
  );
}
