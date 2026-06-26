import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/ProductForm";
import { getCategories } from "@/lib/data";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-foreground/50 hover:text-gold transition-colors text-sm mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>
      <h1 className="text-2xl font-bold mb-2">Add New Product</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Fill in the details below to add a product to your store.
      </p>
      <div className="bg-surface border border-border rounded-2xl p-6">
        <ProductForm categories={categories} />
      </div>
    </div>
  );
}
