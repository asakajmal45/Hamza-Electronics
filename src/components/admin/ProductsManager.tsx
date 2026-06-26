"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Product } from "@/lib/types";
import { deleteProduct, toggleProductAvailability } from "@/lib/actions";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface ProductsManagerProps {
  products: Product[];
}

export function ProductsManager({ products }: ProductsManagerProps) {
  const router = useRouter();

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Are you sure you want to delete "${name}"? This cannot be undone.`)) {
      return;
    }
    await deleteProduct(id);
    router.refresh();
  }

  async function handleToggleAvailability(id: string, current: boolean) {
    await toggleProductAvailability(id, !current);
    router.refresh();
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-foreground/50 text-sm">{products.length} products</p>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="w-4 h-4" />
            Add New Product
          </Button>
        </Link>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-foreground/40">
                <th className="text-left p-4 font-medium">Product</th>
                <th className="text-left p-4 font-medium">Brand</th>
                <th className="text-left p-4 font-medium">Category</th>
                <th className="text-left p-4 font-medium">Price</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-right p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-border/50 hover:bg-surface-light/50"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-surface-light" />
                      )}
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-foreground/50">
                    {product.specifications?.Brand || "—"}
                  </td>
                  <td className="p-4 text-foreground/50">
                    {product.category?.name || "—"}
                  </td>
                  <td className="p-4 font-medium">{formatPrice(product.price)}</td>
                  <td className="p-4">
                    <button
                      onClick={() =>
                        handleToggleAvailability(product.id, product.is_available)
                      }
                      className={`px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${
                        product.is_available
                          ? "bg-green-500/10 text-green-400 hover:bg-green-500/20"
                          : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      }`}
                      title="Click to toggle availability"
                    >
                      {product.is_available ? "In Stock" : "Out of Stock"}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="p-2 rounded-lg hover:bg-gold/10 text-foreground/50 hover:text-gold transition-colors"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-foreground/50 hover:text-red-400 transition-colors"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-foreground/30">
                    No products yet. Add your first product!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
