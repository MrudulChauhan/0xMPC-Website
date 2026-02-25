"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: "01",
        title: "Head of Product & Growth",
        company: "Zeebu Protocol",
        location: "Dubai, UAE",
        period: "2024 — 2025",
        isCurrent: false,
        metrics: [
            { value: "$14B+", label: "Cumulative Settlements" },
            { value: "80K+", label: "Peak Users" },
            { value: "$1B+", label: "TVL Secured" },
        ],
        highlights: [
            "Architected complete product strategy across 4 protocol versions — staking, liquidity, and governance modules.",
            "Coordinated 6 tier-1 security audits; maintained 99.9% protocol uptime.",
            "Drove listing strategy resulting in 11+ exchanges including 3 Tier-1: Binance, OKX, KuCoin.",
        ],
        tags: ["DeFi Settlement", "Protocol Design", "Growth"],
    },
    {
        id: "02",
        title: "Head of Product & Growth",
        company: "ORBT Protocol",
        location: "Remote",
        period: "2025 — Present",
        isCurrent: true,
        metrics: [
            { value: "JIT", label: "Liquidity Model" },
            { value: "Δ0", label: "Delta Neutral" },
            { value: "3+", label: "Solver Integrations" },
        ],
        highlights: [
            "Building intent-based yield — user deposits become JIT inventory for solvers across UniswapX, CoW Protocol, and 1inch Fusion.",
            "Designed ERC-7683 cross-chain intent architecture and ERC-4626 vault structure.",
            "Architecting delta-neutral yield from solver arbitrage and settlement efficiency.",
        ],
        tags: ["Intent Systems", "Yield Protocol", "ERC-7683"],
    },
    {
        id: "03",
        title: "Product Owner",
        company: "RWA / Tokenization Platform",
        location: "Dubai, UAE",
        period: "2022 — 2024",
        isCurrent: false,
        metrics: [
            { value: "$3.2M", label: "Projects Delivered" },
            { value: "500K+", label: "Community" },
            { value: "Private L2", label: "Polygon CDK" },
        ],
        highlights: [
            "Designed tokenization infrastructure for telecom receivables, music rights, and real estate.",
            "Launched private L2 on Polygon CDK with custom DPoS consensus serving 500K+ members.",
            "Defined custody, compliance, valuation, and secondary market frameworks for RWA verticals.",
        ],
        tags: ["RWA Tokenization", "L2 Infrastructure", "DPoS"],
    },
    {
        id: "04",
        title: "Growth & Partnerships Lead",
        company: "Multiple Web3 Protocols",
        location: "Global",
        period: "2020 — 2022",
        isCurrent: false,
        metrics: [
            { value: "30+", label: "Partnerships" },
            { value: "1M+", label: "Audience Reached" },
            { value: "$3M+", label: "Marketing Budget" },
        ],
        highlights: [
            "Promoted projects to 1M+ audience at Token2049, ETH global events, and crypto conferences.",
            "Managed cross-functional teams of 30+ across engineering, design, and QA.",
            "Led digital marketing at scale: 99% on-time delivery, MoSCoW prioritization.",
        ],
        tags: ["GTM Strategy", "Partnerships", "Community"],
    },
];

