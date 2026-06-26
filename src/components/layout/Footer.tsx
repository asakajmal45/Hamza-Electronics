"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, MapPin, Phone, MessageCircle, Zap } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { getWhatsAppLink, getCallLink } from "@/lib/utils";

interface FooterProps {
  shopName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  instagram: string;
}

export function Footer({
  shopName,
  tagline,
  address,
  phone,
  whatsapp,
  instagram,
}: FooterProps) {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Zap className="w-4 h-4 text-black" />
              </div>
              <span className="text-lg font-bold gradient-text">{shopName}</span>
            </div>
            <p className="text-foreground/50 text-sm leading-relaxed">{tagline}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold text-gold mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/50 hover:text-gold transition-colors"
                  >
                    {link.label === "About & Contact" ? "About" : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-gold mb-4 uppercase tracking-wider">
              Contact
            </h3>
            <a
              href={getCallLink(phone)}
              className="flex items-center gap-2 text-sm text-foreground/50 hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              {phone}
            </a>
            <a
              href={getWhatsAppLink(whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-foreground/50 hover:text-green-400 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              {whatsapp}
            </a>
            <p className="flex items-start gap-2 text-sm text-foreground/50">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              {address}
            </p>
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-foreground/50 hover:text-gold transition-colors"
            >
              <Camera className="w-4 h-4 shrink-0" />
              @hamza_electronics.madurai
            </a>
          </motion.div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-sm text-foreground/30">
            &copy; 2025 {shopName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
