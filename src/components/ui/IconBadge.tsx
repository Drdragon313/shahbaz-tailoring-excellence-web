import type { SvgIconComponent } from "@mui/icons-material";

interface IconBadgeProps {
  icon: SvgIconComponent;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "w-10 h-10 text-[20px]",
  md: "w-12 h-12 text-[24px]",
  lg: "w-16 h-16 text-[32px]",
};

/** Material icon in a gold-ringed medallion, matching the site's navy and gold theme. */
export default function IconBadge({ icon: Icon, size = "md", className = "" }: IconBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-accent-gold/35 bg-gradient-to-b from-accent-gold/15 to-accent-gold/[0.04] text-accent-gold shadow-[inset_0_1px_0_rgba(224,201,146,0.18),0_6px_18px_rgba(0,0,0,0.25)] transition-colors duration-300 group-hover:border-accent-gold/70 group-hover:text-accent-gold-light ${SIZES[size]} ${className}`}
    >
      <Icon fontSize="inherit" />
    </span>
  );
}