export default function Experience() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>(".exp-row").forEach((row, i) => {
                gsap.fromTo(
                    row,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: row,
                            start: "top 85%",
                        },
                    }
                );
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="experience"
            ref={sectionRef}
            style={{
                position: "relative",
                padding: "clamp(80px,10vh,160px) clamp(24px,5vw,80px)",
                background: "rgba(5,5,7,0.9)",
            }}
        >
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                {/* Section label */}
                <div className="section-label" style={{ marginBottom: "clamp(48px,6vh,80px)" }}>
                    <span style={{ color: "var(--accent-primary)" }}>// EXPERIENCE</span>
                </div>

                {/* Experience rows — Apple Specs list style */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                    {experiences.map((exp, idx) => (
                        <div
                            key={exp.id}
                            className="exp-row"
                            style={{
                                display: "grid",
                                gridTemplateColumns: "48px 1fr",
                                gap: "0 40px",
                                paddingBottom: "clamp(48px,6vw,72px)",
                                marginBottom: idx < experiences.length - 1 ? "clamp(48px,6vw,72px)" : 0,
                                borderBottom: idx < experiences.length - 1 ? "1px solid var(--border-subtle)" : "none",
                            }}
                        >
                            {/* Index number */}
                            <div style={{
                                fontFamily: "var(--font-jetbrains-mono)",
                                fontSize: "11px",
                                color: "var(--text-tertiary)",
                                letterSpacing: "0.15em",
                                paddingTop: "4px",
                            }}>
                                {exp.id}
                            </div>

                            {/* Content */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px,3vh,32px)" }}>
                                {/* Header row */}
                                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                        <h3 style={{
                                            fontFamily: "var(--font-neue-montreal)",
                                            fontSize: "clamp(20px, 2vw, 28px)",
                                            fontWeight: 600,
                                            color: "var(--text-primary)",
                                            letterSpacing: "-0.02em",
                                        }}>
                                            {exp.title}
                                        </h3>
                                        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                                            <span style={{
                                                fontFamily: "var(--font-jetbrains-mono)",
                                                fontSize: "12px",
                                                color: "var(--accent-primary)",
                                                letterSpacing: "0.08em",
                                                textTransform: "uppercase",
                                            }}>
                                                {exp.company}
                                            </span>
                                            <span style={{ width: "1px", height: "12px", background: "var(--border-subtle)", display: "inline-block" }} />
                                            <span style={{
                                                fontFamily: "var(--font-jetbrains-mono)",
                                                fontSize: "11px",
                                                color: "var(--text-tertiary)",
                                                letterSpacing: "0.08em",
                                            }}>
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        {exp.isCurrent && (
                                            <span className="tag-orange" style={{ fontSize: "10px" }}>CURRENT</span>
                                        )}
                                        <span style={{
                                            fontFamily: "var(--font-jetbrains-mono)",
                                            fontSize: "11px",
                                            color: "var(--text-tertiary)",
                                            letterSpacing: "0.08em",
                                            whiteSpace: "nowrap",
                                        }}>
                                            {exp.period}
                                        </span>
                                    </div>
                                </div>

                                {/* Metrics — horizontal strip */}
                                <div style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(3, 1fr)",
                                    gap: "1px",
                                    background: "var(--border-subtle)",
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                }}>
                                    {exp.metrics.map((m) => (
                                        <div key={m.label} style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: "4px",
                                            padding: "clamp(14px,2vh,20px) 20px",
                                            background: "var(--bg-card)",
                                        }}>
                                            <span style={{
                                                fontFamily: "var(--font-jetbrains-mono)",
                                                fontSize: "clamp(16px,1.8vw,22px)",
                                                fontWeight: 700,
                                                color: "var(--text-primary)",
                                                letterSpacing: "-0.02em",
                                            }}>
                                                {m.value}
                                            </span>
                                            <span style={{
                                                fontFamily: "var(--font-jetbrains-mono)",
                                                fontSize: "10px",
                                                color: "var(--text-tertiary)",
                                                letterSpacing: "0.1em",
                                                textTransform: "uppercase",
                                            }}>
                                                {m.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Highlights */}
                                <ul style={{ display: "flex", flexDirection: "column", gap: "10px", listStyle: "none" }}>
                                    {exp.highlights.map((h, i) => (
                                        <li key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                                            <span style={{
                                                color: "var(--accent-primary)",
                                                fontFamily: "var(--font-jetbrains-mono)",
                                                fontSize: "10px",
                                                marginTop: "5px",
                                                flexShrink: 0,
                                            }}>→</span>
                                            <span style={{
                                                fontFamily: "var(--font-general-sans)",
                                                fontSize: "clamp(13px,1vw,15px)",
                                                color: "var(--text-secondary)",
                                                lineHeight: "1.7",
                                            }}>
                                                {h}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Tags */}
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                    {exp.tags.map((t) => (
                                        <span key={t} style={{
                                            fontFamily: "var(--font-jetbrains-mono)",
                                            fontSize: "10px",
                                            letterSpacing: "0.08em",
                                            color: "var(--text-tertiary)",
                                            padding: "4px 12px",
                                            border: "1px solid var(--border-subtle)",
                                            borderRadius: "100px",
                                            textTransform: "uppercase",
                                        }}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
