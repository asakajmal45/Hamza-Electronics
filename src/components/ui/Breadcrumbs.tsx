"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex flex-wrap items-center gap-1.5 text-sm mb-8", className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="w-4 h-4 text-foreground/30" />}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-foreground/50 hover:text-gold transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-gold font-medium" : "text-foreground/50"}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
