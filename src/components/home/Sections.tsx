"use client";

import Link from "next/link";
import {
  Cpu,
  Smartphone,
  Headphones,
  Speaker,
  Refrigerator,
  Cable,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";
import type { Category } from "@/lib/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Cpu,
  Smartphone,
  Headphones,
  Speaker,
  Refrigerator,
  Cable,
  Package: Cpu,
};

interface CategoriesSectionProps {
  categories: Category[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  const displayCategories =
    categories.length > 0
      ? categories
      : [
          { id: "1", name: "Electronics", icon: "Cpu", color: "#f59e0b" },
          { id: "2", name: "Gadgets", icon: "Smartphone", color: "#eab308" },
          { id: "3", name: "Headphones", icon: "Headphones", color: "#d97706" },
          { id: "4", name: "Speakers", icon: "Speaker", color: "#b45309" },
          { id: "5", name: "Home Appliances", icon: "Refrigerator", color: "#92400e" },
          { id: "6", name: "Accessories", icon: "Cable", color: "#78350f" },
        ];

  return (
    <section className="py-20 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Shop by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-foreground/40 mt-3 max-w-lg mx-auto">
            Explore our wide range of electronics and gadgets
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {displayCategories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Cpu;
            return (
              <StaggerItem key={cat.id}>
                <Link
                  href={`/products?category=${cat.id}`}
                  className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-surface border border-border hover:border-gold/30 card-hover"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${cat.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: cat.color }} />
                  </div>
                  <span className="text-sm font-medium text-foreground/70 group-hover:text-gold transition-colors text-center">
                    {cat.name}
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

interface FeaturedProductsProps {
  children: React.ReactNode;
}

export function FeaturedProductsSection({ children }: FeaturedProductsProps) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Featured <span className="gradient-text">Products</span>
            </h2>
            <p className="text-foreground/40 mt-3">
              Handpicked electronics at the best prices
            </p>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeIn>
        {children}
        <FadeIn className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gold text-sm font-medium"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
