import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Our Services"
          subtitle="From bespoke suits to bridal couture, every garment is crafted with generations of expertise and an unwavering commitment to perfection."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
