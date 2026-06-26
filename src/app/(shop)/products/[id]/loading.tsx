export default function ProductDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-5 w-64 skeleton rounded-lg mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="aspect-square skeleton rounded-2xl" />
        <div className="space-y-4">
          <div className="h-8 w-3/4 skeleton rounded-lg" />
          <div className="h-6 w-1/3 skeleton rounded-lg" />
          <div className="h-20 w-full skeleton rounded-lg" />
          <div className="h-12 w-48 skeleton rounded-xl" />
        </div>
      </div>
    </div>
  );
}
