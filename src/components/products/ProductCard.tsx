"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, getWhatsAppLink } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  whatsapp: string;
}

export function ProductCard({ product, whatsapp }: ProductCardProps) {
  const imageUrl =
    product.images?.[0] ||
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400";

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group bg-surface border border-border rounded-2xl overflow-hidden card-hover"
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-surface-light">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute top-3 right-3">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                product.is_available
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}
            >
              {product.is_available ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          {product.category && (
            <div className="absolute top-3 left-3">
              <span
                className="px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm bg-black/40 text-foreground/80"
                style={{ borderLeft: `3px solid ${product.category.color}` }}
              >
                {product.category.name}
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-foreground group-hover:text-gold transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-foreground/40 mt-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold gradient-text">
            {formatPrice(product.price)}
          </span>
          <a
            href={getWhatsAppLink(
              whatsapp,
              `Hi, I am interested in ${product.name}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/10 text-[#25D366] text-xs font-medium hover:bg-[#25D366]/20 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Enquire
          </a>
        </div>
      </div>
    </motion.div>
  );
}
