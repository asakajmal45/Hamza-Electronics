"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Check,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, getWhatsAppLink, getCallLink } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/Animations";
import { ProductCard } from "./ProductCard";

interface ProductDetailProps {
  product: Product;
  whatsapp: string;
  phone: string;
  relatedProducts?: Product[];
}

export function ProductDetailView({
  product,
  whatsapp,
  phone,
  relatedProducts = [],
}: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const images =
    product.images?.length > 0
      ? product.images.slice(0, 5)
      : ["https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800"];

  const brand = product.specifications?.Brand;
  const specs = Object.entries(product.specifications || {});

  const whatsappMessage = `Hi, I am interested in ${product.name}`;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <FadeIn>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface border border-border">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
              >
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setSelectedImage((i) => (i === 0 ? images.length - 1 : i - 1))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setSelectedImage((i) => (i === images.length - 1 ? 0 : i + 1))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-colors ${
                    selectedImage === i ? "border-gold" : "border-border"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </FadeIn>

        <FadeIn delay={0.2}>
          <div>
            {product.category && (
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                style={{
                  backgroundColor: `${product.category.color}15`,
                  color: product.category.color,
                }}
              >
                {product.category.name}
              </span>
            )}

            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              {product.name}
            </h1>

            {brand && (
              <p className="text-foreground/50 mt-2">
                Brand: <span className="text-foreground font-medium">{brand}</span>
              </p>
            )}

            <div className="flex items-center gap-4 mt-4">
              <span className="text-3xl font-bold gradient-text">
                {formatPrice(product.price)}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
                  product.is_available
                    ? "bg-green-500/10 text-green-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                <Check className="w-4 h-4" />
                {product.is_available ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {product.description && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-foreground/70 mb-2">
                  Description
                </h3>
                <p className="text-foreground/50 leading-relaxed">{product.description}</p>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={getWhatsAppLink(whatsapp, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg">
                  <MessageCircle className="w-5 h-5" />
                  Enquire on WhatsApp
                </Button>
              </a>
              <a href={getCallLink(phone)}>
                <Button size="lg" variant="secondary">
                  <Phone className="w-5 h-5" />
                  Call Us
                </Button>
              </a>
            </div>

            {specs.length > 0 && (
              <div className="mt-10">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Specifications
                </h3>
                <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                  {specs.map(([key, value], i) => (
                    <div
                      key={key}
                      className={`flex justify-between px-5 py-3.5 ${
                        i % 2 === 0 ? "bg-surface-light/50" : ""
                      }`}
                    >
                      <span className="text-foreground/50 text-sm">{key}</span>
                      <span className="text-foreground text-sm font-medium text-right ml-4">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>

      {relatedProducts.length > 0 && (
        <FadeIn className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Related <span className="gradient-text">Products</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} whatsapp={whatsapp} />
            ))}
          </div>
        </FadeIn>
      )}
    </>
  );
}
