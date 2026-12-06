"use client";

import { motion } from "framer-motion";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlined from "@mui/icons-material/PhoneInTalkOutlined";
import WhatsApp from "@mui/icons-material/WhatsApp";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldButton from "@/components/ui/GoldButton";
import {
  ADDRESS,
  PHONE_NUMBER,
  PHONE_LINK,
  PHONE_NUMBER_2,
  PHONE_LINK_2,
  WHATSAPP_LINK,
  GOOGLE_MAPS_EMBED,
  GOOGLE_MAPS_LINK,
} from "@/lib/constants";

const contactCards = [
  {
    icon: LocationOnOutlined,
    label: "Visit Us",
    links: [{ text: ADDRESS, href: GOOGLE_MAPS_LINK, external: true }],
  },
  {
    icon: PhoneInTalkOutlined,
    label: "Call Us",
    links: [
      { text: PHONE_NUMBER, href: PHONE_LINK, external: false },
      { text: PHONE_NUMBER_2, href: PHONE_LINK_2, external: false },
    ],
  },
  {
    icon: WhatsApp,
    label: "WhatsApp",
    links: [{ text: PHONE_NUMBER, href: WHATSAPP_LINK, external: true }],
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
              <motion.div
                key={card.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 8 }}
                className="glass-card gold-hover-glow group p-6 flex items-center gap-5"
              >
                <IconBadge icon={card.icon} />
                <div>
                  <p className="text-accent-gold font-semibold text-sm uppercase tracking-wider mb-1">
                    {card.label}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4 gap-y-1">
                    {card.links.map((link) => (
                      <a
                        key={link.text}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="text-text-cream text-sm md:text-base hover:text-accent-gold-light transition-colors"
                      >
                        {link.text}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-4"
            >
              <GoldButton href={WHATSAPP_LINK} external>
                <WhatsApp sx={{ fontSize: 20 }} /> Order on WhatsApp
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
              title="Shahbaz Tailoring Excellence location: Shop No. 9, Square Plaza, Pakistan Town, Islamabad"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
