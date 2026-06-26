import { notFound } from "next/navigation";
import { PageTransition } from "@/components/ui/Animations";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductDetailView } from "@/components/products/ProductDetail";
import { getSettings, getProduct, getRelatedProducts } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | Hamza Electronics`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  const [settings, relatedProducts] = await Promise.all([
    getSettings(),
    getRelatedProducts(id, product.category_id, 4),
  ]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.name },
          ]}
        />

        <ProductDetailView
          product={product}
          whatsapp={settings.whatsapp}
          phone={settings.phone}
          relatedProducts={relatedProducts}
        />
      </div>
    </PageTransition>
  );
}
