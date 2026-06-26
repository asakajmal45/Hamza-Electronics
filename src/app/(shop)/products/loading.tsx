import { ProductGridSkeleton } from "@/components/ui/Skeleton";

export default function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <div className="h-10 w-64 skeleton rounded-lg mb-3" />
        <div className="h-5 w-96 skeleton rounded-lg" />
      </div>
      <ProductGridSkeleton count={6} />
    </div>
  );
}
