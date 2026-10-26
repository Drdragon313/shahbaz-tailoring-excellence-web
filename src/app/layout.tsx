import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Shahbaz Tailoring Excellence | Premium Bespoke Tailoring in Islamabad",
  description:
    "Heritage craftsmanship meets modern elegance. Bespoke tailoring for men & women — suits, sherwanis, uniforms & more. Trusted by Pakistan Air Force for 25+ years. Located in Pakistan Town, Islamabad.",
  keywords: [
    "tailor islamabad",
    "bespoke tailoring",
    "shahbaz tailoring",
    "sherwani",
    "uniform tailor pakistan",
    "wedding clothes pakistan",
  ],
  icons: {
    icon: [
      { url: "/images/logos/submark-emblem.svg", type: "image/svg+xml" },
    ],
    shortcut: "/images/logos/submark-emblem.svg",
    apple: "/images/logos/submark-emblem.svg",
  },
  openGraph: {
    title: "Shahbaz Tailoring Excellence",
    description: "Where Heritage Meets Excellence — Premium Bespoke Tailoring in Islamabad",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
