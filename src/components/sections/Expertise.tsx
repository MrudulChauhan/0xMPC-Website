"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const expertiseCards = [
    {
        icon: "◈",
        title: "DeFi Protocol Architecture",
        description: "Yield protocols, staking systems, liquidity modules, governance frameworks. 6 tier-1 audits completed.",
        tags: ["ERC-4626 Vaults", "Staking", "Governance"],
    },
    {
        icon: "⟐",
        title: "Intent-Based Settlement",
        description: "Solver economics, Dutch/Batch auctions, JIT liquidity, MEV protection, cross-chain intent fulfillment.",
        tags: ["UniswapX", "CoW Protocol", "ERC-7683"],
    },
    {
        icon: "◎",
        title: "Real World Assets",
        description: "Tokenization frameworks for telecom receivables, music rights, real estate. Custody, compliance, secondary markets.",
        tags: ["Compliance", "Custody", "Valuation"],
    },
    {
        icon: "▲",
        title: "Growth & Go-to-Market",
        description: "Exchange listing strategy (11+ listings), partnership development (30+), community scaling to 80K+ users.",
        tags: ["Token Listings", "Partnerships", "Community"],
    },
    {
        icon: "⬡",
        title: "Product Management",
        description: "MoSCoW prioritization, cross-functional teams of 30+, 99% on-time delivery, user research, PRD authoring.",
        tags: ["Agile", "User Research", "Roadmapping"],
    },
    {
        icon: "⊞",
        title: "L2 & Cross-Chain",
        description: "Polygon CDK, CCIP, LayerZero, custom DPoS consensus, private L2 deployment serving 500K+ users.",
        tags: ["Polygon CDK", "LayerZero", "CCIP"],
    },
];

export default function Expertise() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".expertise-card",
                { y: 60, opacity: 0, scale: 0.95 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    stagger: 0.1,
                    duration: 0.7,
                    ease: "power2.out",
                    scrollTrigger: { trigger: ".expertise-grid", start: "top 80%" },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        const glowX = (x / rect.width) * 100;
        const glowY = (y / rect.height) * 100;
        card.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(108,92,231,0.15) 0%, rgba(13,20,33,0) 60%), linear-gradient(180deg, rgba(108,92,231,0.08) 0%, rgba(0,210,255,0.04) 100%), var(--bg-card)`;
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        card.style.background = "linear-gradient(180deg, rgba(108,92,231,0.08) 0%, rgba(0,210,255,0.04) 100%), var(--bg-card)";
    };

    return (
        <section
            id="expertise"
            ref={sectionRef}
            className="relative px-6 md:px-12 py-[clamp(80px,12vh,180px)]"
            style={{ background: "rgba(4,6,12,0.72)" }}
        >
            <div className="max-w-[1440px] mx-auto">
                {/* Label */}
                <div className="mb-4 flex items-center gap-3" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    <span className="text-[var(--accent-primary)] text-[12px] tracking-[0.2em] uppercase">// EXPERTISE</span>
                    <div className="flex-1 h-[1px] max-w-[60px] bg-[var(--border-subtle)]" />
                </div>
                <h2
                    className="text-[var(--text-primary)] font-medium tracking-[-0.02em] mb-16 max-w-[600px]"
                    style={{ fontSize: "clamp(28px, 4vw, 52px)", fontFamily: "var(--font-neue-montreal)" }}
                >
                    Deep Protocol Knowledge,<br />Applied at Scale
                </h2>

                {/* Grid */}
                <div className="expertise-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {expertiseCards.map((card) => (
                        <div
                            key={card.title}
                            className="expertise-card rounded-2xl border border-[var(--border-subtle)] p-8 flex flex-col gap-5 transition-all duration-300 cursor-default hover:border-[var(--accent-primary)]"
                            style={{
                                background: "linear-gradient(180deg, rgba(108,92,231,0.08) 0%, rgba(0,210,255,0.04) 100%), var(--bg-card)",
                                backdropFilter: "blur(20px)",
                                transition: "transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                                willChange: "transform",
                            }}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="flex items-start gap-4">
                                <span
                                    className="text-3xl text-[var(--accent-primary)] leading-none shrink-0"
                                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                                >
                                    {card.icon}
                                </span>
                                <h3
                                    className="text-[var(--text-primary)] font-semibold leading-tight"
                                    style={{ fontSize: "clamp(16px, 1.3vw, 20px)", fontFamily: "var(--font-neue-montreal)" }}
                                >
                                    {card.title}
                                </h3>
                            </div>
                            <p
                                className="text-[var(--text-secondary)] leading-[1.65]"
                                style={{ fontSize: "clamp(13px, 1vw, 15px)", fontFamily: "var(--font-general-sans)" }}
                            >
                                {card.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {card.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="text-[11px] px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-tertiary)]"
                                        style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
