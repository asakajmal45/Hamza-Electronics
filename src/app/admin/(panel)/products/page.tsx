import { ProductsManager } from "@/components/admin/ProductsManager";
import { getProducts } from "@/lib/data";

export const metadata = { title: "Products | Admin" };

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Products</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Manage your product catalog
      </p>
      <ProductsManager products={products} />
    </div>
  );
}
