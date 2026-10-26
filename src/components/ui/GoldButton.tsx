import Link from "next/link";

interface GoldButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
  external?: boolean;
}

export default function GoldButton({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
}: GoldButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-8 py-4 rounded-[16px] font-semibold text-base transition-all duration-300 cursor-pointer";

  const variants = {
    solid:
      "bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] hover:scale-105",
    outline:
      "border-2 border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-primary-dark hover:shadow-[0_0_30px_rgba(201,169,110,0.2)]",
  };

  const props = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}
