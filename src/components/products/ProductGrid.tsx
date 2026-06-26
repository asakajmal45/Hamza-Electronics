"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Category, Product, SortOption } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { FadeIn } from "@/components/ui/Animations";

interface ProductFiltersProps {
  categories: Category[];
  onSearchChange: (search: string) => void;
  onCategoryChange: (categoryId: string) => void;
  onSortChange: (sort: SortOption) => void;
  selectedCategory: string;
  sortBy: SortOption;
}

export function ProductFilters({
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  selectedCategory,
  sortBy,
}: ProductFiltersProps) {
  return (
    <FadeIn className="space-y-4 mb-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder:text-foreground/30"
          />
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="pl-10 pr-8 py-3 bg-surface border border-border rounded-xl text-foreground text-sm appearance-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange("")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedCategory === ""
              ? "bg-gold text-black"
              : "bg-surface border border-border text-foreground/60 hover:border-gold/50 hover:text-gold"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === cat.id
                ? "bg-gold text-black"
                : "bg-surface border border-border text-foreground/60 hover:border-gold/50 hover:text-gold"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </FadeIn>
  );
}

interface ProductGridProps {
  products: Product[];
  categories: Category[];
  whatsapp: string;
}

export function ProductGridClient({
  products: initialProducts,
  categories,
  whatsapp,
}: ProductGridProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  useEffect(() => {
    setCategoryId(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    if (categoryId) {
      result = result.filter((p) => p.category_id === categoryId);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        result.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
    }

    return result;
  }, [initialProducts, search, categoryId, sortBy]);

  return (
    <>
      <ProductFilters
        categories={categories}
        onSearchChange={setSearch}
        onCategoryChange={setCategoryId}
        onSortChange={setSortBy}
        selectedCategory={categoryId}
        sortBy={sortBy}
      />

      {filteredProducts.length === 0 ? (
        <FadeIn className="text-center py-20">
          <p className="text-foreground/40 text-lg">No products found</p>
          <p className="text-foreground/25 text-sm mt-2">
            Try adjusting your search or filters
          </p>
        </FadeIn>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.05}>
              <ProductCard product={product} whatsapp={whatsapp} />
            </FadeIn>
          ))}
        </div>
      )}
    </>
  );
}
