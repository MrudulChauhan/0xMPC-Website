"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tags = [
    "DeFi Architecture",
    "Intent Systems",
    "Yield Protocols",
    "RWA Tokenization",
    "Growth Strategy",
    "Solver Economics",
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".about-heading",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".about-heading", start: "top 80%" },
                }
            );
            gsap.fromTo(
                ".about-body p",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 0.7,
                    ease: "power2.out",
                    scrollTrigger: { trigger: ".about-body", start: "top 80%" },
                }
            );
            gsap.fromTo(
                ".about-tag",
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    stagger: 0.05,
                    duration: 0.5,
                    ease: "power2.out",
                    scrollTrigger: { trigger: ".about-tags", start: "top 85%" },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            style={{
                padding: "clamp(80px,12vh,180px) clamp(24px,5vw,80px)",
                position: "relative",
            }}
        >
            {/* Dark backdrop for readability over WebGL */}
            <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, rgba(4,6,12,0) 0%, rgba(4,6,12,0.85) 15%, rgba(4,6,12,0.92) 50%, rgba(4,6,12,0.85) 85%, rgba(4,6,12,0) 100%)",
                pointerEvents: "none",
                zIndex: 0,
            }} />
            {/* Content above backdrop */}
            <div style={{ position: "relative", zIndex: 1, maxWidth: "1440px", margin: "0 auto" }}>
                {/* Section label */}
                <div
                    className="mb-12 flex items-center gap-3"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                    <span className="text-[var(--accent-primary)] text-[12px] tracking-[0.2em] uppercase">
          // ABOUT
                    </span>
                    <div className="flex-1 h-[1px] max-w-[60px] bg-[var(--border-subtle)]" />
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-20 items-start">
                    {/* Left: Profile Visual */}
                    <div className="lg:col-span-2 flex flex-col items-center md:items-start gap-4">
                        <div className="relative">
                            {/* Floating glow behind the image */}
                            <div style={{
                                position: "absolute",
                                inset: "-20px",
                                background: "radial-gradient(ellipse, rgba(108,92,231,0.2) 0%, rgba(0,210,255,0.08) 50%, transparent 70%)",
                                borderRadius: "50%",
                                filter: "blur(20px)",
                                zIndex: 0,
                                pointerEvents: "none",
                            }} />

                            {/* Profile image container */}
                            <div
                                className="relative overflow-hidden"
                                style={{
                                    width: "clamp(200px, 24vw, 340px)",
                                    aspectRatio: "1 / 1",
                                    borderRadius: "24px",
                                    border: "1px solid rgba(108,92,231,0.25)",
                                    boxShadow: "0 0 60px rgba(108,92,231,0.2), 0 30px 80px rgba(0,0,0,0.4)",
                                    zIndex: 1,
                                    position: "relative",
                                }}
                            >
                                {/* The avatar image */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/mrudul.jpg"
                                    alt="Mrudul Chauhan"
                                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />

                                {/* Subtle overlay gradient at bottom for depth */}
                                <div style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: "40%",
                                    background: "linear-gradient(to top, rgba(4,6,12,0.3) 0%, transparent 100%)",
                                    pointerEvents: "none",
                                }} />
                            </div>

                            {/* Status badge floating below */}
                            <div style={{
                                marginTop: "16px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                fontFamily: "var(--font-jetbrains-mono)",
                                fontSize: "11px",
                                color: "var(--text-tertiary)",
                                textTransform: "uppercase",
                                letterSpacing: "0.12em",
                            }}>
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: "var(--accent-primary)" }} />
                                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: "var(--accent-primary)" }} />
                                </span>
                                Available — Dubai, UAE
                            </div>
                        </div>
                    </div>


                    {/* Right: Bio */}
                    <div className="lg:col-span-3 flex flex-col gap-8">
                        <h2
                            className="about-heading text-[var(--text-primary)] font-medium leading-[1.2] tracking-[-0.01em]"
                            style={{
                                fontSize: "clamp(24px, 3vw, 44px)",
                                fontFamily: "var(--font-neue-montreal)",
                            }}
                        >
                            Product leader who ships<br />
                            DeFi infrastructure at scale
                        </h2>

                        <div className="about-body flex flex-col gap-5" style={{ fontFamily: "var(--font-general-sans)" }}>
                            <p className="text-[var(--text-secondary)] leading-[1.75]" style={{ fontSize: "clamp(15px, 1.2vw, 18px)" }}>
                                I&apos;m Mrudul Chauhan — over the past 8 years, I&apos;ve been deep in the trenches of Web3, shipping products that move real capital. From architecting Zeebu&apos;s payment settlement layer processing{" "}
                                <span className="text-[var(--accent-primary)] mono font-semibold">$14B+</span> in cumulative transactions, to designing DeFi protocols securing{" "}
                                <span className="text-[var(--accent-primary)] mono font-semibold">$250M+</span> in TVL with 6 tier-1 security audits, to now building intent-based yield infrastructure at{" "}
                                <span className="text-[var(--accent-primary)] mono font-semibold">ORBT Protocol</span>.
                            </p>
                            <p className="text-[var(--text-secondary)] leading-[1.75]" style={{ fontSize: "clamp(15px, 1.2vw, 18px)" }}>
                                I don&apos;t just strategize — I build. I&apos;ve led cross-functional teams of 30+ across engineering, design, and QA. Managed product roadmaps using MoSCoW prioritization with a 99% on-time delivery rate. Drove exchange listing strategies across 11+ exchanges including Binance, OKX, and KuCoin.
                            </p>
                            <p className="text-[var(--text-secondary)] leading-[1.75]" style={{ fontSize: "clamp(15px, 1.2vw, 18px)" }}>
                                My expertise lives at the intersection of protocol economics, product execution, and growth — understanding solver auctions, MEV supply chains, cross-chain intents, and RWA tokenization isn&apos;t theoretical for me. It&apos;s what I ship.
                            </p>
                        </div>

                        {/* Tags */}
                        <div className="about-tags flex flex-wrap gap-3">
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="about-tag group text-[12px] px-4 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] tracking-[0.05em] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-all duration-300 cursor-default"
                                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div> {/* end content wrapper */}
        </section>
    );
}
