import { ServicesGrid } from "@/components/home/ServicesSection";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";
import { getSettings, getServices } from "@/lib/data";
import { getWhatsAppLink, getCallLink } from "@/lib/utils";
import { MessageCircle, Phone, Shield, Clock, IndianRupee, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Electrical Services | Hamza Electronics",
  description:
    "Professional electrical services in Madurai — home wiring, fan installation, CCTV setup, AC service, and appliance repair.",
};

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([
    getSettings(),
    getServices(true),
  ]);

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-b from-gold/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold">
              Expert Electrical Work for{" "}
              <span className="gradient-text">Homes & Shops</span>
            </h1>
            <p className="text-foreground/50 mt-4 text-lg">
              From wiring and lighting to CCTV and AC installation — Hamza
              Electronics delivers reliable electrical services across Madurai.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesGrid services={services} />
        </div>
      </section>

      <section className="py-16 bg-surface/50">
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
                title: "Licensed Electricians",
                desc: "Skilled and experienced professionals for every job",
              },
              {
                icon: Clock,
                title: "Same Day Service",
                desc: "Quick response and on-time completion for urgent needs",
              },
              {
                icon: IndianRupee,
                title: "Affordable Rates",
                desc: "Transparent pricing with no hidden charges",
              },
              {
                icon: Award,
                title: "Quality Guaranteed",
                desc: "We stand behind our work with reliable service",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="p-6 rounded-2xl bg-surface border border-border text-center card-hover h-full">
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

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gold-dark/20 via-gold/10 to-gold-dark/20 border border-gold/20 p-10 sm:p-16 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Need Electrical Help?
            </h2>
            <p className="text-foreground/50 mt-4 max-w-lg mx-auto">
              Contact us on WhatsApp or call directly. We respond quickly with
              transparent pricing for your electrical needs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={getWhatsAppLink(
                  settings.whatsapp,
                  "Hi! I'd like to enquire about your electrical services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-semibold hover:bg-[#20bd5a] transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href={getCallLink(settings.phone)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-surface border border-border text-foreground font-semibold hover:border-gold/50 transition-all"
              >
                <Phone className="w-5 h-5 text-gold" />
                Call {settings.phone}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
