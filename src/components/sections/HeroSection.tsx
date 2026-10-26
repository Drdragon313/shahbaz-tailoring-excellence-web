"use client";

import { motion } from "framer-motion";
import GoldButton from "@/components/ui/GoldButton";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function HeroSection() {
	return (
		<section
			id="hero"
			className="relative min-h-[100svh] flex flex-col items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 px-4 overflow-hidden"
		>
			{/* Background gradient */}
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary-navy)_0%,_var(--color-primary-dark)_70%)]" />

			{/* Animated gold particles */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				{[
					{ left: 12, top: 18, duration: 4.2, delay: 0.2 },
					{ left: 24, top: 45, duration: 5.5, delay: 1.1 },
					{ left: 38, top: 72, duration: 3.8, delay: 0.5 },
					{ left: 52, top: 22, duration: 6.0, delay: 2.3 },
					{ left: 68, top: 60, duration: 4.7, delay: 1.5 },
					{ left: 82, top: 35, duration: 5.2, delay: 0.8 },
					{ left: 91, top: 80, duration: 4.0, delay: 2.0 },
					{ left: 15, top: 85, duration: 6.5, delay: 1.7 },
					{ left: 45, top: 10, duration: 3.9, delay: 0.4 },
					{ left: 78, top: 15, duration: 5.1, delay: 2.8 },
					{ left: 30, top: 90, duration: 4.6, delay: 1.2 },
					{ left: 62, top: 88, duration: 5.8, delay: 0.9 }
				].map((p, i) => (
					<motion.div
						key={i}
						className="absolute w-1 h-1 rounded-full bg-accent-gold/40"
						style={{
							left: `${p.left}%`,
							top: `${p.top}%`
						}}
						animate={{
							y: [0, -28, 0],
							opacity: [0.15, 0.7, 0.15]
						}}
						transition={{
							duration: p.duration,
							repeat: Infinity,
							delay: p.delay,
							ease: "easeInOut"
						}}
					/>
				))}
			</div>

			{/* Decorative gold lines */}
			<div className="absolute inset-0 pointer-events-none">
				<motion.div
					initial={{ scaleX: 0 }}
					animate={{ scaleX: 1 }}
					transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
					className="absolute top-1/4 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent origin-left"
				/>
				<motion.div
					initial={{ scaleX: 0 }}
					animate={{ scaleX: 1 }}
					transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
					className="absolute bottom-1/4 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/10 to-transparent origin-right"
				/>
			</div>

			{/* Content */}
			<div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
				{/* Brand Emblem */}
				<motion.div
					initial={{ opacity: 0, scale: 0.7 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1, ease: "easeOut" }}
					className="mx-auto mb-4 md:mb-6 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full p-2 bg-gradient-to-b from-primary-navy-light to-primary-dark border border-accent-gold/40 shadow-[0_0_35px_rgba(201,169,110,0.25)] flex items-center justify-center relative group"
				>
					<img
						src="/images/logos/eagle-logo.svg"
						alt="Shahbaz Tailoring Emblem"
						className="w-full h-full object-contain filter drop-shadow-[0_2px_10px_rgba(201,169,110,0.4)]"
					/>
					<div className="absolute inset-0 rounded-full border border-accent-gold/30 animate-pulse" />
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="mb-4 md:mb-6"
				>
					<span className="inline-block px-3.5 py-1.5 sm:px-6 sm:py-2 rounded-[16px] border border-accent-gold/30 text-accent-gold text-xs sm:text-sm tracking-[0.16em] sm:tracking-[0.25em] uppercase bg-primary-navy/40 backdrop-blur-sm">
						Est. in Lahore — Perfected in Islamabad
					</span>
				</motion.div>

				<motion.h1
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
					className="font-[family-name:var(--font-heading)] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-gold-gradient leading-[0.95] mb-4 md:mb-6 tracking-tight"
				>
					SHAHBAZ
				</motion.h1>

				<motion.p
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.6 }}
					className="text-accent-gold/80 tracking-[0.3em] sm:tracking-[0.4em] uppercase text-xs sm:text-sm md:text-base mb-3 md:mb-4"
				>
					Tailoring Excellence
				</motion.p>

				<motion.p
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.8 }}
					className="text-text-cream text-sm sm:text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10 px-2"
				>
					Where Heritage Meets Excellence. Three generations of master
					craftsmanship, trusted by Pakistan&apos;s finest institutions for over
					25 years.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 1.0 }}
					className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
				>
					<GoldButton href={WHATSAPP_LINK} external className="w-full sm:w-auto text-center justify-center">
						Book Your Appointment
					</GoldButton>
					<GoldButton href="#services" variant="outline" className="w-full sm:w-auto text-center justify-center">
						Explore Services
					</GoldButton>
				</motion.div>
			</div>

			{/* Scroll indicator (Desktop only to prevent overlapping buttons on mobile) */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 2 }}
				className="hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2"
			>
				<span className="text-accent-gold/40 text-xs tracking-widest uppercase">
					Scroll
				</span>
				<motion.div
					animate={{ y: [0, 8, 0] }}
					transition={{ duration: 1.5, repeat: Infinity }}
					className="w-5 h-8 rounded-full border border-accent-gold/30 flex items-start justify-center pt-1.5"
				>
					<div className="w-1 h-2 rounded-full bg-accent-gold/50" />
				</motion.div>
			</motion.div>
		</section>
	);
}
