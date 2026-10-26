interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`text-center mb-16 ${className}`} data-animate="up">
      <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-cream text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 mx-auto w-24 h-[2px] bg-gradient-to-r from-transparent via-accent-gold to-transparent" />
    </div>
  );
}
