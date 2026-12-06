"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldButton from "@/components/ui/GoldButton";
import { ADDRESS, GOOGLE_MAPS_LINK } from "@/lib/constants";

const shopPhotos = [
  {
    src: "/images/shop/storefront.webp",
    alt: "Shahbaz Tailoring Excellence storefront in Square Plaza, Pakistan Town",
    title: "Our Storefront",
    caption: "Square Plaza, Pakistan Town",
  },
  {
    src: "/images/shop/workshop-interior.webp",
    alt: "Inside the shop: client counter, fabric shelves and tailored jackets on mannequins",
    title: "Inside the Shop",
    caption: "Where every order begins",
  },
  {
    src: "/images/shop/fabric-collection.webp",
    alt: "Shelves stocked with suiting fabrics in a range of colours and weaves",
    title: "Fabric Collection",
    caption: "Hand-picked suiting & shalwar kameez cloth",
  },
  {
    src: "/images/shop/finished-suit.webp",
    alt: "A finished navy two-piece suit jacket over a cream shirt",
    title: "Finished Work",
    caption: "Tailored to your exact measurements",
  },
];

export default function ShopGallerySection() {
  return (
    <section id="shop" className="relative py-24 md:py-32 bg-primary-navy overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,_var(--color-primary-navy-light)_0%,_transparent_55%)] opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Step Inside Our Shop"
          subtitle="Visit us in Islamabad to choose your fabric, get measured, and see our craftsmanship up close."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {shopPhotos.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-[16px] border border-accent-gold/20 hover:border-accent-gold/60 transition-colors duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <p className="font-[family-name:var(--font-heading)] text-accent-gold text-base md:text-xl font-semibold">
                  {photo.title}
                </p>
                <p className="text-text-cream text-xs md:text-sm mt-1 leading-snug">
                  {photo.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-col items-center gap-5 text-center"
        >
          <p className="text-text-cream text-sm md:text-base max-w-xl">{ADDRESS}</p>
          <GoldButton href={GOOGLE_MAPS_LINK} external variant="outline">
            Get Directions
          </GoldButton>
        </motion.div>
      </div>
    </section>
  );
}
