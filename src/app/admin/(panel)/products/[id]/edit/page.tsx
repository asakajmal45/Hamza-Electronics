import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/ProductForm";
import { getCategories, getProduct } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getProduct(id),
    getCategories(),
  ]);

  if (!product) notFound();

  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-foreground/50 hover:text-gold transition-colors text-sm mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>
      <h1 className="text-2xl font-bold mb-2">Edit Product</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Update details for {product.name}
      </p>
      <div className="bg-surface border border-border rounded-2xl p-6">
        <ProductForm categories={categories} product={product} />
      </div>
    </div>
  );
}
