"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldButton from "@/components/ui/GoldButton";
import {
  ADDRESS,
  PHONE_NUMBER,
  PHONE_LINK,
  WHATSAPP_LINK,
  GOOGLE_MAPS_EMBED,
  GOOGLE_MAPS_LINK,
} from "@/lib/constants";

const contactCards = [
  {
    icon: "📍",
    label: "Visit Us",
    value: ADDRESS,
    href: GOOGLE_MAPS_LINK,
    external: true,
  },
  {
    icon: "📞",
    label: "Call Us",
    value: PHONE_NUMBER,
    href: PHONE_LINK,
    external: false,
  },
  {
    icon: "💬",
    label: "WhatsApp",
    value: PHONE_NUMBER,
    href: WHATSAPP_LINK,
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Get in Touch"
          subtitle="Ready to experience tailoring excellence? Reach out to us today and let us craft something extraordinary for you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact cards */}
          <div className="space-y-6">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 8 }}
                className="glass-card gold-hover-glow p-6 flex items-center gap-5 cursor-pointer block"
              >
                <span className="text-3xl">{card.icon}</span>
                <div>
                  <p className="text-accent-gold font-semibold text-sm uppercase tracking-wider mb-1">
                    {card.label}
                  </p>
                  <p className="text-text-cream text-sm md:text-base">{card.value}</p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-4"
            >
              <GoldButton href={WHATSAPP_LINK} external>
                💬 Order on WhatsApp
              </GoldButton>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card overflow-hidden h-[400px]"
          >
            <iframe
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Shahbaz Tailoring Excellence Location - Shop No 9 Square Plaza, Pakistan Town Islamabad"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
