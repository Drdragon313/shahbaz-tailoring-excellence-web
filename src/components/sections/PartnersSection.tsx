import SectionHeading from "@/components/ui/SectionHeading";
import ClientLogo from "@/components/ui/ClientLogo";
import StatCounter from "@/components/ui/StatCounter";
import { PARTNERS } from "@/lib/constants";

export default function PartnersSection() {
	return (
		<section id="partners" className="relative py-24 md:py-32 bg-primary-navy">
			<div className="max-w-7xl mx-auto px-6">
				<SectionHeading
					title="Trusted by Pakistan's Finest"
					subtitle="For over three decades, we have been the trusted tailoring partner for Pakistan's most prestigious defense and educational institutions."
				/>

				{/* Stats */}
				<div
					className="flex flex-wrap justify-center gap-12 md:gap-20 mb-16"
					data-animate="up"
				>
					<StatCounter target={30} label="Years with Pakistan Air Force" />
					<StatCounter target={30} label="Years with PAC Kamra" />
					<StatCounter target={100000} suffix="+" label="Uniforms Delivered" />
				</div>

				{/* Partner logos */}
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
					{PARTNERS.map((partner, i) => (
						<ClientLogo key={partner.id} partner={partner} index={i} />
					))}
				</div>
			</div>
		</section>
	);
}
