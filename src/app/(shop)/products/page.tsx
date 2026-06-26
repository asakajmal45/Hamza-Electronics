import { Suspense } from "react";
import { PageTransition } from "@/components/ui/Animations";
import { ProductGridClient } from "@/components/products/ProductGrid";
import { ProductGridSkeleton } from "@/components/ui/Skeleton";
import { FadeIn } from "@/components/ui/Animations";
import { getSettings, getCategories, getProducts } from "@/lib/data";

export const metadata = {
  title: "Products | Hamza Electronics",
  description: "Browse our collection of electronics, gadgets, and accessories",
};

export default async function ProductsPage() {
  const [settings, categories, products] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts(),
  ]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FadeIn className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Our <span className="gradient-text">Products</span>
          </h1>
          <p className="text-foreground/40 mt-3">
            Explore our wide range of electronics and gadgets
          </p>
        </FadeIn>

        <Suspense fallback={<ProductGridSkeleton count={6} />}>
          <ProductGridClient
            products={products}
            categories={categories}
            whatsapp={settings.whatsapp}
          />
        </Suspense>
      </div>
    </PageTransition>
  );
}
