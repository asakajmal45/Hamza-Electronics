import { Hero } from "@/components/home/Hero";
import {
  CategoriesSection,
  FeaturedProductsSection,
} from "@/components/home/Sections";
import { ServicesSection } from "@/components/home/ServicesSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProductCard } from "@/components/products/ProductCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";
import { getSettings, getCategories, getProducts, getServices } from "@/lib/data";
import { MessageCircle, Shield, Truck, Award } from "lucide-react";
import Link from "next/link";
import { getWhatsAppLink } from "@/lib/utils";

export default async function HomePage() {
  const settings = await getSettings();
  const [categories, featuredProducts, services] = await Promise.all([
    getCategories(),
    getProducts({ limit: 6 }),
    getServices(true),
  ]);

  return (
    <>
      <Hero
        shopName={settings.shop_name}
        tagline={settings.tagline}
        banner={settings.banner}
      />

      <CategoriesSection categories={categories} />

      <FeaturedProductsSection>
        {featuredProducts.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} whatsapp={settings.whatsapp} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <FadeIn className="text-center py-16 bg-surface rounded-2xl border border-border">
            <p className="text-foreground/40">
              Products coming soon! Check back shortly.
            </p>
          </FadeIn>
        )}
      </FeaturedProductsSection>

      <ServicesSection services={services} />

      <AboutPreview shopName={settings.shop_name} />

      <section className="py-20 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Why Choose <span className="gradient-text">Us</span>
            </h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Genuine Products",
                desc: "100% authentic electronics from trusted brands",
              },
              {
                icon: Award,
                title: "Best Prices",
                desc: "Competitive pricing on all products in Madurai",
              },
              {
                icon: Truck,
                title: "Local Service",
                desc: "Visit our store or enquire via WhatsApp anytime",
              },
              {
                icon: MessageCircle,
                title: "Expert Support",
                desc: "Friendly staff to help you choose the right product",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="p-6 rounded-2xl bg-surface border border-border text-center card-hover">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-foreground/40 mt-2">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gold-dark/20 via-gold/10 to-gold-dark/20 border border-gold/20 p-10 sm:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Ready to Shop?
            </h2>
            <p className="text-foreground/50 mt-4 max-w-lg mx-auto">
              Browse our collection or chat with us on WhatsApp for personalized
              recommendations.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-semibold hover:from-gold hover:to-gold-light transition-all shadow-lg shadow-gold/20"
              >
                View Products
              </Link>
              <a
                href={getWhatsAppLink(
                  settings.whatsapp,
                  "Hi! I'd like to know more about Hamza Electronics."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-semibold hover:bg-[#20bd5a] transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
