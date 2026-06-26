import { PageTransition, FadeIn } from "@/components/ui/Animations";
import { ContactForm } from "@/components/contact/ContactForm";
import { getSettings } from "@/lib/data";
import { MAPS_EMBED_URL } from "@/lib/constants";
import { MapPin, Phone, Camera, MessageCircle } from "lucide-react";
import { getCallLink, getWhatsAppLink } from "@/lib/utils";

export const metadata = {
  title: "About & Contact | Hamza Electronics",
  description: "Learn about Hamza Electronics and get in touch with us in Madurai",
};

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FadeIn className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold">
            About <span className="gradient-text">{settings.shop_name}</span>
          </h1>
          <p className="text-foreground/40 mt-3 max-w-2xl mx-auto">
            Your trusted electronics destination in the heart of Madurai
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <FadeIn>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Our Story</h2>
              <div className="space-y-4 text-foreground/50 leading-relaxed">
                <p>
                  Welcome to <strong className="text-gold">Hamza Electronics</strong> —
                  Madurai&apos;s premier destination for quality electronics and
                  gadgets. Located in the bustling Jeeva Nagar area, we&apos;ve been
                  serving the Madurai community with genuine products and exceptional
                  customer service.
                </p>
                <p>
                  From the latest smartphones and headphones to home appliances and
                  accessories, we offer a carefully curated selection of products from
                  trusted brands. Whether you&apos;re a tech enthusiast or looking for
                  everyday electronics, our knowledgeable team is here to help you
                  find exactly what you need.
                </p>
                <p>
                  Visit our store, browse our products online, or reach out via
                  WhatsApp — we&apos;re always ready to assist you.{" "}
                  <span className="text-gold">வணக்கம்!</span>
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-surface border border-border rounded-2xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Get in Touch</h2>
              <div className="space-y-4">
                <a
                  href={getCallLink(settings.phone)}
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-light hover:bg-gold/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/40">Phone</p>
                    <p className="font-medium text-foreground group-hover:text-gold transition-colors">
                      {settings.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={getWhatsAppLink(settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-light hover:bg-green-500/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/40">WhatsApp</p>
                    <p className="font-medium text-foreground group-hover:text-green-400 transition-colors">
                      {settings.whatsapp}
                    </p>
                  </div>
                </a>
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-light hover:bg-gold/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Camera className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/40">Instagram</p>
                    <p className="font-medium text-foreground group-hover:text-gold transition-colors">
                      @hamza_electronics.madurai
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-light">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/40">Address</p>
                    <p className="font-medium text-foreground leading-relaxed">
                      {settings.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Send us a Message
            </h2>
            <div className="bg-surface border border-border rounded-2xl p-8">
              <ContactForm />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="text-2xl font-bold text-foreground mb-6">Find Us</h2>
            <div className="rounded-2xl overflow-hidden border border-border aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px]">
              <iframe
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hamza Electronics Location"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}
