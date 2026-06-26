import { CategoriesManager } from "@/components/admin/CategoriesManager";
import { getCategories } from "@/lib/data";

export const metadata = { title: "Categories | Admin" };

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Categories</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Manage product categories
      </p>
      <CategoriesManager categories={categories} />
    </div>
  );
}
