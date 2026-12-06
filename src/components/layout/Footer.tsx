import Link from "next/link";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlined from "@mui/icons-material/PhoneInTalkOutlined";
import WhatsApp from "@mui/icons-material/WhatsApp";
import {
	NAV_LINKS,
	PHONE_NUMBER,
	PHONE_NUMBER_2,
	ADDRESS,
	WHATSAPP_LINK
} from "@/lib/constants";

export default function Footer() {
	return (
		<footer className="bg-primary-navy border-t border-accent-gold/10">
			<div className="max-w-7xl mx-auto px-6 py-16">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-12">
					{/* Brand */}
					<div>
						<div className="flex items-center gap-3 mb-4">
							<div className="w-12 h-12 rounded-full overflow-hidden border border-accent-gold/40 bg-[#0e1523] shadow-[0_0_15px_rgba(201,169,110,0.2)] p-0.5">
								<img
									src="/images/logos/shahbaz-logo.svg"
									alt="Shahbaz Tailoring Excellence logo"
									className="w-full h-full object-cover"
								/>
							</div>
							<div className="flex flex-col">
								<h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-gold-gradient">
									SHAHBAZ
								</h3>
								<span className="text-accent-gold/70 text-[10px] tracking-[0.25em] uppercase -mt-1 font-medium">
									Tailoring Excellence
								</span>
							</div>
						</div>
						<p className="text-text-cream text-sm leading-relaxed">
							Where Heritage Meets Excellence. Premium bespoke tailoring rooted
							in decades of craftsmanship, now serving Islamabad.
						</p>
					</div>

					{/* Quick Links */}
					<div>
						<h4 className="text-accent-gold font-semibold mb-4 tracking-wide uppercase text-sm">
							Quick Links
						</h4>
						<ul className="space-y-3">
							{NAV_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-text-cream hover:text-accent-gold transition-colors text-sm"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Contact */}
					<div>
						<h4 className="text-accent-gold font-semibold mb-4 tracking-wide uppercase text-sm">
							Get in Touch
						</h4>
						<ul className="space-y-3 text-text-cream text-sm">
							<li className="flex items-start gap-2">
								<LocationOnOutlined
									className="text-accent-gold mt-0.5"
									sx={{ fontSize: 18 }}
								/>
								<span>{ADDRESS}</span>
							</li>
							<li className="flex items-center gap-2">
								<PhoneInTalkOutlined
									className="text-accent-gold"
									sx={{ fontSize: 18 }}
								/>
								<span className="flex flex-wrap gap-x-3">
									{[PHONE_NUMBER, PHONE_NUMBER_2].map((num) => (
										<a
											key={num}
											href={`tel:${num}`}
											className="hover:text-accent-gold transition-colors"
										>
											{num}
										</a>
									))}
								</span>
							</li>
							<li className="flex items-center gap-2">
								<WhatsApp className="text-accent-gold" sx={{ fontSize: 18 }} />
								<a
									href={WHATSAPP_LINK}
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-accent-gold transition-colors"
								>
									WhatsApp Us
								</a>
							</li>
						</ul>
					</div>
				</div>

				{/* Bottom bar */}
				<div className="mt-12 pt-8 border-t border-accent-gold/10 text-center">
					<p className="text-text-cream/50 text-sm">
						© 2026 Shahbaz Tailoring Excellence. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
