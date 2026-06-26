"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Service } from "@/lib/types";
import { getServiceIcon, getServiceQuoteLink } from "@/lib/services";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";

interface ServicesGridProps {
  services: Service[];
  limit?: number;
  buttonLabel?: string;
}

export function ServicesGrid({
  services,
  limit,
  buttonLabel = "Get Quote on WhatsApp",
}: ServicesGridProps) {
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {displayServices.map((service) => {
        const Icon = getServiceIcon(service.icon);
        const quoteLink = getServiceQuoteLink(
          service.name,
          service.whatsapp_message || undefined
        );

        return (
          <StaggerItem key={service.id}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group h-full flex flex-col p-6 rounded-2xl bg-surface border border-border hover:border-gold/30 card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-gold transition-colors">
                {service.name}
              </h3>
              <p className="text-sm text-foreground/40 mt-2 flex-1">{service.description}</p>
              <a
                href={quoteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 text-sm font-medium hover:bg-[#25D366] hover:text-white transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                {buttonLabel}
              </a>
            </motion.div>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className="py-20 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-foreground/40 mt-3 max-w-2xl mx-auto">
            Professional electrical work for homes and shops in Madurai — wiring,
            installations, repairs, and more.
          </p>
        </FadeIn>
        <ServicesGrid services={services} limit={4} buttonLabel="Get Quote" />
        <FadeIn className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium"
          >
            Explore All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
