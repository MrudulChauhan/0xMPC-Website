"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
    {
        title: "Web3 Architecture",
        skills: [
            { name: "Intent-Centric Design", level: 5 },
            { name: "Solver Auction Mechanics", level: 5 },
            { name: "DeFi Settlement Systems", level: 5 },
            { name: "ERC-4626 / ERC-7683", level: 4 },
            { name: "Cross-Chain Bridging (CCIP, LayerZero)", level: 4 },
            { name: "MEV Protection Design", level: 4 },
            { name: "RWA Tokenization", level: 4 },
            { name: "Peg Stability Mechanisms", level: 4 },
        ],
    },
    {
        title: "Product Management",
        skills: [
            { name: "Agile / Scrum Leadership", level: 5 },
            { name: "MoSCoW Prioritization", level: 5 },
            { name: "Go-to-Market Strategy", level: 5 },
            { name: "Cross-Functional Team Leadership", level: 5 },
            { name: "Product Requirements Docs", level: 4 },
            { name: "User Journey Mapping", level: 4 },
            { name: "OKR Frameworks", level: 4 },
        ],
    },
    {
        title: "Data & Analytics",
        skills: [
            { name: "Dune Analytics", level: 5 },
            { name: "On-Chain Monitoring Systems", level: 5 },
            { name: "The Graph — Subgraphs", level: 4 },
            { name: "Nansen / Token Terminal", level: 3 },
        ],
    },
    {
        title: "Technical Literacy",
        skills: [
            { name: "Solidity (Review / Spec)", level: 4 },
            { name: "Smart Contract Architecture", level: 4 },
            { name: "Protocol Security Coordination", level: 5 },
            { name: "ERC Standards", level: 4 },
            { name: "Proxy Upgrade Patterns", level: 3 },
        ],
    },
];

function SkillBar({ level }: { level: number }) {
    return (
        <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
            {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{
                    width: "16px",
                    height: "2px",
                    borderRadius: "1px",
                    background: i <= level ? "var(--accent-primary)" : "var(--border-mid)",
                    transition: "background 0.3s",
                }} />
            ))}
        </div>
    );
}

export default function TechStack() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>(".stack-category").forEach((el) => {
                gsap.fromTo(
                    el,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.7, ease: "power2.out",
                        scrollTrigger: { trigger: el, start: "top 88%" },
                    }
                );
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            style={{
                position: "relative",
                padding: "clamp(80px,10vh,160px) clamp(24px,5vw,80px)",
                background: "rgba(5,5,7,0.95)",
            }}
        >
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                {/* Label */}
                <div className="section-label" style={{ marginBottom: "clamp(48px,6vh,80px)" }}>
                    <span style={{ color: "var(--accent-primary)" }}>// STACK</span>
                </div>

                {/* Split: left heading, right content */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 2fr",
                    gap: "clamp(40px,6vw,100px)",
                    alignItems: "start",
                }}>
                    {/* Left sticky heading */}
                    <div style={{ position: "sticky", top: "120px" }}>
                        <h2 style={{
                            fontFamily: "var(--font-neue-montreal)",
                            fontSize: "clamp(28px,3.5vw,52px)",
                            fontWeight: 600,
                            color: "var(--text-primary)",
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1,
                            marginBottom: "20px",
                        }}>
                            Technical<br />Arsenal
                        </h2>
                        <p style={{
                            fontFamily: "var(--font-general-sans)",
                            fontSize: "14px",
                            color: "var(--text-tertiary)",
                            lineHeight: 1.7,
                            maxWidth: "280px",
                        }}>
                            Skills rated by depth of practical application across shipped products.
                        </p>
                        <div style={{ marginTop: "32px", height: "1px", background: "var(--border-subtle)", maxWidth: "200px" }} />
                        <div style={{ marginTop: "20px", fontFamily: "var(--font-jetbrains-mono)", fontSize: "10px", color: "var(--text-tertiary)", letterSpacing: "0.1em" }}>
                            ●●●●● EXPERT &nbsp;&nbsp; ●●●○○ PROFICIENT
                        </div>
                    </div>

                    {/* Right: categories */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "clamp(40px,5vh,60px)" }}>
                        {categories.map((cat) => (
                            <div key={cat.title} className="stack-category">
                                {/* Category header */}
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "16px",
                                    marginBottom: "24px",
                                    paddingBottom: "16px",
                                    borderBottom: "1px solid var(--border-subtle)",
                                }}>
                                    <span style={{
                                        fontFamily: "var(--font-jetbrains-mono)",
                                        fontSize: "11px",
                                        letterSpacing: "0.18em",
                                        color: "var(--accent-primary)",
                                        textTransform: "uppercase",
                                    }}>
                                        {cat.title}
                                    </span>
                                </div>

                                {/* Skills table */}
                                <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
                                    {cat.skills.map((skill, i) => (
                                        <div key={skill.name} style={{
                                            display: "grid",
                                            gridTemplateColumns: "1fr auto",
                                            alignItems: "center",
                                            padding: "12px 0",
                                            borderBottom: i < cat.skills.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                                        }}>
                                            <span style={{
                                                fontFamily: "var(--font-general-sans)",
                                                fontSize: "14px",
                                                color: skill.level >= 5 ? "var(--text-primary)" : "var(--text-secondary)",
                                            }}>
                                                {skill.name}
                                            </span>
                                            <SkillBar level={skill.level} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
