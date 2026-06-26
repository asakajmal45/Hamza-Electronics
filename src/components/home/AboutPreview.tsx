"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/Animations";

interface AboutPreviewProps {
  shopName: string;
}

export function AboutPreview({ shopName }: AboutPreviewProps) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold">
              About <span className="gradient-text">{shopName}</span>
            </h2>
            <p className="text-foreground/50 mt-4 leading-relaxed">
              Located in the heart of Madurai, {shopName} is your trusted destination
              for genuine electronics, gadgets, home appliances, and professional
              electrical services. We combine quality products with expert installation
              and repair — all under one roof.
            </p>
            <p className="text-foreground/50 mt-4 leading-relaxed">
              Visit our store, browse online, or reach out on WhatsApp. Our friendly
              team is always ready to help you find the right product or service.{" "}
              <span className="text-gold">வணக்கம்!</span>
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-6 text-gold hover:text-gold-light font-medium transition-colors"
            >
              View More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gold/10 to-gold-dark/5 border border-gold/20 p-10 aspect-[4/3] flex items-center justify-center">
              <div className="text-center">
                <p className="text-5xl font-bold gradient-text">10+</p>
                <p className="text-foreground/50 mt-2">Years of Trusted Service</p>
                <p className="text-sm text-foreground/30 mt-6 max-w-xs mx-auto">
                  Electronics sales &amp; electrical services for homes and shops across Madurai
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
