"use client";

import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] transition-all duration-300"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.907 15.907 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.608c-.39 1.098-1.924 2.01-3.182 2.276-.86.178-1.982.32-5.762-1.238-4.836-1.994-7.944-6.904-8.184-7.222-.23-.318-1.932-2.572-1.932-4.904 0-2.332 1.224-3.476 1.658-3.952.434-.476.948-.594 1.264-.594.318 0 .632.004.908.016.29.014.682-.112 1.068.814.39.942 1.334 3.274 1.452 3.512.118.238.198.514.04.832-.158.318-.238.514-.476.794-.238.278-.502.622-.716.834-.238.238-.486.496-.21.97.278.476 1.234 2.036 2.65 3.3 1.82 1.624 3.354 2.126 3.83 2.364.476.238.754.198 1.032-.118.278-.318 1.194-1.392 1.512-1.87.318-.476.636-.396 1.07-.238.434.16 2.766 1.304 3.24 1.542.476.238.794.356.912.554.118.198.118 1.148-.272 2.248z" />
      </svg>
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
    </motion.a>
  );
}
