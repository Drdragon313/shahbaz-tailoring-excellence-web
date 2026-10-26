import SectionHeading from "@/components/ui/SectionHeading";
import TimelineItem from "@/components/ui/TimelineItem";
import { TIMELINE } from "@/lib/constants";

export default function HeritageSection() {
  return (
    <section id="heritage" className="relative py-24 md:py-32 bg-primary-dark overflow-hidden">
      {/* Subtle background fabric texture via gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_var(--color-primary-navy-light)_0%,_transparent_50%)] opacity-30" />

      <div className="relative max-w-5xl mx-auto px-6">
        <SectionHeading
          title="A Legacy of Craftsmanship"
          subtitle="From the streets of Lahore to the skies of Pakistan — our story is woven with passion, precision, and an unyielding pursuit of excellence."
        />

        {/* Timeline gold line (desktop only) */}
        <div className="hidden md:block absolute left-1/2 top-[280px] bottom-32 w-[2px] bg-gradient-to-b from-accent-gold/40 via-accent-gold/20 to-transparent -translate-x-1/2" />

        <div className="space-y-8 md:space-y-12">
          {TIMELINE.map((event, i) => (
            <TimelineItem key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
