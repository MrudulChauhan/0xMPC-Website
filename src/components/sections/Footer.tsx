"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const contactCards = [
    {
        icon: "✈",
        label: "TELEGRAM",
        handle: "@mrudulchauhan",
        href: "https://t.me/mrudulchauhan",
        accent: "var(--accent-primary)",
    },
    {
        icon: "@",
        label: "EMAIL",
        handle: "mrudulchauhan50@gmail.com",
        href: "mailto:mrudulchauhan50@gmail.com",
        accent: "var(--accent-primary)",
    },
    {
        icon: "📱",
        label: "WHATSAPP",
        handle: "+971 544519979",
        href: "https://wa.me/971544519979",
        accent: "var(--text-primary)",
    },
];

export default function Footer() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".cta-line",
                { y: "110%", opacity: 0 },
                {
                    y: "0%",
                    opacity: 1,
                    stagger: 0.12,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".cta-headline", start: "top 80%" },
                }
            );
            gsap.fromTo(
                ".contact-card",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: "power2.out",
                    scrollTrigger: { trigger: ".contact-cards", start: "top 85%" },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleCardMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        card.style.transform = `perspective(800px) rotateX(${((y - cy) / cy) * -8}deg) rotateY(${((x - cx) / cx) * 8}deg) scale(1.03)`;
    };

    const handleCardMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.currentTarget.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 py-[clamp(80px,12vh,160px)] bg-[var(--bg-primary)]"
        >
            {/* Background glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className="h-[600px] w-[600px] rounded-full animate-pulse"
                    style={{ background: "radial-gradient(circle, rgba(108,92,231,0.08) 0%, transparent 70%)" }}
                />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[1000px] mx-auto w-full">
                {/* Label */}
                <span
                    className="text-[var(--accent-primary)] text-[12px] tracking-[0.2em] uppercase mb-8"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
          // LET&apos;S CONNECT
                </span>

                {/* Main CTA headline */}
                <div className="cta-headline mb-12">
                    <h2
                        className="text-[var(--text-primary)] font-bold uppercase leading-[1.0] tracking-[-0.04em]"
                        style={{ fontSize: "clamp(48px, 8vw, 120px)", fontFamily: "var(--font-neue-montreal)" }}
                    >
                        <div className="overflow-hidden">
                            <span className="cta-line block">HAVE A PROTOCOL</span>
                        </div>
                        <div className="overflow-hidden">
                            <span className="cta-line block text-gradient-hero">TO BUILD?</span>
                        </div>
                    </h2>
                </div>

                <p
                    className="text-[var(--text-secondary)] mb-14 max-w-[580px]"
                    style={{ fontSize: "clamp(15px, 1.2vw, 18px)", fontFamily: "var(--font-general-sans)", lineHeight: "1.7" }}
                >
                    Whether you&apos;re shipping DeFi infrastructure, tokenizing real-world assets, or need a product partner who actually understands solver economics — let&apos;s talk.
                </p>

                {/* Contact cards */}
                <div className="contact-cards flex flex-col sm:flex-row gap-5 mb-12 w-full justify-center">
                    {contactCards.map((card) => (
                        <a
                            key={card.label}
                            href={card.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card flex flex-col items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 flex-1 max-w-[220px] mx-auto sm:mx-0 transition-all duration-300 hover:border-[var(--border-hover)]"
                            style={{
                                backdropFilter: "blur(20px)",
                                transition: "transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                                willChange: "transform",
                            }}
                            onMouseMove={handleCardMouseMove}
                            onMouseLeave={handleCardMouseLeave}
                        >
                            <span className="text-3xl">{card.icon}</span>
                            <span
                                className="text-[11px] tracking-[0.15em] uppercase"
                                style={{ color: card.accent, fontFamily: "var(--font-jetbrains-mono)" }}
                            >
                                {card.label}
                            </span>
                            <span
                                className="text-[var(--text-secondary)] text-[12px] text-center break-all"
                                style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                            >
                                {card.handle}
                            </span>
                        </a>
                    ))}
                </div>

                {/* Social links */}
                <div className="flex gap-8">
                    {[
                        { label: "X (TWITTER) ↗", href: "https://x.com/0xMPC" },
                        { label: "LINKEDIN ↗", href: "https://linkedin.com/in/mrudulchauhan/" },
                    ].map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300 flex items-center gap-1"
                            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>

            {/* Footer bar */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 md:px-12 py-5 border-t border-[var(--border-subtle)]">
                <span
                    className="text-[11px] text-[var(--text-tertiary)] tracking-[0.1em] uppercase"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                    © 2026 MRUDUL CHAUHAN
                </span>
                <span
                    className="hidden md:block text-[11px] text-[var(--text-tertiary)] tracking-[0.08em] uppercase"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                    BUILT WITH THREE.JS, GSAP &amp; NEXT.JS
                </span>
                <span
                    className="text-[11px] text-[var(--text-tertiary)] tracking-[0.1em] uppercase"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                    DUBAI, UAE
                </span>
            </div>
        </section>
    );
}
