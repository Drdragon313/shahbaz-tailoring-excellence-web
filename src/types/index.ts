import type { SvgIconComponent } from "@mui/icons-material";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: SvgIconComponent;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  align: "left" | "right";
}

export interface ClientPartner {
  id: string;
  name: string;
  logoSrc: string;
  years?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
