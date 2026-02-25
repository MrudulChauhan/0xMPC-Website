"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: "01",
        label: "DEFI SETTLEMENT LAYER",
        title: "Zeebu Protocol",
        subtitle: "The highest-throughput DeFi settlement infrastructure for telecom carrier payments.",
        metrics: [
            { value: "$14B+", label: "Cumulative Settlements" },
            { value: "4", label: "Protocol Versions" },
            { value: "99.9%", label: "Uptime" },
        ],
        description:
            "Architected the complete product strategy across 4 protocol versions. Designed staking, liquidity, and governance modules with 6 tier-1 security audits. Scaled the DeFi application to 80K+ peak users with custom on-chain monitoring and real-time alerting systems.",
        role: "Head of Product & Growth",
        period: "2024 — 2025",
        accent: "var(--accent-primary)",
    },
    {
        id: "02",
        label: "INTENT-BASED YIELD",
        title: "ORBT Protocol",
        subtitle: "Yield from settlement — turning solver economics into a new DeFi primitive.",
        metrics: [
            { value: "JIT", label: "Liquidity Model" },
            { value: "Δ0", label: "Delta Neutral" },
            { value: "3+", label: "Solver Integrations" },
        ],
        description:
            'Building the "Smart Savings" layer where user deposits become JIT inventory for solvers across UniswapX, CoW Protocol, and 1inch Fusion. Delta-neutral yield from arbitrage and settlement efficiency — not speculative lending.',
        role: "Head of Product & Growth",
        period: "2025 — Present",
        accent: "var(--accent-primary)",
    },
    {
        id: "03",
        label: "REAL WORLD ASSETS",
        title: "Telecom RWA Platform",
        subtitle: "On-chain settlement of telecom receivables with compliant custody and legal frameworks.",
        metrics: [
            { value: "$3.2M", label: "Projects Delivered" },
            { value: "500K+", label: "Community" },
            { value: "5", label: "Verticals" },
        ],
        description:
            "Designed tokenization infrastructure for alternative assets including telecom factoring services, music rights, and real estate. Defined custody, compliance, valuation, and secondary market structures. Launched private L2 on Polygon with custom DPoS consensus serving 500K+ community members.",
        role: "Product Owner",
        period: "2022 — 2023",
        accent: "var(--text-primary)",
    },
    {
        id: "04",
        label: "ECOSYSTEM GROWTH",
        title: "Exchange Strategy & Partnerships",
        subtitle: "Building the distribution infrastructure for Web3 protocols.",
        metrics: [
            { value: "11+", label: "Exchanges" },
            { value: "30+", label: "Partnerships" },
            { value: "1M+", label: "Audience Reached" },
        ],
        description:
            "Drove comprehensive exchange listing strategy resulting in presence on 11+ exchanges (3 Tier-1: Binance, OKX, KuCoin). Established 30+ strategic partnerships with protocols, KOLs, and infrastructure providers. Promoted projects to 1M+ audience at Token2049, ETH events, and global crypto conferences.",
        role: "Head of Product & Growth",
        period: "2020 — 2025",
        accent: "var(--accent-warm)",
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray<HTMLElement>(".project-panel");
            const totalWidth = panels.length * window.innerWidth;

            gsap.fromTo(
                containerRef.current,
                { x: 0 },
                {
                    x: -(totalWidth - window.innerWidth),
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        pin: true,
                        scrub: 1,
                        end: () => `+=${totalWidth - window.innerWidth}`,
                        onUpdate: (self) => {
                            const idx = Math.min(
                                Math.floor(self.progress * panels.length),
                                panels.length - 1
                            );
                            if (counterRef.current) {
                                counterRef.current.textContent = `0${idx + 1} / 0${panels.length}`;
                            }
                        },
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="work"
            ref={sectionRef}
            className="relative overflow-hidden bg-[var(--bg-primary)]"
            style={{ height: "100svh" }}
        >
            {/* Sticky labels */}
            <div
                className="absolute top-8 left-6 md:left-12 z-20"
                style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
                <span className="text-[var(--accent-primary)] text-[12px] tracking-[0.2em] uppercase">// SELECTED WORK</span>
            </div>
            <div
                className="absolute top-8 right-6 md:right-12 z-20"
                style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
                <span ref={counterRef} className="text-[var(--text-tertiary)] text-[13px] tracking-[0.1em]">
                    01 / 04
                </span>
            </div>

            {/* Horizontal scroll container */}
            <div
                ref={containerRef}
                className="flex h-full will-change-transform"
                style={{ width: `${projects.length * 100}vw` }}
            >
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="project-panel flex items-center justify-center px-8 md:px-16 pt-24"
                        style={{ width: "100vw", height: "100svh" }}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-[1200px] w-full mx-auto items-center">
                            {/* Left: Visual mockup */}
                            <div className="flex items-center justify-center">
                                <div
                                    className="relative w-full max-w-[480px] aspect-video rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)]"
                                    style={{
                                        transform: "perspective(1200px) rotateY(-6deg) rotateX(3deg)",
                                        boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 50px ${project.accent}22`,
                                    }}
                                >
                                    <div
                                        className="absolute inset-0 opacity-20"
                                        style={{ background: `radial-gradient(ellipse at top left, ${project.accent}, transparent 70%)` }}
                                    />
                                    {/* Dashboard-style mock */}
                                    <div className="absolute inset-0 p-6 flex flex-col gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: project.accent }} />
                                            <div className="h-2 w-28 bg-[var(--border-subtle)] rounded-full" />
                                        </div>
                                        <div className="flex gap-3">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="flex-1 h-16 rounded-lg bg-[var(--border-subtle)] opacity-40" />
                                            ))}
                                        </div>
                                        <div className="flex-1 rounded-xl bg-[var(--border-subtle)] opacity-20" />
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="h-8 rounded-lg bg-[var(--border-subtle)] opacity-30" />
                                            <div className="h-8 rounded-lg bg-[var(--border-subtle)] opacity-20" />
                                        </div>
                                    </div>
                                    <div
                                        className="absolute inset-0 border-2 rounded-2xl opacity-30 m-3"
                                        style={{ borderColor: project.accent }}
                                    />
                                </div>
                            </div>

                            {/* Right: Content */}
                            <div className="flex flex-col gap-6">
                                <span
                                    className="text-[11px] tracking-[0.2em] uppercase"
                                    style={{ color: project.accent, fontFamily: "var(--font-jetbrains-mono)" }}
                                >
                                    {project.label}
                                </span>
                                <h2
                                    className="text-[var(--text-primary)] font-bold leading-tight tracking-[-0.02em]"
                                    style={{ fontSize: "clamp(28px, 4vw, 52px)", fontFamily: "var(--font-neue-montreal)" }}
                                >
                                    {project.title}
                                </h2>
                                <p className="text-[var(--text-secondary)]" style={{ fontSize: "clamp(14px, 1vw, 17px)", fontFamily: "var(--font-general-sans)" }}>
                                    {project.subtitle}
                                </p>

                                {/* Metrics */}
                                <div className="grid grid-cols-3 gap-4 py-5 border-y border-[var(--border-subtle)]">
                                    {project.metrics.map((m) => (
                                        <div key={m.label} className="flex flex-col gap-1">
                                            <span
                                                className="font-bold"
                                                style={{ fontSize: "clamp(18px, 2vw, 26px)", fontFamily: "var(--font-jetbrains-mono)", color: project.accent }}
                                            >
                                                {m.value}
                                            </span>
                                            <span className="text-[11px] text-[var(--text-tertiary)] uppercase tracking-[0.08em]" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                                                {m.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <p className="text-[var(--text-secondary)] leading-[1.7]" style={{ fontSize: "clamp(13px, 1vw, 15px)", fontFamily: "var(--font-general-sans)" }}>
                                    {project.description}
                                </p>

                                <div className="flex items-center justify-between text-[12px] text-[var(--text-tertiary)]" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                                    <span>{project.role}</span>
                                    <span>{project.period}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
